import { defineConfig } from "vitest/config";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readdirSync } from "node:fs";
import { resolve } from "node:path";

const SEQUENCES_DIR = resolve(import.meta.dirname, "public/data/sequences");

/**
 * Provides the names of the genome files in public/data/sequences, so the
 * table only links to files that exist and updates itself when files change.
 */
const sequenceFiles = (): Plugin => {
	const id = "virtual:sequence-files";
	const resolvedId = `\0${id}`;
	return {
		name: "sequence-files",
		resolveId: (source) => (source === id ? resolvedId : undefined),
		load: (source) =>
			source === resolvedId
				? `export default ${JSON.stringify(readdirSync(SEQUENCES_DIR).sort())};`
				: undefined,
	};
};

export default defineConfig({
	plugins: [react(), tailwindcss(), sequenceFiles()],
	define: {
		__APP_VERSION__: JSON.stringify(process.env.APP_VERSION ?? "dev"),
	},
	resolve: {
		alias: { "@": resolve(import.meta.dirname, "./src") },
	},
	build: {
		sourcemap: false,
		// A dedicated folder keeps built files apart from the data and images.
		assetsDir: "static",
		chunkSizeWarningLimit: 700,
		// Keep small fonts as files so the content security policy can stay
		// font-src 'self' without allowing data: URLs.
		assetsInlineLimit: 0,
	},
	test: {
		environment: "jsdom",
		globals: true,
		setupFiles: ["./src/test/setup.ts"],
		include: ["src/**/*.test.{ts,tsx}"],
	},
});
