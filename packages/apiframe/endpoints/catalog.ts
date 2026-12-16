// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'account.get': define(
		'GET',
		'/me',
		{},
		z.looseObject({
			user: z.unknown().optional(),
			team: z.unknown().optional(),
			apiKey: z.unknown().optional(),
		}),
		{},
	),
	'models.list': define(
		'GET',
		'/models',
		{ modality: z.enum(['image', 'video', 'music']).optional() },
		z.looseObject({
			models: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						label: z.string().nullish(),
						modality: z.string().nullish(),
						description: z.string().nullish(),
						pricingMode: z.string().nullish(),
						costMin: z.number().nullish(),
						costMax: z.number().nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['modality'] },
	),
	'jobs.list': define(
		'GET',
		'/jobs',
		{
			status: z
				.enum(['QUEUED', 'PROCESSING', 'COMPLETED', 'FAILED', 'CANCELLED'])
				.optional(),
			model: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
			scope: z.enum(['user', 'team']).optional(),
			search: z.uuid().optional(),
			include_models: z.enum(['true', 'false']).optional(),
		},
		z.looseObject({
			jobs: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						status: z.string().nullish(),
						model: z.string().nullish(),
						progress: z.unknown().nullish(),
						result: z.unknown().nullish(),
						error: z.unknown().nullish(),
						creditCost: z.unknown().nullish(),
						webhookStatus: z.unknown().nullish(),
						createdAt: z.string().nullish(),
						completedAt: z.unknown().nullish(),
						expired: z.boolean().nullish(),
					}),
				)
				.nullish(),
			nextCursor: z.union([z.string(), z.null()]).nullish(),
			hasMore: z.boolean().nullish(),
			models: z.array(z.string()).nullish(),
		}),
		{
			query: [
				'status',
				'model',
				'limit',
				'cursor',
				'scope',
				'search',
				'include_models',
			],
		},
	),
	'jobs.download': define(
		'GET',
		'/jobs/{id}',
		{
			id: z.uuid(),
			resultPath: z
				.array(z.union([z.string().min(1), z.int().nonnegative()]))
				.min(1)
				.max(8),
		},
		FileOutputSchema,
		{ download: true },
	),
	'jobs.get': define(
		'GET',
		'/jobs/{id}',
		{ id: z.uuid() },
		z.looseObject({
			id: z.string().nullish(),
			status: z.string().nullish(),
			model: z.string().nullish(),
			progress: z.union([z.number(), z.null()]).nullish(),
			input: z.union([z.record(z.string(), z.unknown()), z.null()]).nullish(),
			result: z.unknown().nullish(),
			error: z.union([z.string(), z.null()]).nullish(),
			creditCost: z.union([z.number(), z.null()]).nullish(),
			webhookStatus: z.union([z.string(), z.null()]).nullish(),
			createdAt: z.string().nullish(),
			completedAt: z.union([z.string(), z.null()]).nullish(),
			expired: z.boolean().nullish(),
		}),
		{},
	),
	'images.generate': define(
		'POST',
		'/images/generate',
		{
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.union([
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['nano-banana']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					nanoBananaParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							output_format: z.enum(['jpg', 'png', 'webp']).optional(),
							image_input: z.array(z.string()).max(14).optional(),
							resolution: z.enum(['512px', '1K', '2K', '4K']).optional(),
							google_search: z.boolean().optional(),
							image_search: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['nano-banana-pro']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					nanoBananaParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							output_format: z.enum(['jpg', 'png', 'webp']).optional(),
							image_input: z.array(z.string()).max(14).optional(),
							resolution: z.enum(['512px', '1K', '2K', '4K']).optional(),
							google_search: z.boolean().optional(),
							image_search: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['nano-banana-2']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					nanoBananaParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							output_format: z.enum(['jpg', 'png', 'webp']).optional(),
							image_input: z.array(z.string()).max(14).optional(),
							resolution: z.enum(['512px', '1K', '2K', '4K']).optional(),
							google_search: z.boolean().optional(),
							image_search: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['nano-banana-2-lite']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					nanoBananaParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							output_format: z.enum(['jpg', 'png', 'webp']).optional(),
							image_input: z.array(z.string()).max(14).optional(),
							resolution: z.enum(['512px', '1K', '2K', '4K']).optional(),
							google_search: z.boolean().optional(),
							image_search: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['flux-1.1-pro']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					fluxParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							output_format: z.enum(['jpg', 'png', 'webp']).optional(),
							output_quality: z.int().min(0).max(100).optional(),
							seed: z.int().optional(),
							width: z.int().min(256).max(2048).optional(),
							height: z.int().min(256).max(2048).optional(),
							image_prompt: z.string().optional(),
							image_prompt_strength: z.number().min(0).max(1).optional(),
							raw: z.boolean().optional(),
							input_images: z.array(z.string()).max(10).optional(),
							resolution: z.string().optional(),
							steps: z.int().min(1).max(50).optional(),
							guidance: z.number().min(1.5).max(10).optional(),
							go_fast: z.boolean().optional(),
							prompt_upsampling: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['flux-1.1-pro-ultra']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					fluxParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							output_format: z.enum(['jpg', 'png', 'webp']).optional(),
							output_quality: z.int().min(0).max(100).optional(),
							seed: z.int().optional(),
							width: z.int().min(256).max(2048).optional(),
							height: z.int().min(256).max(2048).optional(),
							image_prompt: z.string().optional(),
							image_prompt_strength: z.number().min(0).max(1).optional(),
							raw: z.boolean().optional(),
							input_images: z.array(z.string()).max(10).optional(),
							resolution: z.string().optional(),
							steps: z.int().min(1).max(50).optional(),
							guidance: z.number().min(1.5).max(10).optional(),
							go_fast: z.boolean().optional(),
							prompt_upsampling: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['flux-2-pro']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					fluxParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							output_format: z.enum(['jpg', 'png', 'webp']).optional(),
							output_quality: z.int().min(0).max(100).optional(),
							seed: z.int().optional(),
							width: z.int().min(256).max(2048).optional(),
							height: z.int().min(256).max(2048).optional(),
							image_prompt: z.string().optional(),
							image_prompt_strength: z.number().min(0).max(1).optional(),
							raw: z.boolean().optional(),
							input_images: z.array(z.string()).max(10).optional(),
							steps: z.int().min(1).max(50).optional(),
							guidance: z.number().min(1.5).max(10).optional(),
							go_fast: z.boolean().optional(),
							prompt_upsampling: z.boolean().optional(),
							resolution: z
								.enum(['0.5MP', '1MP', '2MP', '4MP', 'match_input_image'])
								.optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['flux-2-dev']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					fluxParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							output_format: z.enum(['jpg', 'png', 'webp']).optional(),
							output_quality: z.int().min(0).max(100).optional(),
							seed: z.int().optional(),
							image_prompt: z.string().optional(),
							image_prompt_strength: z.number().min(0).max(1).optional(),
							raw: z.boolean().optional(),
							input_images: z.array(z.string()).max(10).optional(),
							steps: z.int().min(1).max(50).optional(),
							guidance: z.number().min(1.5).max(10).optional(),
							go_fast: z.boolean().optional(),
							prompt_upsampling: z.boolean().optional(),
							width: z.int().min(256).max(1440).optional(),
							height: z.int().min(256).max(1440).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['flux-2-flex']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					fluxParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							output_format: z.enum(['jpg', 'png', 'webp']).optional(),
							output_quality: z.int().min(0).max(100).optional(),
							seed: z.int().optional(),
							width: z.int().min(256).max(2048).optional(),
							height: z.int().min(256).max(2048).optional(),
							image_prompt: z.string().optional(),
							image_prompt_strength: z.number().min(0).max(1).optional(),
							raw: z.boolean().optional(),
							input_images: z.array(z.string()).max(10).optional(),
							steps: z.int().min(1).max(50).optional(),
							guidance: z.number().min(1.5).max(10).optional(),
							go_fast: z.boolean().optional(),
							prompt_upsampling: z.boolean().optional(),
							resolution: z
								.enum(['0.5MP', '1MP', '2MP', '4MP', 'match_input_image'])
								.optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['flux-2-max']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					fluxParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							output_format: z.enum(['jpg', 'png', 'webp']).optional(),
							output_quality: z.int().min(0).max(100).optional(),
							seed: z.int().optional(),
							width: z.int().min(256).max(2048).optional(),
							height: z.int().min(256).max(2048).optional(),
							image_prompt: z.string().optional(),
							image_prompt_strength: z.number().min(0).max(1).optional(),
							raw: z.boolean().optional(),
							input_images: z.array(z.string()).max(10).optional(),
							steps: z.int().min(1).max(50).optional(),
							guidance: z.number().min(1.5).max(10).optional(),
							go_fast: z.boolean().optional(),
							prompt_upsampling: z.boolean().optional(),
							resolution: z
								.enum(['0.5MP', '1MP', '2MP', '4MP', 'match_input_image'])
								.optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['seedream-3']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					seedreamParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							seed: z.int().optional(),
							size: z.string().optional(),
							width: z.int().min(512).max(4096).optional(),
							height: z.int().min(512).max(4096).optional(),
							guidance_scale: z.number().min(1).max(10).optional(),
							resolution: z.string().optional(),
							use_pre_llm: z.boolean().optional(),
							enhance_prompt: z.boolean().optional(),
							image_input: z.array(z.string()).max(14).optional(),
							output_format: z.enum(['jpg', 'png']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['seedream-3.1']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					seedreamParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							seed: z.int().optional(),
							size: z.string().optional(),
							width: z.int().min(512).max(4096).optional(),
							height: z.int().min(512).max(4096).optional(),
							guidance_scale: z.number().min(1).max(10).optional(),
							resolution: z.string().optional(),
							use_pre_llm: z.boolean().optional(),
							enhance_prompt: z.boolean().optional(),
							image_input: z.array(z.string()).max(14).optional(),
							output_format: z.enum(['jpg', 'png']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['seedream-4']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					seedreamParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							seed: z.int().optional(),
							size: z.string().optional(),
							width: z.int().min(512).max(4096).optional(),
							height: z.int().min(512).max(4096).optional(),
							guidance_scale: z.number().min(1).max(10).optional(),
							resolution: z.string().optional(),
							use_pre_llm: z.boolean().optional(),
							enhance_prompt: z.boolean().optional(),
							image_input: z.array(z.string()).max(14).optional(),
							output_format: z.enum(['jpg', 'png']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['seedream-4.5']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					seedreamParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							seed: z.int().optional(),
							size: z.string().optional(),
							width: z.int().min(512).max(4096).optional(),
							height: z.int().min(512).max(4096).optional(),
							guidance_scale: z.number().min(1).max(10).optional(),
							resolution: z.string().optional(),
							use_pre_llm: z.boolean().optional(),
							enhance_prompt: z.boolean().optional(),
							image_input: z.array(z.string()).max(14).optional(),
							output_format: z.enum(['jpg', 'png']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['seedream-5-lite']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					seedreamParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							seed: z.int().optional(),
							size: z.string().optional(),
							width: z.int().min(512).max(4096).optional(),
							height: z.int().min(512).max(4096).optional(),
							guidance_scale: z.number().min(1).max(10).optional(),
							resolution: z.string().optional(),
							use_pre_llm: z.boolean().optional(),
							enhance_prompt: z.boolean().optional(),
							image_input: z.array(z.string()).max(14).optional(),
							output_format: z.enum(['jpg', 'png']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['seedream-5-pro']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					seedreamParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							seed: z.int().optional(),
							size: z.string().optional(),
							width: z.int().min(512).max(4096).optional(),
							height: z.int().min(512).max(4096).optional(),
							guidance_scale: z.number().min(1).max(10).optional(),
							resolution: z.string().optional(),
							use_pre_llm: z.boolean().optional(),
							enhance_prompt: z.boolean().optional(),
							image_input: z.array(z.string()).max(14).optional(),
							output_format: z.enum(['jpg', 'png']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['ideogram-v2']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					ideogramParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							resolution: z.string().optional(),
							seed: z.int().optional(),
							style_type: z.string().optional(),
							magic_prompt_option: z.enum(['Auto', 'On', 'Off']).optional(),
							negative_prompt: z.string().optional(),
							image: z.string().optional(),
							mask: z.string().optional(),
							style_preset: z.string().optional(),
							style_reference_images: z.array(z.string()).max(3).optional(),
							rendering_speed: z
								.enum(['default', 'turbo', 'quality'])
								.optional(),
							character_reference_image: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['ideogram-v2-turbo']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					ideogramParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							resolution: z.string().optional(),
							seed: z.int().optional(),
							style_type: z.string().optional(),
							magic_prompt_option: z.enum(['Auto', 'On', 'Off']).optional(),
							negative_prompt: z.string().optional(),
							image: z.string().optional(),
							mask: z.string().optional(),
							style_preset: z.string().optional(),
							style_reference_images: z.array(z.string()).max(3).optional(),
							rendering_speed: z
								.enum(['default', 'turbo', 'quality'])
								.optional(),
							character_reference_image: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['ideogram-v2a']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					ideogramParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							resolution: z.string().optional(),
							seed: z.int().optional(),
							style_type: z.string().optional(),
							magic_prompt_option: z.enum(['Auto', 'On', 'Off']).optional(),
							negative_prompt: z.string().optional(),
							image: z.string().optional(),
							mask: z.string().optional(),
							style_preset: z.string().optional(),
							style_reference_images: z.array(z.string()).max(3).optional(),
							rendering_speed: z
								.enum(['default', 'turbo', 'quality'])
								.optional(),
							character_reference_image: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['ideogram-v2a-turbo']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					ideogramParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							resolution: z.string().optional(),
							seed: z.int().optional(),
							style_type: z.string().optional(),
							magic_prompt_option: z.enum(['Auto', 'On', 'Off']).optional(),
							negative_prompt: z.string().optional(),
							image: z.string().optional(),
							mask: z.string().optional(),
							style_preset: z.string().optional(),
							style_reference_images: z.array(z.string()).max(3).optional(),
							rendering_speed: z
								.enum(['default', 'turbo', 'quality'])
								.optional(),
							character_reference_image: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['ideogram-v3-balanced']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					ideogramParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							resolution: z.string().optional(),
							seed: z.int().optional(),
							style_type: z.string().optional(),
							magic_prompt_option: z.enum(['Auto', 'On', 'Off']).optional(),
							negative_prompt: z.string().optional(),
							image: z.string().optional(),
							mask: z.string().optional(),
							style_preset: z.string().optional(),
							style_reference_images: z.array(z.string()).max(3).optional(),
							rendering_speed: z
								.enum(['default', 'turbo', 'quality'])
								.optional(),
							character_reference_image: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['ideogram-v3-turbo']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					ideogramParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							resolution: z.string().optional(),
							seed: z.int().optional(),
							style_type: z.string().optional(),
							magic_prompt_option: z.enum(['Auto', 'On', 'Off']).optional(),
							negative_prompt: z.string().optional(),
							image: z.string().optional(),
							mask: z.string().optional(),
							style_preset: z.string().optional(),
							style_reference_images: z.array(z.string()).max(3).optional(),
							rendering_speed: z
								.enum(['default', 'turbo', 'quality'])
								.optional(),
							character_reference_image: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['ideogram-v3-quality']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					ideogramParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							resolution: z.string().optional(),
							seed: z.int().optional(),
							style_type: z.string().optional(),
							magic_prompt_option: z.enum(['Auto', 'On', 'Off']).optional(),
							negative_prompt: z.string().optional(),
							image: z.string().optional(),
							mask: z.string().optional(),
							style_preset: z.string().optional(),
							style_reference_images: z.array(z.string()).max(3).optional(),
							rendering_speed: z
								.enum(['default', 'turbo', 'quality'])
								.optional(),
							character_reference_image: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['ideogram-v4-balanced']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					ideogramParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							resolution: z.string().optional(),
							seed: z.int().optional(),
							style_type: z.string().optional(),
							magic_prompt_option: z.enum(['Auto', 'On', 'Off']).optional(),
							negative_prompt: z.string().optional(),
							image: z.string().optional(),
							mask: z.string().optional(),
							style_preset: z.string().optional(),
							style_reference_images: z.array(z.string()).max(3).optional(),
							rendering_speed: z
								.enum(['default', 'turbo', 'quality'])
								.optional(),
							character_reference_image: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['ideogram-v4-turbo']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					ideogramParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							resolution: z.string().optional(),
							seed: z.int().optional(),
							style_type: z.string().optional(),
							magic_prompt_option: z.enum(['Auto', 'On', 'Off']).optional(),
							negative_prompt: z.string().optional(),
							image: z.string().optional(),
							mask: z.string().optional(),
							style_preset: z.string().optional(),
							style_reference_images: z.array(z.string()).max(3).optional(),
							rendering_speed: z
								.enum(['default', 'turbo', 'quality'])
								.optional(),
							character_reference_image: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['ideogram-v4-quality']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					ideogramParams: z
						.strictObject({
							aspect_ratio: z.string().optional(),
							resolution: z.string().optional(),
							seed: z.int().optional(),
							style_type: z.string().optional(),
							magic_prompt_option: z.enum(['Auto', 'On', 'Off']).optional(),
							negative_prompt: z.string().optional(),
							image: z.string().optional(),
							mask: z.string().optional(),
							style_preset: z.string().optional(),
							style_reference_images: z.array(z.string()).max(3).optional(),
							rendering_speed: z
								.enum(['default', 'turbo', 'quality'])
								.optional(),
							character_reference_image: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['ideogram-character']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					ideogramParams: z.strictObject({
						aspect_ratio: z.string().optional(),
						resolution: z.string().optional(),
						seed: z.int().optional(),
						style_type: z.string().optional(),
						magic_prompt_option: z.enum(['Auto', 'On', 'Off']).optional(),
						negative_prompt: z.string().optional(),
						image: z.string().optional(),
						mask: z.string().optional(),
						style_preset: z.string().optional(),
						style_reference_images: z.array(z.string()).max(3).optional(),
						rendering_speed: z.enum(['default', 'turbo', 'quality']).optional(),
						character_reference_image: z.string(),
					}),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['stable-diffusion-3.5-large']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					stableDiffusionParams: z
						.strictObject({
							aspect_ratio: z
								.enum([
									'1:1',
									'16:9',
									'21:9',
									'3:2',
									'2:3',
									'4:5',
									'5:4',
									'9:16',
									'9:21',
								])
								.optional(),
							cfg: z.number().min(0).max(20).optional(),
							steps: z.int().min(1).max(40).optional(),
							seed: z.int().optional(),
							negative_prompt: z.string().max(2000).optional(),
							image: z.string().optional(),
							prompt_strength: z.number().min(0).max(1).optional(),
							output_format: z.enum(['webp', 'jpg', 'png']).optional(),
							output_quality: z.int().min(0).max(100).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['stable-diffusion-3.5-large-turbo']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					stableDiffusionParams: z
						.strictObject({
							aspect_ratio: z
								.enum([
									'1:1',
									'16:9',
									'21:9',
									'3:2',
									'2:3',
									'4:5',
									'5:4',
									'9:16',
									'9:21',
								])
								.optional(),
							cfg: z.number().min(0).max(20).optional(),
							steps: z.int().min(1).max(40).optional(),
							seed: z.int().optional(),
							negative_prompt: z.string().max(2000).optional(),
							image: z.string().optional(),
							prompt_strength: z.number().min(0).max(1).optional(),
							output_format: z.enum(['webp', 'jpg', 'png']).optional(),
							output_quality: z.int().min(0).max(100).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['stable-diffusion-3.5-medium']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					stableDiffusionParams: z
						.strictObject({
							aspect_ratio: z
								.enum([
									'1:1',
									'16:9',
									'21:9',
									'3:2',
									'2:3',
									'4:5',
									'5:4',
									'9:16',
									'9:21',
								])
								.optional(),
							cfg: z.number().min(0).max(20).optional(),
							steps: z.int().min(1).max(40).optional(),
							seed: z.int().optional(),
							negative_prompt: z.string().max(2000).optional(),
							image: z.string().optional(),
							prompt_strength: z.number().min(0).max(1).optional(),
							output_format: z.enum(['webp', 'jpg', 'png']).optional(),
							output_quality: z.int().min(0).max(100).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['stable-diffusion-3']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					stableDiffusionParams: z
						.strictObject({
							aspect_ratio: z
								.enum([
									'1:1',
									'16:9',
									'21:9',
									'3:2',
									'2:3',
									'4:5',
									'5:4',
									'9:16',
									'9:21',
								])
								.optional(),
							cfg: z.number().min(0).max(20).optional(),
							steps: z.int().min(1).max(40).optional(),
							seed: z.int().optional(),
							negative_prompt: z.string().max(2000).optional(),
							image: z.string().optional(),
							prompt_strength: z.number().min(0).max(1).optional(),
							output_format: z.enum(['webp', 'jpg', 'png']).optional(),
							output_quality: z.int().min(0).max(100).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['imagen-3']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					imagenParams: z
						.strictObject({
							aspect_ratio: z
								.enum(['1:1', '9:16', '16:9', '3:4', '4:3'])
								.optional(),
							output_format: z.enum(['jpg', 'png']).optional(),
							image_size: z.enum(['1K', '2K']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['imagen-3-fast']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					imagenParams: z
						.strictObject({
							aspect_ratio: z
								.enum(['1:1', '9:16', '16:9', '3:4', '4:3'])
								.optional(),
							output_format: z.enum(['jpg', 'png']).optional(),
							image_size: z.enum(['1K', '2K']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['imagen-4']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					imagenParams: z
						.strictObject({
							aspect_ratio: z
								.enum(['1:1', '9:16', '16:9', '3:4', '4:3'])
								.optional(),
							output_format: z.enum(['jpg', 'png']).optional(),
							image_size: z.enum(['1K', '2K']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['imagen-4-ultra']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					imagenParams: z
						.strictObject({
							aspect_ratio: z
								.enum(['1:1', '9:16', '16:9', '3:4', '4:3'])
								.optional(),
							output_format: z.enum(['jpg', 'png']).optional(),
							image_size: z.enum(['1K', '2K']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['imagen-4-fast']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					imagenParams: z
						.strictObject({
							aspect_ratio: z
								.enum(['1:1', '9:16', '16:9', '3:4', '4:3'])
								.optional(),
							output_format: z.enum(['jpg', 'png']).optional(),
							image_size: z.enum(['1K', '2K']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['dall-e-3']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					dalleParams: z
						.strictObject({
							aspect_ratio: z.enum(['1:1', '3:2', '2:3']).optional(),
							style: z.enum(['vivid', 'natural']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['dall-e-2']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					dalleParams: z
						.strictObject({
							aspect_ratio: z.enum(['1:1', '3:2', '2:3']).optional(),
							style: z.enum(['vivid', 'natural']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['gpt-image-1.5']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					gptImageParams: z
						.strictObject({
							quality: z.enum(['low', 'medium', 'high', 'auto']).optional(),
							aspect_ratio: z.enum(['1:1', '3:2', '2:3']).optional(),
							output_format: z.enum(['png', 'jpeg', 'webp']).optional(),
							background: z.enum(['auto', 'transparent', 'opaque']).optional(),
							input_images: z.union([z.array(z.string()), z.null()]).optional(),
							input_fidelity: z.enum(['low', 'high']).optional(),
							number_of_images: z.int().min(1).max(10).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['gpt-image-2']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					gptImage2Params: z
						.strictObject({
							quality: z.enum(['low', 'medium', 'high', 'auto']).optional(),
							aspect_ratio: z.enum(['1:1', '3:2', '2:3']).optional(),
							output_format: z.enum(['png', 'jpeg', 'webp']).optional(),
							background: z.enum(['auto', 'opaque']).optional(),
							moderation: z.enum(['auto', 'low']).optional(),
							input_images: z.union([z.array(z.string()), z.null()]).optional(),
							number_of_images: z.int().min(1).max(10).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['kling-image']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					klingImageParams: z
						.strictObject({
							model_name: z
								.enum(['kling-v1', 'kling-v1-5', 'kling-v2'])
								.optional(),
							negative_prompt: z.string().max(2500).optional(),
							image: z.string().optional(),
							image_fidelity: z.number().min(0).max(1).optional(),
							n: z.int().min(1).max(4).optional(),
							aspect_ratio: z
								.enum(['16:9', '9:16', '1:1', '4:3', '3:4', '3:2', '2:3'])
								.optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['qwen-image']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					qwenImageParams: z
						.strictObject({
							task_type: z
								.enum(['text-to-image', 'image-to-image', 'image-edit'])
								.optional(),
							image_url: z.string().optional(),
							image_size: z
								.enum([
									'square',
									'square_hd',
									'portrait_4_3',
									'portrait_16_9',
									'landscape_4_3',
									'landscape_16_9',
								])
								.optional(),
							negative_prompt: z.string().max(500).optional(),
							output_format: z.enum(['png', 'jpeg']).optional(),
							seed: z.int().optional(),
							num_inference_steps: z.int().min(2).max(250).optional(),
							guidance_scale: z.number().min(0).max(20).optional(),
							acceleration: z.enum(['none', 'regular', 'high']).optional(),
							strength: z.number().min(0).max(1).optional(),
							num_images: z.int().min(1).max(4).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['qwen-image-2']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					qwenImage2Params: z
						.strictObject({
							image: z.string().optional(),
							aspect_ratio: z
								.enum([
									'1:1',
									'2:3',
									'3:2',
									'3:4',
									'4:3',
									'9:16',
									'16:9',
									'21:9',
									'2:1',
									'1:2',
								])
								.optional(),
							negative_prompt: z.string().max(500).optional(),
							seed: z.int().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['qwen-image-2-pro']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					qwenImage2Params: z
						.strictObject({
							image: z.string().optional(),
							aspect_ratio: z
								.enum([
									'1:1',
									'2:3',
									'3:2',
									'3:4',
									'4:3',
									'9:16',
									'16:9',
									'21:9',
									'2:1',
									'1:2',
								])
								.optional(),
							negative_prompt: z.string().max(500).optional(),
							seed: z.int().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['wan-image-2.6']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					wanImageParams: z
						.strictObject({
							image: z.string().optional(),
							aspect_ratio: z
								.enum([
									'1:1',
									'2:3',
									'3:2',
									'3:4',
									'4:3',
									'9:16',
									'16:9',
									'21:9',
								])
								.optional(),
							negative_prompt: z.string().max(500).optional(),
							seed: z.int().min(0).max(2147483647).optional(),
							prompt_extend: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(5000),
					model: z.enum(['wan-image-2.7']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					wanImage27Params: z
						.strictObject({
							image: z.string().optional(),
							aspect_ratio: z
								.enum([
									'1:1',
									'2:3',
									'3:2',
									'3:4',
									'4:3',
									'9:16',
									'16:9',
									'21:9',
								])
								.optional(),
							seed: z.int().min(0).max(2147483647).optional(),
							thinking_mode: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(5000),
					model: z.enum(['wan-image-2.7-pro']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					wanImage27Params: z
						.strictObject({
							image: z.string().optional(),
							aspect_ratio: z
								.enum([
									'1:1',
									'2:3',
									'3:2',
									'3:4',
									'4:3',
									'9:16',
									'16:9',
									'21:9',
								])
								.optional(),
							seed: z.int().min(0).max(2147483647).optional(),
							thinking_mode: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['grok-imagine-image']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					grokImagineParams: z
						.strictObject({
							image: z.string().optional(),
							aspect_ratio: z
								.enum(['1:1', '2:3', '3:2', '16:9', '9:16'])
								.optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['grok-image']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					grokImageParams: z
						.strictObject({
							image: z.string().optional(),
							aspect_ratio: z
								.enum([
									'auto',
									'1:1',
									'16:9',
									'9:16',
									'4:3',
									'3:4',
									'3:2',
									'2:3',
									'2:1',
									'1:2',
									'19.5:9',
									'9:19.5',
									'20:9',
									'9:20',
								])
								.optional(),
							resolution: z.enum(['1k', '2k']).optional(),
							quality: z.enum(['low', 'medium']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['reve-create']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					reveParams: z
						.strictObject({
							aspect_ratio: z
								.enum(['16:9', '9:16', '3:2', '2:3', '4:3', '3:4', '1:1'])
								.optional(),
							seed: z.int().optional(),
							version: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['flux-lora']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					fluxLoraParams: z.strictObject({
						loraId: z.uuid(),
						num_outputs: z.int().min(1).max(4).optional(),
						aspect_ratio: z
							.enum(['1:1', '16:9', '9:16', '4:3', '3:4', '3:2', '2:3'])
							.optional(),
						output_format: z.enum(['png', 'jpg', 'webp']).optional(),
						lora_strength: z.number().min(0).max(1.5).optional(),
						guidance_scale: z.number().min(1).max(10).optional(),
						num_inference_steps: z.int().min(4).max(50).optional(),
						seed: z.int().optional(),
					}),
				}),
			]),
		},
		z.looseObject({
			jobId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'images.upscale': define(
		'POST',
		'/images/upscale',
		{
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				model: z.enum(['clarity-upscale']),
				webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
				webhookEvents: z
					.array(z.enum(['progress', 'completed', 'failed']))
					.min(1)
					.optional(),
				clarityUpscaleParams: z.strictObject({
					image: z.string(),
					prompt: z.string().max(2000).optional(),
					negative_prompt: z.string().max(2000).optional(),
					scale_factor: z
						.union([z.literal(1), z.literal(2), z.literal(4), z.literal(8)])
						.optional(),
					creativity: z.number().min(0).max(1).optional(),
					resemblance: z.number().min(0).max(3).optional(),
					dynamic: z.number().min(1).max(50).optional(),
					num_inference_steps: z.int().min(1).max(100).optional(),
					seed: z.int().optional(),
					output_format: z.enum(['png', 'jpg', 'webp']).optional(),
					sharpen: z.number().min(0).max(10).optional(),
				}),
			}),
		},
		z.looseObject({
			jobId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'images.edit': define(
		'POST',
		'/images/edit',
		{
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				model: z.enum(['flux-fill-pro']),
				webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
				webhookEvents: z
					.array(z.enum(['progress', 'completed', 'failed']))
					.min(1)
					.optional(),
				fluxFillParams: z
					.strictObject({
						image: z.string(),
						prompt: z.string().min(1).max(2000),
						mode: z.enum(['inpaint', 'outpaint']),
						mask: z.string().optional(),
						outpaint: z
							.enum([
								'Zoom out 1.5x',
								'Zoom out 2x',
								'Make square',
								'Left outpaint',
								'Right outpaint',
								'Top outpaint',
								'Bottom outpaint',
							])
							.optional(),
						steps: z.int().min(1).max(50).optional(),
						guidance: z.number().min(2).max(5).optional(),
						safety_tolerance: z.int().min(1).max(6).optional(),
						output_format: z.enum(['jpg', 'png']).optional(),
						seed: z.int().optional(),
						prompt_upsampling: z.boolean().optional(),
					})
					.refine(
						(value) =>
							value.mode === 'inpaint'
								? Boolean(value.mask)
								: Boolean(value.outpaint),
						'Inpaint needs a mask, and outpaint needs a direction.',
					),
			}),
		},
		z.looseObject({
			jobId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'images.removeBackground': define(
		'POST',
		'/images/background-remove',
		{
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.union([
				z.strictObject({
					model: z.enum(['bria-bg-remove']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					briaBgRemoveParams: z.strictObject({
						image: z.string(),
						content_moderation: z.boolean().optional(),
					}),
				}),
				z.strictObject({
					model: z.enum(['851-bg-remove']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					lab851BgRemoveParams: z.strictObject({
						image: z.string(),
						format: z.enum(['png', 'jpg']).optional(),
						threshold: z.number().min(0).max(1).optional(),
						reverse: z.boolean().optional(),
						background_type: z
							.enum(['rgba', 'map', 'green', 'white', 'blur', 'overlay'])
							.optional(),
					}),
				}),
			]),
		},
		z.looseObject({
			jobId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'videos.generate': define(
		'POST',
		'/videos/generate',
		{
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.union([
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['kling-2.1']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					klingParams: z
						.strictObject({
							start_image: z.string().optional(),
							end_image: z.string().optional(),
							negative_prompt: z.string().max(2500).optional(),
							mode: z.enum(['standard', 'pro']).optional(),
							duration: z.union([z.literal(5), z.literal(10)]).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['kling-2.1-master']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					klingParams: z
						.strictObject({
							start_image: z.string().optional(),
							negative_prompt: z.string().max(2500).optional(),
							aspect_ratio: z.enum(['16:9', '9:16', '1:1']).optional(),
							duration: z.union([z.literal(5), z.literal(10)]).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['kling-2.5-turbo-pro']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					klingParams: z
						.strictObject({
							start_image: z.string().optional(),
							end_image: z.string().optional(),
							negative_prompt: z.string().max(2500).optional(),
							aspect_ratio: z.enum(['16:9', '9:16', '1:1']).optional(),
							duration: z.union([z.literal(5), z.literal(10)]).optional(),
							guidance_scale: z.number().min(0).max(1).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['kling-2.6']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					klingParams: z
						.strictObject({
							start_image: z.string().optional(),
							negative_prompt: z.string().max(2500).optional(),
							aspect_ratio: z.enum(['16:9', '9:16', '1:1']).optional(),
							duration: z.union([z.literal(5), z.literal(10)]).optional(),
							generate_audio: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['kling-3.0']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					klingParams: z
						.strictObject({
							start_image: z.string().optional(),
							end_image: z.string().optional(),
							negative_prompt: z.string().max(2500).optional(),
							aspect_ratio: z.enum(['16:9', '9:16', '1:1']).optional(),
							duration: z.int().min(3).max(15).optional(),
							mode: z.enum(['standard', 'pro', '4k']).optional(),
							generate_audio: z.boolean().optional(),
							multi_prompt: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['kling-3.0-omni']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					klingParams: z
						.strictObject({
							start_image: z.string().optional(),
							end_image: z.string().optional(),
							negative_prompt: z.string().max(2500).optional(),
							aspect_ratio: z.enum(['16:9', '9:16', '1:1']).optional(),
							duration: z.int().min(3).max(15).optional(),
							mode: z.enum(['standard', 'pro', '4k']).optional(),
							generate_audio: z.boolean().optional(),
							keep_original_sound: z.boolean().optional(),
							reference_images: z.array(z.string()).max(7).optional(),
							reference_video: z.string().optional(),
							video_reference_type: z.enum(['feature', 'base']).optional(),
							multi_prompt: z
								.array(
									z.strictObject({
										prompt: z.string().min(1).max(4000),
										duration: z.int().min(1).max(15),
									}),
								)
								.max(6)
								.optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['kling-3.0-motion-control']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					klingParams: z.strictObject({
						image: z.string(),
						video: z.string(),
						mode: z.enum(['std', 'pro']).optional(),
						character_orientation: z.enum(['image', 'video']).optional(),
						keep_original_sound: z.boolean().optional(),
					}),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(26000),
					model: z.enum(['kling-4.0']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					klingParams: z
						.strictObject({
							start_image: z.string().optional(),
							middle_images: z.array(z.string()).max(8).optional(),
							end_image: z.string().optional(),
							reference_images: z.array(z.string()).max(10).optional(),
							reference_videos: z.array(z.string()).max(5).optional(),
							base_video: z.string().optional(),
							keep_original_sound: z.boolean().optional(),
							aspect_ratio: z.enum(['21:9', '16:9', '9:16', '1:1']).optional(),
							resolution: z.enum(['720p', '1080p']).optional(),
							duration: z.int().min(3).max(30).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(26000),
					model: z.enum(['kling-4.0-flash']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					klingParams: z
						.strictObject({
							start_image: z.string().optional(),
							reference_images: z.array(z.string()).max(10).optional(),
							reference_videos: z.array(z.string()).max(5).optional(),
							base_video: z.string().optional(),
							keep_original_sound: z.boolean().optional(),
							aspect_ratio: z.enum(['21:9', '16:9', '9:16', '1:1']).optional(),
							duration: z.int().min(3).max(20).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['sora-2']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					soraParams: z
						.strictObject({
							duration: z
								.union([
									z.literal(4),
									z.literal(8),
									z.literal(10),
									z.literal(12),
									z.literal(15),
								])
								.optional(),
							aspect_ratio: z
								.union([z.enum(['16:9']), z.enum(['9:16'])])
								.optional(),
							resolution: z.enum(['standard', 'high']).optional(),
							start_image: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['sora-2-pro']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					soraParams: z
						.strictObject({
							duration: z
								.union([
									z.literal(4),
									z.literal(8),
									z.literal(10),
									z.literal(12),
									z.literal(15),
								])
								.optional(),
							aspect_ratio: z
								.union([z.enum(['16:9']), z.enum(['9:16'])])
								.optional(),
							resolution: z.enum(['standard', 'high']).optional(),
							start_image: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['seedance-1-lite']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					seedanceParams: z
						.strictObject({
							duration: z.union([z.literal(5), z.literal(10)]).optional(),
							aspect_ratio: z
								.union([
									z.enum(['21:9']),
									z.enum(['16:9']),
									z.enum(['4:3']),
									z.enum(['1:1']),
									z.enum(['3:4']),
									z.enum(['9:16']),
									z.enum(['9:21']),
								])
								.optional(),
							resolution: z.enum(['480p', '720p', '1080p']).optional(),
							start_image: z.string().optional(),
							end_image: z.string().optional(),
							seed: z.int().optional(),
							camera_fixed: z.boolean().optional(),
							generate_audio: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['seedance-1-pro']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					seedanceParams: z
						.strictObject({
							duration: z.union([z.literal(5), z.literal(10)]).optional(),
							aspect_ratio: z
								.union([
									z.enum(['21:9']),
									z.enum(['16:9']),
									z.enum(['4:3']),
									z.enum(['1:1']),
									z.enum(['3:4']),
									z.enum(['9:16']),
									z.enum(['9:21']),
								])
								.optional(),
							resolution: z.enum(['480p', '720p', '1080p']).optional(),
							start_image: z.string().optional(),
							end_image: z.string().optional(),
							seed: z.int().optional(),
							camera_fixed: z.boolean().optional(),
							generate_audio: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['seedance-1-pro-fast']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					seedanceParams: z
						.strictObject({
							duration: z.union([z.literal(5), z.literal(10)]).optional(),
							aspect_ratio: z
								.union([
									z.enum(['21:9']),
									z.enum(['16:9']),
									z.enum(['4:3']),
									z.enum(['1:1']),
									z.enum(['3:4']),
									z.enum(['9:16']),
									z.enum(['9:21']),
								])
								.optional(),
							resolution: z.enum(['480p', '720p', '1080p']).optional(),
							start_image: z.string().optional(),
							end_image: z.string().optional(),
							seed: z.int().optional(),
							camera_fixed: z.boolean().optional(),
							generate_audio: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['seedance-1.5-pro']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					seedanceParams: z
						.strictObject({
							duration: z
								.union([z.literal(4), z.literal(8), z.literal(12)])
								.optional(),
							aspect_ratio: z
								.union([
									z.enum(['21:9']),
									z.enum(['16:9']),
									z.enum(['4:3']),
									z.enum(['1:1']),
									z.enum(['3:4']),
									z.enum(['9:16']),
								])
								.optional(),
							resolution: z.enum(['480p', '720p', '1080p']).optional(),
							start_image: z.string().optional(),
							end_image: z.string().optional(),
							seed: z.int().optional(),
							camera_fixed: z.boolean().optional(),
							generate_audio: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['seedance-2']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					seedanceParams: z
						.strictObject({
							duration: z.int().min(4).max(15).optional(),
							aspect_ratio: z
								.union([
									z.enum(['21:9']),
									z.enum(['16:9']),
									z.enum(['4:3']),
									z.enum(['1:1']),
									z.enum(['3:4']),
									z.enum(['9:16']),
									z.enum(['adaptive']),
								])
								.optional(),
							start_image: z.string().optional(),
							end_image: z.string().optional(),
							reference_image_urls: z.array(z.string()).max(9).optional(),
							reference_video_urls: z.array(z.string()).max(3).optional(),
							reference_audio_urls: z.array(z.string()).max(3).optional(),
							generate_audio: z.boolean().optional(),
							return_last_frame: z.boolean().optional(),
							web_search: z.boolean().optional(),
							seed: z.int().optional(),
							camera_fixed: z.boolean().optional(),
							resolution: z.enum(['480p', '720p', '1080p', '4k']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['seedance-2-fast']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					seedanceParams: z
						.strictObject({
							duration: z.int().min(4).max(15).optional(),
							aspect_ratio: z
								.union([
									z.enum(['21:9']),
									z.enum(['16:9']),
									z.enum(['4:3']),
									z.enum(['1:1']),
									z.enum(['3:4']),
									z.enum(['9:16']),
									z.enum(['adaptive']),
								])
								.optional(),
							start_image: z.string().optional(),
							end_image: z.string().optional(),
							reference_image_urls: z.array(z.string()).max(9).optional(),
							reference_video_urls: z.array(z.string()).max(3).optional(),
							reference_audio_urls: z.array(z.string()).max(3).optional(),
							generate_audio: z.boolean().optional(),
							return_last_frame: z.boolean().optional(),
							web_search: z.boolean().optional(),
							seed: z.int().optional(),
							camera_fixed: z.boolean().optional(),
							resolution: z.enum(['480p', '720p']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['seedance-2-mini']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					seedanceParams: z
						.strictObject({
							duration: z.int().min(4).max(15).optional(),
							aspect_ratio: z
								.union([
									z.enum(['21:9']),
									z.enum(['16:9']),
									z.enum(['4:3']),
									z.enum(['1:1']),
									z.enum(['3:4']),
									z.enum(['9:16']),
									z.enum(['adaptive']),
								])
								.optional(),
							start_image: z.string().optional(),
							end_image: z.string().optional(),
							reference_image_urls: z.array(z.string()).max(9).optional(),
							reference_video_urls: z.array(z.string()).max(3).optional(),
							reference_audio_urls: z.array(z.string()).max(3).optional(),
							generate_audio: z.boolean().optional(),
							return_last_frame: z.boolean().optional(),
							web_search: z.boolean().optional(),
							seed: z.int().optional(),
							camera_fixed: z.boolean().optional(),
							resolution: z.enum(['480p', '720p']).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['seedance-2.5']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					seedanceParams: z
						.strictObject({
							duration: z.int().min(4).max(30).optional(),
							aspect_ratio: z
								.union([
									z.enum(['21:9']),
									z.enum(['16:9']),
									z.enum(['4:3']),
									z.enum(['1:1']),
									z.enum(['3:4']),
									z.enum(['9:16']),
									z.enum(['adaptive']),
								])
								.optional(),
							resolution: z.enum(['480p', '720p']).optional(),
							start_image: z.string().optional(),
							end_image: z.string().optional(),
							reference_image_urls: z.array(z.string()).max(30).optional(),
							reference_video_urls: z.array(z.string()).max(10).optional(),
							reference_audio_urls: z.array(z.string()).max(10).optional(),
							generate_audio: z.boolean().optional(),
							return_last_frame: z.boolean().optional(),
							seed: z.int().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['veo-2']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					veoParams: z
						.strictObject({
							duration: z
								.union([z.literal(5), z.literal(6), z.literal(7), z.literal(8)])
								.optional(),
							aspect_ratio: z.string().optional(),
							seed: z.int().optional(),
							image: z.string().optional(),
							resolution: z.enum(['720p', '1080p']).optional(),
							generate_audio: z.boolean().optional(),
							negative_prompt: z.string().max(2000).optional(),
							last_frame: z.string().optional(),
							reference_images: z.array(z.string()).max(3).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['veo-3']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					veoParams: z
						.strictObject({
							duration: z
								.union([z.literal(4), z.literal(6), z.literal(8)])
								.optional(),
							aspect_ratio: z.string().optional(),
							seed: z.int().optional(),
							image: z.string().optional(),
							resolution: z.enum(['720p', '1080p']).optional(),
							generate_audio: z.boolean().optional(),
							negative_prompt: z.string().max(2000).optional(),
							last_frame: z.string().optional(),
							reference_images: z.array(z.string()).max(3).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['veo-3-fast']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					veoParams: z
						.strictObject({
							duration: z
								.union([z.literal(4), z.literal(6), z.literal(8)])
								.optional(),
							aspect_ratio: z.string().optional(),
							seed: z.int().optional(),
							image: z.string().optional(),
							resolution: z.enum(['720p', '1080p']).optional(),
							generate_audio: z.boolean().optional(),
							negative_prompt: z.string().max(2000).optional(),
							last_frame: z.string().optional(),
							reference_images: z.array(z.string()).max(3).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['veo-3.1']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					veoParams: z
						.strictObject({
							duration: z
								.union([z.literal(4), z.literal(6), z.literal(8)])
								.optional(),
							aspect_ratio: z.string().optional(),
							seed: z.int().optional(),
							image: z.string().optional(),
							resolution: z.enum(['720p', '1080p']).optional(),
							generate_audio: z.boolean().optional(),
							negative_prompt: z.string().max(2000).optional(),
							last_frame: z.string().optional(),
							reference_images: z.array(z.string()).max(3).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['veo-3.1-fast']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					veoParams: z
						.strictObject({
							duration: z
								.union([z.literal(4), z.literal(6), z.literal(8)])
								.optional(),
							aspect_ratio: z.string().optional(),
							seed: z.int().optional(),
							image: z.string().optional(),
							resolution: z.enum(['720p', '1080p']).optional(),
							generate_audio: z.boolean().optional(),
							negative_prompt: z.string().max(2000).optional(),
							last_frame: z.string().optional(),
							reference_images: z.array(z.string()).max(3).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['veo-3.1-lite']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					veoParams: z
						.strictObject({
							duration: z
								.union([z.literal(4), z.literal(6), z.literal(8)])
								.optional(),
							aspect_ratio: z.string().optional(),
							seed: z.int().optional(),
							image: z.string().optional(),
							resolution: z.enum(['720p', '1080p']).optional(),
							negative_prompt: z.string().max(2000).optional(),
							last_frame: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(5000),
					model: z.enum(['grok-imagine-video']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					grokImagineVideoParams: z
						.strictObject({
							duration: z
								.union([z.literal(6), z.literal(10), z.literal(15)])
								.optional(),
							aspect_ratio: z
								.enum(['1:1', '16:9', '9:16', '4:3', '3:4', '3:2', '2:3'])
								.optional(),
							reference_images: z.array(z.string()).max(7).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(5000),
					model: z.enum(['grok-imagine-video-1.5']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					grokImagineVideo15Params: z.strictObject({
						image: z.string(),
						duration: z
							.union([z.literal(6), z.literal(10), z.literal(15)])
							.optional(),
						aspect_ratio: z
							.enum(['auto', '1:1', '16:9', '9:16', '4:3', '3:4', '3:2', '2:3'])
							.optional(),
					}),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['hailuo-02']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					hailuoParams: z
						.strictObject({
							duration: z.union([z.literal(6), z.literal(10)]).optional(),
							resolution: z.enum(['768p', '1080p']).optional(),
							image: z.string().optional(),
							prompt_optimizer: z.boolean().optional(),
							end_image: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['hailuo-2.3']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					hailuoParams: z
						.strictObject({
							duration: z.union([z.literal(6), z.literal(10)]).optional(),
							resolution: z.enum(['768p', '1080p']).optional(),
							image: z.string().optional(),
							prompt_optimizer: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2000),
					model: z.enum(['hailuo-2.3-fast']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					hailuoParams: z
						.strictObject({
							duration: z.union([z.literal(6), z.literal(10)]).optional(),
							resolution: z.enum(['768p', '1080p']).optional(),
							image: z.string().optional(),
							prompt_optimizer: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(7000),
					model: z.enum(['hailuo-03']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					hailuoParams: z
						.strictObject({
							duration: z.int().min(4).max(15).optional(),
							resolution: z.enum(['768p', '2K']).optional(),
							aspect_ratio: z
								.enum(['auto', '21:9', '16:9', '4:3', '1:1', '3:4', '9:16'])
								.optional(),
							image: z.string().optional(),
							end_image: z.string().optional(),
							base_video: z.string().optional(),
							reference_images: z.array(z.string()).max(9).optional(),
							reference_videos: z.array(z.string()).max(3).optional(),
							reference_audios: z.array(z.string()).max(3).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['luma-ray-2']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					lumaParams: z
						.strictObject({
							duration: z.union([z.literal(5), z.literal(9)]).optional(),
							aspect_ratio: z
								.enum(['16:9', '9:16', '1:1', '4:3', '3:4', '21:9'])
								.optional(),
							start_image: z.string().optional(),
							end_image: z.string().optional(),
							loop: z.boolean().optional(),
							concepts: z
								.array(
									z.enum([
										'truck_left',
										'truck_right',
										'pan_left',
										'pan_right',
										'pedestal_up',
										'pedestal_down',
										'tilt_up',
										'tilt_down',
										'roll_left',
										'roll_right',
										'zoom_in',
										'zoom_out',
										'push_in',
										'pull_out',
										'dolly_zoom',
										'orbit_left',
										'orbit_right',
										'crane_up',
										'crane_down',
										'aerial',
										'aerial_drone',
										'low_angle',
										'high_angle',
										'eye_level',
										'ground_level',
										'over_the_shoulder',
										'pov',
										'selfie',
										'handheld',
										'static',
										'bolt_cam',
										'overhead',
										'elevator_doors',
										'tiny_planet',
									]),
								)
								.optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['luma-ray-flash-2']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					lumaParams: z
						.strictObject({
							duration: z.union([z.literal(5), z.literal(9)]).optional(),
							aspect_ratio: z
								.enum(['16:9', '9:16', '1:1', '4:3', '3:4', '21:9'])
								.optional(),
							start_image: z.string().optional(),
							end_image: z.string().optional(),
							loop: z.boolean().optional(),
							concepts: z
								.array(
									z.enum([
										'truck_left',
										'truck_right',
										'pan_left',
										'pan_right',
										'pedestal_up',
										'pedestal_down',
										'tilt_up',
										'tilt_down',
										'roll_left',
										'roll_right',
										'zoom_in',
										'zoom_out',
										'push_in',
										'pull_out',
										'dolly_zoom',
										'orbit_left',
										'orbit_right',
										'crane_up',
										'crane_down',
										'aerial',
										'aerial_drone',
										'low_angle',
										'high_angle',
										'eye_level',
										'ground_level',
										'over_the_shoulder',
										'pov',
										'selfie',
										'handheld',
										'static',
										'bolt_cam',
										'overhead',
										'elevator_doors',
										'tiny_planet',
									]),
								)
								.optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['wan-2.5']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					wanParams: z
						.strictObject({
							duration: z.union([z.literal(5), z.literal(10)]).optional(),
							image: z.string().optional(),
							negative_prompt: z.string().max(2500).optional(),
							resolution: z.enum(['480p', '720p', '1080p']).optional(),
							audio: z.string().optional(),
							seed: z.int().optional(),
							enable_prompt_expansion: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['wan-2.5-fast']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					wanParams: z
						.strictObject({
							duration: z.union([z.literal(5), z.literal(10)]).optional(),
							image: z.string().optional(),
							negative_prompt: z.string().max(2500).optional(),
							resolution: z.enum(['720p', '1080p']).optional(),
							audio: z.string().optional(),
							seed: z.int().optional(),
							enable_prompt_expansion: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['wan-2.6']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					wanParams: z
						.strictObject({
							duration: z
								.union([z.literal(5), z.literal(10), z.literal(15)])
								.optional(),
							multi_shots: z.boolean().optional(),
							image: z.string().optional(),
							negative_prompt: z.string().max(2500).optional(),
							resolution: z.enum(['720p', '1080p']).optional(),
							audio: z.string().optional(),
							seed: z.int().optional(),
							enable_prompt_expansion: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['wan-2.6-flash']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					wanParams: z
						.strictObject({
							duration: z
								.union([z.literal(5), z.literal(10), z.literal(15)])
								.optional(),
							multi_shots: z.boolean().optional(),
							audio_enabled: z.boolean().optional(),
							image: z.string().optional(),
							negative_prompt: z.string().max(2500).optional(),
							resolution: z.enum(['720p', '1080p']).optional(),
							audio: z.string().optional(),
							seed: z.int().optional(),
							enable_prompt_expansion: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(5000),
					model: z.enum(['wan-2.7']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					wan27Params: z
						.strictObject({
							image: z.string().optional(),
							last_frame: z.string().optional(),
							first_clip: z.string().optional(),
							audio: z.string().optional(),
							negative_prompt: z.string().max(2500).optional(),
							resolution: z.enum(['720p', '1080p']).optional(),
							aspect_ratio: z
								.enum(['16:9', '9:16', '1:1', '4:3', '3:4'])
								.optional(),
							duration: z.int().min(2).max(15).optional(),
							enable_prompt_expansion: z.boolean().optional(),
							seed: z.int().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(5000),
					model: z.enum(['wan-2.7-r2v']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					wan27R2vParams: z.strictObject({
						reference_images: z.array(z.string()).max(5).optional(),
						reference_videos: z.array(z.string()).max(5).optional(),
						negative_prompt: z.string().max(2500).optional(),
						resolution: z.enum(['720p', '1080p']).optional(),
						aspect_ratio: z
							.enum(['16:9', '9:16', '1:1', '4:3', '3:4'])
							.optional(),
						duration: z.int().min(2).max(10).optional(),
						shot_type: z.enum(['single', 'multi']).optional(),
						seed: z.int().optional(),
					}),
				}),
				z.strictObject({
					prompt: z.string().max(20000).optional(),
					model: z.enum(['wan-3.0']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					wan30Params: z
						.strictObject({
							image: z.string().optional(),
							last_frame: z.string().optional(),
							reference_images: z.array(z.string()).max(10).optional(),
							reference_videos: z.array(z.string()).max(5).optional(),
							reference_audios: z.array(z.string()).max(5).optional(),
							document: z.string().optional(),
							webpage: z.string().optional(),
							negative_prompt: z.string().max(2500).optional(),
							resolution: z.enum(['480p', '720p', '1080p']).optional(),
							aspect_ratio: z
								.enum(['adaptive', '16:9', '4:3', '1:1', '3:4', '9:16'])
								.optional(),
							duration: z.int().min(2).max(30).optional(),
							audio_enabled: z.boolean().optional(),
							enable_prompt_expansion: z.boolean().optional(),
							seed: z.int().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2500),
					model: z.enum(['happyhorse-1.0']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					happyhorse10Params: z
						.strictObject({
							image: z.string().optional(),
							resolution: z.enum(['720p', '1080p']).optional(),
							aspect_ratio: z
								.enum(['16:9', '9:16', '1:1', '4:3', '3:4'])
								.optional(),
							duration: z.int().min(3).max(15).optional(),
							seed: z.int().min(0).max(2147483647).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(2500),
					model: z.enum(['happyhorse-1.1']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					happyhorse11Params: z
						.strictObject({
							images: z.array(z.string()).max(9).optional(),
							resolution: z.enum(['720p', '1080p']).optional(),
							aspect_ratio: z
								.enum(['16:9', '9:16', '1:1', '4:3', '3:4'])
								.optional(),
							duration: z.int().min(3).max(15).optional(),
							seed: z.int().min(0).max(2147483647).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['runway-gen4-turbo']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					runwayParams: z
						.strictObject({
							duration: z.union([z.literal(5), z.literal(10)]).optional(),
							image: z.string().optional(),
							aspect_ratio: z
								.enum(['16:9', '9:16', '1:1', '4:3', '3:4', '21:9'])
								.optional(),
							seed: z.int().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['runway-gen4.5']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					runwayParams: z
						.strictObject({
							duration: z.union([z.literal(5), z.literal(10)]).optional(),
							image: z.string().optional(),
							aspect_ratio: z
								.enum(['16:9', '9:16', '1:1', '4:3', '3:4', '21:9'])
								.optional(),
							seed: z.int().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(4000),
					model: z.enum(['flux-3']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					flux3Params: z
						.strictObject({
							images: z.array(z.string()).max(10).optional(),
							start_video: z.string().optional(),
							aspect_ratio: z
								.enum([
									'auto',
									'21:9',
									'2:1',
									'16:9',
									'4:3',
									'1:1',
									'3:4',
									'9:16',
								])
								.optional(),
							resolution: z.enum(['720p', '1080p']).optional(),
							duration: z.int().min(5).max(20).optional(),
							generate_audio: z.boolean().optional(),
							draft: z.boolean().optional(),
						})
						.optional(),
				}),
			]),
		},
		z.looseObject({
			jobId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'videos.edit': define(
		'POST',
		'/videos/edit',
		{
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				prompt: z.string().min(1).max(5000),
				model: z.enum(['wan-2.7-videoedit']),
				webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
				webhookEvents: z
					.array(z.enum(['progress', 'completed', 'failed']))
					.min(1)
					.optional(),
				wan27VideoeditParams: z.strictObject({
					video: z.string(),
					reference_image: z.string().optional(),
					negative_prompt: z.string().max(2500).optional(),
					resolution: z.enum(['720p', '1080p']).optional(),
					aspect_ratio: z
						.enum(['auto', '16:9', '9:16', '1:1', '4:3', '3:4'])
						.optional(),
					audio_setting: z.enum(['auto', 'origin']).optional(),
					duration: z.int().min(2).max(10).optional(),
					seed: z.int().optional(),
				}),
			}),
		},
		z.looseObject({
			jobId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'music.generate': define(
		'POST',
		'/music/generate',
		{
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.union([
				z.strictObject({
					prompt: z.string().min(1).max(5000),
					model: z.enum(['suno']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					sunoParams: z
						.strictObject({
							custom_mode: z.boolean().optional(),
							instrumental: z.boolean().optional(),
							model_version: z
								.enum(['V4', 'V4_5', 'V4_5ALL', 'V4_5PLUS', 'V5', 'V5_5'])
								.optional(),
							title: z.string().max(80).optional(),
							style: z.string().max(1000).optional(),
							negative_tags: z.string().max(500).optional(),
							vocal_gender: z.enum(['m', 'f']).optional(),
							style_weight: z.number().min(0).max(1).optional(),
							weirdness_constraint: z.number().min(0).max(1).optional(),
							auto_lyrics: z.boolean().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(5000).optional(),
					model: z.enum(['udio']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					udioParams: z
						.strictObject({
							lyrics_type: z
								.enum(['generate', 'user', 'instrumental'])
								.optional(),
							negative_tags: z.string().max(500).optional(),
							seed: z.int().optional(),
							title: z.string().max(80).optional(),
							style: z.string().max(1000).optional(),
							lyrics: z.string().max(5000).optional(),
							model: z
								.enum([
									'udio32-v1.5',
									'udio32-v1',
									'udio32-v2',
									'udio130-v1.5',
									'udio130-v1',
								])
								.optional(),
							duration: z
								.union([
									z.literal(32),
									z.literal(65),
									z.literal(97),
									z.literal(130),
								])
								.optional(),
							lyrics_prompt: z.string().max(2000).optional(),
							manual_mode: z.boolean().optional(),
							prompt_strength: z.number().min(0).max(1).optional(),
							lyrics_strength: z.number().min(0).max(1).optional(),
							clarity_strength: z.number().min(0).max(1).optional(),
							generation_quality: z.number().min(0).max(1).optional(),
							bpm: z.number().min(60).max(200).optional(),
							voice: z
								.strictObject({
									name: z.string().min(1).max(200).optional(),
									id: z.string().min(1).max(200).optional(),
									file: z.string().optional(),
									song: z.string().min(1).max(200).optional(),
									similarity: z.int().min(1).max(7).optional(),
									cropStart: z.number().min(0).optional(),
								})
								.optional(),
							style_ref: z
								.strictObject({
									name: z.string().min(1).max(200).optional(),
									id: z.string().min(1).max(200).optional(),
									file: z.string().optional(),
									song: z.string().min(1).max(200).optional(),
									similarity: z.int().min(1).max(7).optional(),
									cropStart: z.number().min(0).optional(),
								})
								.optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(5000),
					model: z.enum(['producer']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					producerParams: z
						.strictObject({
							model_version: z
								.enum([
									'FUZZ_2_PRO',
									'FUZZ_2',
									'FUZZ_2_RAW',
									'FUZZ_1_1_PRO',
									'FUZZ_1_PRO',
									'FUZZ_1',
								])
								.optional(),
							lyrics: z.string().max(5000).optional(),
							instrumental: z.boolean().optional(),
							title: z.string().max(80).optional(),
							seed: z.string().optional(),
							lyrics_strength: z.number().min(0).max(1).optional(),
							sound_strength: z.number().min(0.2).max(1).optional(),
							weirdness: z.number().min(0).max(1).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(5000),
					model: z.enum(['lyria-3-clip']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					lyriaParams: z
						.strictObject({
							reference_images: z.array(z.string()).max(10).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(5000),
					model: z.enum(['lyria-3-pro']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					lyriaParams: z
						.strictObject({
							reference_images: z.array(z.string()).max(10).optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(5000),
					model: z.enum(['elevenlabs-music']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					elevenlabsParams: z
						.strictObject({
							music_length_ms: z.int().min(5000).max(300000).optional(),
							force_instrumental: z.boolean().optional(),
							output_format: z
								.enum([
									'mp3_standard',
									'mp3_high_quality',
									'wav_16khz',
									'wav_22khz',
									'wav_24khz',
									'wav_cd_quality',
								])
								.optional(),
						})
						.optional(),
				}),
				z.strictObject({
					prompt: z.string().min(1).max(1024),
					model: z.enum(['mureka']),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
					murekaParams: z
						.strictObject({
							model_version: z
								.enum([
									'auto',
									'mureka-7.6',
									'mureka-o2',
									'mureka-8',
									'mureka-9',
								])
								.optional(),
							lyrics: z.string().max(3000).optional(),
							instrumental: z.boolean().optional(),
						})
						.optional(),
				}),
			]),
		},
		z.looseObject({
			jobId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'music.runSunoAction': define(
		'POST',
		'/music/suno/action',
		{
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.union([
				z.strictObject({
					action: z.enum(['extend']),
					continueAt: z.number().optional(),
					prompt: z.string().max(5000).optional(),
					title: z.string().max(80).optional(),
					style: z.string().max(1000).optional(),
					negative_tags: z.string().max(500).optional(),
					parentJobId: z.uuid(),
					index: z.union([z.literal(1), z.literal(2)]).optional(),
					trackId: z.string().min(1).max(200).optional(),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
				}),
				z.strictObject({
					action: z.enum(['cover']),
					prompt: z.string().max(5000).optional(),
					title: z.string().max(80).optional(),
					style: z.string().max(1000).optional(),
					negative_tags: z.string().max(500).optional(),
					audio_weight: z.number().min(0).max(1).optional(),
					parentJobId: z.uuid(),
					index: z.union([z.literal(1), z.literal(2)]).optional(),
					trackId: z.string().min(1).max(200).optional(),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
				}),
				z.strictObject({
					action: z.enum(['add_vocals']),
					prompt: z.string().min(1).max(5000),
					title: z.string().max(80).optional(),
					style: z.string().max(1000).optional(),
					negative_tags: z.string().max(500).optional(),
					parentJobId: z.uuid(),
					index: z.union([z.literal(1), z.literal(2)]).optional(),
					trackId: z.string().min(1).max(200).optional(),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
				}),
				z.strictObject({
					action: z.enum(['stems']),
					parentJobId: z.uuid(),
					index: z.union([z.literal(1), z.literal(2)]).optional(),
					trackId: z.string().min(1).max(200).optional(),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
				}),
			]),
		},
		z.looseObject({
			jobId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'music.runUdioAction': define(
		'POST',
		'/music/udio/action',
		{
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.union([
				z.strictObject({
					action: z.enum(['extend']),
					placement: z
						.enum([
							'after-add-section',
							'after-add-outro',
							'before-add-section',
							'before-add-intro',
						])
						.optional(),
					output_length: z.number().min(1).max(32).optional(),
					prompt: z.string().max(5000).optional(),
					lyrics: z.string().max(5000).optional(),
					lyrics_prompt: z.string().max(2000).optional(),
					lyrics_type: z.enum(['generate', 'user', 'instrumental']).optional(),
					negative_tags: z.string().max(500).optional(),
					model: z
						.enum([
							'udio32-v1.5',
							'udio32-v1',
							'udio32-v2',
							'udio130-v1.5',
							'udio130-v1',
						])
						.optional(),
					seed: z.int().optional(),
					prompt_strength: z.number().min(0).max(1).optional(),
					lyrics_strength: z.number().min(0).max(1).optional(),
					clarity_strength: z.number().min(0).max(1).optional(),
					generation_quality: z.number().min(0).max(1).optional(),
					bpm: z.number().min(60).max(200).optional(),
					voice: z
						.strictObject({
							name: z.string().min(1).max(200).optional(),
							id: z.string().min(1).max(200).optional(),
							file: z.string().optional(),
							song: z.string().min(1).max(200).optional(),
							similarity: z.int().min(1).max(7).optional(),
							cropStart: z.number().min(0).optional(),
						})
						.optional(),
					style_ref: z
						.strictObject({
							name: z.string().min(1).max(200).optional(),
							id: z.string().min(1).max(200).optional(),
							file: z.string().optional(),
							song: z.string().min(1).max(200).optional(),
							similarity: z.int().min(1).max(7).optional(),
							cropStart: z.number().min(0).optional(),
						})
						.optional(),
					parentJobId: z.uuid(),
					index: z.union([z.literal(1), z.literal(2)]).optional(),
					trackId: z.string().min(1).max(200).optional(),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
				}),
				z.strictObject({
					action: z.enum(['remix']),
					remix_strength: z.number().min(0.1).max(1).optional(),
					crop_range: z.array(z.json()).optional(),
					prompt: z.string().max(5000).optional(),
					lyrics: z.string().max(5000).optional(),
					lyrics_prompt: z.string().max(2000).optional(),
					lyrics_type: z.enum(['generate', 'user', 'instrumental']).optional(),
					negative_tags: z.string().max(500).optional(),
					model: z
						.enum([
							'udio32-v1.5',
							'udio32-v1',
							'udio32-v2',
							'udio130-v1.5',
							'udio130-v1',
						])
						.optional(),
					seed: z.int().optional(),
					prompt_strength: z.number().min(0).max(1).optional(),
					lyrics_strength: z.number().min(0).max(1).optional(),
					clarity_strength: z.number().min(0).max(1).optional(),
					generation_quality: z.number().min(0).max(1).optional(),
					bpm: z.number().min(60).max(200).optional(),
					voice: z
						.strictObject({
							name: z.string().min(1).max(200).optional(),
							id: z.string().min(1).max(200).optional(),
							file: z.string().optional(),
							song: z.string().min(1).max(200).optional(),
							similarity: z.int().min(1).max(7).optional(),
							cropStart: z.number().min(0).optional(),
						})
						.optional(),
					style_ref: z
						.strictObject({
							name: z.string().min(1).max(200).optional(),
							id: z.string().min(1).max(200).optional(),
							file: z.string().optional(),
							song: z.string().min(1).max(200).optional(),
							similarity: z.int().min(1).max(7).optional(),
							cropStart: z.number().min(0).optional(),
						})
						.optional(),
					parentJobId: z.uuid(),
					index: z.union([z.literal(1), z.literal(2)]).optional(),
					trackId: z.string().min(1).max(200).optional(),
					webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
					webhookEvents: z
						.array(z.enum(['progress', 'completed', 'failed']))
						.min(1)
						.optional(),
				}),
			]),
		},
		z.looseObject({
			jobId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'music.generateLyrics': define(
		'POST',
		'/music/udio/lyrics',
		{
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				prompt: z.string().min(1).max(2000),
				duration: z
					.union([z.literal(32), z.literal(65), z.literal(97), z.literal(130)])
					.optional(),
				lyrics: z.string().max(5000).optional(),
				webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
				webhookEvents: z
					.array(z.enum(['progress', 'completed', 'failed']))
					.min(1)
					.optional(),
			}),
		},
		z.looseObject({
			jobId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'music.importAudio': define(
		'POST',
		'/music/udio/upload',
		{
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				audioUrl: z.url({ protocol: /^https?$/ }),
				webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
				webhookEvents: z
					.array(z.enum(['progress', 'completed', 'failed']))
					.min(1)
					.optional(),
			}),
		},
		z.looseObject({
			jobId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'uploads.create': define(
		'POST',
		'/uploads',
		{ file: FileInputSchema },
		z.looseObject({
			id: z.string().nullish(),
			url: z.string().nullish(),
			kind: z.string().nullish(),
			contentType: z.string().nullish(),
			byteSize: z.number().nullish(),
			expiresAt: z.string().nullish(),
		}),
		{ multipart: 'upload' },
	),
	'loras.train': define(
		'POST',
		'/loras',
		{
			name: z.string().min(1).max(60),
			subjectKind: z.enum(['person', 'style', 'object']).optional(),
			gender: z.enum(['female', 'male', 'non-binary']).optional(),
			ethnicity: z.string().min(1).max(40).optional(),
			age: z.string().min(1).max(40).optional(),
			steps: z.int().min(500).max(3000).optional(),
			loraRank: z.int().min(8).max(64).optional(),
			webhookUrl: z.url({ protocol: /^https?$/ }).optional(),
			webhookEvents: z
				.array(z.enum(['completed', 'failed']))
				.min(1)
				.optional(),
			images: z.array(FileInputSchema).min(15).max(30),
		},
		z.looseObject({
			id: z.string().nullish(),
			status: z.string().nullish(),
			imageCount: z.number().nullish(),
		}),
		{ multipart: 'training' },
	),
	'loras.list': define(
		'GET',
		'/loras',
		{
			cursor: z.uuid().optional(),
			limit: z.int().min(1).max(100).optional(),
			includeArchived: z.enum(['true', 'false']).optional(),
		},
		z.looseObject({
			items: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						userId: z.string().nullish(),
						teamId: z.string().nullish(),
						name: z.string().nullish(),
						subjectKind: z.string().nullish(),
						gender: z.unknown().nullish(),
						ethnicity: z.unknown().nullish(),
						age: z.unknown().nullish(),
						status: z.string().nullish(),
						imageCount: z.number().nullish(),
						steps: z.number().nullish(),
						loraRank: z.number().nullish(),
						isReady: z.boolean().nullish(),
						error: z.unknown().nullish(),
						createdAt: z.string().nullish(),
						startedAt: z.unknown().nullish(),
						completedAt: z.unknown().nullish(),
						hasWeights: z.boolean().nullish(),
						triggerWord: z.unknown().nullish(),
					}),
				)
				.nullish(),
			nextCursor: z.union([z.string(), z.null()]).nullish(),
		}),
		{ query: ['cursor', 'limit', 'includeArchived'] },
	),
	'loras.get': define(
		'GET',
		'/loras/{id}',
		{ id: z.uuid() },
		z.looseObject({
			id: z.string().nullish(),
			userId: z.string().nullish(),
			teamId: z.string().nullish(),
			name: z.string().nullish(),
			subjectKind: z.string().nullish(),
			gender: z.union([z.string(), z.null()]).nullish(),
			ethnicity: z.union([z.string(), z.null()]).nullish(),
			age: z.union([z.string(), z.null()]).nullish(),
			status: z.string().nullish(),
			imageCount: z.number().nullish(),
			steps: z.number().nullish(),
			loraRank: z.number().nullish(),
			isReady: z.boolean().nullish(),
			error: z.union([z.string(), z.null()]).nullish(),
			createdAt: z.string().nullish(),
			startedAt: z.union([z.string(), z.null()]).nullish(),
			completedAt: z.union([z.string(), z.null()]).nullish(),
			hasWeights: z.boolean().nullish(),
			triggerWord: z.union([z.string(), z.null()]).nullish(),
		}),
		{},
	),
	'loras.delete': define(
		'DELETE',
		'/loras/{id}',
		{ id: z.uuid() },
		z.never(),
		{},
	),
	'assets.create': define(
		'POST',
		'/assets/create',
		{
			body: z.strictObject({
				url: z.url({ protocol: /^https?$/ }),
				type: z.enum(['image', 'video', 'audio']),
			}),
		},
		z.looseObject({
			assetId: z.string().nullish(),
			status: z.string().nullish(),
			url: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'assets.get': define(
		'GET',
		'/assets/{assetId}',
		{ assetId: z.uuid() },
		z.looseObject({
			status: z.string().nullish(),
			url: z.string().nullish(),
			errorMsg: z.null().nullish(),
			type: z.string().nullish(),
			contentType: z.string().nullish(),
			byteSize: z.number().nullish(),
			createdAt: z.string().nullish(),
		}),
		{},
	),
} as const;
export const endpoints = {
	account: {
		get: operations['account.get'].endpoint,
	},
	models: {
		list: operations['models.list'].endpoint,
	},
	jobs: {
		list: operations['jobs.list'].endpoint,
		get: operations['jobs.get'].endpoint,
		download: operations['jobs.download'].endpoint,
	},
	images: {
		generate: operations['images.generate'].endpoint,
		upscale: operations['images.upscale'].endpoint,
		edit: operations['images.edit'].endpoint,
		removeBackground: operations['images.removeBackground'].endpoint,
	},
	videos: {
		generate: operations['videos.generate'].endpoint,
		edit: operations['videos.edit'].endpoint,
	},
	music: {
		generate: operations['music.generate'].endpoint,
		runSunoAction: operations['music.runSunoAction'].endpoint,
		runUdioAction: operations['music.runUdioAction'].endpoint,
		generateLyrics: operations['music.generateLyrics'].endpoint,
		importAudio: operations['music.importAudio'].endpoint,
	},
	uploads: {
		create: operations['uploads.create'].endpoint,
	},
	loras: {
		train: operations['loras.train'].endpoint,
		list: operations['loras.list'].endpoint,
		get: operations['loras.get'].endpoint,
		delete: operations['loras.delete'].endpoint,
	},
	assets: {
		create: operations['assets.create'].endpoint,
		get: operations['assets.get'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'account.get': {
		input: operations['account.get'].input,
		output: operations['account.get'].output,
	},
	'models.list': {
		input: operations['models.list'].input,
		output: operations['models.list'].output,
	},
	'jobs.list': {
		input: operations['jobs.list'].input,
		output: operations['jobs.list'].output,
	},
	'jobs.download': {
		input: operations['jobs.download'].input,
		output: operations['jobs.download'].output,
	},
	'jobs.get': {
		input: operations['jobs.get'].input,
		output: operations['jobs.get'].output,
	},
	'images.generate': {
		input: operations['images.generate'].input,
		output: operations['images.generate'].output,
	},
	'images.upscale': {
		input: operations['images.upscale'].input,
		output: operations['images.upscale'].output,
	},
	'images.edit': {
		input: operations['images.edit'].input,
		output: operations['images.edit'].output,
	},
	'images.removeBackground': {
		input: operations['images.removeBackground'].input,
		output: operations['images.removeBackground'].output,
	},
	'videos.generate': {
		input: operations['videos.generate'].input,
		output: operations['videos.generate'].output,
	},
	'videos.edit': {
		input: operations['videos.edit'].input,
		output: operations['videos.edit'].output,
	},
	'music.generate': {
		input: operations['music.generate'].input,
		output: operations['music.generate'].output,
	},
	'music.runSunoAction': {
		input: operations['music.runSunoAction'].input,
		output: operations['music.runSunoAction'].output,
	},
	'music.runUdioAction': {
		input: operations['music.runUdioAction'].input,
		output: operations['music.runUdioAction'].output,
	},
	'music.generateLyrics': {
		input: operations['music.generateLyrics'].input,
		output: operations['music.generateLyrics'].output,
	},
	'music.importAudio': {
		input: operations['music.importAudio'].input,
		output: operations['music.importAudio'].output,
	},
	'uploads.create': {
		input: operations['uploads.create'].input,
		output: operations['uploads.create'].output,
	},
	'loras.train': {
		input: operations['loras.train'].input,
		output: operations['loras.train'].output,
	},
	'loras.list': {
		input: operations['loras.list'].input,
		output: operations['loras.list'].output,
	},
	'loras.get': {
		input: operations['loras.get'].input,
		output: operations['loras.get'].output,
	},
	'loras.delete': {
		input: operations['loras.delete'].input,
		output: operations['loras.delete'].output,
	},
	'assets.create': {
		input: operations['assets.create'].input,
		output: operations['assets.create'].output,
	},
	'assets.get': {
		input: operations['assets.get'].input,
		output: operations['assets.get'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Read team credits, plan, and concurrency limits.',
	},
	'models.list': {
		riskLevel: 'read',
		description:
			'List the supported model catalog, modalities and model credit ranges.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description: 'List jobs and return a cursor for the next page.',
	},
	'jobs.download': {
		riskLevel: 'read',
		description:
			'Download an Apiframe CDN file from a completed job result. Pass the path relative to result, such as [images, 0] or [video].',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Get job progress, status and available CDN results.',
	},
	'images.generate': {
		riskLevel: 'destructive',
		description:
			'Queue an image generation. The selected model and settings determine the credit cost.',
	},
	'images.upscale': {
		riskLevel: 'destructive',
		description:
			'Queue image upscaling with Clarity. This operation consumes credits.',
	},
	'images.edit': {
		riskLevel: 'destructive',
		description:
			'Queue an image edit with a mask or outpainting settings. This operation consumes credits.',
	},
	'images.removeBackground': {
		riskLevel: 'destructive',
		description:
			'Queue background removal. The selected model determines the credit cost.',
	},
	'videos.generate': {
		riskLevel: 'destructive',
		description:
			'Queue video generation. Duration, audio, resolution and model determine the credit cost.',
	},
	'videos.edit': {
		riskLevel: 'destructive',
		description:
			'Queue a video transformation with a prompt. This operation consumes credits.',
	},
	'music.generate': {
		riskLevel: 'destructive',
		description:
			'Queue music generation. The model and output settings determine the credit cost.',
	},
	'music.runSunoAction': {
		riskLevel: 'destructive',
		description:
			'Extend, cover, add vocals or split stems from a Suno job. Each action consumes credits.',
	},
	'music.runUdioAction': {
		riskLevel: 'destructive',
		description:
			'Queue an extension or remix of an existing Udio job. This operation consumes credits.',
	},
	'music.generateLyrics': {
		riskLevel: 'destructive',
		description:
			'Queue Udio lyric generation. This operation consumes credits.',
	},
	'music.importAudio': {
		riskLevel: 'destructive',
		description:
			'Import an audio URL into Udio for use in subsequent music actions.',
	},
	'uploads.create': {
		riskLevel: 'destructive',
		description:
			'Upload one image, video or audio file and return its short-lived CDN URL.',
	},
	'loras.train': {
		riskLevel: 'destructive',
		description:
			'Train a LoRA from 15 to 30 subject images. Costs two credits up front, refunded if training fails.',
	},
	'loras.list': {
		riskLevel: 'read',
		description: 'List trained LoRAs and return the cursor for the next page.',
	},
	'loras.get': {
		riskLevel: 'read',
		description: 'Get LoRA metadata and training status.',
	},
	'loras.delete': {
		riskLevel: 'destructive',
		description: 'Archive a trained LoRA.',
	},
	'assets.create': {
		riskLevel: 'destructive',
		description: 'Ingest a media URL as a reusable team asset.',
	},
	'assets.get': {
		riskLevel: 'read',
		description: 'Read an asset status and its media URL.',
	},
} as const;
