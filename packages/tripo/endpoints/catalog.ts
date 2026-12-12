// Generated with endpoints/operation-types.ts from Tripo's OpenAPI spec:
// one entry per operation in tripo-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { tripoSchemaEntry } from './openapi-schema';
import { createTripoOperation as op } from './operations';

export const tripoEndpointsNested = {
	account: {
		getBalance: op('account.getBalance'),
		listUsage: op('account.listUsage'),
		listUsageHistory: op('account.listUsageHistory'),
	},
	animations: {
		checkRig: op('animations.checkRig'),
		retarget: op('animations.retarget'),
		rig: op('animations.rig'),
	},
	files: {
		upload: op('files.upload'),
	},
	generation: {
		editMultiview: op('generation.editMultiview'),
		imageToImage: op('generation.imageToImage'),
		imageToModel: op('generation.imageToModel'),
		imageToMultiview: op('generation.imageToMultiview'),
		imageToSplat: op('generation.imageToSplat'),
		multiviewToModel: op('generation.multiviewToModel'),
		textToImage: op('generation.textToImage'),
		textToModel: op('generation.textToModel'),
	},
	mesh: {
		complete: op('mesh.complete'),
		decimate: op('mesh.decimate'),
		fixForPrint: op('mesh.fixForPrint'),
		segment: op('mesh.segment'),
		smartSegment: op('mesh.smartSegment'),
		unwrapUv: op('mesh.unwrapUv'),
	},
	models: {
		convert: op('models.convert'),
		import: op('models.import'),
		texture: op('models.texture'),
	},
	tasks: {
		get: op('tasks.get'),
		getMany: op('tasks.getMany'),
	},
} as const;

export const tripoEndpointSchemas = {
	'account.getBalance': tripoSchemaEntry('account.getBalance'),
	'account.listUsage': tripoSchemaEntry('account.listUsage'),
	'account.listUsageHistory': tripoSchemaEntry('account.listUsageHistory'),
	'animations.checkRig': tripoSchemaEntry('animations.checkRig'),
	'animations.retarget': tripoSchemaEntry('animations.retarget'),
	'animations.rig': tripoSchemaEntry('animations.rig'),
	'files.upload': tripoSchemaEntry('files.upload'),
	'generation.editMultiview': tripoSchemaEntry('generation.editMultiview'),
	'generation.imageToImage': tripoSchemaEntry('generation.imageToImage'),
	'generation.imageToModel': tripoSchemaEntry('generation.imageToModel'),
	'generation.imageToMultiview': tripoSchemaEntry(
		'generation.imageToMultiview',
	),
	'generation.imageToSplat': tripoSchemaEntry('generation.imageToSplat'),
	'generation.multiviewToModel': tripoSchemaEntry(
		'generation.multiviewToModel',
	),
	'generation.textToImage': tripoSchemaEntry('generation.textToImage'),
	'generation.textToModel': tripoSchemaEntry('generation.textToModel'),
	'mesh.complete': tripoSchemaEntry('mesh.complete'),
	'mesh.decimate': tripoSchemaEntry('mesh.decimate'),
	'mesh.fixForPrint': tripoSchemaEntry('mesh.fixForPrint'),
	'mesh.segment': tripoSchemaEntry('mesh.segment'),
	'mesh.smartSegment': tripoSchemaEntry('mesh.smartSegment'),
	'mesh.unwrapUv': tripoSchemaEntry('mesh.unwrapUv'),
	'models.convert': tripoSchemaEntry('models.convert'),
	'models.import': tripoSchemaEntry('models.import'),
	'models.texture': tripoSchemaEntry('models.texture'),
	'tasks.get': tripoSchemaEntry('tasks.get'),
	'tasks.getMany': tripoSchemaEntry('tasks.getMany'),
} satisfies RequiredPluginEndpointSchemas<typeof tripoEndpointsNested>;

export const tripoEndpointMeta = {
	'account.getBalance': {
		riskLevel: 'read',
		description: 'Read available and frozen credits and the USD equivalents.',
	},
	'account.listUsage': {
		riskLevel: 'read',
		description: 'Read recent task credit usage.',
	},
	'account.listUsageHistory': {
		riskLevel: 'read',
		description:
			'List successful billed tasks within a time window, with cursor pagination.',
	},
	'animations.checkRig': {
		riskLevel: 'destructive',
		description:
			'Check whether a model can be rigged and return the recommended rig type.',
	},
	'animations.retarget': {
		riskLevel: 'destructive',
		description:
			'Apply a preset animation to a rigged 3D model.The retargeting algorithm has been replaced in place with a faster, higher-quality version — there is no new version number and no request change is required. `bake_animation` has been removed upstream and never had any effect; it is still accepted but ignored.',
	},
	'animations.rig': {
		riskLevel: 'destructive',
		description:
			'Automatically add a skeleton rig to a 3D model. Run rig-check first to verify compatibility.',
	},
	'files.upload': {
		riskLevel: 'write',
		description: 'Upload an image or model and return its reusable file token.',
	},
	'generation.editMultiview': {
		riskLevel: 'destructive',
		description:
			'Edit existing multiview images. Apply consistent changes across all views.',
	},
	'generation.imageToImage': {
		riskLevel: 'destructive',
		description:
			'Generate or edit an image from reference images. Supports editing, style transfer, and multi-image fusion.',
	},
	'generation.imageToModel': {
		riskLevel: 'destructive',
		description:
			'Generate a 3D model from an image. The system infers geometry and texture from the input. See also P Series.',
	},
	'generation.imageToMultiview': {
		riskLevel: 'destructive',
		description:
			'Generate multiview images from a single image. Useful as preprocessing for multiview-to-model, or for turntable previews.',
	},
	'generation.imageToSplat': {
		riskLevel: 'destructive',
		description:
			'Generate a 3D Gaussian Splat (.splat) from a single image. Gaussian Splatting is a modern 3D representation well-suited for high-quality real-time rendering and photorealistic scene reconstruction. The output .splat file can be loaded by mainstream Gaussian Splat viewers and renderers. Choose this endpoint for real-time rendering or photorealistic capture; use Image to 3D Model when you need a mesh, textures, or an editable asset. Fixed cost: 30 credits per generation. Typical generation time is around 4 minutes.',
	},
	'generation.multiviewToModel': {
		riskLevel: 'destructive',
		description:
			'Generate a 3D model from multiview images. Multiple angles improve geometry accuracy and texture coverage. See also P Series.',
	},
	'generation.textToImage': {
		riskLevel: 'destructive',
		description:
			'Generate an image from a text prompt. Does not accept reference images — use image-to-image for that.',
	},
	'generation.textToModel': {
		riskLevel: 'destructive',
		description:
			'Generate a 3D model from a text prompt. Produces geometry, optional textures, and optional PBR material maps. See also P Series.',
	},
	'mesh.complete': {
		riskLevel: 'destructive',
		description: 'Complete segmented mesh parts and repair missing regions.',
	},
	'mesh.decimate': {
		riskLevel: 'destructive',
		description:
			'Reduce model polycount with three algorithm tiers. Use model=v3.0 for the newest retopology, which can also unwrap UVs in the same task (smart_uv); model=v2.0 (default) for smart highpoly-to-lowpoly retopology with clean topology preservation; or model=v1.0 for basic decimation.`smart_uv` does **not** produce a UV atlas preview. If you need that image, use Smart UV instead — it is a separate task type.',
	},
	'mesh.fixForPrint': {
		riskLevel: 'destructive',
		description:
			'Check whether a 3D model is printable (watertightness, non-manifold geometry, and ratio of walls thinner than 1 mm), and optionally repair the mesh geometry automatically (type: autofix_3d_printer).Pricing- **Check only (autofix_3d_printer omitted or false):** **Free** (no precharge, no billing transaction).',
	},
	'mesh.segment': {
		riskLevel: 'destructive',
		description:
			'Perform semantic segmentation on a 3D model and automatically split it into semantic parts using `v2.0-20260430` (default). Legacy `v1.0-20250506` was retired on December 1, 2026 and returns HTTP 400 (`code=2015`).',
	},
	'mesh.smartSegment': {
		riskLevel: 'destructive',
		description:
			'End-to-end smart segmentation pipeline. Submit via `task_id`, `file_token`, or URL. Supports `seg_type=image` and `seg_type=model` (GLB only). Differs from Mesh Segmentation: SmartSegment includes auto modeling; `/v3/mesh/segment` only segments an existing model.',
	},
	'mesh.unwrapUv': {
		riskLevel: 'destructive',
		description:
			"Re-unwrap a 3D model's UVs and remap the existing textures, rigging and animation onto the new layout. Besides the model, the result also carries a UV atlas preview image.",
	},
	'models.convert': {
		riskLevel: 'destructive',
		description:
			'Convert a 3D model to another format with optional mesh processing, texture baking, and export settings.',
	},
	'models.import': {
		riskLevel: 'destructive',
		description:
			'Import an external 3D model file into the Tripo platform for downstream processing.',
	},
	'models.texture': {
		riskLevel: 'destructive',
		description: 'Regenerate texture maps for an existing model.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Read one asynchronous task’s status, billing and any available assets.',
	},
	'tasks.getMany': {
		riskLevel: 'read',
		description: 'Read up to 100 asynchronous tasks and see any missing IDs.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof tripoEndpointsNested>;
