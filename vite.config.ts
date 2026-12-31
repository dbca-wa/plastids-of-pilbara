import { defineConfig } from "vitest/config";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { encodeDatabase } from "./src/features/search/utils/database-format.ts";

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

const DATABASE_PATH = "/data/sequence-db.bin";

/**
 * Packs the genome files in public/data/sequences into one compact file for the
 * sequence search. It is built from those files on every build, and on demand
 * by the dev server, so it never needs to be committed or kept up to date.
 */
const sequenceDatabase = (): Plugin => {
	let cached: Uint8Array | undefined;
	const build = (): Uint8Array => {
		cached ??= encodeDatabase(
			readdirSync(SEQUENCES_DIR)
				.filter((file) => /\.(fa|fas|fasta)$/i.test(file))
				.sort()
				.map((file) => ({
					file,
					sequence: readFileSync(resolve(SEQUENCES_DIR, file), "utf8")
						.split(/\r?\n/)
						.filter((line) => !line.startsWith(">"))
						.join(""),
				})),
		);
		return cached;
	};
	return {
		name: "sequence-database",
		configureServer(server) {
			server.watcher.add(SEQUENCES_DIR);
			server.watcher.on("all", (_event, path) => {
				if (path.startsWith(SEQUENCES_DIR)) cached = undefined;
			});
			server.middlewares.use(DATABASE_PATH, (_request, response) => {
				response.setHeader("Content-Type", "application/octet-stream");
				response.end(build());
			});
		},
		generateBundle() {
			this.emitFile({
				type: "asset",
				fileName: DATABASE_PATH.slice(1),
				source: build(),
			});
		},
	};
};

export default defineConfig({
	plugins: [react(), tailwindcss(), sequenceFiles(), sequenceDatabase()],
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
