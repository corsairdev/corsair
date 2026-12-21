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

export const leonardoEndpointInputSchemas = {
	'models.available': z.strictObject({}),
	'generations.submit': z.strictObject({
		body: z.strictObject({
			model: z.string().min(1),
			parameters: z.record(z.string(), z.unknown()),
			public: z.boolean().optional(),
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
	'blueprints.getBlueprintById': z.strictObject({ id: pathId }),
	'blueprints.getBlueprintVersionsByBlueprintId': z.strictObject({
		id: pathId,
	}),
	'blueprintExecutions.executeBlueprint': z.strictObject({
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
	'blueprintExecutions.getBlueprintExecution': z.strictObject({ id: pathId }),
	'blueprintExecutions.getBlueprintExecutionGenerations': z.strictObject({
		id: pathId,
		first: z.number().int().min(1).max(100).optional(),
		after: z.string().min(1).optional(),
		last: z.number().int().min(1).max(100).optional(),
		before: z.string().min(1).optional(),
	}),
	'datasets.createDataset': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional().nullable(),
		}),
	}),
	'datasets.getDatasetById': z.strictObject({ id: pathId }),
	'datasets.deleteDatasetById': z.strictObject({ id: pathId }),
	'elements.getElementById': z.strictObject({ id: z.number().int() }),
	'elements.deleteElementById': z.strictObject({ id: z.number().int() }),
	'elements.getCustomElementsByUserId': z.strictObject({ userId: pathId }),
	'elements.createElement': z.strictObject({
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
	'elements.listElements': z.strictObject({}),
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
		id: pathId,
		downloadIndex: z.number().int().nonnegative().optional(),
	}),
	'generations.deleteGenerationById': z.strictObject({ id: pathId }),
	'generations.getGenerationsByUserId': z.strictObject({
		offset: z.number().int().optional(),
		limit: z.number().int().optional(),
		userId: pathId,
	}),
	'initImage.getInitImageById': z.strictObject({ id: pathId }),
	'initImage.deleteInitImageById': z.strictObject({ id: pathId }),
	'media.getUploadedMediaById': z.strictObject({ id: pathId }),
	'media.deleteUploadedMediaById': z.strictObject({ id: pathId }),
	'generationsImageToVideo.createImageToVideoGeneration': z.strictObject({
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
	'generationsTextToVideo.createTextToVideoGeneration': z.strictObject({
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
	'models.createModel': z.strictObject({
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
	'models.getModelById': z.strictObject({ id: pathId }),
	'models.deleteModelById': z.strictObject({ id: pathId }),
	'models.getCustomModelsByUserId': z.strictObject({ userId: pathId }),
	'models.platform': z.strictObject({}),
	'prompt.promptRandom': z.strictObject({}),
	'prompt.promptImprove': z.strictObject({
		body: z.strictObject({
			prompt: z.string().min(1),
			promptInstructions: z.string().min(1).optional().nullable(),
			isVideo: z.boolean().optional().nullable(),
		}),
	}),
	'variations.createVariationUpscale': z.strictObject({
		body: z.strictObject({ id: z.string().min(1) }),
	}),
	'variations.createVariationNoBG': z.strictObject({
		body: z.strictObject({
			id: z.string().min(1),
			isVariation: z.boolean().optional(),
		}),
	}),
	'variations.getVariationById': z.strictObject({ id: pathId }),
	'motionVariations.getMotionVariationById': z.strictObject({ id: pathId }),
	'uploads.uploadDatasetImage': z.strictObject({
		datasetId: pathId,
		body: z.strictObject({ extension: z.string().min(1) }),
		file: file.optional(),
	}),
	'uploads.uploadDatasetImageFromGen': z.strictObject({
		datasetId: pathId,
		body: z.strictObject({ generatedImageId: z.string().min(1) }),
	}),
	'uploads.uploadInitImage': z.strictObject({
		body: z.strictObject({ extension: z.string().min(1) }),
		file: file.optional(),
	}),
	'uploads.uploadCanvasInitImage': z.strictObject({
		body: z.strictObject({
			initExtension: z.string().min(1),
			maskExtension: z.string().min(1),
		}),
	}),
	'uploads.uploadMedia': z.strictObject({
		body: z.strictObject({
			extension: z.string().min(1),
			originalFilename: z.string().min(1).optional().nullable(),
			teamId: z.string().min(1).optional().nullable(),
		}),
		file: file.optional(),
	}),
	'variations.performInstantRefine': z.strictObject({
		body: z.strictObject({
			imageDataUrl: z.string().min(1),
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
	'variations.performAlchemyUpscaleLCM': z.strictObject({
		body: z.strictObject({
			imageDataUrl: z.string().min(1),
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
	'variations.createLCMGeneration': z.strictObject({
		body: z.strictObject({
			imageDataUrl: z.string().min(1),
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
	'variations.createVariationUnzoom': z.strictObject({
		body: z.strictObject({
			id: z.string().min(1).optional(),
			isVariation: z.boolean().optional().nullable(),
		}),
	}),
	'variations.createUniversalUpscalerJob': z.strictObject({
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
	}),
};
export const leonardoEndpointOutputSchemas = {
	'models.available': z.looseObject({
		productionApiAvailableModels: z.array(
			z.looseObject({
				id: z.string(),
				name: z.string().nullish(),
				parameters: z.record(z.string(), z.unknown()).nullish(),
			}),
		),
	}),
	'generations.submit': z.looseObject({ generationId: z.string() }),
	'generations.sync': z.looseObject({
		id: z.string(),
		cost: z
			.looseObject({ amount: z.string(), unit: z.string() })
			.optional()
			.nullable(),
		results: z.array(z.looseObject({ contentType: z.string() })),
		blockedCount: numeric,
	}),
	'blueprints.getBlueprintById': z.union([
		z.looseObject({
			blueprint: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		z.array(z.looseObject({ message: z.string() })),
	]),
	'blueprints.getBlueprintVersionsByBlueprintId': z.union([
		z.looseObject({
			blueprintVersions: z
				.record(z.string(), z.unknown())
				.optional()
				.nullable(),
		}),
		z.array(z.looseObject({ message: z.string() })),
	]),
	'blueprintExecutions.executeBlueprint': z.union([
		z.looseObject({ executeBlueprint: z.looseObject({ akUUID: z.string() }) }),
		z.array(z.looseObject({ message: z.string() })),
	]),
	'blueprintExecutions.getBlueprintExecution': z.union([
		z.looseObject({
			blueprintExecution: z
				.looseObject({
					akUUID: z.union([z.string(), z.unknown()]),
					status: z.string(),
					inputs: z.array(
						z.looseObject({
							nodeId: z.string(),
							settingName: z.string(),
							value: z.union([z.string(), z.array(z.unknown())]),
						}),
					),
					public: z.union([z.boolean(), z.unknown()]),
					createdAt: z.string(),
				})
				.optional()
				.nullable(),
		}),
		z.array(z.looseObject({ message: z.string() })),
	]),
	'blueprintExecutions.getBlueprintExecutionGenerations': z.looseObject({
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
						akUUID: z.union([z.string(), z.unknown()]),
						status: z.string(),
						generationId: z.string(),
					}),
				}),
			),
		}),
	}),
	'datasets.createDataset': z.looseObject({
		insert_datasets_one: z
			.looseObject({ id: z.string().optional().nullable() })
			.nullable(),
	}),
	'datasets.getDatasetById': z.looseObject({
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
	'datasets.deleteDatasetById': z.looseObject({
		delete_datasets_by_pk: z
			.looseObject({ id: z.string().optional().nullable() })
			.nullable(),
	}),
	'elements.getElementById': z.looseObject({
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
	'elements.deleteElementById': z.looseObject({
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
	'elements.createElement': z.looseObject({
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
	'elements.listElements': z.looseObject({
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
		.extend({
			download: z
				.object({ contentType: z.string(), contentBase64: z.string() })
				.optional(),
		}),
	'generations.deleteGenerationById': z.looseObject({
		delete_generations_by_pk: z
			.looseObject({ id: z.string().optional().nullable() })
			.nullable(),
	}),
	'generations.getGenerationsByUserId': z.looseObject({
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
	'initImage.getInitImageById': z.looseObject({
		init_images_by_pk: z
			.looseObject({
				createdAt: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				url: z.string().optional().nullable(),
			})
			.nullable(),
	}),
	'initImage.deleteInitImageById': z.looseObject({
		delete_init_images_by_pk: z
			.looseObject({ id: z.string().optional().nullable() })
			.nullable(),
	}),
	'media.getUploadedMediaById': z.looseObject({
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
	'media.deleteUploadedMediaById': z.looseObject({
		delete_uploaded_media_by_pk: z
			.looseObject({ id: z.string().optional().nullable() })
			.nullable(),
	}),
	'generationsImageToVideo.createImageToVideoGeneration': z.looseObject({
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
	'generationsTextToVideo.createTextToVideoGeneration': z.looseObject({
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
	'models.createModel': z.looseObject({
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
	'models.getModelById': z.looseObject({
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
	'models.deleteModelById': z.looseObject({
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
	'models.platform': z.looseObject({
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
	'prompt.promptRandom': z.looseObject({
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
	'prompt.promptImprove': z.looseObject({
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
	'variations.createVariationUpscale': z.union([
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
	'variations.createVariationNoBG': z.looseObject({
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
	'variations.getVariationById': z.looseObject({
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
	'motionVariations.getMotionVariationById': z.looseObject({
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
	'uploads.uploadDatasetImage': z.looseObject({
		uploadDatasetImage: z
			.looseObject({
				fields: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				key: z.string().optional().nullable(),
				url: z.string().optional().nullable(),
			})
			.nullable(),
	}),
	'uploads.uploadDatasetImageFromGen': z.looseObject({
		uploadDatasetImageFromGen: z
			.looseObject({ id: z.string().optional().nullable() })
			.nullable(),
	}),
	'uploads.uploadInitImage': z.looseObject({
		uploadInitImage: z
			.looseObject({
				fields: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				key: z.string().optional().nullable(),
				url: z.string().optional().nullable(),
			})
			.nullable(),
	}),
	'uploads.uploadCanvasInitImage': z.looseObject({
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
	'uploads.uploadMedia': z.looseObject({
		uploadMedia: z
			.looseObject({
				uploadId: z.string().optional().nullable(),
				url: z.string().optional().nullable(),
				fields: z.string().optional().nullable(),
			})
			.nullable(),
	}),
	'variations.performInstantRefine': z.looseObject({
		lcmGenerationJob: z
			.looseObject({
				imageDataUrl: z.array(z.string()).optional().nullable(),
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
	'variations.performAlchemyUpscaleLCM': z.looseObject({
		lcmGenerationJob: z
			.looseObject({
				imageDataUrl: z.array(z.string()).optional().nullable(),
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
	'variations.createLCMGeneration': z.looseObject({
		lcmGenerationJob: z
			.looseObject({
				imageDataUrl: z.array(z.string()).optional().nullable(),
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
	'variations.createVariationUnzoom': z.looseObject({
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
	'variations.createUniversalUpscalerJob': z.looseObject({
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
};
