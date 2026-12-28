import { defineConfig } from "tsdown";

export default defineConfig({
	entry: {
		index: "src/index.ts",
		client: "src/client.ts",
		react: "src/session-token/react/index.ts",
		solid: "src/session-token/solid/index.ts",
		vue: "src/session-token/vue/index.ts",
		svelte: "src/session-token/svelte/index.ts",
		angular: "src/session-token/angular/index.ts",
	},
	dts: true,
	format: ["esm"],
	outputOptions: (options, _format, { cjsDts }) => {
		if (cjsDts) {
			return options;
		}

		// Svelte compiles runes only in `.svelte.js` / `.svelte.ts` modules.
		options.entryFileNames = (chunk) =>
			chunk.name === "svelte" ? "svelte.svelte.js" : `${chunk.name}.mjs`;
		return options;
	},
	publint: true,
});
