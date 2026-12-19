import { defineConfig } from "tsdown";

export default defineConfig({
	entry: {
		react: "src/session-token/react/index.ts",
		solid: "src/session-token/solid/index.ts",
		vue: "src/session-token/vue/index.ts",
		svelte: "src/session-token/svelte/index.ts",
		autocomplete: "src/core/autocomplete/index.ts",
		"autocomplete/client": "src/core/autocomplete/client/index.ts",
		"autocomplete/server": "src/core/autocomplete/server/index.ts",
		"place-details": "src/core/place-details/index.ts",
		"nearby-search": "src/core/nearby-search/index.ts",
		"nearby-search/client": "src/core/nearby-search/client/index.ts",
		"nearby-search/server": "src/core/nearby-search/server/index.ts",
		formatters: "src/shared/formatters/index.ts",
	},
	dts: true,
	format: ["esm"],
	publint: true,
});
