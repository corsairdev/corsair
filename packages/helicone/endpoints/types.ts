// Contracts from https://docs.helicone.ai/swagger.json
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
const filter = z.union([z.literal('all'), z.record(z.string(), z.unknown())]);
const jsonValue = z.json();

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
	'requests.setFeedback': z.strictObject({
		requestId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ rating: z.boolean() }),
	}),
	'requests.setProperty': z.strictObject({
		requestId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ value: z.string(), key: z.string().min(1) }),
	}),
	'requests.setScore': z.strictObject({
		requestId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ scores: z.record(z.string(), z.unknown()) }),
	}),
	'users.getOverview': z.strictObject({
		body: z.strictObject({
			useInterquartile: z.boolean(),
			pSize: z.enum(['p50', 'p75', 'p95', 'p99', 'p99.9']),
			filter: filter,
		}),
	}),
	'users.getMetrics': z.strictObject({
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
			search: z.string(),
			timeFilter: z.strictObject({
				endTimeUnixMs: z.number(),
				startTimeUnixMs: z.number(),
			}),
			nameEquals: z.string().optional(),
			timezoneDifference: z.number(),
			filter: filter,
			offset: z.number().optional(),
			limit: z.number().optional(),
		}),
	}),
	'sessions.getNames': z.strictObject({
		body: z.strictObject({
			nameContains: z.string(),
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
	'sessions.getMetrics': z.strictObject({
		body: z.strictObject({
			nameContains: z.string(),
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
	'metrics.getTotalRequests': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'metrics.getTotalCost': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'metrics.getAverageLatency': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'metrics.getAverageTimeToFirstToken': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'metrics.getAverageTokensPerRequest': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'metrics.getTotalThreats': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'metrics.getActiveUsers': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'metrics.getRequestOverTime': z.strictObject({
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
	'metrics.getCostOverTime': z.strictObject({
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
	'metrics.getTokensOverTime': z.strictObject({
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
	'metrics.getLatencyOverTime': z.strictObject({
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
	'metrics.getTimeToFirstToken': z.strictObject({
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
	'metrics.getUsersOverTime': z.strictObject({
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
	'metrics.getThreatsOverTime': z.strictObject({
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
	'metrics.getErrorOverTime': z.strictObject({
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
	'metrics.getRequestStatusOverTime': z.strictObject({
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
	'metrics.getRequestCount': z.strictObject({
		body: z.strictObject({ filter: filter, isCached: z.boolean().optional() }),
	}),
	'metrics.getModels': z.strictObject({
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
	'metrics.getCountry': z.strictObject({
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
	'metrics.getQuantiles': z.strictObject({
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
	'evaluator.create': z.strictObject({
		body: z.strictObject({
			scoring_type: z.string().min(1),
			llm_template: z.unknown().optional(),
			name: z.string().min(1),
			code_template: z.unknown().optional(),
			last_mile_config: z.unknown().optional(),
		}),
	}),
	'evaluator.get': z.strictObject({
		evaluatorId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'evaluator.update': z.strictObject({
		evaluatorId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			scoring_type: z.string().min(1).optional(),
			llm_template: z.unknown().optional(),
			code_template: z.unknown().optional(),
			name: z.string().min(1).optional(),
			last_mile_config: z.unknown().optional(),
		}),
	}),
	'evaluator.delete': z.strictObject({
		evaluatorId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'evaluator.search': z.strictObject({
		body: z.record(z.string(), z.unknown()),
	}),
	'evaluator.getOnlineEvaluators': z.strictObject({
		evaluatorId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'evaluator.createOnlineEvaluator': z.strictObject({
		evaluatorId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ config: z.record(z.string(), z.unknown()) }),
	}),
	'evaluator.deleteOnlineEvaluator': z.strictObject({
		evaluatorId: z.union([pathId, z.number().int().nonnegative()]),
		onlineEvaluatorId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'evaluator.testLlmEvaluator': z.strictObject({
		body: z.strictObject({
			evaluatorName: z.string().min(1),
			testInput: z.strictObject({
				promptTemplate: z.string().min(1).optional(),
				inputs: z.strictObject({
					autoInputs: z.record(z.string(), z.unknown()).optional(),
					inputs: z.record(z.string(), z.unknown()),
				}),
				outputBody: z.string(),
				inputBody: z.string(),
			}),
			evaluatorConfig: z.strictObject({
				evaluator_code_template: z.string().min(1).optional(),
				evaluator_llm_template: z.string().min(1).optional(),
				evaluator_scoring_type: z.string().min(1),
			}),
		}),
	}),
	'evaluator.testLastMileEvaluator': z.strictObject({
		body: z.looseObject({
			testInput: z.looseObject({
				promptTemplate: z.string().min(1).optional(),
				inputs: z.looseObject({
					autoInputs: z.record(z.string(), z.unknown()).optional(),
					inputs: z.record(z.string(), z.unknown()),
				}),
				outputBody: z.string(),
				inputBody: z.string(),
			}),
			config: z
				.looseObject({
					output: z.union([
						z.looseObject({ _type: z.enum(['system-prompt']) }),
						z.looseObject({
							inputKey: z.string().min(1),
							_type: z.enum(['prompt-input']),
						}),
						z.looseObject({
							content: z.enum(['jsonify', 'message']),
							_type: z.enum(['input-body']),
						}),
						z.looseObject({
							content: z.enum(['jsonify', 'message']),
							_type: z.enum(['output-body']),
						}),
					]),
					input: z.union([
						z.looseObject({ _type: z.enum(['system-prompt']) }),
						z.looseObject({
							inputKey: z.string().min(1),
							_type: z.enum(['prompt-input']),
						}),
						z.looseObject({
							content: z.enum(['jsonify', 'message']),
							_type: z.enum(['input-body']),
						}),
						z.looseObject({
							content: z.enum(['jsonify', 'message']),
							_type: z.enum(['output-body']),
						}),
					]),
					name: z.string().min(1),
				})
				.and(
					z.union([
						z.looseObject({
							_type: z.enum(['relevance', 'context_relevance']),
						}),
						z.looseObject({
							groundTruth: z.union([
								z.looseObject({ _type: z.enum(['system-prompt']) }),
								z.looseObject({
									inputKey: z.string().min(1),
									_type: z.enum(['prompt-input']),
								}),
								z.looseObject({
									content: z.enum(['jsonify', 'message']),
									_type: z.enum(['input-body']),
								}),
								z.looseObject({
									content: z.enum(['jsonify', 'message']),
									_type: z.enum(['output-body']),
								}),
							]),
							_type: z.enum(['faithfulness']),
						}),
					]),
				),
		}),
	}),
	'evaluator.getStats': z.strictObject({
		evaluatorId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'requests.query': z.strictObject({
		body: z.looseObject({
			filter: filter,
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z
				.looseObject({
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
	'requests.queryAnalytics': z.strictObject({
		body: z.looseObject({
			filter: filter,
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z
				.looseObject({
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
	'requests.get': z.strictObject({
		requestId: z.union([pathId, z.number().int().nonnegative()]),
		includeBody: z.boolean().optional(),
	}),
	'requests.getInputs': z.strictObject({
		requestId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'requests.getByIds': z.strictObject({
		body: z.strictObject({ requestIds: z.array(z.string().min(1)) }),
	}),
	'webhooks.create': z.strictObject({
		body: z.strictObject({
			destination: z
				.string()
				.min(1)
				.refine(
					(value) => URL.parse(value)?.password !== '***',
					'Enter the real webhook password',
				),
			config: z.record(z.string(), z.unknown()),
			includeData: z.boolean().optional(),
		}),
	}),
	'webhooks.list': z.strictObject({}),
	'webhooks.delete': z.strictObject({
		webhookId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'webhooks.test': z.strictObject({
		webhookId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'users.list': z.strictObject({
		body: z.strictObject({
			userIds: z.array(z.string().min(1)).optional(),
			timeFilter: z
				.strictObject({
					endTimeUnixSeconds: z.number(),
					startTimeUnixSeconds: z.number(),
				})
				.optional(),
		}),
	}),
	'trace.logCustom': z.strictObject({ body: z.unknown() }),
	'trace.logTyped': z.strictObject({
		body: z.strictObject({
			providerRequest: z.strictObject({
				url: z.string().min(1),
				json: z.record(z.string(), z.unknown()),
				meta: z.record(z.string(), z.unknown()),
			}),
			providerResponse: z.strictObject({
				json: z.record(z.string(), z.unknown()).optional(),
				textBody: z.string().min(1).optional(),
				status: z.number(),
				headers: z.record(z.string(), z.unknown()),
			}),
			timing: z
				.strictObject({
					timeToFirstToken: z.number().optional(),
					startTime: z.string().min(1),
					endTime: z.string().min(1),
				})
				.optional(),
			provider: z
				.union([
					z.enum([
						'OPENAI',
						'ANTHROPIC',
						'AZURE',
						'LOCAL',
						'HELICONE',
						'AMDBARTEK',
						'ANYSCALE',
						'CLOUDFLARE',
						'2YFV',
						'TOGETHER',
						'LEMONFOX',
						'FIREWORKS',
						'PERPLEXITY',
						'GOOGLE',
						'OPENROUTER',
						'WISDOMINANUTSHELL',
						'GROQ',
						'COHERE',
						'MISTRAL',
						'DEEPINFRA',
						'QSTASH',
						'FIRECRAWL',
						'AWS',
						'BEDROCK',
						'DEEPSEEK',
						'X',
						'AVIAN',
						'NEBIUS',
						'NOVITA',
						'OPENPIPE',
						'CHUTES',
						'LLAMA',
						'NVIDIA',
						'VERCEL',
						'CEREBRAS',
						'BASETEN',
						'CANOPYWAVE',
					]),
					z.enum([
						'baseten',
						'anthropic',
						'azure',
						'bedrock',
						'canopywave',
						'cerebras',
						'chutes',
						'deepinfra',
						'deepseek',
						'fireworks',
						'google-ai-studio',
						'groq',
						'helicone',
						'mistral',
						'nebius',
						'novita',
						'openai',
						'openrouter',
						'perplexity',
						'vertex',
						'xai',
					]),
					z.enum(['CUSTOM']),
				])
				.optional(),
		}),
	}),
	'trace.log': z.strictObject({
		body: z.strictObject({
			resourceSpans: z.array(
				z.strictObject({
					scopeSpans: z.array(
						z.strictObject({
							spans: z.array(
								z.strictObject({
									droppedLinksCount: z.unknown(),
									links: z.unknown(),
									status: z.unknown(),
									droppedEventsCount: z.unknown(),
									events: z.unknown(),
									droppedAttributesCount: z.unknown(),
									attributes: z.unknown(),
									endTimeUnixNano: z.unknown(),
									startTimeUnixNano: z.unknown(),
									kind: z.unknown(),
									name: z.unknown(),
									spanId: z.unknown(),
									traceId: z.unknown(),
								}),
							),
							scope: z.strictObject({
								version: z.string().min(1),
								name: z.string().min(1),
							}),
						}),
					),
					resource: z.strictObject({
						droppedAttributesCount: z.number(),
						attributes: z.array(
							z.strictObject({
								value: z.strictObject({
									arrayValue: z.unknown().optional(),
									intValue: z.unknown().optional(),
									stringValue: z.unknown().optional(),
								}),
								key: z.string().min(1),
							}),
						),
					}),
				}),
			),
		}),
	}),
	'trace.logPython': z.strictObject({ body: z.unknown() }),
	'sessions.list': z.strictObject({
		body: z.strictObject({
			search: z.string(),
			timeFilter: z.strictObject({
				endTimeUnixMs: z.number(),
				startTimeUnixMs: z.number(),
			}),
			nameEquals: z.string().optional(),
			timezoneDifference: z.number(),
			filter: filter,
			offset: z.number().optional(),
			limit: z.number().optional(),
		}),
	}),
	'sessions.setFeedback': z.strictObject({
		sessionId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ rating: z.boolean() }),
	}),
	'sessions.getTag': z.strictObject({
		sessionId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'sessions.setTag': z.strictObject({
		sessionId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ tag: z.string() }),
	}),
	'property.getHistory': z.strictObject({
		body: z
			.strictObject({
				timeFilter: z.strictObject({
					end: z.string().min(1),
					start: z.string().min(1),
				}),
				userFilter: filter,
				dbIncrement: z.enum(['min', 'hour', 'day', 'week', 'month', 'year']),
				timeZoneDifference: z.number(),
			})
			.and(z.strictObject({ propertyKey: z.string().min(1) })),
	}),
	'property.list': z.strictObject({ body: z.record(z.string(), z.unknown()) }),
	'property.hideProperty': z.strictObject({
		body: z.strictObject({ key: z.string().min(1) }),
	}),
	'property.listHidden': z.strictObject({}),
	'property.restoreProperty': z.strictObject({
		body: z.strictObject({ key: z.string().min(1) }),
	}),
	'property.searchProperties': z.strictObject({
		propertyKey: pathId,
		body: z.strictObject({ searchTerm: z.string() }),
	}),
	'property.getTopCosts': z.strictObject({
		propertyKey: pathId,
		body: z.strictObject({
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'property.getTopRequests': z.strictObject({
		propertyKey: pathId,
		body: z.strictObject({
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'promptVersions.getPrompt': z.strictObject({
		promptId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'promptVersions.rename': z.strictObject({
		promptId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'promptVersions.updateTags': z.strictObject({
		promptId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ tags: z.array(z.string().min(1)) }),
	}),
	'promptVersions.deletePrompt': z.strictObject({
		promptId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'promptVersions.deleteVersion': z.strictObject({
		promptId: z.union([pathId, z.number().int().nonnegative()]),
		versionId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'promptVersions.getInputs': z.strictObject({
		promptId: z.union([pathId, z.number().int().nonnegative()]),
		versionId: z.union([pathId, z.number().int().nonnegative()]),
		requestId: z.string().min(1),
	}),
	'promptVersions.getTags': z.strictObject({}),
	'promptVersions.getEnvironments': z.strictObject({}),
	'promptVersions.createPrompt': z.strictObject({
		body: z.strictObject({
			promptBody: z.strictObject({
				model: z.string().min(1).optional(),
				messages: z
					.array(
						z.strictObject({
							tool_calls: z
								.array(
									z.strictObject({
										type: z.enum(['function']),
										function: z.strictObject({
											arguments: z.unknown(),
											name: z.unknown(),
										}),
										id: z.string().min(1),
									}),
								)
								.optional(),
							tool_call_id: z.string().min(1).optional(),
							name: z.string().min(1).optional(),
							content: z
								.union([
									z.string().min(1),
									z.array(
										z.strictObject({
											image_url: z.unknown().optional(),
											text: z.unknown().optional(),
											type: z.unknown(),
										}),
									),
								])
								.nullable(),
							role: z.string().min(1),
						}),
					)
					.optional(),
				temperature: z.number().optional(),
				top_p: z.number().optional(),
				max_tokens: z.number().optional(),
				max_completion_tokens: z.number().optional(),
				stream: z.boolean().optional(),
				stop: z
					.union([z.array(z.string().min(1)), z.string().min(1)])
					.optional(),
				tools: z
					.array(
						z.strictObject({
							function: z.strictObject({
								strict: z.boolean().optional(),
								parameters: z.record(z.string(), z.unknown()).optional(),
								description: z.string().optional(),
								name: z.string().min(1),
							}),
							type: z.enum(['function']),
						}),
					)
					.optional(),
				tool_choice: z
					.union([
						z.strictObject({
							function: z
								.strictObject({
									name: z.string().min(1),
									type: z.enum(['function']),
								})
								.optional(),
							type: z.string().min(1),
						}),
						z.enum(['none', 'auto', 'required']),
					])
					.optional(),
				parallel_tool_calls: z.boolean().optional(),
				reasoning_effort: z
					.enum(['minimal', 'low', 'medium', 'high'])
					.optional(),
				verbosity: z.enum(['low', 'medium', 'high']).optional(),
				frequency_penalty: z.number().optional(),
				presence_penalty: z.number().optional(),
				logit_bias: z.record(z.string(), z.unknown()).optional(),
				logprobs: z.boolean().optional(),
				top_logprobs: z.number().optional(),
				n: z.number().optional(),
				modalities: z.array(z.string().min(1)).optional(),
				prediction: z.unknown().optional(),
				audio: z.unknown().optional(),
				response_format: z
					.strictObject({
						json_schema: z.unknown().optional(),
						type: z.string().min(1),
					})
					.optional(),
				seed: z.number().optional(),
				service_tier: z.string().min(1).optional(),
				store: z.boolean().optional(),
				stream_options: z.unknown().optional(),
				metadata: z.record(z.string(), z.unknown()).optional(),
				user: z.string().min(1).optional(),
				function_call: z
					.union([
						z.string().min(1),
						z.strictObject({ name: z.string().min(1) }),
					])
					.optional(),
				functions: z.array(z.unknown()).optional(),
			}),
			tags: z.array(z.string().min(1)),
			name: z.string().min(1),
		}),
	}),
	'promptVersions.updatePrompt': z.strictObject({
		body: z.strictObject({
			promptBody: z.strictObject({
				model: z.string().min(1).optional(),
				messages: z
					.array(
						z.strictObject({
							tool_calls: z
								.array(
									z.strictObject({
										type: z.enum(['function']),
										function: z.strictObject({
											arguments: z.unknown(),
											name: z.unknown(),
										}),
										id: z.string().min(1),
									}),
								)
								.optional(),
							tool_call_id: z.string().min(1).optional(),
							name: z.string().min(1).optional(),
							content: z
								.union([
									z.string().min(1),
									z.array(
										z.strictObject({
											image_url: z.unknown().optional(),
											text: z.unknown().optional(),
											type: z.unknown(),
										}),
									),
								])
								.nullable(),
							role: z.string().min(1),
						}),
					)
					.optional(),
				temperature: z.number().optional(),
				top_p: z.number().optional(),
				max_tokens: z.number().optional(),
				max_completion_tokens: z.number().optional(),
				stream: z.boolean().optional(),
				stop: z
					.union([z.array(z.string().min(1)), z.string().min(1)])
					.optional(),
				tools: z
					.array(
						z.strictObject({
							function: z.strictObject({
								strict: z.boolean().optional(),
								parameters: z.record(z.string(), z.unknown()).optional(),
								description: z.string().optional(),
								name: z.string().min(1),
							}),
							type: z.enum(['function']),
						}),
					)
					.optional(),
				tool_choice: z
					.union([
						z.strictObject({
							function: z
								.strictObject({
									name: z.string().min(1),
									type: z.enum(['function']),
								})
								.optional(),
							type: z.string().min(1),
						}),
						z.enum(['none', 'auto', 'required']),
					])
					.optional(),
				parallel_tool_calls: z.boolean().optional(),
				reasoning_effort: z
					.enum(['minimal', 'low', 'medium', 'high'])
					.optional(),
				verbosity: z.enum(['low', 'medium', 'high']).optional(),
				frequency_penalty: z.number().optional(),
				presence_penalty: z.number().optional(),
				logit_bias: z.record(z.string(), z.unknown()).optional(),
				logprobs: z.boolean().optional(),
				top_logprobs: z.number().optional(),
				n: z.number().optional(),
				modalities: z.array(z.string().min(1)).optional(),
				prediction: z.unknown().optional(),
				audio: z.unknown().optional(),
				response_format: z
					.strictObject({
						json_schema: z.unknown().optional(),
						type: z.string().min(1),
					})
					.optional(),
				seed: z.number().optional(),
				service_tier: z.string().min(1).optional(),
				store: z.boolean().optional(),
				stream_options: z.unknown().optional(),
				metadata: z.record(z.string(), z.unknown()).optional(),
				user: z.string().min(1).optional(),
				function_call: z
					.union([
						z.string().min(1),
						z.strictObject({ name: z.string().min(1) }),
					])
					.optional(),
				functions: z.array(z.unknown()).optional(),
			}),
			commitMessage: z.string().min(1),
			newMajorVersion: z.boolean(),
			promptVersionId: z.string().min(1),
			promptId: z.string().min(1),
		}),
	}),
	'promptVersions.setVersionEnvironment': z.strictObject({
		body: z.strictObject({
			environment: z.string().min(1),
			promptVersionId: z.string().min(1),
			promptId: z.string().min(1),
		}),
	}),
	'promptVersions.removeEnvironmentFromVersion': z.strictObject({
		body: z.strictObject({
			environment: z.string().min(1),
			promptVersionId: z.string().min(1),
			promptId: z.string().min(1),
		}),
	}),
	'promptVersions.getCount': z.strictObject({}),
	'promptVersions.list': z.strictObject({
		body: z.strictObject({
			pageSize: z.number(),
			page: z.number(),
			tagsFilter: z.array(z.string().min(1)),
			search: z.string(),
		}),
	}),
	'promptVersions.getVersions': z.strictObject({
		body: z.strictObject({
			majorVersion: z.number().optional(),
			promptId: z.string().min(1),
		}),
	}),
	'promptVersions.getTotalVersions': z.strictObject({
		body: z.strictObject({ promptId: z.string().min(1) }),
	}),
	'promptVersions.getBody': z.strictObject({
		promptVersionId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'promptVersions.getVersion': z.strictObject({
		body: z.strictObject({ promptVersionId: z.string().min(1) }),
	}),
	'promptVersions.getEnvironmentVersion': z.strictObject({
		body: z.strictObject({
			environment: z.string().min(1),
			promptId: z.string().min(1),
		}),
	}),
	'promptVersions.getProductionVersion': z.strictObject({
		body: z.strictObject({ promptId: z.string().min(1) }),
	}),
	'prompt.hasPrompts': z.strictObject({}),
	'prompt.list': z.strictObject({ body: z.strictObject({ filter: filter }) }),
	'prompt.get': z.strictObject({
		promptId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
		}),
	}),
	'prompt.delete': z.strictObject({
		promptId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'prompt.create': z.strictObject({
		body: z.strictObject({
			metadata: z.record(z.string(), z.unknown()),
			prompt: z.unknown(),
			userDefinedId: z.string().min(1),
		}),
	}),
	'prompt.updateUserDefinedId': z.strictObject({
		promptId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ userDefinedId: z.string().min(1) }),
	}),
	'prompt.editPromptVersionLabel': z.strictObject({
		promptVersionId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ label: z.string().min(1) }),
	}),
	'prompt.editPromptVersionTemplate': z.strictObject({
		promptVersionId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			heliconeTemplate: z.unknown(),
			experimentId: z.string().min(1).optional(),
		}),
	}),
	'prompt.createSubversion': z.strictObject({
		promptVersionId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			newHeliconeTemplate: z.unknown(),
			isMajorVersion: z.boolean().optional(),
			metadata: z.record(z.string(), z.unknown()).optional(),
			experimentId: z.string().min(1).optional(),
			bumpForMajorPromptVersionId: z.string().min(1).optional(),
		}),
	}),
	'prompt.promotePromptVersionToProduction': z.strictObject({
		promptVersionId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ previousProductionVersionId: z.string().min(1) }),
	}),
	'prompt.getInputs': z.strictObject({
		promptVersionId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ random: z.boolean().optional(), limit: z.number() }),
	}),
	'prompt.getVersions': z.strictObject({
		promptId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			filter: filter.optional(),
			includeExperimentVersions: z.boolean().optional(),
		}),
	}),
	'prompt.getVersion': z.strictObject({
		promptVersionId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'prompt.deleteVersion': z.strictObject({
		promptVersionId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'prompt.compile': z.strictObject({
		user_defined_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			filter: filter.optional(),
			includeExperimentVersions: z.boolean().optional(),
			inputs: z.record(z.string(), z.unknown()),
		}),
	}),
	'prompt.getTemplates': z.strictObject({
		user_defined_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			filter: filter.optional(),
			includeExperimentVersions: z.boolean().optional(),
			inputs: z.record(z.string(), z.unknown()),
		}),
	}),
	'models.list': z.strictObject({}),
	'models.getMultimodalModels': z.strictObject({}),
	'datasets.add': z.strictObject({
		body: z.strictObject({
			datasetName: z.string().min(1),
			requestIds: z.array(z.string().min(1)),
			meta: z
				.strictObject({
					promptVersionId: z.string().min(1).optional(),
					inputRecordsIds: z.array(z.string().min(1)).optional(),
				})
				.optional(),
		}),
	}),
	'datasets.mutateDataset': z.strictObject({
		datasetId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			addRequests: z.array(z.string().min(1)),
			removeRequests: z.array(z.string().min(1)),
		}),
	}),
	'datasets.queryRows': z.strictObject({
		datasetId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ limit: z.number(), offset: z.number() }),
	}),
	'datasets.countDatasetRows': z.strictObject({
		datasetId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'datasets.query': z.strictObject({
		body: z.strictObject({ datasetIds: z.array(z.string().min(1)).optional() }),
	}),
	'datasets.updateRequest': z.strictObject({
		datasetId: z.union([pathId, z.number().int().nonnegative()]),
		requestId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ requestBody: jsonValue, responseBody: jsonValue }),
	}),
	'datasets.delete': z.strictObject({
		datasetId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'evals.query': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
			offset: z.number().optional(),
			limit: z.number().optional(),
			timeZoneDifference: z.number().optional(),
		}),
	}),
	'evals.getScores': z.strictObject({}),
	'evals.add': z.strictObject({
		requestId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ score: z.number(), name: z.string().min(1) }),
	}),
	'evals.queryScoreDistributions': z.strictObject({
		body: z.strictObject({
			filter: filter,
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
			offset: z.number().optional(),
			limit: z.number().optional(),
			timeZoneDifference: z.number().optional(),
		}),
	}),
	'dashboard.getScoresOverTime': z.strictObject({
		body: z.strictObject({
			timeFilter: z.strictObject({
				end: z.string().min(1),
				start: z.string().min(1),
			}),
			userFilter: filter,
			dbIncrement: z.enum(['min', 'hour', 'day', 'week', 'month', 'year']),
			timeZoneDifference: z.number(),
		}),
	}),
	'customer.getUsage': z.strictObject({
		customerId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.record(z.string(), z.unknown()),
	}),
	'customer.list': z.strictObject({ body: z.record(z.string(), z.unknown()) }),
	'credits.getBalance': z.strictObject({}),
	'credits.listTokenUsagePayments': z.strictObject({
		page: z.number().optional(),
		pageSize: z.number().optional(),
	}),
	'credits.getTotalSpend': z.strictObject({}),
	'credits.getSpendBreakdown': z.strictObject({
		timeRange: z.enum(['7d', '30d', '90d', 'all']).optional(),
		startDate: z.string().min(1).optional(),
		endDate: z.string().min(1).optional(),
	}),
	'credits.listInvoices': z.strictObject({}),
	'credits.getDiscounts': z.strictObject({}),
	'analytics.schema': z.strictObject({}),
	'analytics.listSaved': z.strictObject({}),
	'analytics.getSaved': z.strictObject({
		queryId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'analytics.query': z.strictObject({
		body: z.strictObject({
			sql: z
				.string()
				.trim()
				.regex(/^SELECT\b/i),
		}),
	}),
	'analytics.download': z.strictObject({
		body: z.strictObject({
			sql: z
				.string()
				.trim()
				.regex(/^SELECT\b/i),
		}),
	}),
};
export const heliconeEndpointOutputSchemas = {
	'requests.count': z.looseObject({ data: numeric, error: z.null() }),
	'requests.setFeedback': z.looseObject({ data: z.null(), error: z.null() }),
	'requests.setProperty': z.looseObject({ data: z.null(), error: z.null() }),
	'requests.setScore': z.looseObject({ data: z.null(), error: z.null() }),
	'users.getOverview': z.looseObject({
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
	'users.getMetrics': z.looseObject({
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
	'sessions.getNames': z.looseObject({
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
	'sessions.getMetrics': z.looseObject({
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
	'metrics.getTotalRequests': z.looseObject({ data: numeric, error: z.null() }),
	'metrics.getTotalCost': z.looseObject({ data: numeric, error: z.null() }),
	'metrics.getAverageLatency': z.looseObject({
		data: numeric,
		error: z.null(),
	}),
	'metrics.getAverageTimeToFirstToken': z.looseObject({
		data: numeric,
		error: z.null(),
	}),
	'metrics.getAverageTokensPerRequest': z.looseObject({
		data: z.looseObject({
			average_prompt_tokens_per_response: numeric,
			average_completion_tokens_per_response: numeric,
			average_total_tokens_per_response: numeric,
		}),
		error: z.null(),
	}),
	'metrics.getTotalThreats': z.looseObject({ data: numeric, error: z.null() }),
	'metrics.getActiveUsers': z.looseObject({ data: numeric, error: z.null() }),
	'metrics.getRequestOverTime': z.looseObject({
		data: z.array(
			z.looseObject({
				time: z.string(),
				count: numeric,
				status: numeric.optional().nullable(),
			}),
		),
		error: z.null(),
	}),
	'metrics.getCostOverTime': z.looseObject({
		data: z.array(z.looseObject({ time: z.string(), cost: numeric })),
		error: z.null(),
	}),
	'metrics.getTokensOverTime': z.looseObject({
		data: z.array(
			z.looseObject({
				time: z.string(),
				prompt_tokens: numeric,
				completion_tokens: numeric,
			}),
		),
		error: z.null(),
	}),
	'metrics.getLatencyOverTime': z.looseObject({
		data: z.array(z.looseObject({ time: z.string(), duration: numeric })),
		error: z.null(),
	}),
	'metrics.getTimeToFirstToken': z.looseObject({
		data: z.array(z.looseObject({ time: z.string(), ttft: numeric })),
		error: z.null(),
	}),
	'metrics.getUsersOverTime': z.looseObject({
		data: z.array(z.looseObject({ time: z.string(), count: numeric })),
		error: z.null(),
	}),
	'metrics.getThreatsOverTime': z.looseObject({
		data: z.array(z.looseObject({ time: z.string(), count: numeric })),
		error: z.null(),
	}),
	'metrics.getErrorOverTime': z.looseObject({
		data: z.array(z.looseObject({ time: z.string(), count: numeric })),
		error: z.null(),
	}),
	'metrics.getRequestStatusOverTime': z.looseObject({
		data: z.array(
			z.looseObject({
				time: z.string(),
				count: numeric,
				status: numeric.optional().nullable(),
			}),
		),
		error: z.null(),
	}),
	'metrics.getRequestCount': z.looseObject({ data: numeric, error: z.null() }),
	'metrics.getModels': z.looseObject({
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
	'metrics.getCountry': z.looseObject({
		data: z.array(
			z.looseObject({ country: z.string(), total_requests: numeric }),
		),
		error: z.null(),
	}),
	'metrics.getQuantiles': z.looseObject({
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
	'evaluator.create': z.looseObject({
		data: z.looseObject({
			id: z.string(),
			created_at: z.string(),
			scoring_type: z.string(),
			llm_template: z.unknown(),
			organization_id: z.string(),
			updated_at: z.string(),
			name: z.string(),
			code_template: z.unknown(),
			last_mile_config: z.unknown(),
		}),
		error: z.null(),
	}),
	'evaluator.get': z.looseObject({
		data: z.looseObject({
			id: z.string(),
			created_at: z.string(),
			scoring_type: z.string(),
			llm_template: z.unknown(),
			organization_id: z.string(),
			updated_at: z.string(),
			name: z.string(),
			code_template: z.unknown(),
			last_mile_config: z.unknown(),
		}),
		error: z.null(),
	}),
	'evaluator.update': z.looseObject({
		data: z.looseObject({
			id: z.string(),
			created_at: z.string(),
			scoring_type: z.string(),
			llm_template: z.unknown(),
			organization_id: z.string(),
			updated_at: z.string(),
			name: z.string(),
			code_template: z.unknown(),
			last_mile_config: z.unknown(),
		}),
		error: z.null(),
	}),
	'evaluator.delete': z.looseObject({ data: z.null(), error: z.null() }),
	'evaluator.search': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					created_at: z.string(),
					scoring_type: z.string(),
					llm_template: z.unknown(),
					organization_id: z.string(),
					updated_at: z.string(),
					name: z.string(),
					code_template: z.unknown(),
					last_mile_config: z.unknown(),
				}),
			),
			error: z.null(),
		}),
		z.strictObject({}),
	]),
	'evaluator.getOnlineEvaluators': z.looseObject({
		data: z.array(z.looseObject({ config: z.unknown(), id: z.string() })),
		error: z.null(),
	}),
	'evaluator.createOnlineEvaluator': z.looseObject({
		data: z.null(),
		error: z.null(),
	}),
	'evaluator.deleteOnlineEvaluator': z.looseObject({
		data: z.null(),
		error: z.null(),
	}),
	'evaluator.testLlmEvaluator': z.looseObject({
		data: z.looseObject({ score: z.union([numeric, z.boolean()]) }),
		error: z.null(),
	}),
	'evaluator.testLastMileEvaluator': z.looseObject({
		data: z.looseObject({
			ground_truth: z.string().optional().nullable(),
			output: z.string(),
			input: z.string(),
			score: numeric,
		}),
		error: z.null(),
	}),
	'evaluator.getStats': z.looseObject({
		data: z.looseObject({
			averageScore: numeric,
			totalUses: numeric,
			recentTrend: z.string(),
			scoreDistribution: z.array(
				z.looseObject({ count: numeric, range: z.string() }),
			),
			timeSeriesData: z.array(
				z.looseObject({ value: numeric, date: z.string() }),
			),
		}),
		error: z.null(),
	}),
	'requests.query': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					response_id: z.string().nullable(),
					response_created_at: z.string().nullable(),
					response_body: z.unknown().optional().nullable(),
					response_status: numeric,
					response_model: z.string().nullable(),
					request_id: z.string(),
					request_created_at: z.string(),
					request_body: z.unknown(),
					request_path: z.string(),
					request_user_id: z.string().nullable(),
					request_properties: z.record(z.string(), z.unknown()).nullable(),
					request_model: z.string().nullable(),
					model_override: z.string().nullable(),
					helicone_user: z.string().nullable(),
					provider: z.union([z.string(), z.string(), z.string()]),
					delay_ms: numeric.nullable(),
					time_to_first_token: numeric.nullable(),
					total_tokens: numeric.nullable(),
					prompt_tokens: numeric.nullable(),
					prompt_cache_write_tokens: numeric.nullable(),
					prompt_cache_read_tokens: numeric.nullable(),
					completion_tokens: numeric.nullable(),
					reasoning_tokens: numeric.nullable(),
					prompt_audio_tokens: numeric.nullable(),
					completion_audio_tokens: numeric.nullable(),
					cost: numeric.nullable(),
					prompt_id: z.string().nullable(),
					prompt_version: z.string().nullable(),
					feedback_created_at: z.string().optional().nullable(),
					feedback_id: z.string().optional().nullable(),
					feedback_rating: z.boolean().optional().nullable(),
					signed_body_url: z.string().optional().nullable(),
					llmSchema: z
						.looseObject({ request: z.record(z.string(), z.unknown()) })
						.nullable(),
					country_code: z.string().nullable(),
					asset_ids: z.array(z.string()).nullable(),
					asset_urls: z.record(z.string(), z.unknown()).nullable(),
					scores: z.record(z.string(), z.unknown()).nullable(),
					costUSD: numeric.optional().nullable(),
					properties: z.record(z.string(), z.unknown()),
					assets: z.array(z.string()),
					target_url: z.string(),
					model: z.string(),
					cache_reference_id: z.string().nullable(),
					cache_enabled: z.boolean(),
					updated_at: z.string().optional().nullable(),
					request_referrer: z.string().optional().nullable(),
					ai_gateway_body_mapping: z.string().nullable(),
					storage_location: z.string().optional().nullable(),
				}),
			),
			error: z.null(),
		}),
		z.strictObject({}),
	]),
	'requests.queryAnalytics': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					response_id: z.string().nullable(),
					response_created_at: z.string().nullable(),
					response_body: z.unknown().optional().nullable(),
					response_status: numeric,
					response_model: z.string().nullable(),
					request_id: z.string(),
					request_created_at: z.string(),
					request_body: z.unknown(),
					request_path: z.string(),
					request_user_id: z.string().nullable(),
					request_properties: z.record(z.string(), z.unknown()).nullable(),
					request_model: z.string().nullable(),
					model_override: z.string().nullable(),
					helicone_user: z.string().nullable(),
					provider: z.union([z.string(), z.string(), z.string()]),
					delay_ms: numeric.nullable(),
					time_to_first_token: numeric.nullable(),
					total_tokens: numeric.nullable(),
					prompt_tokens: numeric.nullable(),
					prompt_cache_write_tokens: numeric.nullable(),
					prompt_cache_read_tokens: numeric.nullable(),
					completion_tokens: numeric.nullable(),
					reasoning_tokens: numeric.nullable(),
					prompt_audio_tokens: numeric.nullable(),
					completion_audio_tokens: numeric.nullable(),
					cost: numeric.nullable(),
					prompt_id: z.string().nullable(),
					prompt_version: z.string().nullable(),
					feedback_created_at: z.string().optional().nullable(),
					feedback_id: z.string().optional().nullable(),
					feedback_rating: z.boolean().optional().nullable(),
					signed_body_url: z.string().optional().nullable(),
					llmSchema: z
						.looseObject({ request: z.record(z.string(), z.unknown()) })
						.nullable(),
					country_code: z.string().nullable(),
					asset_ids: z.array(z.string()).nullable(),
					asset_urls: z.record(z.string(), z.unknown()).nullable(),
					scores: z.record(z.string(), z.unknown()).nullable(),
					costUSD: numeric.optional().nullable(),
					properties: z.record(z.string(), z.unknown()),
					assets: z.array(z.string()),
					target_url: z.string(),
					model: z.string(),
					cache_reference_id: z.string().nullable(),
					cache_enabled: z.boolean(),
					updated_at: z.string().optional().nullable(),
					request_referrer: z.string().optional().nullable(),
					ai_gateway_body_mapping: z.string().nullable(),
					storage_location: z.string().optional().nullable(),
				}),
			),
			error: z.null(),
		}),
		z.strictObject({}),
	]),
	'requests.get': z.looseObject({
		data: z.looseObject({
			request_id: z.string(),
			request_body: z.unknown(),
			response_body: z.unknown(),
			response_status: numeric.nullish(),
		}),
		error: z.null(),
	}),
	'requests.getInputs': z.looseObject({
		data: z
			.looseObject({
				environment: z.string().nullable(),
				version_id: z.string(),
				prompt_id: z.string(),
				inputs: z.record(z.string(), z.unknown()),
			})
			.nullable(),
		error: z.null(),
	}),
	'requests.getByIds': z.looseObject({
		data: z.array(
			z.looseObject({
				response_id: z.string().nullable(),
				response_created_at: z.string().nullable(),
				response_body: z.unknown().optional().nullable(),
				response_status: numeric,
				response_model: z.string().nullable(),
				request_id: z.string(),
				request_created_at: z.string(),
				request_body: z.unknown(),
				request_path: z.string(),
				request_user_id: z.string().nullable(),
				request_properties: z.record(z.string(), z.unknown()).nullable(),
				request_model: z.string().nullable(),
				model_override: z.string().nullable(),
				helicone_user: z.string().nullable(),
				provider: z.union([z.string(), z.string(), z.string()]),
				delay_ms: numeric.nullable(),
				time_to_first_token: numeric.nullable(),
				total_tokens: numeric.nullable(),
				prompt_tokens: numeric.nullable(),
				prompt_cache_write_tokens: numeric.nullable(),
				prompt_cache_read_tokens: numeric.nullable(),
				completion_tokens: numeric.nullable(),
				reasoning_tokens: numeric.nullable(),
				prompt_audio_tokens: numeric.nullable(),
				completion_audio_tokens: numeric.nullable(),
				cost: numeric.nullable(),
				prompt_id: z.string().nullable(),
				prompt_version: z.string().nullable(),
				feedback_created_at: z.string().optional().nullable(),
				feedback_id: z.string().optional().nullable(),
				feedback_rating: z.boolean().optional().nullable(),
				signed_body_url: z.string().optional().nullable(),
				llmSchema: z
					.looseObject({ request: z.record(z.string(), z.unknown()) })
					.nullable(),
				country_code: z.string().nullable(),
				asset_ids: z.array(z.string()).nullable(),
				asset_urls: z.record(z.string(), z.unknown()).nullable(),
				scores: z.record(z.string(), z.unknown()).nullable(),
				costUSD: numeric.optional().nullable(),
				properties: z.record(z.string(), z.unknown()),
				assets: z.array(z.string()),
				target_url: z.string(),
				model: z.string(),
				cache_reference_id: z.string().nullable(),
				cache_enabled: z.boolean(),
				updated_at: z.string().optional().nullable(),
				request_referrer: z.string().optional().nullable(),
				ai_gateway_body_mapping: z.string().nullable(),
				storage_location: z.string().optional().nullable(),
			}),
		),
		error: z.null(),
	}),
	'webhooks.create': z.looseObject({ data: z.unknown(), error: z.null() }),
	'webhooks.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					config: z.string(),
					version: z.string(),
					destination: z.string(),
					created_at: z.string(),
					id: z.string(),
				}),
			),
			error: z.null(),
		}),
		z.strictObject({}),
	]),
	'webhooks.delete': z.looseObject({ data: z.null(), error: z.null() }),
	'webhooks.test': z.looseObject({
		data: z.looseObject({ message: z.string(), success: z.boolean() }),
		error: z.null(),
	}),
	'users.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					cost: numeric,
					user_id: z.string(),
					completion_tokens: numeric,
					prompt_tokens: numeric,
					count: numeric,
				}),
			),
			error: z.null(),
		}),
		z.strictObject({}),
	]),
	'trace.logCustom': z.null(),
	'trace.logTyped': z.null(),
	'trace.log': z.null(),
	'trace.logPython': z.null(),
	'sessions.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					created_at: z.string(),
					latest_request_created_at: z.string(),
					session_id: z.string(),
					session_name: z.string(),
					total_cost: numeric,
					total_requests: numeric,
					prompt_tokens: numeric,
					completion_tokens: numeric,
					total_tokens: numeric,
					avg_latency: numeric,
					user_ids: z.array(z.string()),
				}),
			),
			error: z.null(),
		}),
		z.strictObject({}),
	]),
	'sessions.setFeedback': z.looseObject({ data: z.null(), error: z.null() }),
	'sessions.getTag': z.looseObject({
		data: z.string().nullable(),
		error: z.null(),
	}),
	'sessions.setTag': z.looseObject({ data: z.null(), error: z.null() }),
	'property.getHistory': z.looseObject({
		data: z.array(
			z.looseObject({
				created_at_trunc: z.string(),
				request_count: numeric,
				total_cost: numeric,
				property: z.string(),
			}),
		),
		error: z.null(),
	}),
	'property.list': z.union([
		z.looseObject({
			data: z.array(z.looseObject({ property: z.string() })),
			error: z.null(),
		}),
		z.strictObject({}),
	]),
	'property.hideProperty': z.looseObject({
		data: z.looseObject({ ok: z.literal(true) }),
		error: z.null(),
	}),
	'property.listHidden': z.union([
		z.looseObject({
			data: z.array(z.looseObject({ property: z.string() })),
			error: z.null(),
		}),
		z.strictObject({}),
	]),
	'property.restoreProperty': z.looseObject({
		data: z.looseObject({ ok: z.literal(true) }),
		error: z.null(),
	}),
	'property.searchProperties': z.union([
		z.looseObject({ data: z.array(z.string()), error: z.null() }),
		z.strictObject({}),
	]),
	'property.getTopCosts': z.looseObject({
		data: z.array(z.looseObject({ cost: numeric, value: z.string() })),
		error: z.null(),
	}),
	'property.getTopRequests': z.looseObject({
		data: z.array(z.looseObject({ count: numeric, value: z.string() })),
		error: z.null(),
	}),
	'promptVersions.getPrompt': z.looseObject({
		data: z.looseObject({
			id: z.string(),
			name: z.string(),
			tags: z.array(z.string()),
			created_at: z.string(),
		}),
		error: z.null(),
	}),
	'promptVersions.rename': z.looseObject({ data: z.null(), error: z.null() }),
	'promptVersions.updateTags': z.looseObject({
		data: z.array(z.string()),
		error: z.null(),
	}),
	'promptVersions.deletePrompt': z.looseObject({
		data: z.null(),
		error: z.null(),
	}),
	'promptVersions.deleteVersion': z.looseObject({
		data: z.null(),
		error: z.null(),
	}),
	'promptVersions.getInputs': z.looseObject({
		data: z.looseObject({
			request_id: z.string(),
			version_id: z.string(),
			inputs: z.record(z.string(), z.unknown()),
		}),
		error: z.null(),
	}),
	'promptVersions.getTags': z.looseObject({
		data: z.array(z.string()),
		error: z.null(),
	}),
	'promptVersions.getEnvironments': z.looseObject({
		data: z.array(z.string()),
		error: z.null(),
	}),
	'promptVersions.createPrompt': z.looseObject({
		data: z.looseObject({ id: z.string(), versionId: z.string() }),
		error: z.null(),
	}),
	'promptVersions.updatePrompt': z.looseObject({
		data: z.looseObject({ id: z.string() }),
		error: z.null(),
	}),
	'promptVersions.setVersionEnvironment': z.looseObject({
		data: z.null(),
		error: z.null(),
	}),
	'promptVersions.removeEnvironmentFromVersion': z.looseObject({
		data: z.null(),
		error: z.null(),
	}),
	'promptVersions.getCount': z.looseObject({ data: numeric, error: z.null() }),
	'promptVersions.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					tags: z.array(z.string()),
					created_at: z.string(),
				}),
			),
			error: z.null(),
		}),
		z.strictObject({}),
	]),
	'promptVersions.getVersions': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string(),
				model: z.string(),
				prompt_id: z.string(),
				major_version: numeric,
				minor_version: numeric,
				commit_message: z.string(),
				environments: z.array(z.string()).optional().nullable(),
				created_at: z.string(),
				s3_url: z.string().optional().nullable(),
				prompt_body: z.record(z.string(), z.unknown()).optional().nullable(),
			}),
		),
		error: z.null(),
	}),
	'promptVersions.getTotalVersions': z.looseObject({
		data: z.looseObject({ totalVersions: numeric, majorVersions: numeric }),
		error: z.null(),
	}),
	'promptVersions.getBody': z.looseObject({
		data: z.looseObject({
			model: z.string().optional().nullable(),
			messages: z
				.array(
					z.looseObject({
						content: z
							.union([z.string(), z.array(z.looseObject({ type: z.string() }))])
							.nullable(),
						role: z.string(),
					}),
				)
				.optional()
				.nullable(),
			temperature: numeric.optional().nullable(),
			top_p: numeric.optional().nullable(),
			max_tokens: numeric.optional().nullable(),
			tools: z
				.array(
					z.looseObject({
						function: z.looseObject({
							parameters: z.record(z.string(), z.unknown()),
							description: z.string(),
							name: z.string(),
						}),
						type: z.string(),
					}),
				)
				.optional()
				.nullable(),
			tool_choice: z
				.union([z.string(), z.looseObject({ type: z.string() })])
				.optional()
				.nullable(),
		}),
		error: z.null(),
	}),
	'promptVersions.getVersion': z.looseObject({
		data: z.looseObject({
			id: z.string(),
			model: z.string(),
			prompt_id: z.string(),
			major_version: numeric,
			minor_version: numeric,
			commit_message: z.string(),
			environments: z.array(z.string()).optional().nullable(),
			created_at: z.string(),
			s3_url: z.string().optional().nullable(),
			prompt_body: z
				.looseObject({
					model: z.string().optional().nullable(),
					messages: z
						.array(
							z.looseObject({
								content: z
									.union([
										z.string(),
										z.array(z.looseObject({ type: z.unknown() })),
									])
									.nullable(),
								role: z.string(),
							}),
						)
						.optional()
						.nullable(),
					temperature: numeric.optional().nullable(),
					top_p: numeric.optional().nullable(),
					max_tokens: numeric.optional().nullable(),
					tools: z
						.array(
							z.looseObject({
								function: z.looseObject({
									parameters: z.record(z.string(), z.unknown()),
									description: z.string(),
									name: z.string(),
								}),
								type: z.string(),
							}),
						)
						.optional()
						.nullable(),
					tool_choice: z
						.union([z.string(), z.looseObject({ type: z.string() })])
						.optional()
						.nullable(),
				})
				.optional()
				.nullable(),
		}),
		error: z.null(),
	}),
	'promptVersions.getEnvironmentVersion': z.looseObject({
		data: z.looseObject({
			id: z.string(),
			model: z.string(),
			prompt_id: z.string(),
			major_version: numeric,
			minor_version: numeric,
			commit_message: z.string(),
			environments: z.array(z.string()).optional().nullable(),
			created_at: z.string(),
			s3_url: z.string().optional().nullable(),
			prompt_body: z
				.looseObject({
					model: z.string().optional().nullable(),
					messages: z
						.array(
							z.looseObject({
								content: z
									.union([
										z.string(),
										z.array(z.looseObject({ type: z.unknown() })),
									])
									.nullable(),
								role: z.string(),
							}),
						)
						.optional()
						.nullable(),
					temperature: numeric.optional().nullable(),
					top_p: numeric.optional().nullable(),
					max_tokens: numeric.optional().nullable(),
					tools: z
						.array(
							z.looseObject({
								function: z.looseObject({
									parameters: z.record(z.string(), z.unknown()),
									description: z.string(),
									name: z.string(),
								}),
								type: z.string(),
							}),
						)
						.optional()
						.nullable(),
					tool_choice: z
						.union([z.string(), z.looseObject({ type: z.string() })])
						.optional()
						.nullable(),
				})
				.optional()
				.nullable(),
		}),
		error: z.null(),
	}),
	'promptVersions.getProductionVersion': z.looseObject({
		data: z.looseObject({
			id: z.string(),
			model: z.string(),
			prompt_id: z.string(),
			major_version: numeric,
			minor_version: numeric,
			commit_message: z.string(),
			environments: z.array(z.string()).optional().nullable(),
			created_at: z.string(),
			s3_url: z.string().optional().nullable(),
			prompt_body: z
				.looseObject({
					model: z.string().optional().nullable(),
					messages: z
						.array(
							z.looseObject({
								content: z
									.union([
										z.string(),
										z.array(z.looseObject({ type: z.unknown() })),
									])
									.nullable(),
								role: z.string(),
							}),
						)
						.optional()
						.nullable(),
					temperature: numeric.optional().nullable(),
					top_p: numeric.optional().nullable(),
					max_tokens: numeric.optional().nullable(),
					tools: z
						.array(
							z.looseObject({
								function: z.looseObject({
									parameters: z.record(z.string(), z.unknown()),
									description: z.string(),
									name: z.string(),
								}),
								type: z.string(),
							}),
						)
						.optional()
						.nullable(),
					tool_choice: z
						.union([z.string(), z.looseObject({ type: z.string() })])
						.optional()
						.nullable(),
				})
				.optional()
				.nullable(),
		}),
		error: z.null(),
	}),
	'prompt.hasPrompts': z.looseObject({
		data: z.looseObject({ hasPrompts: z.boolean() }),
		error: z.null(),
	}),
	'prompt.list': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					user_defined_id: z.string(),
					description: z.string(),
					pretty_name: z.string(),
					created_at: z.string(),
					major_version: numeric,
					metadata: z.record(z.string(), z.unknown()).optional().nullable(),
				}),
			),
			error: z.null(),
		}),
		z.strictObject({}),
	]),
	'prompt.get': z.looseObject({
		data: z.looseObject({
			id: z.string(),
			user_defined_id: z.string(),
			description: z.string(),
			pretty_name: z.string(),
			major_version: numeric,
			latest_version_id: z.string(),
			latest_model_used: z.string(),
			created_at: z.string(),
			last_used: z.string(),
			versions: z.array(z.string()),
			metadata: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		error: z.null(),
	}),
	'prompt.delete': z.null(),
	'prompt.create': z.looseObject({
		data: z.looseObject({ id: z.string(), prompt_version_id: z.string() }),
		error: z.null(),
	}),
	'prompt.updateUserDefinedId': z.looseObject({
		data: z.null(),
		error: z.null(),
	}),
	'prompt.editPromptVersionLabel': z.looseObject({
		data: z.looseObject({ metadata: z.record(z.string(), z.unknown()) }),
		error: z.null(),
	}),
	'prompt.editPromptVersionTemplate': z.looseObject({
		data: z.null(),
		error: z.null(),
	}),
	'prompt.createSubversion': z.looseObject({
		data: z.looseObject({
			id: z.string(),
			minor_version: numeric,
			major_version: numeric,
			prompt_v2: z.string(),
			model: z.string(),
			helicone_template: z.string(),
			created_at: z.string(),
			metadata: z.record(z.string(), z.unknown()),
			parent_prompt_version: z.string().optional().nullable(),
			experiment_id: z.string().optional().nullable(),
			updated_at: z.string().optional().nullable(),
		}),
		error: z.null(),
	}),
	'prompt.promotePromptVersionToProduction': z.looseObject({
		data: z.looseObject({
			id: z.string(),
			minor_version: numeric,
			major_version: numeric,
			prompt_v2: z.string(),
			model: z.string(),
			helicone_template: z.string(),
			created_at: z.string(),
			metadata: z.record(z.string(), z.unknown()),
			parent_prompt_version: z.string().optional().nullable(),
			experiment_id: z.string().optional().nullable(),
			updated_at: z.string().optional().nullable(),
		}),
		error: z.null(),
	}),
	'prompt.getInputs': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string(),
				inputs: z.record(z.string(), z.unknown()),
				dataset_row_id: z.string().optional().nullable(),
				source_request: z.string(),
				prompt_version: z.string(),
				created_at: z.string(),
				response_body: z.string().optional().nullable(),
				request_body: z.string().optional().nullable(),
				auto_prompt_inputs: z.array(z.unknown()),
			}),
		),
		error: z.null(),
	}),
	'prompt.getVersions': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string(),
				minor_version: numeric,
				major_version: numeric,
				prompt_v2: z.string(),
				model: z.string(),
				helicone_template: z.string(),
				created_at: z.string(),
				metadata: z.record(z.string(), z.unknown()),
				parent_prompt_version: z.string().optional().nullable(),
				experiment_id: z.string().optional().nullable(),
				updated_at: z.string().optional().nullable(),
			}),
		),
		error: z.null(),
	}),
	'prompt.getVersion': z.looseObject({
		data: z.looseObject({
			id: z.string(),
			minor_version: numeric,
			major_version: numeric,
			prompt_v2: z.string(),
			model: z.string(),
			helicone_template: z.string(),
			created_at: z.string(),
			metadata: z.record(z.string(), z.unknown()),
			parent_prompt_version: z.string().optional().nullable(),
			experiment_id: z.string().optional().nullable(),
			updated_at: z.string().optional().nullable(),
		}),
		error: z.null(),
	}),
	'prompt.deleteVersion': z.looseObject({ data: z.null(), error: z.null() }),
	'prompt.compile': z.looseObject({
		data: z.looseObject({
			id: z.string(),
			minor_version: numeric,
			major_version: numeric,
			prompt_v2: z.string(),
			model: z.string(),
			prompt_compiled: z.unknown(),
		}),
		error: z.null(),
	}),
	'prompt.getTemplates': z.looseObject({
		data: z.looseObject({
			id: z.string(),
			minor_version: numeric,
			major_version: numeric,
			prompt_v2: z.string(),
			model: z.string(),
			filled_helicone_template: z.unknown(),
		}),
		error: z.null(),
	}),
	'models.list': z.union([
		z.looseObject({
			object: z.string(),
			data: z.array(
				z.looseObject({
					id: z.string(),
					object: z.string(),
					created: numeric,
					owned_by: z.string(),
				}),
			),
		}),
		z.strictObject({}),
	]),
	'models.getMultimodalModels': z.looseObject({
		object: z.string(),
		data: z.array(
			z.looseObject({
				id: z.string(),
				object: z.string(),
				created: numeric,
				owned_by: z.string(),
			}),
		),
	}),
	'datasets.add': z.looseObject({
		data: z.looseObject({ datasetId: z.string() }),
		error: z.null(),
	}),
	'datasets.mutateDataset': z.looseObject({ data: z.null(), error: z.null() }),
	'datasets.queryRows': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					origin_request_id: z.string(),
					dataset_id: z.string(),
					created_at: z.string(),
					signed_url: z.union([
						z.looseObject({ data: z.string(), error: z.null() }),
						z.looseObject({ data: z.null(), error: z.string() }),
					]),
				}),
			),
			error: z.null(),
		}),
		z.strictObject({}),
	]),
	'datasets.countDatasetRows': z.looseObject({
		data: numeric,
		error: z.null(),
	}),
	'datasets.query': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					created_at: z.string().nullable(),
					dataset_type: z.string(),
					id: z.string(),
					meta: z
						.union([
							z.string(),
							numeric,
							z.boolean(),
							z.record(z.string(), z.unknown()),
							z.array(
								z.union([
									z.string(),
									numeric,
									z.boolean(),
									z.record(z.string(), z.unknown()),
									z.array(z.unknown()),
								]),
							),
						])
						.nullable(),
					name: z.string().nullable(),
					organization: z.string(),
					requests_count: numeric,
				}),
			),
			error: z.null(),
		}),
		z.strictObject({}),
	]),
	'datasets.updateRequest': z.looseObject({ data: z.null(), error: z.null() }),
	'datasets.delete': z.looseObject({ data: z.null(), error: z.null() }),
	'evals.query': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					name: z.string(),
					averageScore: numeric,
					minScore: numeric,
					maxScore: numeric,
					count: numeric,
					overTime: z.array(
						z.looseObject({ count: numeric, date: z.string() }),
					),
					averageOverTime: z.array(
						z.looseObject({ value: numeric, date: z.string() }),
					),
				}),
			),
			error: z.null(),
		}),
		z.strictObject({}),
	]),
	'evals.getScores': z.looseObject({
		data: z.array(z.string()),
		error: z.null(),
	}),
	'evals.add': z.looseObject({ data: z.null(), error: z.null() }),
	'evals.queryScoreDistributions': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					name: z.string(),
					distribution: z.array(
						z.looseObject({ value: numeric, upper: numeric, lower: numeric }),
					),
				}),
			),
			error: z.null(),
		}),
		z.strictObject({}),
	]),
	'dashboard.getScoresOverTime': z.looseObject({
		data: z.array(
			z.looseObject({
				created_at_trunc: z.string(),
				score_sum: numeric,
				score_key: z.string(),
			}),
		),
		error: z.null(),
	}),
	'customer.getUsage': z.looseObject({
		id: z.string(),
		name: z.string(),
		cost: numeric,
		count: numeric,
		prompt_tokens: numeric,
		completion_tokens: numeric,
	}),
	'customer.list': z.union([
		z.array(z.looseObject({ id: z.string(), name: z.string() })),
		z.strictObject({}).transform(() => []),
	]),
	'credits.getBalance': z.looseObject({
		data: z.looseObject({ totalCreditsPurchased: numeric, balance: numeric }),
		error: z.null(),
	}),
	'credits.listTokenUsagePayments': z.union([
		z.looseObject({
			data: z.looseObject({
				purchases: z.array(
					z.looseObject({
						id: z.string(),
						createdAt: numeric,
						credits: numeric,
						referenceId: z.string(),
					}),
				),
				total: numeric,
				page: numeric,
				pageSize: numeric,
			}),
			error: z.null(),
		}),
		z.strictObject({}),
	]),
	'credits.getTotalSpend': z.looseObject({
		data: z.looseObject({ totalSpend: numeric }),
		error: z.null(),
	}),
	'credits.getSpendBreakdown': z.looseObject({
		data: z.looseObject({
			models: z.array(
				z.looseObject({
					model: z.string(),
					provider: z.string(),
					promptTokens: numeric,
					completionTokens: numeric,
					cacheReadTokens: numeric,
					cacheWriteTokens: numeric,
					pricing: z
						.looseObject({ outputPer1M: numeric, inputPer1M: numeric })
						.nullable(),
					subtotal: numeric,
					discountPercent: numeric,
					total: numeric,
				}),
			),
			totalCost: numeric,
			timeRange: z.looseObject({ end: z.string(), start: z.string() }),
		}),
		error: z.null(),
	}),
	'credits.listInvoices': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					organizationId: z.string(),
					stripeInvoiceId: z.string().nullable(),
					hostedInvoiceUrl: z.string().nullable(),
					startDate: z.string(),
					endDate: z.string(),
					amountCents: numeric,
					subtotalCents: numeric.nullable(),
					notes: z.string().nullable(),
					createdAt: z.string(),
				}),
			),
			error: z.null(),
		}),
		z.strictObject({}),
	]),
	'credits.getDiscounts': z.looseObject({
		data: z.array(
			z.looseObject({
				provider: z.string().nullable(),
				model: z.string().nullable(),
				percent: numeric,
			}),
		),
		error: z.null(),
	}),
	'analytics.schema': z.looseObject({
		data: z.array(
			z.looseObject({
				table_name: z.string(),
				columns: z.array(z.looseObject({ name: z.string(), type: z.string() })),
			}),
		),
		error: z.null(),
	}),
	'analytics.listSaved': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string(),
				organization_id: z.string(),
				name: z.string(),
				sql: z.string(),
				created_at: z.string(),
				updated_at: z.string(),
			}),
		),
		error: z.null(),
	}),
	'analytics.getSaved': z.looseObject({
		data: z
			.looseObject({
				id: z.string(),
				organization_id: z.string(),
				name: z.string(),
				sql: z.string(),
				created_at: z.string(),
				updated_at: z.string(),
			})
			.nullable(),
		error: z.null(),
	}),
	'analytics.query': z.looseObject({
		data: z.looseObject({
			rowCount: numeric,
			size: numeric,
			elapsedMilliseconds: numeric,
			rows: z.array(z.record(z.string(), z.unknown())),
		}),
		error: z.null(),
	}),
	'analytics.download': z.looseObject({ data: z.string(), error: z.null() }),
};
