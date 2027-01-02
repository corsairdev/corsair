import { defineConfig } from 'tsup';

export default defineConfig({
	clean: false,
	dts: false,
	format: ['esm'],
	target: 'esnext',
	platform: 'node',
	bundle: true,
	splitting: true,
	minify: true,
	outDir: 'dist',
	external: ['corsair', 'zod'],
	// The plugin for agents apart: it needs a newer corsair than the rest.
	entry: ['index.ts', 'mcp/index.ts'],
});
