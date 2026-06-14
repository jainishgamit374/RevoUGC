import { supabase } from '@/lib/supabase';

const configuredVideoApiBaseUrl =
    import.meta.env.VITE_API_URL ||
    import.meta.env.VITE_API_BASE_URL ||
    '';

const videoApiBaseUrl = configuredVideoApiBaseUrl.replace(/\/+$/, '') || '/api';

export interface Project {
    id: string;
    title: string;
    category: string;
    description: string;
    color: string;
    image?: string;
    projectUrl?: string;
}

export interface Testimonial {
    id: string;
    quote: string;
    name: string;
    company: string;
    initials: string;
}

export interface PricingPlan {
    id: string;
    name: string;
    price: string;
    description: string;
    features: string[];
    popular?: boolean;
}

// Default data (used as fallback or for seeding)
const defaultProjects: Project[] = [
    { id: '1', title: 'The Artisan Cafe', category: 'Local Business', description: 'Complete digital presence and ordering system for a boutique coffee roaster.', color: 'from-primary/20 to-secondary/20' },
    { id: '2', title: 'Elevate Events', category: 'Event Management', description: 'High-converting booking platform and portfolio for an elite event management firm.', color: 'from-secondary/20 to-accent/20' },
    { id: '3', title: 'Aura Skincare', category: 'D2C Product', description: 'Stunning e-commerce storefront for a premium organic skincare line, focusing on UGC.', color: 'from-accent/20 to-primary/20' },
    { id: '4', title: 'Nexus Tech Solutions', category: 'B2B Services', description: 'Professional corporate website demonstrating authority and driving qualified leads.', color: 'from-primary/10 to-secondary/10' },
];

const defaultTestimonials: Testimonial[] = [
    { id: '1', quote: "The architecture he built scaled effortlessly to 100k daily active users. Highly recommend his system design expertise.", name: 'Sarah Jenkins', company: 'CTO, TechFlow', initials: 'SJ' },
    { id: '2', quote: "Delivered our complex Fintech dashboard weeks ahead of schedule. The code quality is immaculate.", name: 'Marcus Chen', company: 'Founder, Elevate', initials: 'MC' },
    { id: '3', quote: "Our Google Lighthouse scores went from 40 to 99 after his performance tuning. Incredible results.", name: 'Jessica Walsh', company: 'VP Eng, Nexus', initials: 'JW' },
];

const defaultPricingPlans: PricingPlan[] = [
    {
        id: '1', name: 'Landing Page', price: '₹25,000', description: 'High-converting single page build',
        features: ['Custom Design & Development', 'Advanced Animations', 'SEO Optimization', 'Contact Forms & API', '2 revision rounds', '7-day delivery'],
    },
    {
        id: '2', name: 'Web Platform', price: '₹80,000', description: 'Full-scale scalable website',
        features: ['Up to 10 unique pages', 'CMS Integration (Sanity/Strapi)', 'Complex UI/UX Interactions', 'Analytics & Tracking Setup', 'Performance Guarantee', '14-day delivery'],
        popular: true,
    },
    {
        id: '3', name: 'SaaS / App Build', price: 'Custom', description: 'Complex web applications',
        features: ['Custom Web Architecture', 'Database & Auth Systems', '3rd Party API Integrations', 'Real-time Features', 'Admin Dashboards', 'Priority Support'],
    },
];

// Helper to seed database if empty
export async function seedDatabase(): Promise<{ success: boolean; error?: string }> {
    try {
        const { data: projects, error: projErr } = await supabase.from('projects').select('id').limit(1);
        if (projErr) {
            console.error('Seed check failed for projects:', projErr.message);
            return { success: false, error: projErr.message };
        }
        if (!projects || projects.length === 0) {
            const { error: insertErr } = await supabase.from('projects').insert(defaultProjects.map(({ id, ...p }) => p));
            if (insertErr) {
                console.error('Seed insert failed for projects:', insertErr.message);
                return { success: false, error: `Seeding projects failed: ${insertErr.message}` };
            }
        }

        const { data: testimonials, error: testErr } = await supabase.from('testimonials').select('id').limit(1);
        if (testErr) {
            console.error('Seed check failed for testimonials:', testErr.message);
            return { success: false, error: testErr.message };
        }
        if (!testimonials || testimonials.length === 0) {
            const { error: insertErr } = await supabase.from('testimonials').insert(defaultTestimonials.map(({ id, ...t }) => t));
            if (insertErr) {
                console.error('Seed insert failed for testimonials:', insertErr.message);
                return { success: false, error: `Seeding testimonials failed: ${insertErr.message}` };
            }
        }

        const { data: pricing, error: priceErr } = await supabase.from('pricing_plans').select('id').limit(1);
        if (priceErr) {
            console.error('Seed check failed for pricing:', priceErr.message);
            return { success: false, error: priceErr.message };
        }
        if (!pricing || pricing.length === 0) {
            const { error: insertErr } = await supabase.from('pricing_plans').insert(defaultPricingPlans.map(({ id, ...p }) => p));
            if (insertErr) {
                console.error('Seed insert failed for pricing:', insertErr.message);
                return { success: false, error: `Seeding pricing failed: ${insertErr.message}` };
            }
        }

        return { success: true };
    } catch (e: any) {
        console.error("Seeding failed:", e);
        return { success: false, error: e.message || 'Unexpected seeding error' };
    }
}

async function selectRowsWithCreatedAtFallback(table: string, ascending: boolean) {
    const orderedQuery = supabase.from(table).select('*').order('created_at', { ascending });
    let { data, error } = await orderedQuery;

    const shouldRetryWithoutOrder = Boolean(
        error && (
            error.code === '42703' ||
            error.code === 'PGRST204' ||
            /created_at/i.test(error.message || '')
        )
    );

    if (shouldRetryWithoutOrder) {
        const fallbackQuery = await supabase.from(table).select('*');
        data = fallbackQuery.data;
        error = fallbackQuery.error;
    }

    return { data, error };
}

// ── Projects ──
export async function getProjects(): Promise<Project[]> {
    const { data, error } = await selectRowsWithCreatedAtFallback('projects', false);
    if (error) {
        console.error('Error fetching projects:', error.message);
        return defaultProjects;
    }
    return data && data.length > 0 ? data : defaultProjects;
}

export async function addProject(project: Omit<Project, 'id'>): Promise<{ data: Project | null; error: string | null }> {
    const { data, error } = await supabase.from('projects').insert([project]).select().single();
    if (error) {
        console.error('Error adding project:', error.message);
        return { data: null, error: error.message };
    }
    return { data, error: null };
}

export async function updateProject(id: string, updates: Partial<Project>): Promise<{ success: boolean; error: string | null }> {
    const { error } = await supabase.from('projects').update(updates).eq('id', id);
    if (error) {
        console.error('Error updating project:', error.message);
        return { success: false, error: error.message };
    }
    return { success: true, error: null };
}

export async function deleteProject(id: string): Promise<{ success: boolean; error: string | null }> {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) {
        console.error('Error deleting project:', error.message);
        return { success: false, error: error.message };
    }
    return { success: true, error: null };
}

// ── Testimonials ──
export async function getTestimonials(): Promise<Testimonial[]> {
    const { data, error } = await selectRowsWithCreatedAtFallback('testimonials', false);
    if (error) {
        console.error('Error fetching testimonials:', error.message);
        return defaultTestimonials;
    }
    return data && data.length > 0 ? data : defaultTestimonials;
}

export async function addTestimonial(testimonial: Omit<Testimonial, 'id'>): Promise<{ data: Testimonial | null; error: string | null }> {
    const { data, error } = await supabase.from('testimonials').insert([testimonial]).select().single();
    if (error) {
        console.error('Error adding testimonial:', error.message);
        return { data: null, error: error.message };
    }
    return { data, error: null };
}

export async function updateTestimonial(id: string, updates: Partial<Testimonial>): Promise<{ success: boolean; error: string | null }> {
    const { error } = await supabase.from('testimonials').update(updates).eq('id', id);
    if (error) {
        console.error('Error updating testimonial:', error.message);
        return { success: false, error: error.message };
    }
    return { success: true, error: null };
}

export async function deleteTestimonial(id: string): Promise<{ success: boolean; error: string | null }> {
    const { error } = await supabase.from('testimonials').delete().eq('id', id);
    if (error) {
        console.error('Error deleting testimonial:', error.message);
        return { success: false, error: error.message };
    }
    return { success: true, error: null };
}

// ── Pricing Plans ──
export async function getPricingPlans(): Promise<PricingPlan[]> {
    const { data, error } = await selectRowsWithCreatedAtFallback('pricing_plans', true);
    if (error) {
        console.error('Error fetching pricing plans:', error.message);
        return defaultPricingPlans;
    }
    return data && data.length > 0 ? data : defaultPricingPlans;
}

export async function addPricingPlan(plan: Omit<PricingPlan, 'id'>): Promise<{ data: PricingPlan | null; error: string | null }> {
    const { data, error } = await supabase.from('pricing_plans').insert([plan]).select().single();
    if (error) {
        console.error('Error adding pricing plan:', error.message);
        return { data: null, error: error.message };
    }
    return { data, error: null };
}

export async function updatePricingPlan(id: string, updates: Partial<PricingPlan>): Promise<{ success: boolean; error: string | null }> {
    const { error } = await supabase.from('pricing_plans').update(updates).eq('id', id);
    if (error) {
        console.error('Error updating pricing plan:', error.message);
        return { success: false, error: error.message };
    }
    return { success: true, error: null };
}

export async function deletePricingPlan(id: string): Promise<{ success: boolean; error: string | null }> {
    const { error } = await supabase.from('pricing_plans').delete().eq('id', id);
    if (error) {
        console.error('Error deleting pricing plan:', error.message);
        return { success: false, error: error.message };
    }
    return { success: true, error: null };
}

// ── Realtime Subscriptions ──
// Subscribe to realtime changes on all tables and trigger a callback when data changes
export function subscribeToChanges(
    onProjectsChange: (projects: Project[]) => void,
    onTestimonialsChange: (testimonials: Testimonial[]) => void,
    onPricingChange: (plans: PricingPlan[]) => void,
    onVideosChange?: (videos: Video[]) => void,
) {
    const channelId = `admin-changes-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const channel = supabase
        .channel(channelId)
        .on(
            'postgres_changes',
            { event: '*', schema: 'public', table: 'projects' },
            async () => {
                const data = await getProjects();
                onProjectsChange(data);
            }
        )
        .on(
            'postgres_changes',
            { event: '*', schema: 'public', table: 'testimonials' },
            async () => {
                const data = await getTestimonials();
                onTestimonialsChange(data);
            }
        )
        .on(
            'postgres_changes',
            { event: '*', schema: 'public', table: 'pricing_plans' },
            async () => {
                const data = await getPricingPlans();
                onPricingChange(data);
            }
        )
        .on(
            'postgres_changes',
            { event: '*', schema: 'public', table: 'videos' },
            async () => {
                const data = await getVideos();
                if (onVideosChange) onVideosChange(data);
            }
        )
        .subscribe();

    // Return an unsubscribe function
    return () => {
        supabase.removeChannel(channel);
    };
}

// ── Videos ──
export interface Video {
    id: string;
    title: string;
    description: string;
    category: string;
    goal?: string;
    platform?: string;
    video_url: string;
    section: string; // 'local', 'online', 'bts_cafe', 'bts_salon', etc.
}

interface VideoMutationOptions {
    onProgress?: (progress: number) => void;
}

function normalizeVideoSection(section: string | undefined | null) {
    const normalized = (section || '').trim().toLowerCase();

    const aliases: Record<string, string> = {
        'local brands page': 'local',
        'local brands': 'local',
        'local-brand': 'local',
        'local_brand': 'local',
        'local d2c': 'local',
        'local-d2c': 'local',
        'local_d2c': 'local',
        'local d2c brands': 'local',
        'online/d2c': 'online',
        'online-d2c': 'online',
        'online_d2c': 'online',
        'online brands': 'online',
        'online-brand': 'online',
        'online_brand': 'online',
        d2c: 'online',
        cafe_visit: 'bts_cafe',
        'cafe-visit': 'bts_cafe',
        cafevisit: 'bts_cafe',
        cafe: 'bts_cafe',
        salon_visit: 'bts_salon',
        'salon-visit': 'bts_salon',
        salonvisit: 'bts_salon',
        shop_visit: 'bts_shop',
        'shop-visit': 'bts_shop',
        shopvisit: 'bts_shop',
        skincare: 'bts_skin',
        skin_care: 'bts_skin',
        'skin-care': 'bts_skin',
        ugc: 'bts_ugc',
        product_review: 'bts_product',
        'product-review': 'bts_product',
        productreview: 'bts_product',
        creator: 'bts_creator',
        ugc_creator: 'bts_creator',
        'ugc-creator': 'bts_creator',
    };

    return aliases[normalized] || normalized;
}

function resolveVideoUrl(videoUrl: string | undefined | null) {
    if (!videoUrl) {
        return '';
    }

    const raw = videoUrl.trim();
    if (!raw) {
        return '';
    }

    if (raw.startsWith('/')) {
        return raw;
    }

    const extractStoragePath = (value: string) => {
        if (!value.startsWith('http')) {
            return value.replace(/^\/+/, '').replace(/^videos\//, '');
        }

        try {
            const { pathname } = new URL(value);
            const decodedPath = decodeURIComponent(pathname);
            const match = decodedPath.match(/\/(?:storage\/v1\/)?object\/(?:public|sign)\/videos\/(.+)$/);
            if (!match?.[1]) {
                return null;
            }

            return match[1].replace(/^videos\//, '');
        } catch {
            return null;
        }
    };

    const storagePath = extractStoragePath(raw);
    if (!storagePath) {
        return raw;
    }

    const { data: publicUrlData } = supabase.storage.from('videos').getPublicUrl(storagePath);
    return publicUrlData?.publicUrl || raw;
}

function normalizeVideoRecord<T extends Video>(video: T): T {
    return {
        ...video,
        section: normalizeVideoSection(video.section),
        video_url: resolveVideoUrl(video.video_url),
    };
}

export async function getVideos(): Promise<Video[]> {
    const { data, error } = await selectRowsWithCreatedAtFallback('videos', false);
    if (error) {
        if (error.message?.includes('404') || error.code === 'PGRST204' || error.code === '42P01') {
            console.warn('[Videos] Table "videos" not found in Supabase. Run supabase_audit.sql to create it.');
        } else {
            console.error('Error fetching videos:', error.message);
        }
        return [];
    }
    return (data ?? []).map((video) => normalizeVideoRecord(video));
}

export async function getVideosBySection(section: string): Promise<Video[]> {
    const filterSection = normalizeVideoSection(section);
    const { data, error } = await supabase
        .from('videos')
        .select('*')
        .order('created_at', { ascending: false });

    console.log(`[Supabase Query] getVideosBySection('${filterSection}') - Raw data:`, data);
    console.error(`[Supabase Query] getVideosBySection('${filterSection}') - Error:`, error);

    if (error) {
        console.error('Error fetching videos by section:', error.message);
        return [];
    }

    return (data ?? [])
        .map((video) => normalizeVideoRecord(video))
        .filter((video) => video.section === filterSection);
}

/**
 * Upload a file to Supabase Storage under public/{timestamp}-{random}.{ext}
 * Returns the public URL on success, or an error string on failure.
 */
async function uploadVideoFile(file: File): Promise<{ url: string | null; error: string | null }> {
    const MAX_FILE_SIZE_MB = 100;
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > MAX_FILE_SIZE_MB) {
        const msg = `Video is too large (${fileSizeMB.toFixed(1)}MB). Maximum allowed size is ${MAX_FILE_SIZE_MB}MB. Please compress the video before uploading.`;
        console.error(msg);
        return { url: null, error: msg };
    }

    const fileExt = file.name.split('.').pop() || 'mp4';
    const fileName = `public/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
        .from('videos')
        .upload(fileName, file, {
            cacheControl: '3600',
            upsert: false,
        });

    if (uploadError) {
        console.error('Storage upload failed:', uploadError.message);
        return { url: null, error: uploadError.message };
    }

    // Only resolve URL after confirmed upload
    const { data: publicUrlData } = supabase.storage.from('videos').getPublicUrl(fileName);
    if (!publicUrlData?.publicUrl) {
        return { url: null, error: 'Upload succeeded but failed to resolve public URL' };
    }

    return { url: publicUrlData.publicUrl, error: null };
}

function hasVideoApi() {
    return Boolean(videoApiBaseUrl);
}

function shouldFallbackToSupabase(error: unknown) {
    const message =
        error instanceof Error ? error.message : typeof error === 'string' ? error : '';

    return (
        message.includes('Network error while uploading the video.') ||
        message.includes('Failed to fetch') ||
        message.includes('Load failed') ||
        message.includes('status 403') ||
        message.includes('status 404') ||
        message.includes('status 500') ||
        message.includes('status 502') ||
        message.includes('status 503') ||
        message.includes('status 504')
    );
}

function buildVideoFormData(video: Partial<Video>, file?: File) {
    const formData = new FormData();

    Object.entries(video).forEach(([key, value]) => {
        if (typeof value === 'string') {
            formData.append(key, value);
        }
    });

    if (file) {
        formData.append('video', file);
    }

    return formData;
}

function uploadVideoViaApi(
    method: 'POST' | 'PUT',
    path: string,
    video: Partial<Video>,
    file?: File,
    options?: VideoMutationOptions,
): Promise<{ video: Video }> {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open(method, `${videoApiBaseUrl}${path}`);
        xhr.responseType = 'json';

        xhr.upload.onprogress = (event) => {
            if (!event.lengthComputable || !options?.onProgress) {
                return;
            }

            options.onProgress(Math.round((event.loaded * 100) / event.total));
        };

        xhr.onload = () => {
            const response = xhr.response ?? {};
            if (xhr.status >= 200 && xhr.status < 300 && response.success !== false && response.video) {
                options?.onProgress?.(100);
                resolve({ video: response.video as Video });
                return;
            }

            reject(new Error(response.message || `Video request failed with status ${xhr.status}.`));
        };

        xhr.onerror = () => {
            reject(new Error('Network error while uploading the video.'));
        };

        xhr.send(buildVideoFormData(video, file));
    });
}

async function deleteVideoViaApi(id: string): Promise<{ success: boolean; error: string | null }> {
    const response = await fetch(`${videoApiBaseUrl}/videos/${id}`, {
        method: 'DELETE',
    });

    const payload = await response.json().catch(() => ({}));
    const message = typeof payload.message === 'string' && payload.message.trim()
        ? payload.message.trim()
        : `Delete request failed with status ${response.status}.`;

    if (!response.ok || payload.success === false) {
        return { success: false, error: message };
    }

    return { success: true, error: null };
}

export async function addVideo(
    video: Omit<Video, 'id'>,
    file?: File,
    options?: VideoMutationOptions,
): Promise<{ data: Video | null; error: string | null }> {
    if (hasVideoApi()) {
        try {
            const response = await uploadVideoViaApi('POST', '/videos/upload', video, file, options);
            return { data: response.video, error: null };
        } catch (error: any) {
            if (!shouldFallbackToSupabase(error)) {
                return { data: null, error: error.message || 'Upload failed.' };
            }

            console.warn('Video API upload failed. Falling back to direct Supabase upload.', error);
        }
    }

    let video_url = video.video_url;

    // Step 1: Upload file if provided — abort entirely on failure
    if (file) {
        const uploadResult = await uploadVideoFile(file);
        if (uploadResult.error) {
            return { data: null, error: `Upload failed: ${uploadResult.error}` };
        }
        video_url = uploadResult.url!;
    }

    // Step 2: Validate we actually have a URL before inserting
    if (!video_url) {
        return { data: null, error: 'No video URL — upload a file or provide a direct URL' };
    }

    // Step 3: Insert row with the confirmed URL
    const newVideo = {
        ...video,
        section: normalizeVideoSection(video.section) || 'local',
        video_url,
    };
    const { data, error } = await supabase.from('videos').insert([newVideo]).select().single();
    if (error) {
        console.error('Error inserting video row:', error.message);
        return { data: null, error: error.message };
    }
    return { data: normalizeVideoRecord(data), error: null };
}

export async function updateVideo(
    id: string,
    updates: Partial<Video>,
    file?: File,
    options?: VideoMutationOptions,
): Promise<{ success: boolean; error: string | null }> {
    if (hasVideoApi()) {
        try {
            await uploadVideoViaApi('PUT', `/videos/${id}`, updates, file, options);
            return { success: true, error: null };
        } catch (error: any) {
            if (!shouldFallbackToSupabase(error)) {
                return { success: false, error: error.message || 'Update failed.' };
            }

            console.warn('Video API update failed. Falling back to direct Supabase update.', error);
        }
    }

    const fields = {
        ...updates,
        ...(typeof updates.section === 'string' ? { section: normalizeVideoSection(updates.section) } : {}),
    };

    // If a new file is provided, upload it first
    if (file) {
        const uploadResult = await uploadVideoFile(file);
        if (uploadResult.error) {
            return { success: false, error: `Upload failed: ${uploadResult.error}` };
        }
        fields.video_url = uploadResult.url!;
    }

    const { error } = await supabase.from('videos').update(fields).eq('id', id);
    if (error) {
        console.error('Error updating video:', error.message);
        return { success: false, error: error.message };
    }
    return { success: true, error: null };
}

export async function deleteVideo(id: string): Promise<{ success: boolean; error: string | null }> {
    if (hasVideoApi()) {
        const result = await deleteVideoViaApi(id);
        if (result.success || !shouldFallbackToSupabase(result.error)) {
            return result;
        }

        console.warn('Video API delete failed. Falling back to direct Supabase delete.', result.error);
    }

    // Best-effort: try to delete the storage file first
    const { data: videoRow } = await supabase.from('videos').select('video_url').eq('id', id).single();
    if (videoRow?.video_url) {
        try {
            const url = new URL(videoRow.video_url);
            // Storage path comes after /object/public/{bucket}/
            const match = url.pathname.match(/\/object\/public\/videos\/(.+)$/);
            if (match?.[1]) {
                await supabase.storage.from('videos').remove([decodeURIComponent(match[1])]);
            }
        } catch {
            // Non-storage URL (e.g. /ugc/ugc1.mp4) — skip cleanup
        }
    }

    const { error } = await supabase.from('videos').delete().eq('id', id);
    if (error) {
        console.error('Error deleting video:', error.message);
        return { success: false, error: error.message };
    }
    return { success: true, error: null };
}
