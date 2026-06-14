import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import type { PluginOption } from "vite";

// https://vitejs.dev/config/
export default defineConfig(async ({ mode }) => {
  const plugins: PluginOption[] = [react()];
  const analyzeBuild = process.env.ANALYZE === "true" || mode === "analyze";

  try {
    const { default: viteImagemin } = await import("vite-plugin-imagemin");
    plugins.push(
      viteImagemin({
        gifsicle: { optimizationLevel: 3 },
        optipng: { optimizationLevel: 5 },
        mozjpeg: { quality: 75 },
        pngquant: { quality: [0.7, 0.85], speed: 3 },
        webp: { quality: 75 },
      }),
    );
  } catch {
    console.warn("vite-plugin-imagemin not available. Run npm install before production build.");
  }

  return {
    server: {
      host: "::",
      port: 8080,
      hmr: {
        overlay: false,
      },
      proxy: {
        "/api": {
          target: "http://localhost:5000",
          changeOrigin: true,
        },
      },
    },
    plugins,
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    define: {
      "process.env.NODE_ENV": JSON.stringify(mode),
    },
    build: {
      target: "es2020",
      minify: "terser",
      reportCompressedSize: false,
      terserOptions: {
        compress: {
          drop_console: mode === "production",
          drop_debugger: true,
          passes: 2,
        },
      },
      rollupOptions: {
        plugins: [
          analyzeBuild
            ? (await import("rollup-plugin-visualizer")).visualizer({
                filename: "dist/stats.html",
                gzipSize: true,
                brotliSize: true,
              })
            : undefined,
        ].filter(Boolean),
        output: {
          manualChunks(id) {
            if (id.includes("/src/pages/")) {
              const fileName = path.basename(id, path.extname(id)).toLowerCase();
              return `page-${fileName}`;
            }

            if (!id.includes("node_modules")) return;

            if (id.includes("react-dom") || id.includes("react-router") || id.includes("react/")) {
              return "vendor-react";
            }

            if (id.includes("framer-motion") || id.includes("gsap") || id.includes("lenis")) {
              return "vendor-animations";
            }

            if (id.includes("@supabase/") || id.includes("@tanstack/react-query")) {
              return "vendor-data";
            }

            if (id.includes("@radix-ui/")) {
              return "vendor-radix";
            }

            return;
          },
        },
      },
    },
  };
});
