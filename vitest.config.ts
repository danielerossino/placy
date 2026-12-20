import { defineConfig } from "vitest/config";

const isCI = process.env.CI === "true";

export default defineConfig({
	test: {
		include: ["src/**/*.{test,spec}.ts"],
		environment: "node",
		restoreMocks: true,
		unstubGlobals: true,
		unstubEnvs: true,
		maxWorkers: isCI ? 2 : undefined,
		coverage: {
			provider: "v8",
			include: ["src/**/*.ts"],
			exclude: ["src/**/*.{test,spec}.ts", "src/**/types/**", "src/types/**", "src/**/index.ts"],
		},
	},
});
