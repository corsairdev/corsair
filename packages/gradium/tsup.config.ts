import { defineConfig } from 'tsup';

export default defineConfig({
	clean: false,
	// Bundle declarations so NodeNext consumers never resolve extensionless internal imports.
	dts: { compilerOptions: { composite: false, incremental: false } },
	format: ['esm'],
	target: 'esnext',
	platform: 'node',
	bundle: true,
	splitting: true,
	minify: true,
	outDir: 'dist',
	external: ['corsair', 'zod'],
	entry: ['index.ts'],
});
