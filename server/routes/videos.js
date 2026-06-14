const express = require("express");
const path = require("path");
const { getSupabaseAdmin } = require("../config/supabase");
const { upload } = require("../config/multer");

const router = express.Router();
const bucketName = "videos";
const missingRowCode = "PGRST116";

function sanitizeBaseName(fileName) {
  const extension = path.extname(fileName);
  const name = path.basename(fileName, extension);

  const safeName = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

  return {
    extension: extension.toLowerCase() || ".mp4",
    safeName: safeName || "video",
  };
}

function buildStoragePath(fileName) {
  const { extension, safeName } = sanitizeBaseName(fileName);
  return `public/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}${extension}`;
}

function pickVideoFields(body) {
  const fields = ["title", "description", "category", "goal", "platform", "video_url", "section"];

  return fields.reduce((acc, field) => {
    if (!Object.prototype.hasOwnProperty.call(body, field)) {
      return acc;
    }

    const value = body[field];
    acc[field] = typeof value === "string" ? value.trim() : value;
    return acc;
  }, {});
}

function normalizeSection(section) {
  const normalized = typeof section === "string" ? section.trim().toLowerCase() : "";

  const aliases = {
    "local brands": "local",
    "local-brand": "local",
    local_brand: "local",
    "online/d2c": "online",
    "online-d2c": "online",
    online_d2c: "online",
    "online brands": "online",
    "online-brand": "online",
    online_brand: "online",
    d2c: "online",
    cafe_visit: "bts_cafe",
    "cafe-visit": "bts_cafe",
    cafevisit: "bts_cafe",
    cafe: "bts_cafe",
    salon_visit: "bts_salon",
    "salon-visit": "bts_salon",
    salonvisit: "bts_salon",
    shop_visit: "bts_shop",
    "shop-visit": "bts_shop",
    shopvisit: "bts_shop",
    skincare: "bts_skin",
    skin_care: "bts_skin",
    "skin-care": "bts_skin",
    ugc: "bts_ugc",
    product_review: "bts_product",
    "product-review": "bts_product",
    productreview: "bts_product",
    creator: "bts_creator",
    ugc_creator: "bts_creator",
    "ugc-creator": "bts_creator",
  };

  return aliases[normalized] || normalized;
}

function runUpload(req, res) {
  return new Promise((resolve, reject) => {
    upload.single("video")(req, res, (error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
}

function extractStoragePath(videoUrl) {
  if (!videoUrl) {
    return null;
  }

  if (!videoUrl.startsWith("http")) {
    return videoUrl;
  }

  try {
    const parsedUrl = new URL(videoUrl);
    const match = parsedUrl.pathname.match(/\/object\/public\/videos\/(.+)$/);
    return match?.[1] ? decodeURIComponent(match[1]) : null;
  } catch {
    return null;
  }
}

async function removeStorageObject(supabase, videoUrl) {
  const storagePath = extractStoragePath(videoUrl);

  if (!storagePath) {
    return;
  }

  const { error } = await supabase.storage.from(bucketName).remove([storagePath]);

  if (error) {
    console.warn("Failed to remove storage object:", error.message);
  }
}

async function uploadStorageObject(supabase, file) {
  const storagePath = buildStoragePath(file.originalname);

  const { error } = await supabase.storage.from(bucketName).upload(storagePath, file.buffer, {
    cacheControl: "3600",
    contentType: file.mimetype,
    upsert: false,
  });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from(bucketName).getPublicUrl(storagePath);

  if (!data?.publicUrl) {
    await removeStorageObject(supabase, storagePath);
    throw new Error("Upload succeeded but no public URL was returned.");
  }

  return {
    publicUrl: data.publicUrl,
    storagePath,
  };
}

router.get("/", async (_req, res) => {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("videos")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      throw error;
    }

    res.json({ success: true, videos: data ?? [] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/upload", async (req, res) => {
  let uploadedStoragePath = null;

  try {
    await runUpload(req, res);

    const supabase = getSupabaseAdmin();
    const fields = pickVideoFields(req.body);

    if (!fields.title) {
      return res.status(400).json({ success: false, message: "Title is required." });
    }

    if (!req.file && !fields.video_url) {
      return res.status(400).json({ success: false, message: "Upload a video file or provide a direct URL." });
    }

    let videoUrl = fields.video_url;

    if (req.file) {
      const uploadResult = await uploadStorageObject(supabase, req.file);
      uploadedStoragePath = uploadResult.storagePath;
      videoUrl = uploadResult.publicUrl;
    }

    const payload = {
      title: fields.title,
      description: fields.description || "",
      category: fields.category || "",
      goal: fields.goal || "",
      platform: fields.platform || "",
      section: normalizeSection(fields.section) || "local",
      video_url: videoUrl,
    };

    const { data, error } = await supabase.from("videos").insert([payload]).select().single();

    if (error) {
      throw error;
    }

    res.status(201).json({ success: true, video: data });
  } catch (error) {
    if (uploadedStoragePath) {
      await removeStorageObject(getSupabaseAdmin(), uploadedStoragePath);
    }

    res.status(500).json({ success: false, message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  let uploadedStoragePath = null;

  try {
    await runUpload(req, res);

    const supabase = getSupabaseAdmin();
    const { data: existingVideo, error: existingVideoError } = await supabase
      .from("videos")
      .select("*")
      .eq("id", req.params.id)
      .single();

    if (existingVideoError) {
      if (existingVideoError.code === missingRowCode) {
        return res.status(404).json({ success: false, message: "Video not found." });
      }

      throw existingVideoError;
    }

    const fields = pickVideoFields(req.body);

    if (!req.file && Object.keys(fields).length === 0) {
      return res.status(400).json({ success: false, message: "No updates were provided." });
    }

    let nextVideoUrl = fields.video_url || existingVideo.video_url;

    if (req.file) {
      const uploadResult = await uploadStorageObject(supabase, req.file);
      uploadedStoragePath = uploadResult.storagePath;
      nextVideoUrl = uploadResult.publicUrl;
    }

    const updates = {
      ...fields,
      ...(typeof fields.section === "string" ? { section: normalizeSection(fields.section) || "local" } : {}),
      video_url: nextVideoUrl,
    };

    const { data, error } = await supabase
      .from("videos")
      .update(updates)
      .eq("id", req.params.id)
      .select()
      .single();

    if (error) {
      throw error;
    }

    if (nextVideoUrl !== existingVideo.video_url) {
      await removeStorageObject(supabase, existingVideo.video_url);
    }

    res.json({ success: true, video: data });
  } catch (error) {
    if (uploadedStoragePath) {
      await removeStorageObject(getSupabaseAdmin(), uploadedStoragePath);
    }

    res.status(500).json({ success: false, message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const supabase = getSupabaseAdmin();
    const { data: existingVideo, error: existingVideoError } = await supabase
      .from("videos")
      .select("id, video_url")
      .eq("id", req.params.id)
      .single();

    if (existingVideoError) {
      if (existingVideoError.code === missingRowCode) {
        return res.status(404).json({ success: false, message: "Video not found." });
      }

      throw existingVideoError;
    }

    const { error } = await supabase.from("videos").delete().eq("id", req.params.id);

    if (error) {
      throw error;
    }

    await removeStorageObject(supabase, existingVideo.video_url);

    res.json({ success: true, message: "Deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = {
  videosRouter: router,
};
