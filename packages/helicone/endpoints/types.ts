// Contracts from https://docs.helicone.ai/swagger.json
import { z } from 'zod';

const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine((s) => s !== '.' && s !== '..' && !/[\\/?#%\u0000-\u001f]/.test(s));
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);
const filter = z.union([z.literal('all'), z.record(z.string(), z.unknown())]);

export const heliconeEndpointInputSchemas = {
	'requests.count': z.strictObject({
		body: z.strictObject({
			filter: filter,
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z
				.strictObject({
					random: z.boolean().optional(),
					created_at: z.enum(['asc', 'desc']).optional(),
					cache_created_at: z.enum(['asc', 'desc']).optional(),
					latency: z.enum(['asc', 'desc']).optional(),
					last_active: z.enum(['asc', 'desc']).optional(),
					total_tokens: z.enum(['asc', 'desc']).optional(),
					completion_tokens: z.enum(['asc', 'desc']).optional(),
					prompt_tokens: z.enum(['asc', 'desc']).optional(),
					user_id: z.enum(['asc', 'desc']).optional(),
					body_model: z.enum(['asc', 'desc']).optional(),
					is_cached: z.enum(['asc', 'desc']).optional(),
					request_prompt: z.enum(['asc', 'desc']).optional(),
					response_text: z.enum(['asc', 'desc']).optional(),
					properties: z.record(z.string(), z.unknown()).optional(),
					values: z.record(z.string(), z.unknown()).optional(),
					cost: z.enum(['asc', 'desc']).optional(),
					time_to_first_token: z.enum(['asc', 'desc']).optional(),
				})
				.optional(),
			isCached: z.boolean().optional(),
			includeInputs: z.boolean().optional(),
			isPartOfExperiment: z.boolean().optional(),
			isScored: z.boolean().optional(),
		}),
	}),
	'requests.feedback': z.strictObject({
		requestId: pathId,
		body: z.strictObject({ rating: z.boolean() }),
	}),
	'requests.setProperty': z.strictObject({
		requestId: pathId,
		body: z.strictObject({ value: z.string().min(1), key: z.string().min(1) }),
	}),
	'requests.score': z.strictObject({
		requestId: pathId,
		body: z.strictObject({ scores: z.record(z.string(), z.unknown()) }),
	}),
	'users.overview': z.strictObject({
		body: z.strictObject({
			useInterquartile: z.boolean(),
			pSize: z.enum(['p50', 'p75', 'p95', 'p99', 'p99.9']),
			filter: filter,
		}),
	}),
	'users.metrics': z.strictObject({
		body: z.strictObject({
			filter: filter,
			offset: z.number(),
			limit: z.number(),
			timeFilter: z
				.strictObject({
					endTimeUnixSeconds: z.number(),
					startTimeUnixSeconds: z.number(),
				})
				.optional(),
			timeZoneDifferenceMinutes: z.number().optional(),
			sort: z
				.strictObject({
					id: z.enum(['asc', 'desc']).optional(),
					user_id: z.enum(['asc', 'desc']).optional(),
					active_for: z.enum(['asc', 'desc']).optional(),
					first_active: z.enum(['asc', 'desc']).optional(),
					last_active: z.enum(['asc', 'desc']).optional(),
					total_requests: z.enum(['asc', 'desc']).optional(),
					average_requests_per_day_active: z.enum(['asc', 'desc']).optional(),
					average_tokens_per_request: z.enum(['asc', 'desc']).optional(),
					total_prompt_tokens: z.enum(['asc', 'desc']).optional(),
					total_completion_tokens: z.enum(['asc', 'desc']).optional(),
					cost: z.enum(['asc', 'desc']).optional(),
					rate_limited_count: z.enum(['asc', 'desc']).optional(),
				})
				.optional(),
		}),
	}),
	'sessions.count': z.strictObject({
		body: z.strictObject({
			search: z.string().min(1),
			timeFilter: z.strictObject({
				endTimeUnixMs: z.number(),
				startTimeUnixMs: z.number(),
			}),
			nameEquals: z.string().min(1).optional(),
			timezoneDifference: z.number(),
			filter: filter,
			offset: z.number().optional(),
			limit: z.number().optional(),
		}),
	}),
	'sessions.names': z.strictObject({
		body: z.strictObject({
			nameContains: z.string().min(1),
			timezoneDifference: z.number(),
			pSize: z.enum(['p50', 'p75', 'p95', 'p99', 'p99.9']).optional(),
			useInterquartile: z.boolean().optional(),
			timeFilter: z
				.strictObject({
					startTimeUnixMs: z.number(),
					endTimeUnixMs: z.number(),
				})
				.optional(),
			filter: filter.optional(),
		}),
	}),
	'sessions.metrics': z.strictObject({
		body: z.strictObject({
			nameContains: z.string().min(1),
			timezoneDifference: z.number(),
			pSize: z.enum(['p50', 'p75', 'p95', 'p99', 'p99.9']).optional(),
			useInterquartile: z.boolean().optional(),
			timeFilter: z
				.strictObject({
					startTimeUnixMs: z.number(),
					endTimeUnixMs: z.number(),
				})
				.optional(),
			filter: filter.optional(),
		}),
	}),
	'metrics.totalRequests': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'metrics.totalCost': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'metrics.averageLatency': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'metrics.averageTimeToFirstToken': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'metrics.averageTokensPerRequest': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'metrics.totalThreats': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'metrics.activeUsers': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'metrics.requestOverTime': z.strictObject({
		body: z.strictObject({
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
			filter: filter,
			dbIncrement: z
				.enum(['min', 'hour', 'day', 'week', 'month', 'year'])
				.optional(),
			timeZoneDifference: z.number(),
		}),
	}),
	'metrics.costOverTime': z.strictObject({
		body: z.strictObject({
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
			filter: filter,
			dbIncrement: z
				.enum(['min', 'hour', 'day', 'week', 'month', 'year'])
				.optional(),
			timeZoneDifference: z.number(),
		}),
	}),
	'metrics.tokensOverTime': z.strictObject({
		body: z.strictObject({
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
			filter: filter,
			dbIncrement: z
				.enum(['min', 'hour', 'day', 'week', 'month', 'year'])
				.optional(),
			timeZoneDifference: z.number(),
		}),
	}),
	'metrics.latencyOverTime': z.strictObject({
		body: z.strictObject({
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
			filter: filter,
			dbIncrement: z
				.enum(['min', 'hour', 'day', 'week', 'month', 'year'])
				.optional(),
			timeZoneDifference: z.number(),
		}),
	}),
	'metrics.timeToFirstToken': z.strictObject({
		body: z.strictObject({
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
			filter: filter,
			dbIncrement: z
				.enum(['min', 'hour', 'day', 'week', 'month', 'year'])
				.optional(),
			timeZoneDifference: z.number(),
		}),
	}),
	'metrics.usersOverTime': z.strictObject({
		body: z.strictObject({
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
			filter: filter,
			dbIncrement: z
				.enum(['min', 'hour', 'day', 'week', 'month', 'year'])
				.optional(),
			timeZoneDifference: z.number(),
		}),
	}),
	'metrics.threatsOverTime': z.strictObject({
		body: z.strictObject({
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
			filter: filter,
			dbIncrement: z
				.enum(['min', 'hour', 'day', 'week', 'month', 'year'])
				.optional(),
			timeZoneDifference: z.number(),
		}),
	}),
	'metrics.errorOverTime': z.strictObject({
		body: z.strictObject({
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
			filter: filter,
			dbIncrement: z
				.enum(['min', 'hour', 'day', 'week', 'month', 'year'])
				.optional(),
			timeZoneDifference: z.number(),
		}),
	}),
	'metrics.requestStatusOverTime': z.strictObject({
		body: z.strictObject({
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
			filter: filter,
			dbIncrement: z
				.enum(['min', 'hour', 'day', 'week', 'month', 'year'])
				.optional(),
			timeZoneDifference: z.number(),
		}),
	}),
	'metrics.requestCount': z.strictObject({
		body: z.strictObject({ filter: filter, isCached: z.boolean().optional() }),
	}),
	'metrics.models': z.strictObject({
		body: z.strictObject({
			filter: filter,
			offset: z.number(),
			limit: z.number(),
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'metrics.country': z.strictObject({
		body: z.strictObject({
			filter: filter,
			offset: z.number(),
			limit: z.number(),
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'metrics.quantiles': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
			dbIncrement: z
				.enum(['min', 'hour', 'day', 'week', 'month', 'year'])
				.optional(),
			timeZoneDifference: z.number(),
			metric: z.string().min(1),
		}),
	}),
};
export const heliconeEndpointOutputSchemas = {
	'requests.count': z.looseObject({ data: numeric, error: z.null() }),
	'requests.feedback': z.looseObject({ data: z.null(), error: z.null() }),
	'requests.setProperty': z.looseObject({ data: z.null(), error: z.null() }),
	'requests.score': z.looseObject({ data: z.null(), error: z.null() }),
	'users.overview': z.looseObject({
		data: z.looseObject({
			user_cost: z.array(
				z.looseObject({
					range_start: z.string(),
					range_end: z.string(),
					value: numeric,
				}),
			),
			request_count: z.array(
				z.looseObject({
					range_start: z.string(),
					range_end: z.string(),
					value: numeric,
				}),
			),
		}),
		error: z.null(),
	}),
	'users.metrics': z.looseObject({
		data: z.looseObject({
			hasUsers: z.boolean(),
			count: numeric,
			users: z.array(
				z.looseObject({
					id: z.string(),
					user_id: z.string(),
					active_for: numeric,
					first_active: z.string(),
					last_active: z.string(),
					total_requests: numeric,
					average_requests_per_day_active: numeric,
					average_tokens_per_request: numeric,
					total_completion_tokens: numeric,
					total_prompt_tokens: numeric,
					cost: numeric,
				}),
			),
		}),
		error: z.null(),
	}),
	'sessions.count': z.looseObject({
		data: z.looseObject({
			count: numeric,
			total_cost: numeric,
			avg_cost: numeric,
			avg_latency: numeric,
			avg_requests: numeric,
		}),
		error: z.null(),
	}),
	'sessions.names': z.looseObject({
		data: z.array(
			z.looseObject({
				name: z.string(),
				created_at: z.string(),
				last_used: z.string(),
				first_used: z.string(),
				session_count: numeric,
				avg_latency: numeric,
			}),
		),
		error: z.null(),
	}),
	'sessions.metrics': z.looseObject({
		data: z.looseObject({
			session_count: z.array(
				z.looseObject({
					range_start: z.string(),
					range_end: z.string(),
					value: numeric,
				}),
			),
			session_duration: z.array(
				z.looseObject({
					range_start: z.string(),
					range_end: z.string(),
					value: numeric,
				}),
			),
			session_cost: z.array(
				z.looseObject({
					range_start: z.string(),
					range_end: z.string(),
					value: numeric,
				}),
			),
			average: z.looseObject({
				session_cost: z.array(z.looseObject({ average: numeric })),
				session_duration: z.array(z.looseObject({ average: numeric })),
				session_count: z.array(z.looseObject({ average: numeric })),
			}),
		}),
		error: z.null(),
	}),
	'metrics.totalRequests': z.looseObject({ data: numeric, error: z.null() }),
	'metrics.totalCost': z.looseObject({ data: numeric, error: z.null() }),
	'metrics.averageLatency': z.looseObject({ data: numeric, error: z.null() }),
	'metrics.averageTimeToFirstToken': z.looseObject({
		data: numeric,
		error: z.null(),
	}),
	'metrics.averageTokensPerRequest': z.looseObject({
		data: z.looseObject({
			average_prompt_tokens_per_response: numeric,
			average_completion_tokens_per_response: numeric,
			average_total_tokens_per_response: numeric,
		}),
		error: z.null(),
	}),
	'metrics.totalThreats': z.looseObject({ data: numeric, error: z.null() }),
	'metrics.activeUsers': z.looseObject({ data: numeric, error: z.null() }),
	'metrics.requestOverTime': z.looseObject({
		data: z.array(
			z.looseObject({
				time: z.string(),
				count: numeric,
				status: numeric.optional().nullable(),
			}),
		),
		error: z.null(),
	}),
	'metrics.costOverTime': z.looseObject({
		data: z.array(z.looseObject({ time: z.string(), cost: numeric })),
		error: z.null(),
	}),
	'metrics.tokensOverTime': z.looseObject({
		data: z.array(
			z.looseObject({
				time: z.string(),
				prompt_tokens: numeric,
				completion_tokens: numeric,
			}),
		),
		error: z.null(),
	}),
	'metrics.latencyOverTime': z.looseObject({
		data: z.array(z.looseObject({ time: z.string(), duration: numeric })),
		error: z.null(),
	}),
	'metrics.timeToFirstToken': z.looseObject({
		data: z.array(z.looseObject({ time: z.string(), ttft: numeric })),
		error: z.null(),
	}),
	'metrics.usersOverTime': z.looseObject({
		data: z.array(z.looseObject({ time: z.string(), count: numeric })),
		error: z.null(),
	}),
	'metrics.threatsOverTime': z.looseObject({
		data: z.array(z.looseObject({ time: z.string(), count: numeric })),
		error: z.null(),
	}),
	'metrics.errorOverTime': z.looseObject({
		data: z.array(z.looseObject({ time: z.string(), count: numeric })),
		error: z.null(),
	}),
	'metrics.requestStatusOverTime': z.looseObject({
		data: z.array(
			z.looseObject({
				time: z.string(),
				count: numeric,
				status: numeric.optional().nullable(),
			}),
		),
		error: z.null(),
	}),
	'metrics.requestCount': z.looseObject({ data: numeric, error: z.null() }),
	'metrics.models': z.looseObject({
		data: z.array(
			z.looseObject({
				model: z.string(),
				total_requests: numeric,
				total_completion_tokens: numeric,
				total_prompt_token: numeric,
				total_tokens: numeric,
				cost: numeric,
			}),
		),
		error: z.null(),
	}),
	'metrics.country': z.looseObject({
		data: z.array(
			z.looseObject({ country: z.string(), total_requests: numeric }),
		),
		error: z.null(),
	}),
	'metrics.quantiles': z.looseObject({
		data: z.array(
			z.looseObject({
				time: z.string(),
				p75: numeric,
				p90: numeric,
				p95: numeric,
				p99: numeric,
			}),
		),
		error: z.null(),
	}),
};
