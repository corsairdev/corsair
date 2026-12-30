// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'renders.createBatch': define(
		'POST',
		'/renders/batch',
		{
			body: z.strictObject({
				export_options: z
					.strictObject({
						image_format: z.enum(['jpg', 'png', 'webp']).optional(),
						image_size: z.int().optional(),
						mode: z.enum(['view', 'download']).optional(),
					})
					.optional(),
				renders: z
					.array(
						z.strictObject({
							export_label: z.string().optional(),
							mockup_uuid: z.uuid(),
							smart_objects: z
								.array(
									z.strictObject({
										uuid: z.uuid().optional(),
										asset: z
											.strictObject({
												url: z.url({ protocol: /^https?$/ }).optional(),
												fit: z.enum(['stretch', 'contain', 'cover']).optional(),
												size: z
													.strictObject({
														width: z.int().optional(),
														height: z.int().optional(),
													})
													.optional(),
												position: z
													.strictObject({
														top: z.int().optional(),
														left: z.int().optional(),
													})
													.optional(),
												rotate: z.number().optional(),
											})
											.optional(),
										pattern: z
											.strictObject({
												enabled: z.boolean().optional(),
												scale_percent: z.number().optional(),
											})
											.optional(),
										color: z.string().optional(),
										blending_mode: z
											.enum([
												'NORMAL',
												'DISSOLVE',
												'DARKEN',
												'MULTIPLY',
												'COLOR_BURN',
												'LINEAR_BURN',
												'DARKER_COLOR',
												'LIGHTEN',
												'SCREEN',
												'COLOR_DODGE',
												'LINEAR_DODGE',
												'LIGHTER_COLOR',
												'OVERLAY',
												'SOFT_LIGHT',
												'HARD_LIGHT',
												'VIVID_LIGHT',
												'LINEAR_LIGHT',
												'PIN_LIGHT',
												'HARD_MIX',
												'DIFFERENCE',
												'EXCLUSION',
												'SUBTRACT',
												'DIVIDE',
												'HUE',
												'SATURATION',
												'COLOR',
												'LUMINOSITY',
											])
											.optional(),
										adjustment_layers: z
											.strictObject({
												brightness: z.int().optional(),
												contrast: z.int().optional(),
												opacity: z.int().optional(),
												saturation: z.int().optional(),
												vibrance: z.int().optional(),
												blur: z.int().optional(),
											})
											.optional(),
										print_area_preset_uuid: z.uuid().optional(),
										decoration_method: z
											.strictObject({
												method: z.enum([
													'universal',
													'screen_print',
													'dtg',
													'dtf',
													'uv_print',
													'laser_engrave_surface',
													'laser_engrave_deep',
													'deboss',
												]),
												options: z
													.strictObject({
														material: z
															.enum(['metal', 'leather', 'wood'])
															.optional(),
														desaturation: z.number().optional(),
														burn_darkness: z.number().optional(),
														wall_width: z.number().optional(),
														groove_darkness: z.number().optional(),
														depth: z.number().optional(),
														shadow_falloff: z.number().optional(),
														shadow_darkness: z.number().optional(),
														highlight_brightness: z.number().optional(),
														center_darkening: z.number().optional(),
													})
													.optional(),
											})
											.optional(),
									}),
								)
								.min(1),
							text_layers: z
								.array(
									z.strictObject({
										uuid: z.uuid().optional(),
										text: z.string().optional(),
										font_family: z.string().optional(),
										font_size: z.number().optional(),
										font_color: z.string().optional(),
									}),
								)
								.optional(),
						}),
					)
					.min(1),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					total_renders: z.number().nullish(),
					successful_renders: z.number().nullish(),
					failed_renders: z.number().nullish(),
					renders: z
						.array(
							z.looseObject({
								status: z.string().nullish(),
								export_path: z.string().nullish(),
								export_label: z.string().nullish(),
								mockup_uuid: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'renders.createForCollection': define(
		'POST',
		'/renders/bulk',
		{
			body: z.strictObject({
				collection_uuid: z.uuid(),
				artworks: z
					.record(z.string(), z.url({ protocol: /^https?$/ }))
					.optional(),
				colors: z.record(z.string(), z.string()).optional(),
				export_label: z.string().optional(),
				export_options: z
					.strictObject({
						image_format: z.enum(['webp', 'jpg', 'png']).optional(),
						image_size: z.int().optional(),
						mode: z.enum(['view', 'download']).optional(),
					})
					.optional(),
			}),
		},
		z.looseObject({
			success: z.boolean().nullish(),
			message: z.string().nullish(),
			data: z
				.looseObject({
					export_label: z.string().nullish(),
					exports: z
						.array(
							z.looseObject({
								url: z.string().nullish(),
								label: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'catalogs.list': define(
		'GET',
		'/catalogs',
		{},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						uuid: z.string().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						created_at: z.string().nullish(),
						created_at_timestamp: z.number().nullish(),
					}),
				)
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{},
	),
	'catalogs.create': define(
		'POST',
		'/catalogs',
		{ body: z.strictObject({ name: z.string().min(1).max(255) }) },
		z.looseObject({
			data: z
				.looseObject({
					uuid: z.string().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
					created_at_timestamp: z.number().nullish(),
				})
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'effects.createEmbroidery': define(
		'POST',
		'/tools/embroidery',
		{
			body: z
				.strictObject({
					image_url: z.url({ protocol: /^https?$/ }).optional(),
					image_data_b64: z.string().min(1).optional(),
				})
				.refine(
					(body) => Boolean(body.image_url) !== Boolean(body.image_data_b64),
					'Provide exactly one image source.',
				),
		},
		z.looseObject({
			data: z.looseObject({ export_path: z.string().nullish() }).nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'collections.list': define(
		'GET',
		'/collections',
		{
			catalog_uuid: z.uuid().optional(),
			include_all_catalogs: z.boolean().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						uuid: z.string().nullish(),
						name: z.string().nullish(),
						mockup_count: z.number().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						created_at_timestamp: z.number().nullish(),
						updated_at_timestamp: z.number().nullish(),
					}),
				)
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{ query: ['catalog_uuid', 'include_all_catalogs'] },
	),
	'collections.create': define(
		'POST',
		'/collections',
		{
			body: z.strictObject({
				name: z.string().min(1),
				catalog_uuid: z.uuid().nullable().optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					id: z.number().nullish(),
					uuid: z.string().nullish(),
					workspace_id: z.number().nullish(),
					catalog_id: z.number().nullish(),
					name: z.string().nullish(),
					slug: z.string().nullish(),
					is_published: z.number().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'mockups.list': define(
		'GET',
		'/mockups',
		{
			catalog_uuid: z.uuid().optional(),
			collection_uuid: z.uuid().optional(),
			include_all_catalogs: z.boolean().optional(),
			name: z.string().min(1).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						uuid: z.string().nullish(),
						name: z.string().nullish(),
						thumbnail: z.string().nullish(),
						smart_objects: z
							.array(
								z.looseObject({
									uuid: z.unknown().nullish(),
									name: z.unknown().nullish(),
									size: z.unknown().nullish(),
									position: z.unknown().nullish(),
									print_area_presets: z.unknown().nullish(),
								}),
							)
							.nullish(),
						text_layers: z
							.array(
								z.looseObject({
									uuid: z.unknown().nullish(),
									name: z.unknown().nullish(),
								}),
							)
							.nullish(),
						collections: z
							.array(
								z.looseObject({
									uuid: z.unknown().nullish(),
									name: z.unknown().nullish(),
								}),
							)
							.nullish(),
						thumbnails: z
							.array(
								z.looseObject({
									width: z.unknown().nullish(),
									url: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{
			query: [
				'catalog_uuid',
				'collection_uuid',
				'include_all_catalogs',
				'name',
			],
		},
	),
	'mockups.get': define(
		'GET',
		'/mockup/{uuid}',
		{ uuid: z.uuid() },
		z.looseObject({
			data: z
				.looseObject({
					uuid: z.string().nullish(),
					name: z.string().nullish(),
					thumbnail: z.string().nullish(),
					smart_objects: z
						.array(
							z.looseObject({
								uuid: z.string().nullish(),
								name: z.string().nullish(),
								size: z
									.looseObject({
										width: z.unknown().nullish(),
										height: z.unknown().nullish(),
									})
									.nullish(),
								position: z
									.looseObject({
										top: z.unknown().nullish(),
										left: z.unknown().nullish(),
									})
									.nullish(),
								print_area_presets: z.array(z.unknown()).nullish(),
							}),
						)
						.nullish(),
					text_layers: z
						.array(
							z.looseObject({
								uuid: z.string().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					collections: z
						.array(
							z.looseObject({
								uuid: z.string().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					thumbnails: z
						.array(
							z.looseObject({
								width: z.number().nullish(),
								url: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{},
	),
	'aiMockups.create': define(
		'POST',
		'/mock-anything/create',
		{
			body: z
				.strictObject({
					prompt: z.string().min(1).optional(),
					image_url: z.url({ protocol: /^https?$/ }).optional(),
					enhance_prompt: z.boolean().optional(),
					product: z
						.strictObject({
							uuid: z.uuid().optional(),
							selected_size: z.string().max(50).optional(),
							color_name: z.string().max(255).optional(),
							side: z.enum(['front', 'back']).optional(),
							decorations: z
								.array(
									z.strictObject({
										location: z.string().optional(),
										position_id: z.string().optional(),
										source: z.string().optional(),
										decoration_method: z.string().optional(),
										imprint_size: z
											.strictObject({
												width: z.number().optional(),
												height: z.number().optional(),
												unit: z.string().optional(),
											})
											.optional(),
									}),
								)
								.optional(),
						})
						.optional(),
					model: z
						.enum([
							'nano_banana_2',
							'nano_banana_3',
							'nano_banana_lite',
							'seedream_4_0',
							'seedream_4_5',
							'gpt_image_2',
						])
						.optional(),
					style: z.string().optional(),
					name: z.string().min(1).max(255).optional(),
					collections: z
						.array(
							z.strictObject({
								uuid: z.uuid().optional(),
								name: z.string().min(1).max(255).optional(),
							}),
						)
						.optional(),
					catalog_uuid: z.uuid().optional(),
				})
				.refine(
					(body) => Boolean(body.prompt) !== Boolean(body.image_url),
					'Provide exactly one of prompt or image_url.',
				)
				.refine(
					(body) => !body.style || Boolean(body.model && body.prompt),
					'A style requires a model and text prompt.',
				),
		},
		z.looseObject({
			data: z
				.looseObject({
					task_id: z.string().nullish(),
					status: z.string().nullish(),
					selected_size: z.union([z.string(), z.null()]).nullish(),
					aspect_ratio: z.union([z.string(), z.null()]).nullish(),
					side: z.union([z.string(), z.null()]).nullish(),
					model: z.union([z.string(), z.null()]).nullish(),
					warnings: z
						.array(
							z.looseObject({
								location: z.string().nullish(),
								code: z.string().nullish(),
								message: z.string().nullish(),
								requested_model: z.string().nullish(),
								model: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'aiMockups.getStatus': define(
		'GET',
		'/mock-anything/status/{taskId}',
		{ taskId: z.uuid() },
		z.union([
			z.looseObject({
				data: z
					.looseObject({
						task_id: z.string().nullish(),
						state: z.string().nullish(),
						image_url: z.unknown().nullish(),
						status: z.string().nullish(),
						mockup: z.unknown().nullish(),
						model: z.unknown().nullish(),
						warnings: z
							.array(
								z.looseObject({
									location: z.unknown().nullish(),
									code: z.unknown().nullish(),
									message: z.unknown().nullish(),
									requested_model: z.unknown().nullish(),
									model: z.unknown().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				success: z.boolean().nullish(),
				message: z.string().nullish(),
			}),
			z.looseObject({
				data: z
					.looseObject({
						task_id: z.string().nullish(),
						state: z.string().nullish(),
						image_url: z.string().nullish(),
						status: z.string().nullish(),
						selected_size: z.unknown().nullish(),
						aspect_ratio: z.unknown().nullish(),
						side: z.unknown().nullish(),
						model: z.unknown().nullish(),
						mockup: z
							.looseObject({
								type: z.string().nullish(),
								uuid: z.string().nullish(),
								name: z.string().nullish(),
								thumbnail: z.string().nullish(),
								smart_objects: z.array(z.unknown()).nullish(),
								collections: z.array(z.unknown()).nullish(),
								thumbnails: z.array(z.unknown()).nullish(),
								products: z.array(z.unknown()).nullish(),
								unrendered_decorations: z.array(z.unknown()).nullish(),
							})
							.nullish(),
						warnings: z
							.array(
								z.looseObject({
									location: z.unknown().nullish(),
									code: z.unknown().nullish(),
									message: z.unknown().nullish(),
									requested_model: z.unknown().nullish(),
									model: z.unknown().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				success: z.boolean().nullish(),
				message: z.string().nullish(),
			}),
		]),
		{},
	),
	'products.search': define(
		'GET',
		'/mock-anything/products',
		{ query: z.string().min(1) },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						uuid: z.string().nullish(),
					}),
				)
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{ query: ['query'] },
	),
	'products.get': define(
		'GET',
		'/mock-anything/products/{uuid}',
		{ uuid: z.uuid() },
		z.looseObject({
			data: z
				.looseObject({
					uuid: z.string().nullish(),
					name: z.string().nullish(),
					brand: z.union([z.string(), z.null()]).nullish(),
					style_code: z.union([z.string(), z.null()]).nullish(),
					category: z.union([z.string(), z.null()]).nullish(),
					subcategory: z.union([z.string(), z.null()]).nullish(),
					decorations: z
						.array(
							z.looseObject({
								position_id: z.string().nullish(),
								location: z.string().nullish(),
								name: z.string().nullish(),
								surface: z.string().nullish(),
								sources: z.array(z.unknown()).nullish(),
								enabled: z.boolean().nullish(),
								decoration_methods: z.array(z.unknown()).nullish(),
								default_decoration_method: z.unknown().nullish(),
								candidate_decoration_methods: z.array(z.unknown()).nullish(),
							}),
						)
						.nullish(),
					colors: z
						.array(
							z.looseObject({
								name: z.string().nullish(),
								hex: z.unknown().nullish(),
							}),
						)
						.nullish(),
					supported_sizes: z.array(z.string()).nullish(),
				})
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{},
	),
	'styles.list': define(
		'GET',
		'/mock-anything/styles',
		{
			model: z
				.enum([
					'nano_banana_2',
					'nano_banana_3',
					'nano_banana_lite',
					'seedream_4_0',
					'seedream_4_5',
					'gpt_image_2',
				])
				.optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						description: z.string().nullish(),
						available_with: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{ query: ['model'] },
	),
	'motionMockups.create': define(
		'POST',
		'/motion-mockups/submit',
		{
			body: z.strictObject({
				start_image_url: z.url({ protocol: /^https?$/ }).max(2000),
				model: z.enum(['kling_v2.6', 'kling_v3_pro']).optional(),
				prompt: z.string().min(1).max(2500).optional(),
				negative_prompt: z.string().max(1000).optional(),
				duration: z.int().optional(),
				aspect_ratio: z.string().optional(),
				generate_audio: z.boolean().optional(),
				skip_discovery: z.boolean().optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					request_id: z.string().nullish(),
					status: z.string().nullish(),
					model: z.string().nullish(),
					credits: z.number().nullish(),
					status_url: z.string().nullish(),
				})
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'motionMockups.getStatus': define(
		'GET',
		'/motion-mockups/status/{requestId}',
		{ requestId: z.string().min(1) },
		z.looseObject({
			data: z
				.looseObject({
					request_id: z.string().nullish(),
					status: z.string().nullish(),
					queue_position: z.number().nullable().nullish(),
					video: z
						.looseObject({
							url: z.string().nullish(),
							content_type: z.string().nullish(),
							file_name: z.string().nullish(),
							file_size: z.number().nullable().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{},
	),
	'motionMockups.listModels': define(
		'GET',
		'/motion-mockups/models',
		{},
		z.looseObject({
			data: z
				.looseObject({
					models: z
						.array(
							z.looseObject({
								value: z.string().nullish(),
								display_name: z.string().nullish(),
								default_duration: z.string().nullish(),
								durations: z.array(z.unknown()).nullish(),
								aspect_ratios: z.array(z.unknown()).nullable().nullish(),
								default_aspect_ratio: z.string().nullable().nullish(),
								supports_aspect_ratio: z.boolean().nullish(),
							}),
						)
						.nullish(),
					default_model: z.string().nullish(),
				})
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{},
	),
	'psdFiles.upload': define(
		'POST',
		'/psd/upload',
		{
			body: z
				.strictObject({
					psd_file_url: z.url({ protocol: /^https?$/ }),
					psd_name: z.string().optional(),
					psd_category_id: z.int().optional(),
					mockup_template: z
						.strictObject({
							create_after_upload: z.boolean().optional(),
							collections: z.array(z.uuid()).optional(),
							catalog_uuid: z.uuid().optional(),
						})
						.optional(),
				})
				.refine(
					(body) =>
						!body.mockup_template?.collections?.length ||
						body.mockup_template.create_after_upload === true,
					'Creating a template is required when assigning collections.',
				),
		},
		z.looseObject({
			data: z
				.looseObject({ uuid: z.string().nullish(), name: z.string().nullish() })
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'psdFiles.delete': define(
		'POST',
		'/psd/delete',
		{
			body: z.strictObject({
				psd_uuid: z.uuid(),
				delete_related_mockups: z.boolean().optional(),
			}),
		},
		z.looseObject({
			data: z.array(z.unknown()).nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'renders.create': define(
		'POST',
		'/renders',
		{
			body: z.strictObject({
				mockup_uuid: z.uuid(),
				export_label: z.string().optional(),
				export_options: z
					.strictObject({
						image_format: z.enum(['jpg', 'png', 'webp']).optional(),
						image_size: z.int().optional(),
						mode: z.enum(['view', 'download']).optional(),
					})
					.optional(),
				smart_objects: z
					.array(
						z.strictObject({
							uuid: z.uuid().optional(),
							asset: z
								.strictObject({
									url: z.url({ protocol: /^https?$/ }).optional(),
									fit: z.enum(['stretch', 'contain', 'cover']).optional(),
									size: z
										.strictObject({
											width: z.int().optional(),
											height: z.int().optional(),
										})
										.optional(),
									position: z
										.strictObject({
											top: z.int().optional(),
											left: z.int().optional(),
										})
										.optional(),
									rotate: z.number().optional(),
								})
								.optional(),
							pattern: z
								.strictObject({
									enabled: z.boolean().optional(),
									scale_percent: z.number().optional(),
								})
								.optional(),
							color: z.string().optional(),
							blending_mode: z
								.enum([
									'NORMAL',
									'DISSOLVE',
									'DARKEN',
									'MULTIPLY',
									'COLOR_BURN',
									'LINEAR_BURN',
									'DARKER_COLOR',
									'LIGHTEN',
									'SCREEN',
									'COLOR_DODGE',
									'LINEAR_DODGE',
									'LIGHTER_COLOR',
									'OVERLAY',
									'SOFT_LIGHT',
									'HARD_LIGHT',
									'VIVID_LIGHT',
									'LINEAR_LIGHT',
									'PIN_LIGHT',
									'HARD_MIX',
									'DIFFERENCE',
									'EXCLUSION',
									'SUBTRACT',
									'DIVIDE',
									'HUE',
									'SATURATION',
									'COLOR',
									'LUMINOSITY',
								])
								.optional(),
							adjustment_layers: z
								.strictObject({
									brightness: z.int().optional(),
									contrast: z.int().optional(),
									opacity: z.int().optional(),
									saturation: z.int().optional(),
									vibrance: z.int().optional(),
									blur: z.int().optional(),
								})
								.optional(),
							print_area_preset_uuid: z.uuid().optional(),
							decoration_method: z
								.strictObject({
									method: z.enum([
										'universal',
										'screen_print',
										'dtg',
										'dtf',
										'uv_print',
										'laser_engrave_surface',
										'laser_engrave_deep',
										'deboss',
									]),
									options: z
										.strictObject({
											material: z.enum(['metal', 'leather', 'wood']).optional(),
											desaturation: z.number().optional(),
											burn_darkness: z.number().optional(),
											wall_width: z.number().optional(),
											groove_darkness: z.number().optional(),
											depth: z.number().optional(),
											shadow_falloff: z.number().optional(),
											shadow_darkness: z.number().optional(),
											highlight_brightness: z.number().optional(),
											center_darkening: z.number().optional(),
										})
										.optional(),
								})
								.optional(),
						}),
					)
					.min(1),
				text_layers: z
					.array(
						z.strictObject({
							uuid: z.uuid().optional(),
							text: z.string().optional(),
							font_family: z.string().optional(),
							font_size: z.number().optional(),
							font_color: z.string().optional(),
						}),
					)
					.optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					export_label: z.string().nullish(),
					export_path: z.string().nullish(),
				})
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'renders.createPrintFiles': define(
		'POST',
		'/renders/print-files',
		{
			body: z.strictObject({
				mockup_uuid: z.uuid(),
				export_label: z.string().optional(),
				export_options: z
					.strictObject({
						image_format: z.enum(['jpg', 'png', 'webp']).optional(),
						image_size: z.int().optional(),
						mode: z.enum(['view', 'download']).optional(),
						image_dpi: z.int().optional(),
					})
					.optional(),
				smart_objects: z
					.array(
						z.strictObject({
							uuid: z.uuid().optional(),
							asset: z
								.strictObject({
									url: z.url({ protocol: /^https?$/ }).optional(),
									fit: z.enum(['stretch', 'contain', 'cover']).optional(),
									size: z
										.strictObject({
											width: z.int().optional(),
											height: z.int().optional(),
										})
										.optional(),
									position: z
										.strictObject({
											top: z.int().optional(),
											left: z.int().optional(),
										})
										.optional(),
									rotate: z.number().optional(),
								})
								.optional(),
							pattern: z
								.strictObject({
									enabled: z.boolean().optional(),
									scale_percent: z.number().optional(),
								})
								.optional(),
							color: z.string().optional(),
							blending_mode: z
								.enum([
									'NORMAL',
									'DISSOLVE',
									'DARKEN',
									'MULTIPLY',
									'COLOR_BURN',
									'LINEAR_BURN',
									'DARKER_COLOR',
									'LIGHTEN',
									'SCREEN',
									'COLOR_DODGE',
									'LINEAR_DODGE',
									'LIGHTER_COLOR',
									'OVERLAY',
									'SOFT_LIGHT',
									'HARD_LIGHT',
									'VIVID_LIGHT',
									'LINEAR_LIGHT',
									'PIN_LIGHT',
									'HARD_MIX',
									'DIFFERENCE',
									'EXCLUSION',
									'SUBTRACT',
									'DIVIDE',
									'HUE',
									'SATURATION',
									'COLOR',
									'LUMINOSITY',
								])
								.optional(),
							adjustment_layers: z
								.strictObject({
									brightness: z.int().optional(),
									contrast: z.int().optional(),
									opacity: z.int().optional(),
									saturation: z.int().optional(),
									vibrance: z.int().optional(),
									blur: z.int().optional(),
								})
								.optional(),
							print_area_preset_uuid: z.uuid().optional(),
						}),
					)
					.min(1),
				text_layers: z
					.array(
						z.strictObject({
							uuid: z.uuid().optional(),
							text: z.string().optional(),
							font_family: z.string().optional(),
							font_size: z.number().optional(),
							font_color: z.string().optional(),
						}),
					)
					.optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					export_label: z.string().nullable().nullish(),
					print_files: z
						.array(
							z.looseObject({
								export_path: z.string().nullish(),
								smart_object_uuid: z.string().nullish(),
								smart_object_name: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{ body: 'body' },
	),
} as const;
export const endpoints = {
	renders: {
		createBatch: operations['renders.createBatch'].endpoint,
		createForCollection: operations['renders.createForCollection'].endpoint,
		create: operations['renders.create'].endpoint,
		createPrintFiles: operations['renders.createPrintFiles'].endpoint,
	},
	catalogs: {
		list: operations['catalogs.list'].endpoint,
		create: operations['catalogs.create'].endpoint,
	},
	effects: {
		createEmbroidery: operations['effects.createEmbroidery'].endpoint,
	},
	collections: {
		list: operations['collections.list'].endpoint,
		create: operations['collections.create'].endpoint,
	},
	mockups: {
		list: operations['mockups.list'].endpoint,
		get: operations['mockups.get'].endpoint,
	},
	aiMockups: {
		create: operations['aiMockups.create'].endpoint,
		getStatus: operations['aiMockups.getStatus'].endpoint,
	},
	products: {
		search: operations['products.search'].endpoint,
		get: operations['products.get'].endpoint,
	},
	styles: {
		list: operations['styles.list'].endpoint,
	},
	motionMockups: {
		create: operations['motionMockups.create'].endpoint,
		getStatus: operations['motionMockups.getStatus'].endpoint,
		listModels: operations['motionMockups.listModels'].endpoint,
	},
	psdFiles: {
		upload: operations['psdFiles.upload'].endpoint,
		delete: operations['psdFiles.delete'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'renders.createBatch': {
		input: operations['renders.createBatch'].input,
		output: operations['renders.createBatch'].output,
	},
	'renders.createForCollection': {
		input: operations['renders.createForCollection'].input,
		output: operations['renders.createForCollection'].output,
	},
	'catalogs.list': {
		input: operations['catalogs.list'].input,
		output: operations['catalogs.list'].output,
	},
	'catalogs.create': {
		input: operations['catalogs.create'].input,
		output: operations['catalogs.create'].output,
	},
	'effects.createEmbroidery': {
		input: operations['effects.createEmbroidery'].input,
		output: operations['effects.createEmbroidery'].output,
	},
	'collections.list': {
		input: operations['collections.list'].input,
		output: operations['collections.list'].output,
	},
	'collections.create': {
		input: operations['collections.create'].input,
		output: operations['collections.create'].output,
	},
	'mockups.list': {
		input: operations['mockups.list'].input,
		output: operations['mockups.list'].output,
	},
	'mockups.get': {
		input: operations['mockups.get'].input,
		output: operations['mockups.get'].output,
	},
	'aiMockups.create': {
		input: operations['aiMockups.create'].input,
		output: operations['aiMockups.create'].output,
	},
	'aiMockups.getStatus': {
		input: operations['aiMockups.getStatus'].input,
		output: operations['aiMockups.getStatus'].output,
	},
	'products.search': {
		input: operations['products.search'].input,
		output: operations['products.search'].output,
	},
	'products.get': {
		input: operations['products.get'].input,
		output: operations['products.get'].output,
	},
	'styles.list': {
		input: operations['styles.list'].input,
		output: operations['styles.list'].output,
	},
	'motionMockups.create': {
		input: operations['motionMockups.create'].input,
		output: operations['motionMockups.create'].output,
	},
	'motionMockups.getStatus': {
		input: operations['motionMockups.getStatus'].input,
		output: operations['motionMockups.getStatus'].output,
	},
	'motionMockups.listModels': {
		input: operations['motionMockups.listModels'].input,
		output: operations['motionMockups.listModels'].output,
	},
	'psdFiles.upload': {
		input: operations['psdFiles.upload'].input,
		output: operations['psdFiles.upload'].output,
	},
	'psdFiles.delete': {
		input: operations['psdFiles.delete'].input,
		output: operations['psdFiles.delete'].output,
	},
	'renders.create': {
		input: operations['renders.create'].input,
		output: operations['renders.create'].output,
	},
	'renders.createPrintFiles': {
		input: operations['renders.createPrintFiles'].input,
		output: operations['renders.createPrintFiles'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'renders.createBatch': {
		riskLevel: 'destructive',
		description:
			'Render several templates in one request. Successful images consume credits individually. The response includes successes and failures.',
	},
	'renders.createForCollection': {
		riskLevel: 'destructive',
		description:
			'Render all mockups linked to a collection using its artwork and color mappings. Credits depend on the number of outputs.',
	},
	'catalogs.list': {
		riskLevel: 'read',
		description: 'List the workspace catalogs available to the API key.',
	},
	'catalogs.create': {
		riskLevel: 'write',
		description:
			'Create a workspace catalog. Use its UUID to organize collections and templates.',
	},
	'effects.createEmbroidery': {
		riskLevel: 'destructive',
		description:
			'Apply an embroidery effect to a URL or base64 image. A successful request costs six credits.',
	},
	'collections.list': {
		riskLevel: 'read',
		description:
			'List collections in the default catalog, a specific catalog, or all catalogs.',
	},
	'collections.create': {
		riskLevel: 'write',
		description:
			'Create a collection in the specified catalog or the workspace default.',
	},
	'mockups.list': {
		riskLevel: 'read',
		description:
			'List My Templates. Filter by catalog UUID, collection UUID, or mockup name.',
	},
	'mockups.get': {
		riskLevel: 'read',
		description:
			'Get a mockup with its template layers and smart object identifiers.',
	},
	'aiMockups.create': {
		riskLevel: 'destructive',
		description:
			'Start a MockAnything task from a text prompt or a public image URL. Image generation costs four credits. Prompt costs depend on the model, and failed generations are uncharged.',
	},
	'aiMockups.getStatus': {
		riskLevel: 'read',
		description:
			'Poll an AI mockup task. On success, the response includes the generated mockup and its renderable UUID.',
	},
	'products.search': {
		riskLevel: 'read',
		description:
			'Search the print-on-demand catalog by product name to ground a mockup generation.',
	},
	'products.get': {
		riskLevel: 'read',
		description:
			'Get product colors, sizes, and decoration positions for MockAnything.',
	},
	'styles.list': {
		riskLevel: 'read',
		description:
			'List MockAnything visual styles and optionally filter by the generation model.',
	},
	'motionMockups.create': {
		riskLevel: 'destructive',
		description:
			'Queue a mockup video from an image. Credit cost depends on model, duration and audio. List models for current costs. Failed requests refund reserved credits.',
	},
	'motionMockups.getStatus': {
		riskLevel: 'read',
		description:
			'Poll a video generation request. A completed request returns its video URL.',
	},
	'motionMockups.listModels': {
		riskLevel: 'read',
		description:
			'List video models with durations, aspect ratios, and credit costs with and without audio.',
	},
	'psdFiles.upload': {
		riskLevel: 'destructive',
		description:
			'Import a PSD from a URL and optionally create a reusable template in the account.',
	},
	'psdFiles.delete': {
		riskLevel: 'destructive',
		description: 'Delete a PSD file, optionally removing its related mockups.',
	},
	'renders.create': {
		riskLevel: 'destructive',
		description:
			'Render a template with design assets and return the export URL. A successful render consumes credits.',
	},
	'renders.createPrintFiles': {
		riskLevel: 'destructive',
		description:
			'Export print-resolution files for the mockup smart objects. Each exported file consumes two credits.',
	},
} as const;
