// The script of the figures alone; `build.mjs` writes the pages.
export default {
	publicDir: false,
	resolve: { alias: { react: "preact/compat", "react/jsx-runtime": "preact/jsx-runtime" } },
	oxc: { jsx: { runtime: "automatic", importSource: "preact" } },
	build: {
		outDir: ".cache",
		lib: { entry: "src/figures.tsx", formats: ["iife"], name: "figures", fileName: () => "figures.js" },
	},
};
