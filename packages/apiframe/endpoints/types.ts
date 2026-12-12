import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'account.get': endpointSchemas['account.get'].input,
	'models.list': endpointSchemas['models.list'].input,
	'jobs.list': endpointSchemas['jobs.list'].input,
	'jobs.get': endpointSchemas['jobs.get'].input,
	'jobs.download': endpointSchemas['jobs.download'].input,
	'images.generate': endpointSchemas['images.generate'].input,
	'images.upscale': endpointSchemas['images.upscale'].input,
	'images.edit': endpointSchemas['images.edit'].input,
	'images.removeBackground': endpointSchemas['images.removeBackground'].input,
	'videos.generate': endpointSchemas['videos.generate'].input,
	'videos.edit': endpointSchemas['videos.edit'].input,
	'music.generate': endpointSchemas['music.generate'].input,
	'music.runSunoAction': endpointSchemas['music.runSunoAction'].input,
	'music.runUdioAction': endpointSchemas['music.runUdioAction'].input,
	'music.generateLyrics': endpointSchemas['music.generateLyrics'].input,
	'music.importAudio': endpointSchemas['music.importAudio'].input,
	'uploads.create': endpointSchemas['uploads.create'].input,
	'loras.train': endpointSchemas['loras.train'].input,
	'loras.list': endpointSchemas['loras.list'].input,
	'loras.get': endpointSchemas['loras.get'].input,
	'loras.delete': endpointSchemas['loras.delete'].input,
	'assets.create': endpointSchemas['assets.create'].input,
	'assets.get': endpointSchemas['assets.get'].input,
};
export const EndpointOutputSchemas = {
	'account.get': endpointSchemas['account.get'].output,
	'models.list': endpointSchemas['models.list'].output,
	'jobs.list': endpointSchemas['jobs.list'].output,
	'jobs.get': endpointSchemas['jobs.get'].output,
	'jobs.download': endpointSchemas['jobs.download'].output,
	'images.generate': endpointSchemas['images.generate'].output,
	'images.upscale': endpointSchemas['images.upscale'].output,
	'images.edit': endpointSchemas['images.edit'].output,
	'images.removeBackground': endpointSchemas['images.removeBackground'].output,
	'videos.generate': endpointSchemas['videos.generate'].output,
	'videos.edit': endpointSchemas['videos.edit'].output,
	'music.generate': endpointSchemas['music.generate'].output,
	'music.runSunoAction': endpointSchemas['music.runSunoAction'].output,
	'music.runUdioAction': endpointSchemas['music.runUdioAction'].output,
	'music.generateLyrics': endpointSchemas['music.generateLyrics'].output,
	'music.importAudio': endpointSchemas['music.importAudio'].output,
	'uploads.create': endpointSchemas['uploads.create'].output,
	'loras.train': endpointSchemas['loras.train'].output,
	'loras.list': endpointSchemas['loras.list'].output,
	'loras.get': endpointSchemas['loras.get'].output,
	'loras.delete': endpointSchemas['loras.delete'].output,
	'assets.create': endpointSchemas['assets.create'].output,
	'assets.get': endpointSchemas['assets.get'].output,
};
export type ApiframeOperationId = keyof typeof EndpointInputSchemas;
export type ApiframeEndpointInputs = {
	[K in ApiframeOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type ApiframeEndpointOutputs = {
	[K in ApiframeOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
