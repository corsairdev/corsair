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
	// The SDK loads its WebAssembly core from its own package: never bundle it.
	external: ['corsair', 'zod', '@1password/sdk'],
	entry: ['index.ts'],
});
