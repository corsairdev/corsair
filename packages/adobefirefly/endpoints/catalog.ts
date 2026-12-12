// Generated with endpoints/operation-types.ts from AdobeFirefly's OpenAPI spec:
// one entry per operation in adobefirefly-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { adobefireflySchemaEntry } from './openapi-schema';
import { createAdobeFireflyOperation as op } from './operations';

export const adobefireflyEndpointsNested = {
	images: {
		adaptiveComposite: op('images.adaptiveComposite'),
		expand: op('images.expand'),
		fill: op('images.fill'),
		generate: op('images.generate'),
		generateComposite: op('images.generateComposite'),
		generateImage5: op('images.generateImage5'),
		generateSimilar: op('images.generateSimilar'),
		preciseComposite: op('images.preciseComposite'),
		upscale: op('images.upscale'),
	},
	jobs: {
		cancel: op('jobs.cancel'),
		get: op('jobs.get'),
	},
	models: {
		list: op('models.list'),
	},
	storage: {
		uploadImage: op('storage.uploadImage'),
	},
	videos: {
		generate: op('videos.generate'),
	},
} as const;

export const adobefireflyEndpointSchemas = {
	'images.adaptiveComposite': adobefireflySchemaEntry(
		'images.adaptiveComposite',
	),
	'images.expand': adobefireflySchemaEntry('images.expand'),
	'images.fill': adobefireflySchemaEntry('images.fill'),
	'images.generate': adobefireflySchemaEntry('images.generate'),
	'images.generateComposite': adobefireflySchemaEntry(
		'images.generateComposite',
	),
	'images.generateImage5': adobefireflySchemaEntry('images.generateImage5'),
	'images.generateSimilar': adobefireflySchemaEntry('images.generateSimilar'),
	'images.preciseComposite': adobefireflySchemaEntry('images.preciseComposite'),
	'images.upscale': adobefireflySchemaEntry('images.upscale'),
	'jobs.cancel': adobefireflySchemaEntry('jobs.cancel'),
	'jobs.get': adobefireflySchemaEntry('jobs.get'),
	'models.list': adobefireflySchemaEntry('models.list'),
	'storage.uploadImage': adobefireflySchemaEntry('storage.uploadImage'),
	'videos.generate': adobefireflySchemaEntry('videos.generate'),
} satisfies RequiredPluginEndpointSchemas<typeof adobefireflyEndpointsNested>;

export const adobefireflyEndpointMeta = {
	'images.adaptiveComposite': {
		riskLevel: 'destructive',
		description:
			'Start an asynchronous composition that adapts the layout and surroundings of the supplied references.',
	},
	'images.expand': {
		riskLevel: 'destructive',
		description:
			'Extend a source image beyond its current dimensions. Optional text prompts describe the new image content.',
	},
	'images.fill': {
		riskLevel: 'destructive',
		description:
			'Fill a selected part of an uploaded image using a mask and a text prompt.',
	},
	'images.generate': {
		riskLevel: 'destructive',
		description:
			'Start image generation from a prompt and optional style or structure references.',
	},
	'images.generateComposite': {
		riskLevel: 'destructive',
		description:
			'Frame a source image in a newly generated scene. Supply an image and optionally a mask or placement hints.',
	},
	'images.generateImage5': {
		riskLevel: 'destructive',
		description:
			'Start an Image 5 generation job from prompt and optional reference blobs. With reference blobs, omit aspect ratio or set it to auto.',
	},
	'images.generateSimilar': {
		riskLevel: 'destructive',
		description:
			'Start image generation using a previously uploaded reference image or an allowed presigned URL.',
	},
	'images.preciseComposite': {
		riskLevel: 'destructive',
		description:
			'Start an asynchronous composition that fixes the specified placements and image geometry.',
	},
	'images.upscale': {
		riskLevel: 'destructive',
		description:
			'Queue an image for the precise Firefly upscaler. Supply a storage upload ID or a valid presigned source.',
	},
	'jobs.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a running asynchronous job by ID or URN.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description:
			'Check an asynchronous job using its response ID or URN. Use download to retrieve one of its generated assets without exposing an access URL.',
	},
	'models.list': {
		riskLevel: 'read',
		description:
			'List the custom models available to the Adobe account. Use start and limit for pagination.',
	},
	'storage.uploadImage': {
		riskLevel: 'write',
		description:
			'Store a reference image or mask for subsequent Firefly jobs. Uploaded images expire after seven days.',
	},
	'videos.generate': {
		riskLevel: 'destructive',
		description:
			'Queue a five-second video using text and optional image references.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof adobefireflyEndpointsNested
>;
