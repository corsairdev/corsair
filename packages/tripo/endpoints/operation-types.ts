// Generated from Tripo's OpenAPI spec (https://developers.tripo3d.ai/llms.txt,
// fetched 2026-12-12); tripo-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type TripoJsonValue =
	| null
	| boolean
	| number
	| string
	| TripoJsonValue[]
	| { [key: string]: TripoJsonValue | undefined };

type TripoStyleImage = { url: string } | { file_token: string };
type TripoTextureViewAsset =
	| string
	| TripoStyleImage
	| { object: { bucket: string; key: string } };
type TripoTextureView = {
	[K in 'front' | 'left' | 'back' | 'right']: Record<K, TripoTextureViewAsset>;
}['front' | 'left' | 'back' | 'right'];
type TripoTexturePrompt =
	| {
			text: string;
			style_image?: TripoStyleImage;
			image?: never;
			images?: never;
	  }
	| {
			image: string | TripoStyleImage;
			text?: never;
			style_image?: never;
			images?: never;
	  }
	| {
			images:
				| TripoTextureView[]
				| [string, string | null, string | null, string | null];
			text?: never;
			style_image?: never;
			image?: never;
	  };

export const TRIPO_OPERATION_IDS = [
	'account.getBalance',
	'account.listUsage',
	'account.listUsageHistory',
	'animations.checkRig',
	'animations.retarget',
	'animations.rig',
	'files.upload',
	'generation.editMultiview',
	'generation.imageToImage',
	'generation.imageToModel',
	'generation.imageToMultiview',
	'generation.imageToSplat',
	'generation.multiviewToModel',
	'generation.textToImage',
	'generation.textToModel',
	'mesh.complete',
	'mesh.decimate',
	'mesh.fixForPrint',
	'mesh.segment',
	'mesh.smartSegment',
	'mesh.unwrapUv',
	'models.convert',
	'models.import',
	'models.texture',
	'tasks.get',
	'tasks.getMany',
] as const;

export type TripoOperationId = (typeof TRIPO_OPERATION_IDS)[number];

export type TripoTask = {
	/** Unique task identifier. */
	task_id?: string | null;
	/** Task type (e.g., text_to_model, animate_rig, convert_model). */
	type?: string | null;
	/** Common task statuses. */
	status?: string | null;
	progress?: number | null;
	/** Optional code describing the task failure reason. It is distinct from the top-level request response code. */
	error_code?: number | null;
	/** Optional human-readable description of the task failure. */
	error_message?: string | null;
	output?: {
		model_url?: string | null;
		rendered_image_url?: string | null;
		image_url?: string | null;
		splat_url?: string | null;
		mask_url?: string | null;
		riggable?: boolean | null;
		rig_type?: string | null;
		normalize_scale?: number | null;
		normalize_translation?: Array<number> | null;
	} | null;
	/** Actual credits consumed by this task, with up to two decimal places. Use the returned value for the task's cost; see Billing for details. */
	credits_consumed?: number | null;
	/** USD cost of the completed task formatted to two decimal places (1 credit = $0.01, e.g. `"0.30"`; `"0.00"` for free tasks). */
	cost_amount?: string | null;
	/** ISO 4217 currency code: `"USD"`. */
	currency?: string | null;
	/** Present on completed file-producing tasks. `false` while output assets remain within the 7-day retention window; `true` after expiration (when `output` is omitted from the response). Omitted for non-file tasks (such as `animate_prerigcheck`) and unfinished or failed tasks. */
	files_expired?: boolean | null;
	/** ISO 8601 UTC timestamp when generated output files expire. Calculated as `(UTC creation date + 8 days)T00:00:00Z` for tasks created on or after `2026-12-01T00:00:00Z` (guaranteeing at least 7 full days of retention); tasks created before policy launch start counting from `2026-12-01T00:00:00Z`… */
	files_expire_at?: string | null;
	created_at?: string | null;
	/** ISO 8601 completion time. */
	completed_at?: string | null;
	/** A caller-defined task reference. */
	external_task_id?: string | null;
	/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
	metadata?: Record<string, string> | null;
};

export type TripoOperationInputs = {
	'account.getBalance': Record<string, never>;
	'account.listUsage': Record<string, never>;
	'account.listUsageHistory': {
		/** Window start, inclusive. RFC 3339 with a time zone offset, e.g. `2026-10-01T00:00:00Z` or `2026-10-01T08:00:00+08:00`. */
		start_time: string;
		/** Window end, exclusive. Same format as start_time; must be later than start_time and at most 31 days after it. */
		end_time: string;
		page_size?: number;
		/** next_cursor from the previous page. Keep start_time and end_time unchanged while paging; omit for the first page. */
		cursor?: string;
	};
	'animations.checkRig': {
		/** Model source. Accepts task_id, file_token, or URL. Accepts the following input types:**Choose exactly one** of the following — do not pass multiple types simultaneously. */
		input: string;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'animations.retarget': {
		/** The task_id of a rigged model: the rigging task itself, or a later task run on the rigged model (for example texture, smart UV or segmentation). Whether the model still carries a usable skeleton is checked when the task runs; if it does not, the task fails. */
		input: string;
		/** Single preset animation identifier.**Mutually exclusive with `animations` — provide only one.** */
		animation?: string;
		/** List of multiple preset animation identifiers, up to 5. Sending more than 5 returns an error.**Mutually exclusive with `animation` — provide only one.** */
		animations?: Array<string>;
		/** Output format. */
		out_format?: string;
		/** **Deprecated and ignored.** Accepted for backwards compatibility only; new integrations should not send it. */
		bake_animation?: boolean;
		/** Export with geometry included. */
		export_with_geometry?: boolean;
		/** Play animation in place without displacement. */
		animate_in_place?: boolean;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'animations.rig': {
		/** Model source. Accepts task_id, file_token, or URL. Accepts the following input types:**Choose exactly one** of the following — do not pass multiple types simultaneously. */
		input: string;
		/** Rigging model version. */
		model?: string;
		/** Rig type. Recommend calling `rig-check` first. */
		rig_type?: string;
		/** Rigging specification. Only takes effect when `rig_type` is `biped`. */
		spec?: string;
		/** Output format. */
		out_format?: string;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'files.upload': {
		file: FileInput;
	};
	'generation.editMultiview': {
		/** The task ID returned by a successful Image to Multiview task under the same authenticated client. Pass it verbatim and replace the example value below with a real returned `task_id`. */
		input: string;
		prompts: Array<{
			view: 'front' | 'left' | 'back' | 'right';
			prompt: string;
		}>;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'generation.imageToImage': {
		/** Image editing model. */
		model?: string;
		/** Primary reference image. Accepts a public URL, `file_token`, or `task_id`. When passing a `task_id`, the source task must be within the 7-day asset retention period (expired tasks return `400 / 2006`).**Choose exactly one** — do not pass multiple types simultaneously. */
		input?: string;
		/** Multiple reference images. Each item accepts a public URL or `file_token` (`task_id` is supported only in single-image `input`, not in `inputs`). */
		inputs?: Array<string>;
		/** Editing instruction. **Required when no template is specified.** */
		prompt?: string;
		/** Output image size. Accepts semantic keywords (e.g. 2K / 4K) or explicit WxH pixels (e.g. 2048x2048). Supported values vary by model — see tabs below. */
		size?: string;
		/** Rendering quality tier. Only `chat_image_2`, `chat_image_2.5_flare` and `chat_image_2.5_sunburst` accept this parameter; passing it with any other model returns an error. */
		quality?: string;
		/** Background handling. Only `chat_image_2.5_flare` and `chat_image_2.5_sunburst` support it — one of `auto`, `opaque` or `transparent`. */
		background?: string;
		/** Output aspect ratio. Default `1:1` when omitted (banana series only; filled by the gateway when both `size` and `aspect_ratio` are absent). */
		aspect_ratio?: string;
		/** Editing template. When set, `prompt` becomes optional. */
		template?: string;
		/** Output image format. */
		output_format?: string;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'generation.imageToModel': {
		/** Image source. The subject should be clearly visible with minimal occlusion. Accepts the following input types:**Choose exactly one** of the following — do not pass multiple types simultaneously. */
		input: string;
		/** AI model version. */
		model: string;
		/** Whether to automatically optimize the input image before generation. Used for AI completion and 3D quality enhancement. When enabled, the system will enhance low-resolution or low-quality images to improve 3D generation results. Default is false. */
		enable_image_autofix?: boolean;
		/** Texture alignment priority. */
		texture_alignment?: string;
		/** Model orientation. */
		orientation?: string;
		/** Maximum polycount for the output mesh. */
		face_limit?: number;
		/** Whether to generate texture maps for the model. Set to false to get a bare geometry without any textures. Default is true. */
		texture?: boolean;
		/** Enable PBR material maps (`base_color`, `metallic`, `roughness`, `normal`).When `pbr` is set to `true`, `texture` will be automatically forced to `true`. */
		pbr?: boolean;
		/** Random seed for texture generation. Using the same seed will produce identical textures. If not set, a random seed will be used each time. To get a model with different textures but the same geometry, keep model_seed unchanged and vary texture_seed. */
		texture_seed?: number;
		/** Texture quality level. */
		texture_quality?: string;
		/** Pins the texture model independently of the geometry `model`. */
		texture_version?: string;
		/** Removes baked-in lighting from the reference image before texturing. Set `false` to keep the original shading. Only the `v3.5-20260815` texture model reads this; older texture versions ignore it. When the texture version is omitted or is `v3.0-20250812` (both run as v3.5), the default is… */
		delight?: boolean;
		/** Geometry quality level. */
		geometry_quality?: string;
		/** Whether to automatically scale the generated model to real-world dimensions. When enabled, the model size will be in meters, suitable for AR/VR or game engine scenes. Default is false. */
		auto_size?: boolean;
		/** Whether to output a quad mesh (four-sided polygons) instead of triangles. If `face_limit` is not set, the default face count will be 10,000.Enabling `quad` will force the output format to `FBX`. */
		quad?: boolean;
		/** Whether to generate a low-poly model with hand-crafted, clean topology style. Best suited for simple, non-complex inputs. Complex models may occasionally fail. Default is false. */
		smart_low_poly?: boolean;
		/** Generate editable segmented parts.Not compatible with `texture`, `pbr`, `quad`, or `smart_low_poly`: */
		generate_parts?: boolean;
		/** Compression type. */
		compress?: string;
		/** Export orientation (forward axis). */
		export_orientation?: string;
		/** Random seed for geometry generation. Using the same seed with the same input will produce an identical 3D mesh. If not set, a random seed is used each time. */
		model_seed?: number;
		/** Controls UV unwrapping during generation. Set `false` for faster generation and smaller file size. UV unwrapping will be handled during texturing. */
		export_uv?: boolean;
		/** Upscales a low-resolution input before generation. Only `model=v3.5-20261108` accepts `true`; any other model returns `400 / 1004`. */
		upscale?: boolean;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'generation.imageToMultiview': {
		/** Source image for multiview generation. Accepts `task_id`, `file_token`, or URL:**Choose exactly one** — do not pass multiple types simultaneously. */
		input: string;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'generation.imageToSplat': {
		/** Source image for Gaussian Splat generation. Accepts `task_id`, `file_token`, or URL:**Choose exactly one** of the following — do not pass multiple types simultaneously. */
		input: string;
		/** Random seed for Gaussian Splat generation. Using the same seed with the same input produces an identical .splat result. If not set, a random seed is used each time. */
		model_seed?: number;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'generation.multiviewToModel': {
		/** **Three formats — use exactly one, do not mix.** */
		inputs: Array<Record<string, TripoJsonValue>> | Array<string>;
		/** AI model version. */
		model: string;
		/** Texture alignment priority. */
		texture_alignment?: string;
		/** Model orientation. */
		orientation?: string;
		/** Maximum polycount for the output mesh. */
		face_limit?: number;
		/** Whether to generate texture maps for the model. Set to false to get a bare geometry without any textures. Default is true. */
		texture?: boolean;
		/** Enable PBR material maps (`base_color`, `metallic`, `roughness`, `normal`).When `pbr` is set to `true`, `texture` will be automatically forced to `true`. */
		pbr?: boolean;
		/** Random seed for texture generation. Using the same seed will produce identical textures. If not set, a random seed will be used each time. To get a model with different textures but the same geometry, keep model_seed unchanged and vary texture_seed. */
		texture_seed?: number;
		/** Texture quality level. */
		texture_quality?: string;
		/** Pins the texture model independently of the geometry `model`. */
		texture_version?: string;
		/** Removes baked-in lighting from the reference image before texturing. Set `false` to keep the original shading. Only the `v3.5-20260815` texture model reads this; older texture versions ignore it. When the texture version is omitted or is `v3.0-20250812` (both run as v3.5), the default is… */
		delight?: boolean;
		/** Geometry quality level. */
		geometry_quality?: string;
		/** Whether to automatically scale the generated model to real-world dimensions. When enabled, the model size will be in meters, suitable for AR/VR or game engine scenes. Default is false. */
		auto_size?: boolean;
		/** Whether to output a quad mesh (four-sided polygons) instead of triangles. If `face_limit` is not set, the default face count will be 10,000.Enabling `quad` will force the output format to `FBX`. */
		quad?: boolean;
		/** Whether to generate a low-poly model with hand-crafted, clean topology style. Best suited for simple, non-complex inputs. Complex models may occasionally fail. Default is false. */
		smart_low_poly?: boolean;
		/** Generate editable segmented parts.Not compatible with `texture`, `pbr`, `quad`, or `smart_low_poly`: */
		generate_parts?: boolean;
		/** Compression type. */
		compress?: string;
		/** Export orientation (forward axis). */
		export_orientation?: string;
		/** Random seed for geometry generation. Using the same seed with the same input will produce an identical 3D mesh. If not set, a random seed is used each time. */
		model_seed?: number;
		/** Controls UV unwrapping during generation. Set `false` for faster generation and smaller file size. UV unwrapping will be handled during texturing. */
		export_uv?: boolean;
		/** Upscales a low-resolution input before generation. Only `model=v3.5-20261108` accepts `true`; any other model returns `400 / 1004`. */
		upscale?: boolean;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'generation.textToImage': {
		/** Image generation model. Available models: */
		model?: string;
		/** Text prompt for image generation. Supports Chinese and English. */
		prompt: string;
		/** Output image size. Accepts semantic keywords (e.g. 2K / 4K) or explicit WxH pixels (e.g. 2048x2048). Supported values vary by model — see tabs below. */
		size?: string;
		/** Rendering quality tier. Only `chat_image_2`, `chat_image_2.5_flare` and `chat_image_2.5_sunburst` accept this parameter; passing it with any other model returns an error. */
		quality?: string;
		/** Background handling. Only `chat_image_2.5_flare` and `chat_image_2.5_sunburst` support it — one of `auto`, `opaque` or `transparent`. */
		background?: string;
		/** Output aspect ratio. Default `1:1` when omitted (banana series only; filled by the gateway when both `size` and `aspect_ratio` are absent). */
		aspect_ratio?: string;
		/** Output image format. */
		output_format?: string;
		/** Add an AI-generated content watermark. Only effective for the seedream series; the banana series always embeds a non-removable invisible watermark, and the chat_image series has no watermark control. */
		watermark?: boolean;
		/** Generation template. */
		template?: string;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'generation.textToModel': {
		/** Text prompt, up to 1024 characters. Describe shape, material, style, and scale. */
		prompt: string;
		/** AI model version. */
		model: string;
		/** Negative prompt, up to 255 characters. Describe what you do NOT want in the generated model. For example: "blurry, low quality, broken mesh". */
		negative_prompt?: string;
		/** Random seed for geometry generation. Using the same seed with the same input will produce an identical 3D mesh. If not set, a random seed is used each time. */
		model_seed?: number;
		/** Random seed for the internal text-to-image stage. Controls the reference image generated from your text prompt before 3D conversion. If not set, a random seed is used each time. */
		image_seed?: number;
		/** Maximum polycount for the output mesh. */
		face_limit?: number;
		/** Whether to generate texture maps for the model. Set to false to get a bare geometry without any textures. Default is true. */
		texture?: boolean;
		/** Enable PBR material maps (`base_color`, `metallic`, `roughness`, `normal`).When `pbr` is set to `true`, `texture` will be automatically forced to `true`. */
		pbr?: boolean;
		/** Random seed for texture generation. Using the same seed will produce identical textures. If not set, a random seed will be used each time. To get a model with different textures but the same geometry, keep model_seed unchanged and vary texture_seed. */
		texture_seed?: number;
		/** Texture quality level. */
		texture_quality?: string;
		/** Pins the texture model independently of the geometry `model`. */
		texture_version?: string;
		/** Removes baked-in lighting from the reference image before texturing. Set `false` to keep the original shading. Only the `v3.5-20260815` texture model reads this; older texture versions ignore it. When the texture version is omitted or is `v3.0-20250812` (both run as v3.5), the default is… */
		delight?: boolean;
		/** Geometry quality level. */
		geometry_quality?: string;
		/** Whether to automatically scale the generated model to real-world dimensions. When enabled, the model size will be in meters, suitable for AR/VR or game engine scenes. Default is false. */
		auto_size?: boolean;
		/** Whether to output a quad mesh (four-sided polygons) instead of triangles. If `face_limit` is not set, the default face count will be 10,000.Enabling `quad` will force the output format to `FBX`. */
		quad?: boolean;
		/** Whether to generate a low-poly model with hand-crafted, clean topology style. Best suited for simple, non-complex inputs. Complex models may occasionally fail. Default is false. */
		smart_low_poly?: boolean;
		/** Generate editable segmented parts.Not compatible with `texture`, `pbr`, `quad`, or `smart_low_poly`: */
		generate_parts?: boolean;
		/** Compression type. */
		compress?: string;
		/** Export orientation (forward axis). */
		export_orientation?: string;
		/** Controls UV unwrapping during generation. Set `false` for faster generation and smaller file size. UV unwrapping will be handled during texturing. */
		export_uv?: boolean;
		/** Upscales a low-resolution input before generation. Only `model=v3.5-20261108` accepts `true`; any other model returns `400 / 1004`. */
		upscale?: boolean;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'mesh.complete': {
		/** The task_id returned by a `mesh/segment` task. */
		input: string;
		/** Completion model version. */
		model?: string;
		/** List of part names to complete, taken from the node names in the mesh/segment output (e.g. tripo_part_0). If omitted, all parts are completed. */
		part_names?: Array<string>;
		/** Completion mode. */
		completion_mode?: string;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'mesh.decimate': {
		/** Model source. Accepts task_id, file_token, or URL. Accepts the following input types:**Choose exactly one** of the following — do not pass multiple types simultaneously. */
		input: string;
		/** Retopology algorithm version. */
		model?: string;
		/** Target polycount. */
		face_limit?: number;
		/** Output a quad mesh. Supported by v3.0, v2.0 and v1.0. On v3.0 a quad mesh is billed at 40 credits instead of 35. */
		quad?: boolean;
		/** Unwrap UVs as part of retopology. **Only valid with `model=v3.0`** — passing it on v1.0 or v2.0 returns `400` with error code `1004` rather than being silently ignored. Does not change the price. */
		smart_uv?: boolean;
		/** - **Note:** v1.0 does not support this parameter. */
		bake?: boolean;
		/** - **Note:** v1.0 does not support this parameter. */
		part_names?: Array<string>;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'mesh.fixForPrint': {
		/** Model source, accepting one of three formats:**Choose one** of the following formats. When a `file_token` or `URL` is provided, the server synchronously imports the model before running print check/repair (no extra credit cost, though request latency increases). */
		input: string;
		/** Processing model version; only `default` is supported. Any other value returns `400 / 1004`. */
		model?: string;
		/** Whether to run automatic geometry repair. `false` runs printability check only (free). `true` runs geometry repair (precharges 10 credits, confirmed only if a repaired model file is produced; refunded in full otherwise). */
		autofix_3d_printer?: boolean;
		/** Target longest edge of the model in millimeters (mm). Used only to evaluate walls thinner than `1 mm` at scale; does **not** rescale the returned mesh. */
		max_size_3d_printer: number;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'mesh.segment': {
		/** Model source. Accepts task_id, file_token, or URL. Accepts the following input types:**Choose exactly one** of the following — do not pass multiple types simultaneously. */
		input: string;
		/** Segmentation model version. */
		model?: string;
		/** Segmentation granularity. */
		segmentation_granularity?: string;
		/** Whether to split by connected components. */
		split_by_connectivity?: boolean;
		/** Optional reference image for semantic analysis. Accepts `file_token` (from file upload), a public URL, or the `session_id` of a Conversational Segmentation Mask session that ended with `success` (the kept mask version is used; a session that did not end with `success` returns `400 / 2007`).When… */
		ref_image?: string;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'mesh.smartSegment': {
		/** Segmentation pipeline type. */
		seg_type: 'image' | 'model';
		/** Input source. Accepts the `task_id` of a successful task created with the same API key, a `file_token` (from File Upload or Presign Upload), or a public URL. When passing a `task_id`, the source task must be within the 7-day asset retention period.For `seg_type=model`, the file **must be GLB**. */
		input: string;
		/** Segmentation granularity. */
		granularity?: string;
		/** Optional hint text to help identify parts that should be segmented. */
		hint?: string;
		/** **Required when **`seg_type=model`. Column-major 4×4 transform matrix (16 floats). Identity example: `[1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]` */
		transform?: Array<number>;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'mesh.unwrapUv': {
		/** Model source. Accepts task_id, file_token, or URL. Accepts the following input types:**Choose exactly one** of the following — do not pass multiple types simultaneously. */
		input: string;
		/** Smart UV model version. Only `default` is supported. */
		model?: string;
		/** Bake the existing textures onto the new UV layout. Set to false to skip texture baking and return geometry with UVs only. */
		bake?: boolean;
		/** Exported model facing. One of `+x`, `-x`, `+y`, `-y`. */
		export_orientation?: string;
		/** Compression type. */
		compress?: string;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'models.convert': {
		/** Model source. Accepts task_id, file_token, or URL. Accepts the following input types:**Choose exactly one** of the following — do not pass multiple types simultaneously. */
		input: string;
		/** Target export format. */
		format: string;
		/** Whether to output a quad mesh (four-sided polygons) instead of triangles. If `face_limit` is not set, the default face count will be 10,000.Enabling `quad` will force the output format to `FBX`. */
		quad?: boolean;
		/** Force symmetry. Only valid when quad is true. */
		force_symmetry?: boolean;
		/** Maximum polycount for the output mesh. If omitted, the original face count is preserved. */
		face_limit?: number;
		/** Flatten the bottom of the model. */
		flatten_bottom?: boolean;
		/** Flattening depth threshold. */
		flatten_bottom_threshold?: number;
		/** Diffuse texture size in pixels. */
		texture_size?: number;
		/** Texture image format. */
		texture_format?: string;
		/** Bake advanced materials into base textures. */
		bake?: boolean;
		/** Pack all UVs into a unified layout. */
		pack_uv?: boolean;
		/** Include vertex colors. **Only valid for `OBJ` and `GLTF`.** */
		export_vertex_colors?: boolean;
		/** Move the pivot to the bottom center. */
		pivot_to_center_bottom?: boolean;
		/** How to scale the exported model. Must be sent together with `scale_value`, and cannot be combined with `scale_factor`. */
		scale_mode?: string;
		/** Value for `scale_mode`. With `factor` it is a multiplier; with `height` or `longest_side` it is the target size **in meters** (for 100 mm, send `0.1`). Must be a JSON number greater than 0; a numeric string such as `"0.2"` is rejected. */
		scale_value?: number;
		/** Legacy scale factor for the exported model, equivalent to `scale_mode` = `factor`. Cannot be combined with `scale_mode` / `scale_value`. Prefer `scale_mode` + `scale_value`, which also support a target height or longest side in meters. A value other than 1 is billed as Advanced Convert. */
		scale_factor?: number;
		/** Include skeleton and animation data. */
		with_animation?: boolean;
		/** In-place animation (no root displacement). */
		animate_in_place?: boolean;
		/** Names of parts to export, from mesh/segment data. */
		part_names?: Array<string>;
		/** Export orientation (forward axis). */
		export_orientation?: string;
		/** FBX compatibility preset. */
		fbx_preset?: string;
		/** How FBX textures are delivered. Only for `format=FBX`; other formats return `400`. */
		texture_packaging?: string;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'models.import': {
		/** Model file source. Accepts `file_token` (prefix `file_`, not subject to the 7-day asset retention period for generated task outputs) or a public URL. Passing a `task_id` is not supported and returns `400` (`code=1004`) — pass `task_id` directly to the target post-processing endpoint instead. */
		input: string;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'models.texture': {
		/** Model source. Accepts task_id, file_token, or URL. Accepts the following input types:**Choose exactly one** of the following — do not pass multiple types simultaneously. */
		input: string;
		/** Texture model version. */
		model?: string;
		/** Texture guidance input. Optional if the model was generated via Tripo.**`text` / `image` / `images` are mutually exclusive — use exactly one (`style_image` may accompany `text`).** */
		texture_prompt?: TripoTexturePrompt;
		/** Enable PBR material generation. */
		pbr?: boolean;
		/** Random seed for texture generation. Using the same seed will produce identical textures. If not set, a random seed will be used each time. To get a model with different textures but the same geometry, keep model_seed unchanged and vary texture_seed. */
		texture_seed?: number;
		/** Texture alignment priority. */
		texture_alignment?: string;
		/** Texture quality level. */
		texture_quality?: string;
		/** List of part names from a previous mesh segmentation task. If omitted, all parts are textured. */
		part_names?: Array<string>;
		/** Compression type. */
		compress?: string;
		/** Bake advanced material effects into base textures for broader compatibility. */
		bake?: boolean;
		/** Removes baked-in lighting from the reference image before texturing. Set `false` to keep the original shading. Only the `v3.5-20260815` texture model reads this; older texture versions ignore it. When the texture version is omitted or is `v3.0-20250812` (both run as v3.5), the default is… */
		delight?: boolean;
		/** A caller-defined task reference. */
		external_task_id?: string;
		/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
		metadata?: Record<string, string>;
	};
	'tasks.get': {
		task_id: string;
	};
	'tasks.getMany': {
		task_ids: Array<string>;
	};
};

export type TripoOperationOutputs = {
	'account.getBalance': {
		code?: number | null;
		data?: {
			/** Available credit balance. Decimal number with up to two decimal places (e.g. 10000.00). */
			balance?: number | null;
			/** Frozen credits reserved for in-progress tasks. Decimal number with up to two decimal places (e.g. 200.00). */
			frozen?: number | null;
			/** ISO 4217 currency code: `"USD"`. */
			currency?: string | null;
			/** Available balance in USD formatted to two decimal places (1 credit = $0.01, e.g. `"100.00"`). */
			balance_amount?: string | null;
			/** Frozen balance in USD formatted to two decimal places (e.g. `"2.00"`). */
			frozen_amount?: string | null;
		} | null;
	};
	'account.listUsage': {
		code?: number | null;
		data?: Array<{
			task_id?: string | null;
			type?: string | null;
			credits_consumed?: number | null;
			cost_amount?: string | null;
			currency?: string | null;
			created_at?: string | null;
			completed_at?: string | null;
			/** A caller-defined task reference. */
			external_task_id?: string | null;
			/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
			metadata?: Record<string, string> | null;
			status?: string | null;
			model_version?: string | null;
		}> | null;
	};
	'account.listUsageHistory': {
		code?: number | null;
		data?: {
			items?: Array<{
				task_id?: string | null;
				type?: string | null;
				credits_consumed?: number | null;
				cost_amount?: string | null;
				currency?: string | null;
				created_at?: string | null;
				completed_at?: string | null;
				/** A caller-defined task reference. */
				external_task_id?: string | null;
				/** Up to 16 tag values. Keys use lowercase letters, digits, and underscores. Keep personal information out of tags. */
				metadata?: Record<string, string> | null;
				status?: string | null;
				model_version?: string | null;
			}> | null;
			has_more?: boolean | null;
			next_cursor?: string | null;
		} | null;
	};
	'animations.checkRig':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'animations.retarget':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'animations.rig':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'files.upload':
		| {
				code?: number | null;
				data?: {
					file_token?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'generation.editMultiview':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'generation.imageToImage':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'generation.imageToModel':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'generation.imageToMultiview':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'generation.imageToSplat':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'generation.multiviewToModel':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'generation.textToImage':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'generation.textToModel':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'mesh.complete':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'mesh.decimate':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'mesh.fixForPrint':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'mesh.segment':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'mesh.smartSegment':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'mesh.unwrapUv':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'models.convert':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'models.import':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'models.texture':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.get': {
		code?: number | null;
		data?: TripoTask | null;
	};
	'tasks.getMany':
		| {
				code?: number | null;
				data?: {
					tasks?: Record<string, TripoTask> | null;
					missed?: Array<string> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
};
