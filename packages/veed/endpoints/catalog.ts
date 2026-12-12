// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'cleanAudio.submit': define(
		'POST',
		'/v1/clean-audio',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			body: z.strictObject({
				audio_url: z
					.url({ protocol: /^https?$/ })
					.min(1)
					.max(8192),
				normalize_loudness: z.boolean().optional(),
				output_format: z.enum(['flac', 'wav']).optional(),
				strength: z.number().min(0).max(1).optional(),
				target_lufs: z
					.number()
					.min(-40)
					.max(-8)
					.nullish()
					.transform((value) => value ?? undefined),
			}),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							audio: z
								.looseObject({
									content_type: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.number().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'cleanAudioVideo.submit': define(
		'POST',
		'/v1/clean-audio-video',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			body: z.strictObject({
				normalize_loudness: z.boolean().optional(),
				strength: z.number().min(0).max(1).optional(),
				target_lufs: z
					.number()
					.min(-40)
					.max(-8)
					.nullish()
					.transform((value) => value ?? undefined),
				video_url: z
					.url({ protocol: /^https?$/ })
					.min(1)
					.max(8192),
			}),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							video: z
								.looseObject({
									content_type: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.number().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'cleanAudioVideo.get': define(
		'GET',
		'/v1/clean-audio-video/{job_id}',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			job_id: z.uuid(),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							video: z
								.looseObject({
									content_type: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.number().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'cleanAudio.get': define(
		'GET',
		'/v1/clean-audio/{job_id}',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			job_id: z.uuid(),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							audio: z
								.looseObject({
									content_type: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.number().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'dubbing.submit': define(
		'POST',
		'/v1/dubbing',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			body: z.strictObject({
				source_language: z.string().optional(),
				target_language: z.string().min(1),
				video_url: z
					.url({ protocol: /^https?$/ })
					.min(1)
					.max(8192),
			}),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							video: z
								.looseObject({
									content_type: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.number().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'dubbingPro.submit': define(
		'POST',
		'/v1/dubbing-pro',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			body: z.strictObject({
				source_language: z.string().optional(),
				target_language: z.string().min(1),
				video_url: z
					.url({ protocol: /^https?$/ })
					.min(1)
					.max(8192),
				voice_cloning_strength: z.int().min(0).max(10).optional(),
			}),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							video: z
								.looseObject({
									content_type: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.number().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'dubbingPro.get': define(
		'GET',
		'/v1/dubbing-pro/{job_id}',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			job_id: z.uuid(),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							video: z
								.looseObject({
									content_type: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.number().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'dubbing.get': define(
		'GET',
		'/v1/dubbing/{job_id}',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			job_id: z.uuid(),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							video: z
								.looseObject({
									content_type: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.number().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'fabric.submit': define(
		'POST',
		'/v1/fabric-1.0',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			body: z.strictObject({
				audio_url: z
					.url({ protocol: /^https?$/ })
					.min(1)
					.max(8192),
				image_url: z
					.url({ protocol: /^https?$/ })
					.min(1)
					.max(8192),
				resolution: z.enum(['720p', '480p']),
			}),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							video: z
								.looseObject({
									content_type: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.number().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'fabric.get': define(
		'GET',
		'/v1/fabric-1.0/{job_id}',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			job_id: z.uuid(),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							video: z
								.looseObject({
									content_type: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.number().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'fabricH3.submit': define(
		'POST',
		'/v1/fabric-h3',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			body: z.strictObject({
				audio_url: z
					.url({ protocol: /^https?$/ })
					.min(1)
					.max(8192),
				image_url: z
					.url({ protocol: /^https?$/ })
					.min(1)
					.max(8192),
				prompt: z.string().max(2000).optional(),
				resolution: z.enum(['768p', '1080p', '2k']).optional(),
			}),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							video: z
								.looseObject({
									content_type: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.number().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'fabricH3.get': define(
		'GET',
		'/v1/fabric-h3/{job_id}',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			job_id: z.uuid(),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							video: z
								.looseObject({
									content_type: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.number().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'lipsync.submit': define(
		'POST',
		'/v1/lipsync-2.0',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			body: z.strictObject({
				audio_url: z
					.url({ protocol: /^https?$/ })
					.min(1)
					.max(8192),
				video_url: z
					.url({ protocol: /^https?$/ })
					.min(1)
					.max(8192),
			}),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							video: z
								.looseObject({
									content_type: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.number().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'lipsync.get': define(
		'GET',
		'/v1/lipsync-2.0/{job_id}',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			job_id: z.uuid(),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							video: z
								.looseObject({
									content_type: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.number().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'reframe.submit': define(
		'POST',
		'/v1/reframe',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			body: z.strictObject({
				accent_color: z.string().optional(),
				captions: z
					.enum(['none', 'clean', 'boxed', 'highlight', 'pill'])
					.optional(),
				video_url: z
					.url({ protocol: /^https?$/ })
					.min(1)
					.max(8192),
			}),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							video: z
								.looseObject({
									content_type: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.number().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'reframe.get': define(
		'GET',
		'/v1/reframe/{job_id}',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			job_id: z.uuid(),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							video: z
								.looseObject({
									content_type: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.number().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'backgroundRemoval.submit': define(
		'POST',
		'/v1/video-background-removal',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			body: z.strictObject({
				output_codec: z.enum(['vp9', 'h264']).optional(),
				refine_foreground_edges: z.boolean().optional(),
				subject_is_person: z.boolean().optional(),
				video_url: z
					.url({ protocol: /^https?$/ })
					.min(1)
					.max(8192),
			}),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							files: z
								.array(
									z.looseObject({
										content_type: z.unknown().nullish(),
										file_name: z.unknown().nullish(),
										file_size: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'backgroundRemovalFast.submit': define(
		'POST',
		'/v1/video-background-removal-fast',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			body: z.strictObject({
				output_codec: z.enum(['vp9', 'h264']).optional(),
				refine_foreground_edges: z.boolean().optional(),
				subject_is_person: z.boolean().optional(),
				video_url: z
					.url({ protocol: /^https?$/ })
					.min(1)
					.max(8192),
			}),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							files: z
								.array(
									z.looseObject({
										content_type: z.unknown().nullish(),
										file_name: z.unknown().nullish(),
										file_size: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'backgroundRemovalFast.get': define(
		'GET',
		'/v1/video-background-removal-fast/{job_id}',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			job_id: z.uuid(),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							files: z
								.array(
									z.looseObject({
										content_type: z.unknown().nullish(),
										file_name: z.unknown().nullish(),
										file_size: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'backgroundRemovalGreenScreen.submit': define(
		'POST',
		'/v1/video-background-removal-green-screen',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			body: z.strictObject({
				output_codec: z.enum(['vp9', 'h264']).optional(),
				spill_suppression_strength: z.number().min(0).max(1).optional(),
				video_url: z
					.url({ protocol: /^https?$/ })
					.min(1)
					.max(8192),
			}),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							files: z
								.array(
									z.looseObject({
										content_type: z.unknown().nullish(),
										file_name: z.unknown().nullish(),
										file_size: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'backgroundRemovalGreenScreen.get': define(
		'GET',
		'/v1/video-background-removal-green-screen/{job_id}',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			job_id: z.uuid(),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							files: z
								.array(
									z.looseObject({
										content_type: z.unknown().nullish(),
										file_name: z.unknown().nullish(),
										file_size: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'backgroundRemoval.get': define(
		'GET',
		'/v1/video-background-removal/{job_id}',
		{
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
			job_id: z.uuid(),
		},
		z.looseObject({
			$schema: z.string().nullish(),
			data: z
				.looseObject({
					credits_charged: z.number().nullish(),
					credits_estimated: z.number().nullish(),
					error: z
						.looseObject({
							code: z.string().nullish(),
							details: z
								.array(
									z.looseObject({
										field: z.unknown().nullish(),
										message: z.unknown().nullish(),
										type: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					job_id: z.string().nullish(),
					result: z
						.looseObject({
							files: z
								.array(
									z.looseObject({
										content_type: z.unknown().nullish(),
										file_name: z.unknown().nullish(),
										file_size: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'media.download': define(
		'GET',
		'/v1/{model}/{job_id}',
		{
			model: z.enum([
				'clean-audio',
				'clean-audio-video',
				'dubbing',
				'dubbing-pro',
				'fabric-1.0',
				'fabric-h3',
				'lipsync-2.0',
				'reframe',
				'video-background-removal',
				'video-background-removal-fast',
				'video-background-removal-green-screen',
			]),
			job_id: z.uuid(),
			fileIndex: z.int().nonnegative().optional(),
			storeIO: z.boolean().optional(),
			mediaExpirationSeconds: z.int().positive().max(2147483647).optional(),
		},
		FileOutputSchema,
		{ download: true },
	),
} as const;
export const endpoints = {
	cleanAudio: {
		submit: operations['cleanAudio.submit'].endpoint,
		get: operations['cleanAudio.get'].endpoint,
	},
	cleanAudioVideo: {
		submit: operations['cleanAudioVideo.submit'].endpoint,
		get: operations['cleanAudioVideo.get'].endpoint,
	},
	dubbing: {
		submit: operations['dubbing.submit'].endpoint,
		get: operations['dubbing.get'].endpoint,
	},
	dubbingPro: {
		submit: operations['dubbingPro.submit'].endpoint,
		get: operations['dubbingPro.get'].endpoint,
	},
	fabric: {
		submit: operations['fabric.submit'].endpoint,
		get: operations['fabric.get'].endpoint,
	},
	fabricH3: {
		submit: operations['fabricH3.submit'].endpoint,
		get: operations['fabricH3.get'].endpoint,
	},
	lipsync: {
		submit: operations['lipsync.submit'].endpoint,
		get: operations['lipsync.get'].endpoint,
	},
	reframe: {
		submit: operations['reframe.submit'].endpoint,
		get: operations['reframe.get'].endpoint,
	},
	backgroundRemoval: {
		submit: operations['backgroundRemoval.submit'].endpoint,
		get: operations['backgroundRemoval.get'].endpoint,
	},
	backgroundRemovalFast: {
		submit: operations['backgroundRemovalFast.submit'].endpoint,
		get: operations['backgroundRemovalFast.get'].endpoint,
	},
	backgroundRemovalGreenScreen: {
		submit: operations['backgroundRemovalGreenScreen.submit'].endpoint,
		get: operations['backgroundRemovalGreenScreen.get'].endpoint,
	},
	media: {
		download: operations['media.download'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'cleanAudio.submit': {
		input: operations['cleanAudio.submit'].input,
		output: operations['cleanAudio.submit'].output,
	},
	'cleanAudioVideo.submit': {
		input: operations['cleanAudioVideo.submit'].input,
		output: operations['cleanAudioVideo.submit'].output,
	},
	'cleanAudioVideo.get': {
		input: operations['cleanAudioVideo.get'].input,
		output: operations['cleanAudioVideo.get'].output,
	},
	'cleanAudio.get': {
		input: operations['cleanAudio.get'].input,
		output: operations['cleanAudio.get'].output,
	},
	'dubbing.submit': {
		input: operations['dubbing.submit'].input,
		output: operations['dubbing.submit'].output,
	},
	'dubbingPro.submit': {
		input: operations['dubbingPro.submit'].input,
		output: operations['dubbingPro.submit'].output,
	},
	'dubbingPro.get': {
		input: operations['dubbingPro.get'].input,
		output: operations['dubbingPro.get'].output,
	},
	'dubbing.get': {
		input: operations['dubbing.get'].input,
		output: operations['dubbing.get'].output,
	},
	'fabric.submit': {
		input: operations['fabric.submit'].input,
		output: operations['fabric.submit'].output,
	},
	'fabric.get': {
		input: operations['fabric.get'].input,
		output: operations['fabric.get'].output,
	},
	'fabricH3.submit': {
		input: operations['fabricH3.submit'].input,
		output: operations['fabricH3.submit'].output,
	},
	'fabricH3.get': {
		input: operations['fabricH3.get'].input,
		output: operations['fabricH3.get'].output,
	},
	'lipsync.submit': {
		input: operations['lipsync.submit'].input,
		output: operations['lipsync.submit'].output,
	},
	'lipsync.get': {
		input: operations['lipsync.get'].input,
		output: operations['lipsync.get'].output,
	},
	'reframe.submit': {
		input: operations['reframe.submit'].input,
		output: operations['reframe.submit'].output,
	},
	'reframe.get': {
		input: operations['reframe.get'].input,
		output: operations['reframe.get'].output,
	},
	'backgroundRemoval.submit': {
		input: operations['backgroundRemoval.submit'].input,
		output: operations['backgroundRemoval.submit'].output,
	},
	'backgroundRemovalFast.submit': {
		input: operations['backgroundRemovalFast.submit'].input,
		output: operations['backgroundRemovalFast.submit'].output,
	},
	'backgroundRemovalFast.get': {
		input: operations['backgroundRemovalFast.get'].input,
		output: operations['backgroundRemovalFast.get'].output,
	},
	'backgroundRemovalGreenScreen.submit': {
		input: operations['backgroundRemovalGreenScreen.submit'].input,
		output: operations['backgroundRemovalGreenScreen.submit'].output,
	},
	'backgroundRemovalGreenScreen.get': {
		input: operations['backgroundRemovalGreenScreen.get'].input,
		output: operations['backgroundRemovalGreenScreen.get'].output,
	},
	'backgroundRemoval.get': {
		input: operations['backgroundRemoval.get'].input,
		output: operations['backgroundRemoval.get'].output,
	},
	'media.download': {
		input: operations['media.download'].input,
		output: operations['media.download'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'cleanAudio.submit': {
		riskLevel: 'destructive',
		description:
			'Start an asynchronous job that removes background noise from speech, with the same model that powers Clean Audio in the VEED editor. Returns the cleaned recording as an audio file VEED charges credits when the job completes.',
	},
	'cleanAudioVideo.submit': {
		riskLevel: 'destructive',
		description:
			'Start an asynchronous job that removes background noise from speech, with the same model that powers Clean Audio in the VEED editor. Keeps the picture as it is and replaces only the audio track VEED charges credits when the job completes.',
	},
	'cleanAudioVideo.get': {
		riskLevel: 'read',
		description:
			'Retrieve the current state of a clean audio (video) job by its `job_id`.',
	},
	'cleanAudio.get': {
		riskLevel: 'read',
		description:
			'Retrieve the current state of a clean audio job by its `job_id`.',
	},
	'dubbing.submit': {
		riskLevel: 'destructive',
		description:
			"Start an asynchronous job that translates the speech in a video into another language, clones each speaker's voice to say the translation, and lip-syncs their faces to it. Returns the dubbed video VEED charges credits when the job completes.",
	},
	'dubbingPro.submit': {
		riskLevel: 'destructive',
		description:
			"Start an asynchronous job that translates the speech in a video into another language, clones each speaker's voice to say the translation, and lip-syncs their faces to it. Returns the dubbed video VEED charges credits when the job completes.",
	},
	'dubbingPro.get': {
		riskLevel: 'read',
		description:
			'Retrieve the current state of a dubbing pro job by its `job_id`.',
	},
	'dubbing.get': {
		riskLevel: 'read',
		description: 'Retrieve the current state of a dubbing job by its `job_id`.',
	},
	'fabric.submit': {
		riskLevel: 'destructive',
		description:
			'Start an asynchronous job that animates a source image to lip-sync it to an audio track, producing a talking video at the resolution you choose VEED charges credits when the job completes.',
	},
	'fabric.get': {
		riskLevel: 'read',
		description:
			'Retrieve the current state of a fabric-1.0 job by its `job_id`.',
	},
	'fabricH3.submit': {
		riskLevel: 'destructive',
		description:
			'Start an asynchronous job that animates a source image to speak an audio recording. A text prompt can describe the scene and the motion VEED charges credits when the job completes.',
	},
	'fabricH3.get': {
		riskLevel: 'read',
		description:
			'Retrieve the current state of a Fabric H3 job by its `job_id`.',
	},
	'lipsync.submit': {
		riskLevel: 'destructive',
		description:
			"Start an asynchronous job that re-renders a source video with the speaker's mouth matched to a new audio track — for dubbing, voice replacement, or a cleaner take VEED charges credits when the job completes.",
	},
	'lipsync.get': {
		riskLevel: 'read',
		description:
			'Retrieve the current state of a Lipsync 2.0 job by its `job_id`.',
	},
	'reframe.submit': {
		riskLevel: 'destructive',
		description:
			'Start an asynchronous job that turns a landscape video into a vertical 9:16 video. For each shot, the model picks a layout from the frames, the faces, who is speaking and the transcript: it follows the speaker, tracks a moving subject, fits a wide view, or stacks two panels (two people talking, or a speaker and their slides). Captions can be burned in VEED charges credits when the job completes.',
	},
	'reframe.get': {
		riskLevel: 'read',
		description: 'Retrieve the current state of a reframe job by its `job_id`.',
	},
	'backgroundRemoval.submit': {
		riskLevel: 'destructive',
		description:
			'Start an asynchronous job that removes the background from a source video, keeping only the foreground subject. Accepts source videos up to 4K VEED charges credits when the job completes.',
	},
	'backgroundRemovalFast.submit': {
		riskLevel: 'destructive',
		description:
			'Start an asynchronous job that removes the background from a source video, keeping only the foreground subject. Faster generation; accepts source videos up to full HD (1080p) VEED charges credits when the job completes.',
	},
	'backgroundRemovalFast.get': {
		riskLevel: 'read',
		description:
			'Retrieve the current state of a video background removal (fast) job by its `job_id`.',
	},
	'backgroundRemovalGreenScreen.submit': {
		riskLevel: 'destructive',
		description:
			'Start an asynchronous job that keys the green screen out of a source video, keeping only the foreground subject. For footage shot against a green screen: the backdrop is keyed out rather than segmented, which is faster and cleaner than the segmenting models when a green screen is available VEED charges credits when the job completes.',
	},
	'backgroundRemovalGreenScreen.get': {
		riskLevel: 'read',
		description:
			'Retrieve the current state of a video background removal (green screen) job by its `job_id`.',
	},
	'backgroundRemoval.get': {
		riskLevel: 'read',
		description:
			'Retrieve the current state of a video background removal job by its `job_id`.',
	},
	'media.download': {
		riskLevel: 'read',
		description:
			'Download a generated audio or video file from a completed job. Files are limited to 25 MiB.',
	},
} as const;
