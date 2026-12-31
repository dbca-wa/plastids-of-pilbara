import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";

export default defineConfig({
	plugins: [react(), tailwindcss()],
	define: {
		__APP_VERSION__: JSON.stringify(process.env.APP_VERSION ?? "dev"),
	},
	resolve: {
		alias: { "@": resolve(import.meta.dirname, "./src") },
	},
	build: {
		sourcemap: false,
		// Not "assets": that would clash with the /assets page route in nginx.
		assetsDir: "static",
		chunkSizeWarningLimit: 700,
	},
	test: {
		environment: "jsdom",
		globals: true,
		setupFiles: ["./src/test/setup.ts"],
		include: ["src/**/*.test.{ts,tsx}"],
	},
});
