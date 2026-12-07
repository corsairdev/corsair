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
	// The boxd SDK (gRPC and protobuf) stays an external dependency and is
	// only imported when an operation runs (see client.ts).
	external: ['corsair', 'zod', '@boxd-sh/sdk'],
	entry: ['index.ts'],
});
