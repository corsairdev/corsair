// Contracts from https://docs.stability.ai/api-reference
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

import { FileInputSchema, FileOutputSchema } from 'corsair/http';

const job = z.looseObject({ id: z.string().min(1) });
const audio = FileOutputSchema.extend({
	seed: numeric.nullish(),
	finishReason: z.string().nullish(),
});
const recording = (max: number) =>
	z
		.string()
		.min(4)
		.max(4 * Math.ceil(max / 3))
		.base64()
		.refine((value) => Buffer.byteLength(value, 'base64') <= max);

export const stabilityEndpointInputSchemas = {
	'user.getBalance': z.strictObject({}),
	'user.getAccount': z.strictObject({}),
	'audio.getResult': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'models.cancel': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'models.remove': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'models.finalize': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ checkpoint_id: z.string().min(1) }),
	}),
	'models.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'models.list': z.strictObject({
		status: z.string().min(1).optional(),
		profile_status: z
			.enum(['running', 'passed', 'blocked', 'failed', 'stale'])
			.optional(),
		limit: z.number().int().min(1).max(100).optional(),
		cursor: z.string().min(1).optional(),
	}),
	'models.train': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	// The provider leaves nested values open, so the schema preserves fields with no documented type.
	'models.update': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			description: z.string().min(1).optional().nullable(),
			metadata: z.record(z.string(), z.unknown()).optional(),
			sample_prompts: z.array(z.string().min(1).max(1000)).length(3).optional(),
		}),
	}),
	'audio2.transform': z.strictObject({
		body: z.strictObject({
			prompt: z.string().trim().min(1),
			duration: z.number().min(1).max(190).optional(),
			seed: z.number().min(0).max(4294967294).optional(),
			steps: z.number().int().optional(),
			cfg_scale: z.number().min(1).max(25).optional(),
			model: z.enum(['stable-audio-2.5', 'stable-audio-2']).optional(),
			output_format: z.enum(['mp3', 'wav']).optional(),
			audio: z.union([recording(50000000), FileInputSchema]),
			strength: z.number().min(0).max(1).optional(),
		}),
	}),
	'audio2.inpaint': z.strictObject({
		body: z.strictObject({
			prompt: z.string().trim().min(1),
			duration: z.number().min(1).max(190).optional(),
			seed: z.number().min(0).max(4294967294).optional(),
			steps: z.number().int().min(4).max(8).optional(),
			output_format: z.enum(['mp3', 'wav']).optional(),
			audio: z.union([recording(50000000), FileInputSchema]),
			mask_start: z.number().min(0).max(190).optional(),
			mask_end: z.number().min(0).max(190).optional(),
		}),
	}),
	'audio2.generate': z.strictObject({
		body: z.strictObject({
			prompt: z.string().trim().min(1),
			duration: z.number().min(1).max(190).optional(),
			seed: z.number().min(0).max(4294967294).optional(),
			steps: z.number().int().optional(),
			cfg_scale: z.number().min(1).max(25).optional(),
			model: z.enum(['stable-audio-2.5', 'stable-audio-2']).optional(),
			output_format: z.enum(['mp3', 'wav']).optional(),
		}),
	}),
	'audio.transform': z.strictObject({
		body: z.strictObject({
			prompt: z.string().trim().min(1),
			model: z.enum(['stable-audio-3']).optional(),
			duration: z.number().min(1).max(380).optional(),
			seed: z.number().min(0).max(4294967294).optional(),
			steps: z.number().int().min(4).max(8).optional(),
			cfg_scale: z.number().min(1).max(25).optional(),
			output_format: z.enum(['mp3', 'wav']).optional(),
			strength: z.number().min(0).max(1).optional(),
			fine_tunes: z
				.array(
					z.strictObject({
						id: pathId,
						strength: z.number().min(0).max(2).optional(),
					}),
				)
				.min(1)
				.max(14)
				.optional(),
			audio: z.union([recording(100000000), FileInputSchema]),
		}),
	}),
	'audio.inpaint': z.strictObject({
		body: z.strictObject({
			prompt: z.string().trim().min(1),
			model: z.enum(['stable-audio-3']).optional(),
			duration: z.number().min(1).max(380).optional(),
			seed: z.number().min(0).max(4294967294).optional(),
			steps: z.number().int().min(4).max(8).optional(),
			cfg_scale: z.number().min(1).max(25).optional(),
			output_format: z.enum(['mp3', 'wav']).optional(),
			mask_start: z.number().min(0).max(380).optional(),
			mask_end: z.number().min(0).max(380).optional(),
			fine_tunes: z
				.array(
					z.strictObject({
						id: pathId,
						strength: z.number().min(0).max(2).optional(),
					}),
				)
				.min(1)
				.max(14)
				.optional(),
			audio: z.union([recording(100000000), FileInputSchema]),
		}),
	}),
	'audio.generate': z.strictObject({
		body: z.strictObject({
			prompt: z.string().trim().min(1),
			model: z.enum(['stable-audio-3']).optional(),
			duration: z.number().min(1).max(380).optional(),
			seed: z.number().min(0).max(4294967294).optional(),
			steps: z.number().int().min(4).max(8).optional(),
			cfg_scale: z.number().min(1).max(25).optional(),
			output_format: z.enum(['mp3', 'wav']).optional(),
			fine_tunes: z
				.array(
					z.strictObject({
						id: pathId,
						strength: z.number().min(0).max(2).optional(),
					}),
				)
				.min(1)
				.max(14)
				.optional(),
		}),
	}),
	'models.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional(),
			base_model: z.enum(['stable-audio-3']),
			sample_prompts: z.array(z.string().min(1).max(1000)).length(3),
			accept_terms: z.literal(true),
			metadata: z.record(z.string(), z.unknown()).optional(),
		}),
	}),
	'models.requestUploadUrls': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			files: z
				.array(
					z.strictObject({
						filename: z.string().min(1),
						size_bytes: z.number().int().min(1).max(157286400),
					}),
				)
				.min(1),
		}),
		source: FileInputSchema.optional(),
	}),
	'models.profile': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			files: z
				.array(
					z.strictObject({
						filename: z.string().min(1),
						caption: z.string().min(1).optional(),
					}),
				)
				.min(1),
		}),
	}),
};
export const stabilityEndpointOutputSchemas = {
	'user.getBalance': z.looseObject({ credits: numeric }),
	'user.getAccount': z.looseObject({
		email: z.string(),
		id: z.string(),
		organizations: z.array(
			z.looseObject({
				id: z.string(),
				is_default: z.boolean(),
				name: z.string(),
				role: z.string(),
			}),
		),
		profile_picture: z.string().optional().nullable(),
	}),
	'audio.getResult': z.union([
		audio,
		job.extend({ status: z.literal('in-progress') }),
	]),
	'models.cancel': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		profile_status: z.string().nullable(),
		progress: z
			.looseObject({
				checkpoints_completed: numeric,
				checkpoints_total: numeric,
			})
			.nullable(),
		error: z.looseObject({ code: z.string(), message: z.string() }).nullable(),
		base_model: z.string(),
		metadata: z.record(z.string(), z.unknown()),
		selected_checkpoint_id: z.string().nullable(),
		expires_at: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
		sample_prompts: z.array(z.string()),
		profile: z
			.looseObject({
				status: z.string(),
				profiled_at: z.string().nullable(),
				summary: z
					.looseObject({ file_count: numeric, total_duration_seconds: numeric })
					.nullable(),
				issues: z.array(
					z.looseObject({ code: z.string(), message: z.string() }),
				),
				warnings: z.array(
					z.looseObject({ code: z.string(), message: z.string() }),
				),
			})
			.nullable(),
		training_run: z
			.looseObject({
				queued_at: z.string(),
				started_at: z.string().nullable(),
				ended_at: z.string().nullable(),
			})
			.nullable(),
		checkpoints: z.array(
			z.looseObject({
				id: z.string(),
				number: numeric,
				created_at: z.string(),
				samples: z.array(
					z.looseObject({
						prompt: z.string(),
						url: z.string(),
						content_type: z.string(),
						url_expires_at: z.string(),
					}),
				),
			}),
		),
	}),
	'models.remove': z.null(),
	'models.finalize': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		profile_status: z.string().nullable(),
		progress: z
			.looseObject({
				checkpoints_completed: numeric,
				checkpoints_total: numeric,
			})
			.nullable(),
		error: z.looseObject({ code: z.string(), message: z.string() }).nullable(),
		base_model: z.string(),
		metadata: z.record(z.string(), z.unknown()),
		selected_checkpoint_id: z.string().nullable(),
		expires_at: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
		sample_prompts: z.array(z.string()),
		profile: z
			.looseObject({
				status: z.string(),
				profiled_at: z.string().nullable(),
				summary: z
					.looseObject({ file_count: numeric, total_duration_seconds: numeric })
					.nullable(),
				issues: z.array(
					z.looseObject({ code: z.string(), message: z.string() }),
				),
				warnings: z.array(
					z.looseObject({ code: z.string(), message: z.string() }),
				),
			})
			.nullable(),
		training_run: z
			.looseObject({
				queued_at: z.string(),
				started_at: z.string().nullable(),
				ended_at: z.string().nullable(),
			})
			.nullable(),
		checkpoints: z.array(
			z.looseObject({
				id: z.string(),
				number: numeric,
				created_at: z.string(),
				samples: z.array(
					z.looseObject({
						prompt: z.string(),
						url: z.string(),
						content_type: z.string(),
						url_expires_at: z.string(),
					}),
				),
			}),
		),
	}),
	'models.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		profile_status: z.string().nullable(),
		progress: z
			.looseObject({
				checkpoints_completed: numeric,
				checkpoints_total: numeric,
			})
			.nullable(),
		error: z.looseObject({ code: z.string(), message: z.string() }).nullable(),
		base_model: z.string(),
		metadata: z.record(z.string(), z.unknown()),
		selected_checkpoint_id: z.string().nullable(),
		expires_at: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
		sample_prompts: z.array(z.string()),
		profile: z
			.looseObject({
				status: z.string(),
				profiled_at: z.string().nullable(),
				summary: z
					.looseObject({ file_count: numeric, total_duration_seconds: numeric })
					.nullable(),
				issues: z.array(
					z.looseObject({ code: z.string(), message: z.string() }),
				),
				warnings: z.array(
					z.looseObject({ code: z.string(), message: z.string() }),
				),
			})
			.nullable(),
		training_run: z
			.looseObject({
				queued_at: z.string(),
				started_at: z.string().nullable(),
				ended_at: z.string().nullable(),
			})
			.nullable(),
		checkpoints: z.array(
			z.looseObject({
				id: z.string(),
				number: numeric,
				created_at: z.string(),
				samples: z.array(
					z.looseObject({
						prompt: z.string(),
						url: z.string(),
						content_type: z.string(),
						url_expires_at: z.string(),
					}),
				),
			}),
		),
	}),
	'models.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string(),
				name: z.string(),
				description: z.string().nullable(),
				status: z.string(),
				profile_status: z.string().nullable(),
				progress: z
					.looseObject({
						checkpoints_completed: numeric,
						checkpoints_total: numeric,
					})
					.nullable(),
				error: z
					.looseObject({ code: z.string(), message: z.string() })
					.nullable(),
				base_model: z.string(),
				metadata: z.record(z.string(), z.unknown()),
				selected_checkpoint_id: z.string().nullable(),
				expires_at: z.string().nullable(),
				created_at: z.string(),
				updated_at: z.string(),
			}),
		),
		next_cursor: z.string().nullable(),
	}),
	'models.train': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		profile_status: z.string().nullable(),
		progress: z
			.looseObject({
				checkpoints_completed: numeric,
				checkpoints_total: numeric,
			})
			.nullable(),
		error: z.looseObject({ code: z.string(), message: z.string() }).nullable(),
		base_model: z.string(),
		metadata: z.record(z.string(), z.unknown()),
		selected_checkpoint_id: z.string().nullable(),
		expires_at: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
		sample_prompts: z.array(z.string()),
		profile: z
			.looseObject({
				status: z.string(),
				profiled_at: z.string().nullable(),
				summary: z
					.looseObject({ file_count: numeric, total_duration_seconds: numeric })
					.nullable(),
				issues: z.array(
					z.looseObject({ code: z.string(), message: z.string() }),
				),
				warnings: z.array(
					z.looseObject({ code: z.string(), message: z.string() }),
				),
			})
			.nullable(),
		training_run: z
			.looseObject({
				queued_at: z.string(),
				started_at: z.string().nullable(),
				ended_at: z.string().nullable(),
			})
			.nullable(),
		checkpoints: z.array(
			z.looseObject({
				id: z.string(),
				number: numeric,
				created_at: z.string(),
				samples: z.array(
					z.looseObject({
						prompt: z.string(),
						url: z.string(),
						content_type: z.string(),
						url_expires_at: z.string(),
					}),
				),
			}),
		),
	}),
	'models.update': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		profile_status: z.string().nullable(),
		progress: z
			.looseObject({
				checkpoints_completed: numeric,
				checkpoints_total: numeric,
			})
			.nullable(),
		error: z.looseObject({ code: z.string(), message: z.string() }).nullable(),
		base_model: z.string(),
		metadata: z.record(z.string(), z.unknown()),
		selected_checkpoint_id: z.string().nullable(),
		expires_at: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
		sample_prompts: z.array(z.string()),
		profile: z
			.looseObject({
				status: z.string(),
				profiled_at: z.string().nullable(),
				summary: z
					.looseObject({ file_count: numeric, total_duration_seconds: numeric })
					.nullable(),
				issues: z.array(
					z.looseObject({ code: z.string(), message: z.string() }),
				),
				warnings: z.array(
					z.looseObject({ code: z.string(), message: z.string() }),
				),
			})
			.nullable(),
		training_run: z
			.looseObject({
				queued_at: z.string(),
				started_at: z.string().nullable(),
				ended_at: z.string().nullable(),
			})
			.nullable(),
		checkpoints: z.array(
			z.looseObject({
				id: z.string(),
				number: numeric,
				created_at: z.string(),
				samples: z.array(
					z.looseObject({
						prompt: z.string(),
						url: z.string(),
						content_type: z.string(),
						url_expires_at: z.string(),
					}),
				),
			}),
		),
	}),
	'audio2.transform': audio,
	'audio2.inpaint': audio,
	'audio2.generate': audio,
	'audio.transform': job,
	'audio.inpaint': job,
	'audio.generate': job,
	'models.create': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		profile_status: z.string().nullable(),
		progress: z
			.looseObject({
				checkpoints_completed: numeric,
				checkpoints_total: numeric,
			})
			.nullable(),
		error: z.looseObject({ code: z.string(), message: z.string() }).nullable(),
		base_model: z.string(),
		metadata: z.record(z.string(), z.unknown()),
		selected_checkpoint_id: z.string().nullable(),
		expires_at: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
		sample_prompts: z.array(z.string()),
		profile: z
			.looseObject({
				status: z.string(),
				profiled_at: z.string().nullable(),
				summary: z
					.looseObject({ file_count: numeric, total_duration_seconds: numeric })
					.nullable(),
				issues: z.array(
					z.looseObject({ code: z.string(), message: z.string() }),
				),
				warnings: z.array(
					z.looseObject({ code: z.string(), message: z.string() }),
				),
			})
			.nullable(),
		training_run: z
			.looseObject({
				queued_at: z.string(),
				started_at: z.string().nullable(),
				ended_at: z.string().nullable(),
			})
			.nullable(),
		checkpoints: z.array(
			z.looseObject({
				id: z.string(),
				number: numeric,
				created_at: z.string(),
				samples: z.array(
					z.looseObject({
						prompt: z.string(),
						url: z.string(),
						content_type: z.string(),
						url_expires_at: z.string(),
					}),
				),
			}),
		),
	}),
	'models.requestUploadUrls': z.looseObject({
		uploads: z.array(
			z.looseObject({
				filename: z.string(),
				method: z.string(),
				url: z.string(),
				headers: z.record(z.string(), z.string()).optional(),
				url_expires_at: z.string(),
			}),
		),
	}),
	'models.profile': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		status: z.string(),
		profile_status: z.string().nullable(),
		progress: z
			.looseObject({
				checkpoints_completed: numeric,
				checkpoints_total: numeric,
			})
			.nullable(),
		error: z.looseObject({ code: z.string(), message: z.string() }).nullable(),
		base_model: z.string(),
		metadata: z.record(z.string(), z.unknown()),
		selected_checkpoint_id: z.string().nullable(),
		expires_at: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
		sample_prompts: z.array(z.string()),
		profile: z
			.looseObject({
				status: z.string(),
				profiled_at: z.string().nullable(),
				summary: z
					.looseObject({ file_count: numeric, total_duration_seconds: numeric })
					.nullable(),
				issues: z.array(
					z.looseObject({ code: z.string(), message: z.string() }),
				),
				warnings: z.array(
					z.looseObject({ code: z.string(), message: z.string() }),
				),
			})
			.nullable(),
		training_run: z
			.looseObject({
				queued_at: z.string(),
				started_at: z.string().nullable(),
				ended_at: z.string().nullable(),
			})
			.nullable(),
		checkpoints: z.array(
			z.looseObject({
				id: z.string(),
				number: numeric,
				created_at: z.string(),
				samples: z.array(
					z.looseObject({
						prompt: z.string(),
						url: z.string(),
						content_type: z.string(),
						url_expires_at: z.string(),
					}),
				),
			}),
		),
	}),
};
