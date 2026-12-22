// Contracts from https://docs.leonardo.ai/docs/getting-started
import { z } from 'zod';

const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine(
		(s) => s !== '.' && s !== '..' && !/[\\/\u0000-\u001f\u007f]/.test(s),
	);
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);

const imageReference = z.union([
	z.looseObject({
		type: z.enum(['GENERATED', 'UPLOADED', 'VARIATION']),
		id: z.string().min(1),
	}),
	z.looseObject({ type: z.literal('URL'), url: z.string().min(1) }),
	z.looseObject({
		type: z.literal('BASE64'),
		data: z.string().min(1).base64(),
	}),
]);
const file = z.strictObject({
	fileName: z.string().min(1),
	contentType: z.string().regex(/^image\/[a-z0-9.+-]+$/),
	contentBase64: z.string().min(4).max(32000000).base64(),
});

const mediaFile = file.extend({
	contentType: z.enum([
		'video/mp4',
		'video/quicktime',
		'audio/mpeg',
		'audio/wav',
		'audio/x-wav',
	]),
});

import { FileInputSchema, FileOutputSchema } from 'corsair/http';

const requiredParameters: Record<string, string[]> = {
	'motion_2.0': ['prompt'],
	'motion_2.0-fast': ['prompt'],
	'veo-3.1-generate-001': ['prompt', 'quantity'],
	'veo-3.1-fast-generate-001': ['prompt', 'quantity'],
	'veo-3.1-lite': ['prompt', 'quantity'],
	'flux-dev': ['prompt'],
	'flux-kontext-pro': ['prompt'],
	'flux-kontext-max': ['prompt'],
	'flux-schnell': ['prompt'],
	'flux-pro-2.0': ['prompt'],
	'phoenix-v0.9': ['prompt'],
	'phoenix-v1.0': ['prompt'],
	'kino-xl': ['prompt'],
	'anime-xl': ['prompt'],
	'portrait-perfect': ['prompt'],
	'stock-photography': ['prompt'],
	'illustrative-albedo': ['prompt'],
	'concept-art': ['prompt'],
	'lifelike-vision': ['prompt'],
	'graphic-design': ['prompt'],
	'lightning-xl': ['prompt'],
	'ideogram-v3.0': ['prompt'],
	'ideogram/ideogram-4.5': ['prompt'],
	'ideogram-v4.0': ['prompt'],
	'ideogram/p-image-ideogram': ['prompt'],
	'ideogram/ideogram-4.6': ['prompt'],
	'gemini-2.5-flash-image': ['prompt'],
	'nano-banana-2': ['prompt'],
	'google/nano-banana-2.1': ['prompt'],
	'google/gemini-nano-banana-3': ['prompt'],
	'nano-banana-2-lite': ['prompt'],
	'gemini-image-2': ['prompt'],
	'kling-2.5': ['prompt'],
	'kling-2.6': ['prompt'],
	'kling-2.5-turbo-standard': ['prompt', 'guidances'],
	'lucid-origin': ['prompt'],
	'lucid-realism': ['prompt'],
	'ltxv-2.3-pro': ['prompt', 'quantity', 'width', 'height'],
	'ltxv-2.3-fast': ['prompt', 'quantity', 'width', 'height'],
	'ltxv-2.3-reframe': ['guidances', 'duration', 'width', 'height'],
	'happy-horse': ['prompt', 'quantity'],
	'happy-horse-1.1': ['prompt', 'quantity'],
	'hailuo-2_3': ['prompt', 'quantity', 'width', 'height'],
	'hailuo-2_3-fast': ['prompt', 'quantity', 'guidances'],
	'hailuo-03': ['prompt', 'quantity'],
	'alibaba/wan-3.0': ['prompt'],
	'alibaba/happy-wan': ['prompt'],
	'wan-2.7': ['prompt'],
	'bfl/flux-3-video': ['prompt'],
	'bfl/flux-3-image': ['prompt'],
	'bfl/flux-3.1-image': ['prompt'],
	'bfl/flux-3.1-video': ['prompt', 'duration'],
	'wan-2.6': ['prompt'],
	'seedance-1.0-pro': ['prompt', 'quantity'],
	'seedance-1.0-pro-fast': ['prompt', 'quantity'],
	'seedance-2.0': ['prompt', 'quantity'],
	'seedance-2.0-fast': ['prompt', 'quantity'],
	'seedance-2.0-mini': ['prompt', 'quantity'],
	'bytedance/seedance-2.5': ['prompt', 'quantity'],
	'bytedance/seedance-2.5-flash': ['prompt', 'quantity'],
	'bytedance/seedance-2.6': ['prompt', 'quantity'],
	'bytedance/video-upscaler': ['guidances', 'duration'],
	'topaz/video-interpolate': ['guidances', 'duration'],
	'leonardo/lucid-motion': ['prompt'],
	'sync/lipsync-2.0': ['guidances', 'duration'],
	'bria/video-eraser': ['prompt', 'guidances'],
	'fal/mmaudio-2': ['guidances', 'prompt'],
	'topaz/video-upscale-precision': ['guidances', 'duration'],
	'grok-imagine-1.5': ['prompt', 'guidances'],
	'seedream-4.0': ['prompt'],
	'seedream-4.5': ['prompt'],
	'seedream-5.0-pro': ['prompt'],
	'bytedance/seedream-5.0-flash': ['prompt'],
	'bytedance/seedream-5.5': ['prompt'],
	'gpt-image-2': ['prompt'],
	'openai/gpt-image-2.5-flare': ['prompt'],
	'openai/gpt-image-2.5-sunburst': ['prompt'],
	'openai/gpt-image-2.6-flare': ['prompt'],
	'openai/gpt-image-2.6-sunburst': ['prompt'],
	'recraft/recraft-4.1': ['prompt'],
	'recraft-v4': ['prompt'],
	'recraft-v4-pro': ['prompt'],
	'krea-2-turbo': ['prompt'],
	'krea/krea-3': ['prompt'],
	'microsoft/mai-image-2.7': ['prompt'],
	'krea/krea-2': ['prompt'],
	'minimax/h3-image': ['prompt'],
	'canva/craft-1-fast': ['prompt'],
	'kling-video-o-1': ['prompt'],
	'kling-3.0': ['prompt'],
	'kling-3.0-turbo': ['prompt'],
	'kling-3.0-motion-control': ['guidances'],
	'google/gemini-omni-1.1-flash-preview': ['prompt'],
	'kling-video-o-3': ['prompt'],
	'kling-4.0': ['prompt'],
	'aurora-upscaler-creative': ['guidances', 'width', 'height'],
	'aurora-upscaler-precise': ['guidances', 'width', 'height'],
	'remove-bg': ['guidances'],
	'meta/sam-3-image': ['prompt', 'guidances'],
	'rodin-v2': ['guidances', 'quantity', 'output_format'],
	'music-v1': ['prompt'],
	'elevenlabs/music-v2.5': ['prompt'],
	'sound-effects-v2': ['prompt'],
	'elevenlabs/sound-effects-v3': ['prompt'],
	'dialogue-v3': ['prompt'],
	'elevenlabs/eleven-v4': ['prompt'],
	'seed-audio-1.0': ['prompt'],
	'bytedance/seed-audio-1.5': ['prompt'],
	'fal/lineart': ['guidances'],
	'veed/dubbing': ['guidances', 'duration', 'target_language'],
	'fal/ddcolor': ['guidances'],
	'fal/object-removal': ['prompt', 'guidances'],
	'fal/depth-map': ['guidances'],
	'meta/sam-3.1-video': ['prompt', 'guidances'],
	'veed/subtitles': ['guidances'],
	'bria/video-background-removal-3.0': ['guidances', 'duration'],
	'topaz/restore': ['guidances'],
	'bytedance/omnihuman-2.0': ['guidances'],
	'sync/lipsync-2.0-pro': ['guidances', 'duration'],
	'fal/ic-light-2': ['prompt', 'guidances'],
};

export const leonardoEndpointInputSchemas = {
	'models.listAvailable': z.strictObject({}),
	'generations.submit': z.strictObject({
		body: z
			.looseObject({
				public: z.boolean().nullish(),
				model: z.enum([
					'motion_2.0',
					'motion_2.0-fast',
					'veo-3.1-generate-001',
					'veo-3.1-fast-generate-001',
					'veo-3.1-lite',
					'flux-dev',
					'flux-kontext-pro',
					'flux-kontext-max',
					'flux-schnell',
					'flux-pro-2.0',
					'phoenix-v0.9',
					'phoenix-v1.0',
					'kino-xl',
					'anime-xl',
					'portrait-perfect',
					'stock-photography',
					'illustrative-albedo',
					'concept-art',
					'lifelike-vision',
					'graphic-design',
					'lightning-xl',
					'ideogram-v3.0',
					'ideogram/ideogram-4.5',
					'ideogram-v4.0',
					'ideogram/p-image-ideogram',
					'ideogram/ideogram-4.6',
					'gemini-2.5-flash-image',
					'nano-banana-2',
					'google/nano-banana-2.1',
					'google/gemini-nano-banana-3',
					'nano-banana-2-lite',
					'gemini-image-2',
					'kling-2.5',
					'kling-2.6',
					'kling-2.5-turbo-standard',
					'lucid-origin',
					'lucid-realism',
					'ltxv-2.3-pro',
					'ltxv-2.3-fast',
					'ltxv-2.3-reframe',
					'happy-horse',
					'happy-horse-1.1',
					'hailuo-2_3',
					'hailuo-2_3-fast',
					'hailuo-03',
					'alibaba/wan-3.0',
					'alibaba/happy-wan',
					'wan-2.7',
					'bfl/flux-3-video',
					'bfl/flux-3-image',
					'bfl/flux-3.1-image',
					'bfl/flux-3.1-video',
					'wan-2.6',
					'seedance-1.0-pro',
					'seedance-1.0-pro-fast',
					'seedance-2.0',
					'seedance-2.0-fast',
					'seedance-2.0-mini',
					'bytedance/seedance-2.5',
					'bytedance/seedance-2.5-flash',
					'bytedance/seedance-2.6',
					'bytedance/video-upscaler',
					'topaz/video-interpolate',
					'leonardo/lucid-motion',
					'sync/lipsync-2.0',
					'bria/video-eraser',
					'fal/mmaudio-2',
					'topaz/video-upscale-precision',
					'grok-imagine-1.5',
					'seedream-4.0',
					'seedream-4.5',
					'seedream-5.0-pro',
					'bytedance/seedream-5.0-flash',
					'bytedance/seedream-5.5',
					'gpt-image-2',
					'openai/gpt-image-2.5-flare',
					'openai/gpt-image-2.5-sunburst',
					'openai/gpt-image-2.6-flare',
					'openai/gpt-image-2.6-sunburst',
					'recraft/recraft-4.1',
					'recraft-v4',
					'recraft-v4-pro',
					'krea-2-turbo',
					'krea/krea-3',
					'microsoft/mai-image-2.7',
					'krea/krea-2',
					'minimax/h3-image',
					'canva/craft-1-fast',
					'kling-video-o-1',
					'kling-3.0',
					'kling-3.0-turbo',
					'kling-3.0-motion-control',
					'google/gemini-omni-1.1-flash-preview',
					'kling-video-o-3',
					'kling-4.0',
					'aurora-upscaler-creative',
					'aurora-upscaler-precise',
					'remove-bg',
					'meta/sam-3-image',
					'rodin-v2',
					'meshy/meshy-7',
					'tripo3d/tripo-h3.1',
					'tripo3d/tripo-h3.5',
					'music-v1',
					'elevenlabs/music-v2.5',
					'sound-effects-v2',
					'elevenlabs/sound-effects-v3',
					'dialogue-v3',
					'elevenlabs/eleven-v4',
					'seed-audio-1.0',
					'bytedance/seed-audio-1.5',
					'fal/lineart',
					'veed/dubbing',
					'fal/ddcolor',
					'fal/object-removal',
					'fal/depth-map',
					'meta/sam-3.1-video',
					'veed/subtitles',
					'bria/video-background-removal-3.0',
					'topaz/restore',
					'bytedance/omnihuman-2.0',
					'sync/lipsync-2.0-pro',
					'fal/ic-light-2',
				]),
				parameters: z.looseObject({
					width: z.number().nullish(),
					height: z.number().nullish(),
					mode: z.string().nullish(),
					seed: z.number().nullish(),
					prompt: z.string().nullish(),
					controls: z.array(z.unknown()).nullish(),
					elements: z.array(z.unknown()).nullish(),
					quantity: z.number().nullish(),
					guidances: z.record(z.string(), z.unknown()).nullish(),
					style_ids: z.array(z.unknown()).nullish(),
					prompt_enhance: z.string().nullish(),
					negative_prompt: z.string().nullish(),
					frame_interpolation: z.boolean().nullish(),
					start_frame: z.record(z.string(), z.unknown()).nullish(),
					audio: z.boolean().nullish(),
					duration: z.number().nullish(),
					end_frame: z.record(z.string(), z.unknown()).nullish(),
					motion_has_audio: z.boolean().nullish(),
					user_elements: z.array(z.unknown()).nullish(),
					platform_elements: z.array(z.unknown()).nullish(),
					tiling: z.boolean().nullish(),
					contrast: z.string().nullish(),
					transparency: z.boolean().nullish(),
					quality: z.string().nullish(),
					annotation: z.boolean().nullish(),
					complexity: z.string().nullish(),
					output_format: z.string().nullish(),
					search_grounding: z.string().nullish(),
					audio_setting: z.string().nullish(),
					resolution: z.string().nullish(),
					omni_edit: z.boolean().nullish(),
					format: z.string().nullish(),
					grounding: z.string().nullish(),
					fidelity: z.string().nullish(),
					bit_depth: z.number().nullish(),
					target_fps: z.number().nullish(),
					scale_ratio: z.number().nullish(),
					enhancement_tier: z.string().nullish(),
					enhancement_preset: z.string().nullish(),
					slowdown_factor: z.number().nullish(),
					upscale_factor: z.number().nullish(),
					colors: z.array(z.unknown()).nullish(),
					background_color: z.string().nullish(),
					thinking_mode: z.string().nullish(),
					character_orientation: z.string().nullish(),
					priority: z.number().nullish(),
					creativity: z.string().nullish(),
					upscale_mode: z.string().nullish(),
					roi: z.string().nullish(),
					crop: z.boolean().nullish(),
					size: z.string().nullish(),
					type: z.string().nullish(),
					scale: z.string().nullish(),
					bg_color: z.string().nullish(),
					channels: z.string().nullish(),
					position: z.string().nullish(),
					type_level: z.string().nullish(),
					crop_margin: z.string().nullish(),
					shadow_type: z.string().nullish(),
					shadow_opacity: z.number().nullish(),
					semitransparency: z.boolean().nullish(),
					ta_pose: z.boolean().nullish(),
					material: z.string().nullish(),
					mesh_mode: z.string().nullish(),
					bounding_box: z.array(z.unknown()).nullish(),
					use_original_alpha: z.boolean().nullish(),
					topology: z.string().nullish(),
					pose_mode: z.string().nullish(),
					enable_pbr: z.boolean().nullish(),
					symmetry_mode: z.string().nullish(),
					enable_rigging: z.boolean().nullish(),
					should_texture: z.boolean().nullish(),
					enable_animation: z.boolean().nullish(),
					target_polycount: z.number().nullish(),
					animation_action_id: z.number().nullish(),
					geometry_resolution: z.string().nullish(),
					rigging_height_meters: z.number().nullish(),
					orientation: z.string().nullish(),
					texture_quality: z.string().nullish(),
					texture_alignment: z.string().nullish(),
					upscale: z.boolean().nullish(),
					auto_size: z.boolean().nullish(),
					duration_minutes: z.number().nullish(),
					force_instrumental: z.boolean().nullish(),
					loop: z.boolean().nullish(),
					prompt_influence: z.number().nullish(),
					voice_id: z.string().nullish(),
					language_code: z.string().nullish(),
					pitch: z.number().nullish(),
					speed: z.number().nullish(),
					volume: z.number().nullish(),
					sample_rate: z.number().nullish(),
					source_language: z.string().nullish(),
					target_language: z.string().nullish(),
					subtitle_style: z.string().nullish(),
					translation_language: z.string().nullish(),
					restore_mode: z.string().nullish(),
					light_direction: z.string().nullish(),
				}),
			})
			.superRefine((request, ctx) => {
				for (const name of requiredParameters[request.model] ?? []) {
					if (request.parameters[name] == null)
						ctx.addIssue({
							code: 'custom',
							path: ['parameters', name],
							message: 'Required for this model',
						});
				}
			}),
	}),
	'generations.sync': z.strictObject({
		body: z.strictObject({
			model: z.enum(['remove-bg']),
			public: z.boolean().optional(),
			parameters: z.strictObject({
				roi: z.string().min(1).optional(),
				crop: z.boolean().optional(),
				size: z.enum(['auto', 'preview', 'full', '50MP']).optional(),
				type: z
					.enum([
						'auto',
						'person',
						'product',
						'car',
						'animal',
						'graphic',
						'transportation',
						'other',
					])
					.optional(),
				scale: z.string().min(1).optional(),
				format: z.enum(['png', 'jpg', 'webp']).optional(),
				bg_color: z.string().min(1).optional(),
				channels: z.enum(['rgba', 'alpha']).optional(),
				position: z.string().min(1).optional(),
				quantity: z.number().int().min(1).max(1).optional(),
				guidances: z.strictObject({
					image_reference: z
						.array(
							z.strictObject({
								image: imageReference,
								order: z.number().int().min(0).optional(),
							}),
						)
						.min(1),
					background_image_reference: z
						.array(z.strictObject({ image: imageReference }))
						.min(1)
						.optional(),
				}),
				type_level: z.enum(['none', '1', '2', 'latest']).optional(),
				crop_margin: z.string().min(1).optional(),
				shadow_type: z.enum(['none', 'drop', '3d', 'car']).optional(),
				shadow_opacity: z.number().int().min(0).max(100).optional(),
				semitransparency: z.boolean().optional(),
			}),
			ephemeral: z.boolean().optional(),
			base64: z.boolean().optional(),
		}),
	}),
	'blueprints.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'blueprints.listVersions': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'blueprintExecutions.run': z.strictObject({
		body: z.strictObject({
			blueprintVersionId: z.string().min(1),
			input: z.strictObject({
				nodeInputs: z.array(
					z.strictObject({
						nodeId: z.string().min(1),
						settingName: z.enum(['text', 'imageUrl', 'textVariables']),
						value: z.union([
							z.string().min(1),
							z.array(
								z.strictObject({ name: z.unknown(), value: z.unknown() }),
							),
						]),
					}),
				),
				public: z.boolean(),
				collectionIds: z.array(z.number().int()).optional(),
			}),
		}),
	}),
	'blueprintExecutions.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'blueprintExecutions.listGenerations': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		first: z.number().int().min(1).max(100).optional(),
		after: z.string().min(1).optional(),
		last: z.number().int().min(1).max(100).optional(),
		before: z.string().min(1).optional(),
	}),
	'datasets.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional().nullable(),
		}),
	}),
	'datasets.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'datasets.delete': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'elements.get': z.strictObject({
		id: z.union([z.number().int(), z.string().regex(/^\d+$/)]),
	}),
	'elements.delete': z.strictObject({
		id: z.union([z.number().int(), z.string().regex(/^\d+$/)]),
	}),
	'elements.getCustomElementsByUserId': z.strictObject({
		userId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'elements.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional().nullable(),
			datasetId: z.string().min(1),
			instance_prompt: z.string().min(1).optional().nullable(),
			lora_focus: z.string().min(1),
			train_text_encoder: z.boolean(),
			resolution: z.number().int().optional().nullable(),
			sd_version: z.enum([
				'SDXL_0_9',
				'SDXL_1_0',
				'LEONARDO_DIFFUSION_XL',
				'LEONARDO_LIGHTNING_XL',
				'VISION_XL',
				'KINO_XL',
				'ALBEDO_XL',
				'FLUX_DEV',
			]),
			num_train_epochs: z.number().int(),
			learning_rate: z.number(),
		}),
	}),
	'elements.list': z.strictObject({}),
	'generations.create': z.strictObject({
		body: z.strictObject({
			alchemy: z.boolean().optional().nullable(),
			contrastRatio: z.number().optional().nullable(),
			contrast: z.number().min(1).max(4.5).optional().nullable(),
			controlnets: z
				.array(
					z.strictObject({
						initImageId: z.string().min(1).optional(),
						initImageType: z.enum(['GENERATED', 'UPLOADED']).optional(),
						preprocessorId: z.number().optional(),
						weight: z.number().optional().nullable(),
						strengthType: z
							.enum(['Low', 'Mid', 'High', 'Ultra', 'Max'])
							.optional()
							.nullable(),
					}),
				)
				.optional()
				.nullable(),
			elements: z
				.array(
					z.strictObject({
						akUUID: z.string().min(1),
						weight: z.number().optional().nullable(),
					}),
				)
				.optional()
				.nullable(),
			userElements: z
				.array(
					z.strictObject({
						userLoraId: z.number().optional().nullable(),
						weight: z.number().optional().nullable(),
					}),
				)
				.optional()
				.nullable(),
			expandedDomain: z.boolean().optional().nullable(),
			fantasyAvatar: z.boolean().optional().nullable(),
			guidance_scale: z.number().optional().nullable(),
			height: z.number().int().optional().nullable(),
			highContrast: z.boolean().optional().nullable(),
			highResolution: z.boolean().optional().nullable(),
			imagePrompts: z.array(z.string().min(1)).optional().nullable(),
			imagePromptWeight: z.number().optional().nullable(),
			init_generation_image_id: z.string().min(1).optional().nullable(),
			init_image_id: z.string().min(1).optional().nullable(),
			init_strength: z.number().optional().nullable(),
			modelId: z.string().min(1).optional().nullable(),
			negative_prompt: z.string().min(1).optional().nullable(),
			num_images: z.number().int().optional().nullable(),
			num_inference_steps: z.number().int().optional().nullable(),
			photoReal: z.boolean().optional(),
			photoRealVersion: z.string().min(1).optional(),
			photoRealStrength: z.number().optional(),
			presetStyle: z
				.enum([
					'ANIME',
					'BOKEH',
					'CINEMATIC',
					'CINEMATIC_CLOSEUP',
					'CREATIVE',
					'DYNAMIC',
					'ENVIRONMENT',
					'FASHION',
					'FILM',
					'FOOD',
					'GENERAL',
					'HDR',
					'ILLUSTRATION',
					'LEONARDO',
					'LONG_EXPOSURE',
					'MACRO',
					'MINIMALISTIC',
					'MONOCHROME',
					'MOODY',
					'NONE',
					'NEUTRAL',
					'PHOTOGRAPHY',
					'PORTRAIT',
					'RAYTRACED',
					'RENDER_3D',
					'RETRO',
					'SKETCH_BW',
					'SKETCH_COLOR',
					'STOCK_PHOTO',
					'VIBRANT',
					'UNPROCESSED',
				])
				.optional(),
			prompt: z.string().min(1),
			promptMagic: z.boolean().optional(),
			promptMagicStrength: z.number().optional(),
			promptMagicVersion: z.string().min(1).optional(),
			public: z.boolean().optional().nullable(),
			scheduler: z
				.enum([
					'KLMS',
					'EULER_ANCESTRAL_DISCRETE',
					'EULER_DISCRETE',
					'DDIM',
					'DPM_SOLVER',
					'PNDM',
					'LEONARDO',
				])
				.optional(),
			sd_version: z
				.enum([
					'v1_5',
					'v2',
					'v3',
					'SDXL_0_8',
					'SDXL_0_9',
					'SDXL_1_0',
					'SDXL_LIGHTNING',
					'PHOENIX',
					'FLUX',
					'FLUX_DEV',
					'KINO_2_0',
				])
				.optional(),
			seed: z.number().int().optional(),
			tiling: z.boolean().optional().nullable(),
			transparency: z
				.enum(['disabled', 'foreground_only'])
				.optional()
				.nullable(),
			ultra: z.boolean().optional().nullable(),
			unzoom: z.boolean().optional().nullable(),
			unzoomAmount: z.number().optional().nullable(),
			upscaleRatio: z.number().optional().nullable(),
			width: z.number().int().optional().nullable(),
			controlNet: z.boolean().optional().nullable(),
			controlNetType: z.enum(['POSE', 'CANNY', 'DEPTH']).optional(),
			weighting: z.number().optional().nullable(),
			canvasRequest: z.boolean().optional().nullable(),
			canvasRequestType: z
				.enum(['INPAINT', 'OUTPAINT', 'SKETCH2IMG', 'IMG2IMG'])
				.optional(),
			canvasInitId: z.string().min(1).optional().nullable(),
			canvasMaskId: z.string().min(1).optional().nullable(),
			enhancePrompt: z.boolean().optional().nullable(),
			enhancePromptInstruction: z.string().min(1).optional().nullable(),
		}),
	}),
	'generations.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		downloadIndex: z.number().int().nonnegative().optional(),
	}),
	'generations.delete': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'generations.getByUserId': z.strictObject({
		offset: z.number().int().optional(),
		limit: z.number().int().optional(),
		userId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'initImage.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'initImage.delete': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'media.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'media.delete': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'generationsImageToVideo.create': z.strictObject({
		body: z.strictObject({
			prompt: z.string().min(1),
			imageId: z.string().min(1),
			imageType: z.enum(['GENERATED', 'UPLOADED']),
			endFrameImage: z
				.strictObject({
					id: z.string().min(1),
					type: z.enum(['GENERATED', 'UPLOADED']),
				})
				.optional()
				.nullable(),
			resolution: z
				.enum(['RESOLUTION_480', 'RESOLUTION_720', 'RESOLUTION_1080'])
				.optional()
				.nullable(),
			model: z
				.enum([
					'MOTION2',
					'VEO3',
					'MOTION2FAST',
					'VEO3FAST',
					'KLING2_1',
					'KLING2_5',
				])
				.optional()
				.nullable(),
			frameInterpolation: z.boolean().optional().nullable(),
			isPublic: z.boolean().optional(),
			seed: z.number().int().optional().nullable(),
			negativePrompt: z.string().min(1).optional().nullable(),
			promptEnhance: z.boolean().optional().nullable(),
			duration: z.number().int().optional().nullable(),
			promptEnhanceInstruction: z.string().min(1).optional().nullable(),
			styleIds: z.array(z.string().min(1)).optional().nullable(),
			elements: z
				.array(
					z.strictObject({
						akUUID: z.string().min(1),
						weight: z.number().optional().nullable(),
					}),
				)
				.optional()
				.nullable(),
			height: z.number().int().optional().nullable(),
			width: z.number().int().optional().nullable(),
		}),
	}),
	'generationsTextToVideo.create': z.strictObject({
		body: z.strictObject({
			prompt: z.string().min(1),
			resolution: z
				.enum(['RESOLUTION_480', 'RESOLUTION_720', 'RESOLUTION_1080'])
				.optional()
				.nullable(),
			model: z
				.enum([
					'MOTION2',
					'VEO3',
					'MOTION2FAST',
					'VEO3FAST',
					'KLING2_1',
					'KLING2_5',
				])
				.optional()
				.nullable(),
			frameInterpolation: z.boolean().optional().nullable(),
			isPublic: z.boolean().optional(),
			seed: z.number().int().optional().nullable(),
			negativePrompt: z.string().min(1).optional().nullable(),
			promptEnhance: z.boolean().optional().nullable(),
			promptEnhanceInstruction: z.string().min(1).optional().nullable(),
			styleIds: z.array(z.string().min(1)).optional().nullable(),
			height: z.number().int().optional().nullable(),
			width: z.number().int().optional().nullable(),
			duration: z.number().int().optional().nullable(),
			elements: z
				.array(
					z.strictObject({
						akUUID: z.string().min(1),
						weight: z.number().optional().nullable(),
					}),
				)
				.optional()
				.nullable(),
		}),
	}),
	'models.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional().nullable(),
			datasetId: z.string().min(1),
			instance_prompt: z.string().min(1),
			modelType: z
				.enum([
					'GENERAL',
					'BUILDINGS',
					'CHARACTERS',
					'ENVIRONMENTS',
					'FASHION',
					'ILLUSTRATIONS',
					'GAME_ITEMS',
					'GRAPHICAL_ELEMENTS',
					'PHOTOGRAPHY',
					'PIXEL_ART',
					'PRODUCT_DESIGN',
					'TEXTURES',
					'UI_ELEMENTS',
					'VECTOR',
				])
				.optional(),
			nsfw: z.boolean().optional().nullable(),
			resolution: z.number().int().optional().nullable(),
			sd_version: z.enum(['v1_5', 'v2']).optional().nullable(),
			strength: z.enum(['VERY_LOW', 'LOW', 'MEDIUM', 'HIGH']).optional(),
		}),
	}),
	'models.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'models.delete': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'models.getCustomModelsByUserId': z.strictObject({
		userId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'models.listPlatform': z.strictObject({}),
	'prompt.randomize': z.strictObject({}),
	'prompt.improve': z.strictObject({
		body: z.strictObject({
			prompt: z.string().min(1),
			promptInstructions: z.string().min(1).optional().nullable(),
			isVideo: z.boolean().optional().nullable(),
		}),
	}),
	'variations.upscale': z.strictObject({
		body: z.strictObject({ id: z.string().min(1) }),
	}),
	'variations.removeBackground': z.strictObject({
		body: z.strictObject({
			id: z.string().min(1),
			isVariation: z.boolean().optional(),
		}),
	}),
	'variations.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'motionVariations.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'uploads.prepareDatasetImage': z.strictObject({
		datasetId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ extension: z.string().min(1) }),
		file: z.union([file, FileInputSchema]).optional(),
	}),
	'uploads.addGeneratedImageToDataset': z.strictObject({
		datasetId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ generatedImageId: z.string().min(1) }),
	}),
	'uploads.prepareInitImage': z.strictObject({
		body: z.strictObject({ extension: z.string().min(1) }),
		file: z.union([file, FileInputSchema]).optional(),
	}),
	'uploads.prepareCanvasInitImage': z.strictObject({
		body: z.strictObject({
			initExtension: z.string().min(1),
			maskExtension: z.string().min(1),
		}),
	}),
	'uploads.prepareMedia': z
		.strictObject({
			body: z.strictObject({
				extension: z.enum(['mp3', 'mp4', 'mov', 'wav']),
				originalFilename: z.string().min(1).optional().nullable(),
				teamId: z.string().min(1).optional().nullable(),
			}),
			file: z.union([mediaFile, FileInputSchema]).optional(),
		})
		.refine(
			(v) =>
				!['mp3', 'wav'].includes(v.body.extension) ||
				Boolean(v.body.originalFilename),
			'Audio needs an original file name',
		),
	'variations.refine': z.strictObject({
		body: z.strictObject({
			imageDataUrl: FileInputSchema,
			prompt: z.string().min(1),
			guidance: z.number().optional().nullable(),
			strength: z.number().optional().nullable(),
			requestTimestamp: z.string().min(1).optional(),
			style: z
				.enum([
					'ANIME',
					'CINEMATIC',
					'DIGITAL_ART',
					'DYNAMIC',
					'ENVIRONMENT',
					'FANTASY_ART',
					'ILLUSTRATION',
					'PHOTOGRAPHY',
					'RENDER_3D',
					'RAYTRACED',
					'SKETCH_BW',
					'SKETCH_COLOR',
					'VIBRANT',
					'NONE',
				])
				.optional(),
			steps: z.number().int().optional().nullable(),
			width: z.number().int().optional().nullable(),
			height: z.number().int().optional().nullable(),
			seed: z.number().int().optional(),
		}),
	}),
	'variations.upscaleAlchemy': z.strictObject({
		body: z.strictObject({
			imageDataUrl: FileInputSchema,
			prompt: z.string().min(1),
			guidance: z.number().optional().nullable(),
			strength: z.number().optional().nullable(),
			requestTimestamp: z.string().min(1).optional(),
			style: z
				.enum([
					'ANIME',
					'CINEMATIC',
					'DIGITAL_ART',
					'DYNAMIC',
					'ENVIRONMENT',
					'FANTASY_ART',
					'ILLUSTRATION',
					'PHOTOGRAPHY',
					'RENDER_3D',
					'RAYTRACED',
					'SKETCH_BW',
					'SKETCH_COLOR',
					'VIBRANT',
					'NONE',
				])
				.optional(),
			steps: z.number().int().optional().nullable(),
			width: z.number().int().optional().nullable(),
			height: z.number().int().optional().nullable(),
			seed: z.number().int().optional(),
			refineCreative: z.boolean().optional().nullable(),
			refineStrength: z.number().optional().nullable(),
		}),
	}),
	'variations.generateLcm': z.strictObject({
		body: z.strictObject({
			imageDataUrl: FileInputSchema,
			prompt: z.string().min(1),
			guidance: z.number().optional().nullable(),
			strength: z.number().optional().nullable(),
			requestTimestamp: z.string().min(1).optional(),
			style: z
				.enum([
					'ANIME',
					'CINEMATIC',
					'DIGITAL_ART',
					'DYNAMIC',
					'ENVIRONMENT',
					'FANTASY_ART',
					'ILLUSTRATION',
					'PHOTOGRAPHY',
					'RENDER_3D',
					'RAYTRACED',
					'SKETCH_BW',
					'SKETCH_COLOR',
					'VIBRANT',
					'NONE',
				])
				.optional(),
			steps: z.number().int().optional().nullable(),
			width: z.number().int().optional().nullable(),
			height: z.number().int().optional().nullable(),
			seed: z.number().int().optional(),
		}),
	}),
	'variations.unzoom': z.strictObject({
		body: z.strictObject({
			id: pathId,
			isVariation: z.boolean().optional().nullable(),
		}),
	}),
	'variations.upscaleUniversal': z
		.strictObject({
			body: z.strictObject({
				creativityStrength: z.number().int().optional().nullable(),
				detailContrast: z.number().int().optional().nullable(),
				generatedImageId: z.string().min(1).optional().nullable(),
				initImageId: z.string().min(1).optional().nullable(),
				prompt: z.string().min(1).optional().nullable(),
				similarity: z.number().int().optional().nullable(),
				ultraUpscaleStyle: z.enum(['ARTISTIC', 'REALISTIC']).optional(),
				upscaleMultiplier: z.number().optional().nullable(),
				upscalerStyle: z
					.enum([
						'GENERAL',
						'CINEMATIC',
						'2D ART & ILLUSTRATION',
						'CG ART & GAME ASSETS',
					])
					.optional(),
				variationId: z.string().min(1).optional().nullable(),
			}),
		})
		.refine(
			(v) =>
				Boolean(
					v.body.generatedImageId || v.body.initImageId || v.body.variationId,
				),
			'Provide a source image',
		),
	'account.get': z.strictObject({}),
	'pricing.calculate': z.strictObject({
		body: z.strictObject({
			service: z
				.enum([
					'IMAGE_GENERATION',
					'FANTASY_AVATAR_GENERATION',
					'MOTION_SVD_GENERATION',
					'MOTION_VIDEO_GENERATION',
					'VEO3_MOTION_VIDEO_GENERATION',
					'LCM_GENERATION',
					'MODEL_TRAINING',
					'TEXTURE_GENERATION',
					'UNIVERSAL_UPSCALER',
					'UNIVERSAL_UPSCALER_ULTRA',
				])
				.optional(),
			serviceParams: z
				.strictObject({
					IMAGE_GENERATION: z
						.strictObject({
							imageHeight: z.number().int().optional(),
							imageWidth: z.number().int().optional(),
							numImages: z.number().int().optional(),
							inferenceSteps: z.number().int().optional(),
							promptMagic: z.boolean().optional(),
							promptMagicStrength: z.number().optional(),
							promptMagicVersion: z.string().min(1).optional(),
							alchemyMode: z.boolean().optional(),
							photoRealMode: z.boolean().optional().nullable(),
							photoRealStrength: z.number().optional(),
							photoRealVersion: z.string().min(1).optional(),
							highResolution: z.boolean().optional(),
							loraCount: z.number().int().optional().nullable(),
							isModelCustom: z.boolean().optional().nullable(),
							controlnetsCost: z.number().int().optional().nullable(),
							isPhoenix: z.boolean().optional().nullable(),
							isSDXL: z.boolean().optional().nullable(),
							isSDXLLightning: z.boolean().optional().nullable(),
							isUltra: z.boolean().optional().nullable(),
							isFluxSchnell: z.boolean().optional().nullable(),
							isFluxDev: z.boolean().optional().nullable(),
							isFluxKontext: z.boolean().optional().nullable(),
						})
						.optional()
						.nullable(),
					FANTASY_AVATAR_GENERATION: z
						.strictObject({
							imageHeight: z.number().int().optional(),
							imageWidth: z.number().int().optional(),
							numImages: z.number().int().optional(),
						})
						.optional()
						.nullable(),
					MOTION_SVD_GENERATION: z
						.record(z.string(), z.unknown())
						.optional()
						.nullable(),
					MOTION_VIDEO_GENERATION: z
						.strictObject({ resolution: z.string().min(1).optional() })
						.optional()
						.nullable(),
					VEO3_MOTION_VIDEO_GENERATION: z
						.strictObject({ resolution: z.enum(['RESOLUTION_720']).optional() })
						.optional()
						.nullable(),
					LCM_GENERATION: z
						.strictObject({
							height: z.number().int().optional().nullable(),
							width: z.number().int().optional().nullable(),
							instantRefine: z.boolean().optional().nullable(),
							refine: z.boolean().optional().nullable(),
						})
						.optional()
						.nullable(),
					MODEL_TRAINING: z
						.strictObject({
							resolution: z.number().int().optional(),
							sd_version: z.enum(['FLUX_DEV']).optional().nullable(),
							datasetImageCount: z.number().int().optional().nullable(),
						})
						.optional()
						.nullable(),
					TEXTURE_GENERATION: z
						.strictObject({ preview: z.boolean().optional() })
						.optional()
						.nullable(),
					UNIVERSAL_UPSCALER: z
						.strictObject({ megapixel: z.number().int().optional() })
						.optional()
						.nullable(),
					UNIVERSAL_UPSCALER_ULTRA: z
						.strictObject({
							inputWidth: z.number().int().optional(),
							inputHeight: z.number().int().optional(),
							upscaleMultiplier: z.number().optional(),
						})
						.optional()
						.nullable(),
				})
				.optional(),
		}),
	}),
	'blueprints.list': z.strictObject({}),
};
export const leonardoEndpointOutputSchemas = {
	'models.listAvailable': z.union([
		z.looseObject({
			productionApiAvailableModels: z.array(
				z.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					parameters: z.record(z.string(), z.unknown()).nullish(),
				}),
			),
		}),
		z.strictObject({}),
	]),
	'generations.submit': z.looseObject({
		generationId: z.string(),
		apiCreditCost: numeric.nullish(),
	}),
	'generations.sync': z.looseObject({
		id: z.string(),
		cost: z
			.looseObject({ amount: z.string(), unit: z.string() })
			.optional()
			.nullable(),
		results: z
			.array(
				z.looseObject({
					contentType: z.string().nullish(),
					file: FileOutputSchema.optional(),
				}),
			)
			.nullish(),
		blockedCount: numeric.nullish(),
	}),
	'blueprints.get': z.union([
		z.looseObject({
			blueprint: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		z.array(z.looseObject({ message: z.string() })),
	]),
	'blueprints.listVersions': z.union([
		z.union([
			z.looseObject({
				blueprintVersions: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
			}),
			z.array(z.looseObject({ message: z.string() })),
		]),
		z.strictObject({}),
	]),
	'blueprintExecutions.run': z.union([
		z.looseObject({ executeBlueprint: z.looseObject({ akUUID: z.string() }) }),
		z.array(z.looseObject({ message: z.string() })),
	]),
	'blueprintExecutions.get': z.union([
		z.looseObject({
			blueprintExecution: z
				.looseObject({
					akUUID: z.string().nullish(),
					status: z.string(),
					inputs: z.array(
						z.looseObject({
							nodeId: z.string(),
							settingName: z.string(),
							value: z.union([z.string(), z.array(z.unknown())]),
						}),
					),
					public: z.boolean().nullish(),
					createdAt: z.string(),
				})
				.optional()
				.nullable(),
		}),
		z.array(z.looseObject({ message: z.string() })),
	]),
	'blueprintExecutions.listGenerations': z.union([
		z.looseObject({
			blueprintExecutionGenerations: z.looseObject({
				pageInfo: z.looseObject({
					hasNextPage: z.boolean().optional().nullable(),
					hasPreviousPage: z.boolean().optional().nullable(),
					startCursor: z.string().optional().nullable(),
					endCursor: z.string().optional().nullable(),
				}),
				edges: z.array(
					z.looseObject({
						cursor: z.string(),
						node: z.looseObject({
							akUUID: z.string().nullish(),
							status: z.string(),
							generationId: z.string(),
						}),
					}),
				),
			}),
		}),
		z.strictObject({}),
	]),
	'datasets.create': z.looseObject({
		insert_datasets_one: z
			.looseObject({ id: z.string().optional().nullable() })
			.nullable(),
	}),
	'datasets.get': z.looseObject({
		datasets_by_pk: z
			.looseObject({
				createdAt: z.string().optional().nullable(),
				dataset_images: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				description: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				name: z.string().optional().nullable(),
				updatedAt: z.string().optional().nullable(),
			})
			.nullable(),
	}),
	'datasets.delete': z.looseObject({
		delete_datasets_by_pk: z
			.looseObject({ id: z.string().optional().nullable() })
			.nullable(),
	}),
	'elements.get': z.looseObject({
		user_loras_by_pk: z
			.looseObject({
				createdAt: z.string().optional().nullable(),
				description: z.string().optional().nullable(),
				id: numeric.optional().nullable(),
				instancePrompt: z.string().optional().nullable(),
				resolution: numeric.optional().nullable(),
				learningRate: numeric.optional().nullable(),
				trainingEpoch: numeric.optional().nullable(),
				name: z.string().optional().nullable(),
				trainTextEncoder: z.boolean().optional().nullable(),
				baseModel: z.string().optional().nullable(),
				status: z.string().optional().nullable(),
				focus: z.string().optional().nullable(),
				updatedAt: z.string().optional().nullable(),
			})
			.nullable(),
	}),
	'elements.delete': z.looseObject({
		delete_user_loras_by_pk: z
			.looseObject({ id: numeric.optional().nullable() })
			.nullable(),
	}),
	'elements.getCustomElementsByUserId': z.looseObject({
		user_loras: z
			.array(
				z.looseObject({
					createdAt: z.string().optional().nullable(),
					description: z.string().optional().nullable(),
					id: numeric.optional().nullable(),
					instancePrompt: z.string().optional().nullable(),
					resolution: numeric.optional().nullable(),
					learningRate: numeric.optional().nullable(),
					trainingEpoch: numeric.optional().nullable(),
					name: z.string().optional().nullable(),
					trainTextEncoder: z.boolean().optional().nullable(),
					baseModel: z.string().optional().nullable(),
					status: z.string().optional().nullable(),
					focus: z.string().optional().nullable(),
					updatedAt: z.string().optional().nullable(),
				}),
			)
			.nullable(),
	}),
	'elements.create': z.looseObject({
		sdTrainingJob: z
			.looseObject({
				userLoraId: numeric.optional().nullable(),
				apiCreditCost: numeric.optional().nullable(),
				cost: z
					.looseObject({
						amount: z.string().optional().nullable(),
						unit: z.string().optional().nullable(),
					})
					.optional()
					.nullable(),
			})
			.nullable(),
	}),
	'elements.list': z.union([
		z.looseObject({
			loras: z.array(
				z.looseObject({
					akUUID: z.string().optional().nullable(),
					baseModel: z.string().optional().nullable(),
					creatorName: z.string().optional().nullable(),
					description: z.string().optional().nullable(),
					name: z.string().optional().nullable(),
					urlImage: z.string().optional().nullable(),
					weightDefault: numeric.optional().nullable(),
					weightMax: numeric.optional().nullable(),
					weightMin: numeric.optional().nullable(),
				}),
			),
		}),
		z.strictObject({}),
	]),
	'generations.create': z.looseObject({
		sdGenerationJob: z
			.looseObject({
				generationId: z.string().optional().nullable(),
				apiCreditCost: numeric.optional().nullable(),
				cost: z
					.looseObject({
						amount: z.string().optional().nullable(),
						unit: z.string().optional().nullable(),
					})
					.optional()
					.nullable(),
			})
			.nullable(),
	}),
	'generations.get': z
		.looseObject({
			generations_by_pk: z
				.looseObject({
					createdAt: z.string().optional().nullable(),
					generated_images: z
						.array(z.record(z.string(), z.unknown()))
						.optional()
						.nullable(),
					generation_elements: z
						.array(z.record(z.string(), z.unknown()))
						.optional()
						.nullable(),
					guidanceScale: numeric.optional().nullable(),
					id: z.string().optional().nullable(),
					imageHeight: numeric.optional().nullable(),
					imageWidth: numeric.optional().nullable(),
					inferenceSteps: numeric.optional().nullable(),
					initStrength: numeric.optional().nullable(),
					modelId: z.string().optional().nullable(),
					negativePrompt: z.string().optional().nullable(),
					photoReal: z.boolean().optional().nullable(),
					photoRealStrength: numeric.optional().nullable(),
					presetStyle: z.string().optional().nullable(),
					prompt: z.string().optional().nullable(),
					promptMagic: z.boolean().optional().nullable(),
					promptMagicStrength: numeric.optional().nullable(),
					promptMagicVersion: z.string().optional().nullable(),
					public: z.boolean().optional().nullable(),
					scheduler: z.string().optional().nullable(),
					sdVersion: z.string().optional().nullable(),
					seed: numeric.optional().nullable(),
					status: z.string().optional().nullable(),
					ultra: z.boolean().optional().nullable(),
				})
				.nullable(),
		})
		.extend({ download: FileOutputSchema.optional() }),
	'generations.delete': z.looseObject({
		delete_generations_by_pk: z
			.looseObject({ id: z.string().optional().nullable() })
			.nullable(),
	}),
	'generations.getByUserId': z.looseObject({
		generations: z.array(
			z.looseObject({
				createdAt: z.string().optional().nullable(),
				generated_images: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				generation_elements: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				guidanceScale: numeric.optional().nullable(),
				id: z.string().optional().nullable(),
				imageHeight: numeric.optional().nullable(),
				imageWidth: numeric.optional().nullable(),
				inferenceSteps: numeric.optional().nullable(),
				initStrength: numeric.optional().nullable(),
				modelId: z.string().optional().nullable(),
				negativePrompt: z.string().optional().nullable(),
				photoReal: z.boolean().optional().nullable(),
				photoRealStrength: numeric.optional().nullable(),
				presetStyle: z.string().optional().nullable(),
				prompt: z.string().optional().nullable(),
				promptMagic: z.boolean().optional().nullable(),
				promptMagicStrength: numeric.optional().nullable(),
				promptMagicVersion: z.string().optional().nullable(),
				public: z.boolean().optional().nullable(),
				scheduler: z.string().optional().nullable(),
				sdVersion: z.string().optional().nullable(),
				seed: numeric.optional().nullable(),
				status: z.string().optional().nullable(),
				ultra: z.boolean().optional().nullable(),
			}),
		),
	}),
	'initImage.get': z.looseObject({
		init_images_by_pk: z
			.looseObject({
				createdAt: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				url: z.string().optional().nullable(),
			})
			.nullable(),
	}),
	'initImage.delete': z.looseObject({
		delete_init_images_by_pk: z
			.looseObject({ id: z.string().optional().nullable() })
			.nullable(),
	}),
	'media.get': z.looseObject({
		uploaded_media_by_pk: z
			.looseObject({
				id: z.string().optional().nullable(),
				createdAt: z.string().optional().nullable(),
				url: z.string().optional().nullable(),
				thumbnailUrl: z.string().optional().nullable(),
				status: z.string().optional().nullable(),
				statusReason: z.string().optional().nullable(),
				mediaType: z.string().optional().nullable(),
				duration: numeric.optional().nullable(),
				width: numeric.optional().nullable(),
				height: numeric.optional().nullable(),
				video_fps: numeric.optional().nullable(),
			})
			.nullable(),
	}),
	'media.delete': z.looseObject({
		delete_uploaded_media_by_pk: z
			.looseObject({ id: z.string().optional().nullable() })
			.nullable(),
	}),
	'generationsImageToVideo.create': z.looseObject({
		motionVideoGenerationJob: z
			.looseObject({
				generationId: z.string().optional().nullable(),
				apiCreditCost: numeric.optional().nullable(),
				cost: z
					.looseObject({
						amount: z.string().optional().nullable(),
						unit: z.string().optional().nullable(),
					})
					.optional()
					.nullable(),
			})
			.nullable(),
	}),
	'generationsTextToVideo.create': z.looseObject({
		motionVideoGenerationJob: z
			.looseObject({
				generationId: z.string().optional().nullable(),
				apiCreditCost: numeric.optional().nullable(),
				cost: z
					.looseObject({
						amount: z.string().optional().nullable(),
						unit: z.string().optional().nullable(),
					})
					.optional()
					.nullable(),
			})
			.nullable(),
	}),
	'models.create': z.looseObject({
		sdTrainingJob: z
			.looseObject({
				customModelId: z.string().optional().nullable(),
				apiCreditCost: numeric.optional().nullable(),
				cost: z
					.looseObject({
						amount: z.string().optional().nullable(),
						unit: z.string().optional().nullable(),
					})
					.optional()
					.nullable(),
			})
			.nullable(),
	}),
	'models.get': z.looseObject({
		custom_models_by_pk: z
			.looseObject({
				createdAt: z.string().optional().nullable(),
				description: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				instancePrompt: z.string().optional().nullable(),
				modelHeight: numeric.optional().nullable(),
				modelWidth: numeric.optional().nullable(),
				name: z.string().optional().nullable(),
				public: z.boolean().optional().nullable(),
				sdVersion: z.string().optional().nullable(),
				status: z.string().optional().nullable(),
				type: z.string().optional().nullable(),
				updatedAt: z.string().optional().nullable(),
			})
			.nullable(),
	}),
	'models.delete': z.looseObject({
		delete_custom_models_by_pk: z
			.looseObject({ id: z.string().optional().nullable() })
			.nullable(),
	}),
	'models.getCustomModelsByUserId': z.looseObject({
		custom_models: z
			.array(
				z.looseObject({
					createdAt: z.string().optional().nullable(),
					description: z.string().optional().nullable(),
					id: z.string().optional().nullable(),
					instancePrompt: z.string().optional().nullable(),
					modelHeight: numeric.optional().nullable(),
					modelWidth: numeric.optional().nullable(),
					name: z.string().optional().nullable(),
					public: z.boolean().optional().nullable(),
					sdVersion: z.string().optional().nullable(),
					status: z.string().optional().nullable(),
					type: z.string().optional().nullable(),
					updatedAt: z.string().optional().nullable(),
				}),
			)
			.nullable(),
	}),
	'models.listPlatform': z.union([
		z.looseObject({
			custom_models: z.array(
				z.looseObject({
					description: z.string().optional().nullable(),
					featured: z.boolean().optional().nullable(),
					generated_image: z
						.record(z.string(), z.unknown())
						.optional()
						.nullable(),
					id: z.string().optional().nullable(),
					name: z.string().optional().nullable(),
					nsfw: z.boolean().optional().nullable(),
				}),
			),
		}),
		z.strictObject({}),
	]),
	'prompt.randomize': z.looseObject({
		promptGeneration: z.looseObject({
			prompt: z.string().optional().nullable(),
			apiCreditCost: numeric.optional().nullable(),
			cost: z
				.looseObject({
					amount: z.string().optional().nullable(),
					unit: z.string().optional().nullable(),
				})
				.optional()
				.nullable(),
		}),
	}),
	'prompt.improve': z.looseObject({
		promptGeneration: z.looseObject({
			prompt: z.string().optional().nullable(),
			apiCreditCost: numeric.optional().nullable(),
			cost: z
				.looseObject({
					amount: z.string().optional().nullable(),
					unit: z.string().optional().nullable(),
				})
				.optional()
				.nullable(),
		}),
	}),
	'variations.upscale': z.union([
		z.looseObject({
			sdUpscaleJob: z
				.looseObject({
					id: z.string().optional().nullable(),
					apiCreditCost: numeric.optional().nullable(),
					cost: z
						.looseObject({
							amount: z.string().optional().nullable(),
							unit: z.string().optional().nullable(),
						})
						.optional()
						.nullable(),
				})
				.nullable(),
		}),
		z.looseObject({
			sdUpscalerjob: z
				.looseObject({
					id: z.string().optional().nullable(),
					apiCreditCost: numeric.optional().nullable(),
					cost: z
						.looseObject({
							amount: z.string().optional().nullable(),
							unit: z.string().optional().nullable(),
						})
						.optional()
						.nullable(),
				})
				.nullable(),
		}),
	]),
	'variations.removeBackground': z.looseObject({
		sdNobgJob: z.looseObject({
			id: z.string().optional().nullable(),
			apiCreditCost: numeric.optional().nullable(),
			cost: z
				.looseObject({
					amount: z.string().optional().nullable(),
					unit: z.string().optional().nullable(),
				})
				.optional()
				.nullable(),
		}),
	}),
	'variations.get': z.looseObject({
		generated_image_variation_generic: z.array(
			z.looseObject({
				createdAt: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				status: z.string().optional().nullable(),
				transformType: z.string().optional().nullable(),
				url: z.string().optional().nullable(),
			}),
		),
	}),
	'motionVariations.get': z.looseObject({
		generated_image_variation_motion: z.array(
			z.looseObject({
				createdAt: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				status: z.string().optional().nullable(),
				motionTransformType: z.string().optional().nullable(),
				resolution: z.string().optional().nullable(),
				url: z.string().optional().nullable(),
			}),
		),
	}),
	'uploads.prepareDatasetImage': z.looseObject({
		uploadDatasetImage: z
			.looseObject({
				fields: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				key: z.string().optional().nullable(),
				url: z.string().optional().nullable(),
			})
			.nullable(),
	}),
	'uploads.addGeneratedImageToDataset': z.looseObject({
		uploadDatasetImageFromGen: z
			.looseObject({ id: z.string().optional().nullable() })
			.nullable(),
	}),
	'uploads.prepareInitImage': z.looseObject({
		uploadInitImage: z
			.looseObject({
				fields: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				key: z.string().optional().nullable(),
				url: z.string().optional().nullable(),
			})
			.nullable(),
	}),
	'uploads.prepareCanvasInitImage': z.looseObject({
		uploadCanvasInitImage: z
			.looseObject({
				initImageId: z.string().optional().nullable(),
				initFields: z.string().optional().nullable(),
				initKey: z.string().optional().nullable(),
				initUrl: z.string().optional().nullable(),
				maskImageId: z.string().optional().nullable(),
				maskFields: z.string().optional().nullable(),
				maskKey: z.string().optional().nullable(),
				maskUrl: z.string().optional().nullable(),
			})
			.nullable(),
	}),
	'uploads.prepareMedia': z.looseObject({
		uploadMedia: z
			.looseObject({
				uploadId: z.string().optional().nullable(),
				url: z.string().optional().nullable(),
				fields: z.string().optional().nullable(),
			})
			.nullable(),
	}),
	'variations.refine': z.looseObject({
		lcmGenerationJob: z
			.looseObject({
				files: z.array(FileOutputSchema).nullish(),
				requestTimestamp: z.string().optional().nullable(),
				apiCreditCost: numeric.optional().nullable(),
				cost: z
					.looseObject({
						amount: z.string().optional().nullable(),
						unit: z.string().optional().nullable(),
					})
					.optional()
					.nullable(),
			})
			.nullable(),
	}),
	'variations.upscaleAlchemy': z.looseObject({
		lcmGenerationJob: z
			.looseObject({
				files: z.array(FileOutputSchema).nullish(),
				generationId: z.array(z.string()).optional().nullable(),
				variationId: z.array(z.string()).optional().nullable(),
				generatedImageId: z.string().optional().nullable(),
				requestTimestamp: z.string().optional().nullable(),
				apiCreditCost: numeric.optional().nullable(),
				cost: z
					.looseObject({
						amount: z.string().optional().nullable(),
						unit: z.string().optional().nullable(),
					})
					.optional()
					.nullable(),
			})
			.nullable(),
	}),
	'variations.generateLcm': z.looseObject({
		lcmGenerationJob: z
			.looseObject({
				files: z.array(FileOutputSchema).nullish(),
				requestTimestamp: z.string().optional().nullable(),
				apiCreditCost: numeric.optional().nullable(),
				cost: z
					.looseObject({
						amount: z.string().optional().nullable(),
						unit: z.string().optional().nullable(),
					})
					.optional()
					.nullable(),
			})
			.nullable(),
	}),
	'variations.unzoom': z.looseObject({
		sdUnzoomJob: z
			.looseObject({
				id: z.string().optional().nullable(),
				apiCreditCost: numeric.optional().nullable(),
				cost: z
					.looseObject({
						amount: z.string().optional().nullable(),
						unit: z.string().optional().nullable(),
					})
					.optional()
					.nullable(),
			})
			.nullable(),
	}),
	'variations.upscaleUniversal': z.looseObject({
		universalUpscaler: z.looseObject({
			id: z.string().optional().nullable(),
			apiCreditCost: numeric.optional().nullable(),
			cost: z
				.looseObject({
					amount: z.string().optional().nullable(),
					unit: z.string().optional().nullable(),
				})
				.optional()
				.nullable(),
		}),
	}),
	'account.get': z.looseObject({
		user_details: z.array(
			z.looseObject({
				user: z.record(z.string(), z.unknown()).optional().nullable(),
				tokenRenewalDate: z.string().optional().nullable(),
				paidTokens: numeric.optional().nullable(),
				subscriptionTokens: numeric.optional().nullable(),
				subscriptionGptTokens: numeric.optional().nullable(),
				subscriptionModelTokens: numeric.optional().nullable(),
				apiConcurrencySlots: numeric.optional().nullable(),
				apiPaidTokens: numeric.optional().nullable(),
				apiSubscriptionTokens: numeric.optional().nullable(),
				apiPlanTokenRenewalDate: z.string().optional().nullable(),
			}),
		),
	}),
	'pricing.calculate': z.looseObject({
		calculateProductionApiServiceCost: z
			.looseObject({ cost: numeric.optional().nullable() })
			.nullable(),
	}),
	'blueprints.list': z.union([
		z.union([
			z.looseObject({
				blueprints: z.looseObject({
					edges: z
						.array(z.record(z.string(), z.unknown()))
						.optional()
						.nullable(),
					totalCount: numeric.optional().nullable(),
					pageInfo: z
						.looseObject({
							hasNextPage: z.boolean().optional().nullable(),
							hasPreviousPage: z.boolean().optional().nullable(),
							startCursor: z.string().optional().nullable(),
							endCursor: z.string().optional().nullable(),
						})
						.optional()
						.nullable(),
				}),
			}),
			z.array(z.looseObject({ message: z.string() })),
		]),
		z.strictObject({}),
	]),
};
