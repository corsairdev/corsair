import { FileOutputSchema } from 'corsair/http'; // https://raw.githubusercontent.com/SigNoz/signoz/main/docs/api/openapi.yml
import { z } from 'zod';

// Schemas follow the published JSON models. Open properties hold vendor extensions and customer-defined maps.
const pathId = z.union([
	z
		.string()
		.min(1)
		.refine((v) => !/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(v)),
	z.number().int(),
]);
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);
const identifier = z.union([z.string(), z.number()]);
const stringId = identifier.transform(String);
export const signozEndpointInputSchemas = {
	'queries.range': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				compositeQuery: z.strictObject({
					queries: z
						.array(
							z.looseObject({
								type: z.string().min(1),
								spec: z.looseObject({
									name: z.string().optional(),
									query: z.string().optional(),
									signal: z.string().optional(),
									limit: z.number().optional(),
									cursor: z.string().optional(),
								}),
							}),
						)
						.min(1),
				}),
				end: z.number().int(),
				formatOptions: z
					.strictObject({
						fillGaps: z.boolean().optional(),
						formatTableResultForUI: z.boolean().optional(),
					})
					.optional(),
				noCache: z.boolean().optional(),
				requestType: z
					.enum([
						'scalar',
						'time_series',
						'raw',
						'trace',
						'heatmap',
						'distribution',
					])
					.optional(),
				schemaVersion: z.string().optional(),
				start: z.number().int(),
				variables: z.record(z.string(), z.json()).optional(),
			}),
		}),
	),
	'queries.preview': z.lazy(() =>
		z.strictObject({
			verbose: z.string().optional(),
			body: z.strictObject({
				compositeQuery: z.strictObject({
					queries: z
						.array(
							z.looseObject({
								type: z.string().min(1),
								spec: z.looseObject({
									name: z.string().optional(),
									query: z.string().optional(),
									signal: z.string().optional(),
									limit: z.number().optional(),
									cursor: z.string().optional(),
								}),
							}),
						)
						.min(1),
				}),
				end: z.number().int(),
				formatOptions: z
					.strictObject({
						fillGaps: z.boolean().optional(),
						formatTableResultForUI: z.boolean().optional(),
					})
					.optional(),
				noCache: z.boolean().optional(),
				requestType: z
					.enum([
						'scalar',
						'time_series',
						'raw',
						'trace',
						'heatmap',
						'distribution',
					])
					.optional(),
				schemaVersion: z.string().optional(),
				start: z.number().int(),
				variables: z.record(z.string(), z.json()).optional(),
			}),
		}),
	),
	'queries.replaceVariables': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				compositeQuery: z
					.strictObject({
						queries: z
							.array(z.record(z.string(), z.json()))
							.nullable()
							.optional(),
					})
					.optional(),
				end: z.number().int().optional(),
				formatOptions: z
					.strictObject({
						fillGaps: z.boolean().optional(),
						formatTableResultForUI: z.boolean().optional(),
					})
					.optional(),
				noCache: z.boolean().optional(),
				requestType: z
					.enum([
						'scalar',
						'time_series',
						'raw',
						'raw_stream',
						'trace',
						'heatmap',
						'distribution',
					])
					.optional(),
				schemaVersion: z.string().optional(),
				start: z.number().int().optional(),
				variables: z.record(z.string(), z.json()).optional(),
			}),
		}),
	),
	'aiObservability.getAiObservabilityFieldsKeys': z.lazy(() =>
		z.strictObject({
			searchText: z.string().optional(),
			fieldContext: z
				.enum([
					'metric',
					'log',
					'span',
					'trace',
					'resource',
					'scope',
					'attribute',
					'body',
					'',
				])
				.optional(),
			fieldDataType: z
				.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
				.optional(),
			startUnixMilli: z.number().int().optional(),
			endUnixMilli: z.number().int().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'aiObservability.getAiObservabilityFieldsValues': z.lazy(() =>
		z.strictObject({
			searchText: z.string().optional(),
			fieldContext: z
				.enum([
					'metric',
					'log',
					'span',
					'trace',
					'resource',
					'scope',
					'attribute',
					'body',
					'',
				])
				.optional(),
			fieldDataType: z
				.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
				.optional(),
			startUnixMilli: z.number().int().optional(),
			endUnixMilli: z.number().int().optional(),
			limit: z.number().int().optional(),
			name: z.string().optional(),
			existingQuery: z.string().optional(),
		}),
	),
	'alerts.get': z.lazy(() => z.strictObject({})),
	'downtime.createDowntimeSchedule': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				alertIds: z.array(z.string()).nullable().optional(),
				description: z.string().optional(),
				name: z.string(),
				schedule: z.strictObject({
					endTime: z.string().optional(),
					recurrence: z
						.strictObject({
							duration: z.string(),
							repeatOn: z
								.array(
									z.enum([
										'sunday',
										'monday',
										'tuesday',
										'wednesday',
										'thursday',
										'friday',
										'saturday',
									]),
								)
								.nullable()
								.optional(),
							repeatType: z.enum(['daily', 'weekly', 'monthly']),
						})
						.optional(),
					startTime: z.string(),
					timezone: z.string(),
				}),
				scope: z.string().optional(),
			}),
		}),
	),
	'downtime.deleteDowntimeSchedule': z.lazy(() =>
		z.strictObject({ id: pathId }),
	),
	'downtime.getDowntimeSchedule': z.lazy(() => z.strictObject({ id: pathId })),
	'downtime.updateDowntimeSchedule': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				alertIds: z.array(z.string()).nullable().optional(),
				description: z.string().optional(),
				name: z.string(),
				schedule: z.strictObject({
					endTime: z.string().optional(),
					recurrence: z
						.strictObject({
							duration: z.string(),
							repeatOn: z
								.array(
									z.enum([
										'sunday',
										'monday',
										'tuesday',
										'wednesday',
										'thursday',
										'friday',
										'saturday',
									]),
								)
								.nullable()
								.optional(),
							repeatType: z.enum(['daily', 'weekly', 'monthly']),
						})
						.optional(),
					startTime: z.string(),
					timezone: z.string(),
				}),
				scope: z.string().optional(),
			}),
		}),
	),
	'logs.exportRaw': z.lazy(() =>
		z.strictObject({
			format: z.enum(['csv', 'jsonl']).optional(),
			body: z.strictObject({
				compositeQuery: z.strictObject({
					queries: z
						.array(
							z.looseObject({
								type: z.string().min(1),
								spec: z.looseObject({
									name: z.string().optional(),
									query: z.string().optional(),
									signal: z.string().optional(),
									limit: z.number().optional(),
									cursor: z.string().optional(),
								}),
							}),
						)
						.min(1),
				}),
				end: z.number().int(),
				formatOptions: z
					.strictObject({
						fillGaps: z.boolean().optional(),
						formatTableResultForUI: z.boolean().optional(),
					})
					.optional(),
				noCache: z.boolean().optional(),
				requestType: z
					.enum([
						'scalar',
						'time_series',
						'raw',
						'trace',
						'heatmap',
						'distribution',
					])
					.optional(),
				schemaVersion: z.string().optional(),
				start: z.number().int(),
				variables: z.record(z.string(), z.json()).optional(),
			}),
		}),
	),
	'fields.getFieldsValues': z.lazy(() =>
		z.strictObject({
			signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
			source: z.enum(['audit', 'meter', '']).optional(),
			limit: z.number().int().optional(),
			startUnixMilli: z.number().int().optional(),
			endUnixMilli: z.number().int().optional(),
			fieldContext: z
				.enum([
					'metric',
					'log',
					'span',
					'trace',
					'resource',
					'scope',
					'attribute',
					'body',
					'',
				])
				.optional(),
			fieldDataType: z
				.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
				.optional(),
			metricName: z.string().optional(),
			metricNamespace: z.string().optional(),
			searchText: z.string().optional(),
			name: z.string().optional(),
			existingQuery: z.string().optional(),
		}),
	),
	'pricing.createOrUpdateLlmPricingRules': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				rules: z
					.array(
						z.strictObject({
							enabled: z.boolean(),
							id: stringId.nullable().optional(),
							isOverride: z.boolean().nullable().optional(),
							modelName: z.string(),
							modelPattern: z.array(z.string()).nullable(),
							pricing: z.strictObject({
								cache: z
									.strictObject({
										mode: z.enum(['subtract', 'additive', 'unknown']),
										read: z.number().optional(),
										write: z.number().optional(),
									})
									.optional(),
								input: z.number(),
								output: z.number(),
							}),
							provider: z.string(),
							sourceId: stringId.nullable().optional(),
							unit: z.enum(['per_million_tokens']),
						}),
					)
					.nullable(),
			}),
		}),
	),
	'pricing.deleteLlmPricingRule': z.lazy(() => z.strictObject({ id: pathId })),
	'pricing.getLlmPricingRule': z.lazy(() => z.strictObject({ id: pathId })),
	'pricing.listUnmappedLlmModels': z.lazy(() => z.strictObject({})),
	'preferences.listOrg': z.lazy(() => z.strictObject({})),
	'preferences.getOrg': z.lazy(() => z.strictObject({ name: pathId })),
	'preferences.updateOrg': z.lazy(() =>
		z.strictObject({
			name: pathId,
			body: z.strictObject({ value: z.json().optional() }),
		}),
	),
	'promote.listPromotedPaths': z.lazy(() =>
		z.strictObject({
			signal: z.string().optional(),
			context: z.string().optional(),
			promoted: z.boolean().optional(),
			indexes: z.boolean().optional(),
		}),
	),
	'promote.promotePaths': z.lazy(() =>
		z.strictObject({
			body: z.array(
				z.strictObject({
					context: z.string(),
					indexes: z
						.array(
							z.strictObject({
								fieldDataType: z
									.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
									.optional(),
								granularity: z.number().int().optional(),
								type: z.string().optional(),
							}),
						)
						.optional(),
					path: z.string(),
					promote: z.boolean().optional(),
					signal: z.string(),
				}),
			),
		}),
	),
	'promote.indexMaterializedPaths': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				dryRun: z.boolean().optional(),
				signal: z.string(),
			}),
		}),
	),
	'roles.list': z.lazy(() => z.strictObject({})),
	'roles.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				description: z.string().optional(),
				name: z.string(),
				transactionGroups: z
					.array(
						z.strictObject({
							objectGroup: z.strictObject({
								resource: z.strictObject({
									kind: z.enum([
										'anonymous',
										'organization',
										'role',
										'serviceaccount',
										'user',
										'notification-channel',
										'route-policy',
										'apdex-setting',
										'auth-domain',
										'auth-client',
										'session',
										'cloud-integration',
										'cloud-integration-service',
										'integration',
										'dashboard',
										'public-dashboard',
										'ingestion-key',
										'ingestion-limit',
										'log-pipeline',
										'user-preference',
										'org-preference',
										'quick-filter',
										'ttl-setting',
										'rule',
										'planned-maintenance',
										'saved-view',
										'trace-funnel',
										'factor-password',
										'factor-api-key',
										'license',
										'subscription',
										'deployment-host',
										'logs',
										'traces',
										'metrics',
										'audit-logs',
										'meter-metrics',
										'logs-field',
										'traces-field',
										'metrics-field',
										'llm-pricing-rule',
									]),
									type: z.enum([
										'user',
										'serviceaccount',
										'anonymous',
										'role',
										'organization',
										'metaresource',
										'telemetryresource',
									]),
								}),
								selectors: z.array(z.string()),
							}),
							relation: z.enum([
								'create',
								'read',
								'update',
								'delete',
								'list',
								'assignee',
								'attach',
								'detach',
							]),
						}),
					)
					.optional(),
			}),
		}),
	),
	'roles.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'roles.get': z.lazy(() => z.strictObject({ id: pathId })),
	'roles.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				description: z.string(),
				transactionGroups: z.array(
					z.strictObject({
						objectGroup: z.strictObject({
							resource: z.strictObject({
								kind: z.enum([
									'anonymous',
									'organization',
									'role',
									'serviceaccount',
									'user',
									'notification-channel',
									'route-policy',
									'apdex-setting',
									'auth-domain',
									'auth-client',
									'session',
									'cloud-integration',
									'cloud-integration-service',
									'integration',
									'dashboard',
									'public-dashboard',
									'ingestion-key',
									'ingestion-limit',
									'log-pipeline',
									'user-preference',
									'org-preference',
									'quick-filter',
									'ttl-setting',
									'rule',
									'planned-maintenance',
									'saved-view',
									'trace-funnel',
									'factor-password',
									'factor-api-key',
									'license',
									'subscription',
									'deployment-host',
									'logs',
									'traces',
									'metrics',
									'audit-logs',
									'meter-metrics',
									'logs-field',
									'traces-field',
									'metrics-field',
									'llm-pricing-rule',
								]),
								type: z.enum([
									'user',
									'serviceaccount',
									'anonymous',
									'role',
									'organization',
									'metaresource',
									'telemetryresource',
								]),
							}),
							selectors: z.array(z.string()),
						}),
						relation: z.enum([
							'create',
							'read',
							'update',
							'delete',
							'list',
							'assignee',
							'attach',
							'detach',
						]),
					}),
				),
			}),
		}),
	),
	'routePolicies.getAll': z.lazy(() => z.strictObject({})),
	'routePolicies.createRoutePolicy': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				channels: z.array(z.string()).nullable(),
				description: z.string().optional(),
				expression: z.string(),
				kind: z.enum(['rule', 'policy']).optional(),
				name: z.string(),
				tags: z.array(z.string()).nullable().optional(),
			}),
		}),
	),
	'routePolicies.deleteRoutePolicy': z.lazy(() =>
		z.strictObject({ id: pathId }),
	),
	'routePolicies.getRoutePolicy': z.lazy(() => z.strictObject({ id: pathId })),
	'routePolicies.updateRoutePolicy': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				channels: z.array(z.string()).nullable(),
				description: z.string().optional(),
				expression: z.string(),
				kind: z.enum(['rule', 'policy']).optional(),
				name: z.string(),
				tags: z.array(z.string()).nullable().optional(),
			}),
		}),
	),
	'serviceAccounts.createServiceAccountRole': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({ roleId: stringId, serviceAccountId: stringId }),
		}),
	),
	'serviceAccounts.deleteServiceAccountRole': z.lazy(() =>
		z.strictObject({ id: pathId }),
	),
	'serviceAccounts.getServiceAccountRole': z.lazy(() =>
		z.strictObject({ id: pathId }),
	),
	'serviceAccounts.list': z.lazy(() =>
		z.strictObject({
			query: z.string().optional(),
			sort: z.enum(['created_at', 'updated_at', 'name']).optional(),
			order: z.enum(['asc', 'desc']).optional(),
			limit: z.number().int().optional(),
			offset: z.number().int().optional(),
		}),
	),
	'serviceAccounts.create': z.lazy(() =>
		z.strictObject({ body: z.strictObject({ name: z.string() }) }),
	),
	'serviceAccounts.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'serviceAccounts.get': z.lazy(() => z.strictObject({ id: pathId })),
	'serviceAccounts.update': z.lazy(() =>
		z.strictObject({ id: pathId, body: z.strictObject({ name: z.string() }) }),
	),
	'serviceAccounts.getServiceAccountRoles': z.lazy(() =>
		z.strictObject({ id: pathId }),
	),
	'spanMappers.listSpanMapperGroups': z.lazy(() =>
		z.strictObject({ enabled: z.boolean().optional() }),
	),
	'spanMappers.createSpanMapperGroup': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				condition: z
					.strictObject({
						attributes: z
							.array(
								z.strictObject({
									enabled: z.boolean(),
									origin: z.enum(['user', 'system']).optional(),
									value: z.string(),
								}),
							)
							.nullable(),
						resource: z
							.array(
								z.strictObject({
									enabled: z.boolean(),
									origin: z.enum(['user', 'system']).optional(),
									value: z.string(),
								}),
							)
							.nullable(),
					})
					.nullable(),
				enabled: z.boolean().optional(),
				name: z.string(),
			}),
		}),
	),
	'spanMappers.deleteSpanMapperGroup': z.lazy(() =>
		z.strictObject({ groupId: pathId }),
	),
	'spanMappers.updateSpanMapperGroup': z.lazy(() =>
		z.strictObject({
			groupId: pathId,
			body: z.strictObject({
				condition: z
					.strictObject({
						attributes: z
							.array(
								z.strictObject({
									enabled: z.boolean(),
									origin: z.enum(['user', 'system']).optional(),
									value: z.string(),
								}),
							)
							.nullable(),
						resource: z
							.array(
								z.strictObject({
									enabled: z.boolean(),
									origin: z.enum(['user', 'system']).optional(),
									value: z.string(),
								}),
							)
							.nullable(),
					})
					.nullable()
					.optional(),
				enabled: z.boolean().nullable().optional(),
				name: z.string().nullable().optional(),
			}),
		}),
	),
	'spanMappers.list': z.lazy(() => z.strictObject({ groupId: pathId })),
	'spanMappers.create': z.lazy(() =>
		z.strictObject({
			groupId: pathId,
			body: z.strictObject({
				config: z.strictObject({
					sources: z
						.array(
							z.strictObject({
								context: z.enum(['attribute', 'resource']),
								enabled: z.boolean(),
								key: z.string(),
								operation: z.enum(['move', 'copy']),
								origin: z.enum(['user', 'system']).optional(),
								priority: z.number().int(),
							}),
						)
						.nullable(),
				}),
				enabled: z.boolean().optional(),
				fieldContext: z.enum(['attribute', 'resource']),
				name: z.string(),
			}),
		}),
	),
	'spanMappers.delete': z.lazy(() =>
		z.strictObject({ groupId: pathId, mapperId: pathId }),
	),
	'spanMappers.update': z.lazy(() =>
		z.strictObject({
			groupId: pathId,
			mapperId: pathId,
			body: z.strictObject({
				config: z
					.strictObject({
						sources: z
							.array(
								z.strictObject({
									context: z.enum(['attribute', 'resource']),
									enabled: z.boolean(),
									key: z.string(),
									operation: z.enum(['move', 'copy']),
									origin: z.enum(['user', 'system']).optional(),
									priority: z.number().int(),
								}),
							)
							.nullable(),
					})
					.optional(),
				enabled: z.boolean().nullable().optional(),
				fieldContext: z.enum(['attribute', 'resource']).optional(),
			}),
		}),
	),
	'spanMappers.test': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				groups: z
					.array(
						z.strictObject({
							condition: z
								.strictObject({
									attributes: z
										.array(
											z.strictObject({
												enabled: z.boolean(),
												origin: z.enum(['user', 'system']).optional(),
												value: z.string(),
											}),
										)
										.nullable(),
									resource: z
										.array(
											z.strictObject({
												enabled: z.boolean(),
												origin: z.enum(['user', 'system']).optional(),
												value: z.string(),
											}),
										)
										.nullable(),
								})
								.nullable(),
							enabled: z.boolean().optional(),
							mappers: z
								.array(
									z.strictObject({
										config: z.strictObject({ sources: z.json().nullable() }),
										enabled: z.boolean().optional(),
										fieldContext: z.enum(['attribute', 'resource']),
										name: z.string(),
									}),
								)
								.nullable()
								.optional(),
							name: z.string(),
						}),
					)
					.nullable(),
				spans: z
					.array(
						z.strictObject({
							attributes: z.record(z.string(), z.json()).nullable().optional(),
							resource: z.record(z.string(), z.json()).nullable().optional(),
						}),
					)
					.nullable(),
			}),
		}),
	),
	'stats.get': z.lazy(() => z.strictObject({})),
	'subscriptions.get': z.lazy(() => z.strictObject({})),
	'subscriptions.create': z.lazy(() =>
		z.strictObject({ body: z.strictObject({ url: z.string() }) }),
	),
	'subscriptions.update': z.lazy(() =>
		z.strictObject({ body: z.strictObject({ url: z.string() }) }),
	),
	'traces.getTraceAggregations': z.lazy(() =>
		z.strictObject({
			traceID: pathId,
			body: z.strictObject({
				aggregations: z.array(
					z.strictObject({
						aggregation: z.enum([
							'span_count',
							'execution_time_percentage',
							'duration',
						]),
						field: z.strictObject({
							description: z.string().optional(),
							fieldContext: z
								.enum([
									'metric',
									'log',
									'span',
									'trace',
									'resource',
									'scope',
									'attribute',
									'body',
									'',
								])
								.optional(),
							fieldDataType: z
								.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
								.optional(),
							name: z.string(),
							signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
							unit: z.string().optional(),
						}),
					}),
				),
			}),
		}),
	),
	'traces.getTraceHighlights': z.lazy(() =>
		z.strictObject({
			traceID: pathId,
			views: z
				.array(
					z.enum([
						'error_origins',
						'unmarked_failures',
						'time_spent',
						'ai_usage',
						'links',
					]),
				)
				.optional(),
			limit: z.number().int().optional(),
		}),
	),
	'traces.listTraceSpans': z.lazy(() =>
		z.strictObject({
			traceID: pathId,
			view: z
				.enum([
					'error_origins',
					'unmarked_failures',
					'time_spent',
					'ai_usage',
					'links',
				])
				.optional(),
			query: z.string().optional(),
			selectFields: z.array(z.string()).optional(),
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'traces.listTraceSpanAncestors': z.lazy(() =>
		z.strictObject({
			traceID: pathId,
			spanID: pathId,
			view: z
				.enum([
					'error_origins',
					'unmarked_failures',
					'time_spent',
					'ai_usage',
					'links',
				])
				.optional(),
			query: z.string().optional(),
			selectFields: z.array(z.string()).optional(),
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'traces.listTraceSpanChildren': z.lazy(() =>
		z.strictObject({
			traceID: pathId,
			spanID: pathId,
			view: z
				.enum([
					'error_origins',
					'unmarked_failures',
					'time_spent',
					'ai_usage',
					'links',
				])
				.optional(),
			query: z.string().optional(),
			selectFields: z.array(z.string()).optional(),
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'traces.listTraceSpanDescendants': z.lazy(() =>
		z.strictObject({
			traceID: pathId,
			spanID: pathId,
			view: z
				.enum([
					'error_origins',
					'unmarked_failures',
					'time_spent',
					'ai_usage',
					'links',
				])
				.optional(),
			query: z.string().optional(),
			selectFields: z.array(z.string()).optional(),
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'traces.getTraceSummary': z.lazy(() => z.strictObject({ traceID: pathId })),
	'traces.getTraceThread': z.lazy(() =>
		z.strictObject({
			traceID: pathId,
			limit: z.number().int().optional(),
			after: z.string().optional(),
			before: z.string().optional(),
			spanId: stringId.optional(),
		}),
	),
	'preferences.listUser': z.lazy(() => z.strictObject({})),
	'preferences.getUser': z.lazy(() => z.strictObject({ name: pathId })),
	'preferences.updateUser': z.lazy(() =>
		z.strictObject({
			name: pathId,
			body: z.strictObject({ value: z.json().optional() }),
		}),
	),
	'dashboards.listDashboardViews': z.lazy(() => z.strictObject({})),
	'dashboards.createDashboardView': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				data: z.strictObject({
					order: z.enum(['asc', 'desc']).optional(),
					query: z.string().optional(),
					sort: z.enum(['updated_at', 'created_at', 'name']).optional(),
					version: z.string(),
				}),
				name: z.string(),
			}),
		}),
	),
	'dashboards.deleteDashboardView': z.lazy(() =>
		z.strictObject({ id: pathId }),
	),
	'dashboards.updateDashboardView': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				data: z.strictObject({
					order: z.enum(['asc', 'desc']).optional(),
					query: z.string().optional(),
					sort: z.enum(['updated_at', 'created_at', 'name']).optional(),
					version: z.string(),
				}),
				name: z.string(),
			}),
		}),
	),
	'dashboards.list': z.lazy(() =>
		z.strictObject({
			query: z.string().optional(),
			sort: z.enum(['updated_at', 'created_at', 'name']).optional(),
			order: z.enum(['asc', 'desc']).optional(),
			limit: z.number().int().optional(),
			offset: z.number().int().optional(),
		}),
	),
	'dashboards.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				generateName: z.boolean().optional(),
				image: z.string().optional(),
				name: z.string().optional(),
				schemaVersion: z.string(),
				spec: z.strictObject({
					display: z.strictObject({
						description: z.string().optional(),
						name: z.string(),
					}),
					duration: z.string().optional(),
					layouts: z.array(z.record(z.string(), z.json())),
					links: z
						.array(
							z.strictObject({
								name: z.string().optional(),
								renderVariables: z.boolean().optional(),
								targetBlank: z.boolean().optional(),
								tooltip: z.string().optional(),
								url: z.string().optional(),
							}),
						)
						.nullable()
						.optional(),
					panels: z.record(z.string(), z.json()),
					refreshInterval: z.string().optional(),
					variables: z.array(z.record(z.string(), z.json())),
				}),
				tags: z
					.array(z.strictObject({ key: z.string(), value: z.string() }))
					.nullable(),
			}),
		}),
	),
	'dashboards.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'dashboards.get': z.lazy(() => z.strictObject({ id: pathId })),
	'dashboards.patch': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.array(
				z.strictObject({
					from: z.string().optional(),
					op: z.enum(['add', 'remove', 'replace', 'move', 'copy', 'test']),
					path: z.string(),
					value: z.json().optional(),
				}),
			),
		}),
	),
	'dashboards.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				image: z.string().optional(),
				name: z.string(),
				schemaVersion: z.string(),
				spec: z.strictObject({
					display: z.strictObject({
						description: z.string().optional(),
						name: z.string(),
					}),
					duration: z.string().optional(),
					layouts: z.array(z.record(z.string(), z.json())),
					links: z
						.array(
							z.strictObject({
								name: z.string().optional(),
								renderVariables: z.boolean().optional(),
								targetBlank: z.boolean().optional(),
								tooltip: z.string().optional(),
								url: z.string().optional(),
							}),
						)
						.nullable()
						.optional(),
					panels: z.record(z.string(), z.json()),
					refreshInterval: z.string().optional(),
					variables: z.array(z.record(z.string(), z.json())),
				}),
				tags: z
					.array(z.strictObject({ key: z.string(), value: z.string() }))
					.nullable(),
			}),
		}),
	),
	'dashboards.clone': z.lazy(() => z.strictObject({ id: pathId })),
	'dashboards.unlock': z.lazy(() => z.strictObject({ id: pathId })),
	'dashboards.lock': z.lazy(() => z.strictObject({ id: pathId })),
	'dashboards.getSystem': z.lazy(() => z.strictObject({ name: pathId })),
	'features.get': z.lazy(() => z.strictObject({})),
	'infrastructure.getChecks': z.lazy(() =>
		z.strictObject({
			type: z.enum([
				'hosts',
				'processes',
				'pods',
				'nodes',
				'deployments',
				'daemonsets',
				'statefulsets',
				'jobs',
				'namespaces',
				'clusters',
				'volumes',
				'kube_containers',
			]),
		}),
	),
	'infrastructure.listClusters': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				end: z.number().int(),
				filter: z
					.strictObject({
						expression: z.string().optional(),
						filterByNodeReadiness: z
							.array(z.enum(['ready', 'not_ready', 'no_data']))
							.nullable()
							.optional(),
						filterByPodStatus: z
							.array(
								z.enum([
									'pending',
									'running',
									'failed',
									'unknown',
									'crashloopbackoff',
									'imagepullbackoff',
									'errimagepull',
									'createcontainerconfigerror',
									'containercreating',
									'oomkilled',
									'completed',
									'error',
									'containercannotrun',
									'evicted',
									'nodeaffinity',
									'nodelost',
									'shutdown',
									'unexpectedadmissionerror',
									'no_data',
								]),
							)
							.nullable()
							.optional(),
					})
					.optional(),
				groupBy: z
					.array(
						z.strictObject({
							description: z.string().optional(),
							fieldContext: z
								.enum([
									'metric',
									'log',
									'span',
									'trace',
									'resource',
									'scope',
									'attribute',
									'body',
									'',
								])
								.optional(),
							fieldDataType: z
								.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
								.optional(),
							name: z.string(),
							signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
							unit: z.string().optional(),
						}),
					)
					.nullable()
					.optional(),
				limit: z.number().int(),
				offset: z.number().int().optional(),
				orderBy: z
					.strictObject({
						direction: z.enum(['asc', 'desc']).optional(),
						key: z
							.strictObject({
								description: z.string().optional(),
								fieldContext: z
									.enum([
										'metric',
										'log',
										'span',
										'trace',
										'resource',
										'scope',
										'attribute',
										'body',
										'',
									])
									.optional(),
								fieldDataType: z
									.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
									.optional(),
								name: z.string(),
								signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
								unit: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				start: z.number().int(),
			}),
		}),
	),
	'infrastructure.listDaemonSets': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				end: z.number().int(),
				filter: z
					.strictObject({
						expression: z.string().optional(),
						filterByPodStatus: z
							.array(
								z.enum([
									'pending',
									'running',
									'failed',
									'unknown',
									'crashloopbackoff',
									'imagepullbackoff',
									'errimagepull',
									'createcontainerconfigerror',
									'containercreating',
									'oomkilled',
									'completed',
									'error',
									'containercannotrun',
									'evicted',
									'nodeaffinity',
									'nodelost',
									'shutdown',
									'unexpectedadmissionerror',
									'no_data',
								]),
							)
							.nullable()
							.optional(),
					})
					.optional(),
				groupBy: z
					.array(
						z.strictObject({
							description: z.string().optional(),
							fieldContext: z
								.enum([
									'metric',
									'log',
									'span',
									'trace',
									'resource',
									'scope',
									'attribute',
									'body',
									'',
								])
								.optional(),
							fieldDataType: z
								.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
								.optional(),
							name: z.string(),
							signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
							unit: z.string().optional(),
						}),
					)
					.nullable()
					.optional(),
				limit: z.number().int(),
				offset: z.number().int().optional(),
				orderBy: z
					.strictObject({
						direction: z.enum(['asc', 'desc']).optional(),
						key: z
							.strictObject({
								description: z.string().optional(),
								fieldContext: z
									.enum([
										'metric',
										'log',
										'span',
										'trace',
										'resource',
										'scope',
										'attribute',
										'body',
										'',
									])
									.optional(),
								fieldDataType: z
									.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
									.optional(),
								name: z.string(),
								signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
								unit: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				start: z.number().int(),
			}),
		}),
	),
	'infrastructure.listDeployments': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				end: z.number().int(),
				filter: z
					.strictObject({
						expression: z.string().optional(),
						filterByPodStatus: z
							.array(
								z.enum([
									'pending',
									'running',
									'failed',
									'unknown',
									'crashloopbackoff',
									'imagepullbackoff',
									'errimagepull',
									'createcontainerconfigerror',
									'containercreating',
									'oomkilled',
									'completed',
									'error',
									'containercannotrun',
									'evicted',
									'nodeaffinity',
									'nodelost',
									'shutdown',
									'unexpectedadmissionerror',
									'no_data',
								]),
							)
							.nullable()
							.optional(),
					})
					.optional(),
				groupBy: z
					.array(
						z.strictObject({
							description: z.string().optional(),
							fieldContext: z
								.enum([
									'metric',
									'log',
									'span',
									'trace',
									'resource',
									'scope',
									'attribute',
									'body',
									'',
								])
								.optional(),
							fieldDataType: z
								.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
								.optional(),
							name: z.string(),
							signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
							unit: z.string().optional(),
						}),
					)
					.nullable()
					.optional(),
				limit: z.number().int(),
				offset: z.number().int().optional(),
				orderBy: z
					.strictObject({
						direction: z.enum(['asc', 'desc']).optional(),
						key: z
							.strictObject({
								description: z.string().optional(),
								fieldContext: z
									.enum([
										'metric',
										'log',
										'span',
										'trace',
										'resource',
										'scope',
										'attribute',
										'body',
										'',
									])
									.optional(),
								fieldDataType: z
									.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
									.optional(),
								name: z.string(),
								signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
								unit: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				start: z.number().int(),
			}),
		}),
	),
	'infrastructure.listHosts': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				end: z.number().int(),
				filter: z
					.strictObject({
						expression: z.string().optional(),
						filterByStatus: z.enum(['active', 'inactive', '']).optional(),
					})
					.optional(),
				groupBy: z
					.array(
						z.strictObject({
							description: z.string().optional(),
							fieldContext: z
								.enum([
									'metric',
									'log',
									'span',
									'trace',
									'resource',
									'scope',
									'attribute',
									'body',
									'',
								])
								.optional(),
							fieldDataType: z
								.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
								.optional(),
							name: z.string(),
							signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
							unit: z.string().optional(),
						}),
					)
					.nullable()
					.optional(),
				limit: z.number().int(),
				offset: z.number().int().optional(),
				orderBy: z
					.strictObject({
						direction: z.enum(['asc', 'desc']).optional(),
						key: z
							.strictObject({
								description: z.string().optional(),
								fieldContext: z
									.enum([
										'metric',
										'log',
										'span',
										'trace',
										'resource',
										'scope',
										'attribute',
										'body',
										'',
									])
									.optional(),
								fieldDataType: z
									.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
									.optional(),
								name: z.string(),
								signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
								unit: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				start: z.number().int(),
			}),
		}),
	),
	'infrastructure.listJobs': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				end: z.number().int(),
				filter: z
					.strictObject({
						expression: z.string().optional(),
						filterByPodStatus: z
							.array(
								z.enum([
									'pending',
									'running',
									'failed',
									'unknown',
									'crashloopbackoff',
									'imagepullbackoff',
									'errimagepull',
									'createcontainerconfigerror',
									'containercreating',
									'oomkilled',
									'completed',
									'error',
									'containercannotrun',
									'evicted',
									'nodeaffinity',
									'nodelost',
									'shutdown',
									'unexpectedadmissionerror',
									'no_data',
								]),
							)
							.nullable()
							.optional(),
					})
					.optional(),
				groupBy: z
					.array(
						z.strictObject({
							description: z.string().optional(),
							fieldContext: z
								.enum([
									'metric',
									'log',
									'span',
									'trace',
									'resource',
									'scope',
									'attribute',
									'body',
									'',
								])
								.optional(),
							fieldDataType: z
								.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
								.optional(),
							name: z.string(),
							signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
							unit: z.string().optional(),
						}),
					)
					.nullable()
					.optional(),
				limit: z.number().int(),
				offset: z.number().int().optional(),
				orderBy: z
					.strictObject({
						direction: z.enum(['asc', 'desc']).optional(),
						key: z
							.strictObject({
								description: z.string().optional(),
								fieldContext: z
									.enum([
										'metric',
										'log',
										'span',
										'trace',
										'resource',
										'scope',
										'attribute',
										'body',
										'',
									])
									.optional(),
								fieldDataType: z
									.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
									.optional(),
								name: z.string(),
								signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
								unit: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				start: z.number().int(),
			}),
		}),
	),
	'infrastructure.listContainers': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				end: z.number().int(),
				filter: z
					.strictObject({
						expression: z.string().optional(),
						filterByContainerStatus: z
							.array(
								z.enum([
									'running',
									'waiting',
									'terminated',
									'crashloopbackoff',
									'imagepullbackoff',
									'errimagepull',
									'createcontainerconfigerror',
									'containercreating',
									'oomkilled',
									'completed',
									'error',
									'containercannotrun',
									'unknown',
									'no_data',
								]),
							)
							.nullable()
							.optional(),
					})
					.optional(),
				groupBy: z
					.array(
						z.strictObject({
							description: z.string().optional(),
							fieldContext: z
								.enum([
									'metric',
									'log',
									'span',
									'trace',
									'resource',
									'scope',
									'attribute',
									'body',
									'',
								])
								.optional(),
							fieldDataType: z
								.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
								.optional(),
							name: z.string(),
							signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
							unit: z.string().optional(),
						}),
					)
					.nullable()
					.optional(),
				limit: z.number().int(),
				offset: z.number().int().optional(),
				orderBy: z
					.strictObject({
						direction: z.enum(['asc', 'desc']).optional(),
						key: z
							.strictObject({
								description: z.string().optional(),
								fieldContext: z
									.enum([
										'metric',
										'log',
										'span',
										'trace',
										'resource',
										'scope',
										'attribute',
										'body',
										'',
									])
									.optional(),
								fieldDataType: z
									.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
									.optional(),
								name: z.string(),
								signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
								unit: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				start: z.number().int(),
			}),
		}),
	),
	'infrastructure.listNamespaces': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				end: z.number().int(),
				filter: z
					.strictObject({
						expression: z.string().optional(),
						filterByPodStatus: z
							.array(
								z.enum([
									'pending',
									'running',
									'failed',
									'unknown',
									'crashloopbackoff',
									'imagepullbackoff',
									'errimagepull',
									'createcontainerconfigerror',
									'containercreating',
									'oomkilled',
									'completed',
									'error',
									'containercannotrun',
									'evicted',
									'nodeaffinity',
									'nodelost',
									'shutdown',
									'unexpectedadmissionerror',
									'no_data',
								]),
							)
							.nullable()
							.optional(),
					})
					.optional(),
				groupBy: z
					.array(
						z.strictObject({
							description: z.string().optional(),
							fieldContext: z
								.enum([
									'metric',
									'log',
									'span',
									'trace',
									'resource',
									'scope',
									'attribute',
									'body',
									'',
								])
								.optional(),
							fieldDataType: z
								.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
								.optional(),
							name: z.string(),
							signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
							unit: z.string().optional(),
						}),
					)
					.nullable()
					.optional(),
				limit: z.number().int(),
				offset: z.number().int().optional(),
				orderBy: z
					.strictObject({
						direction: z.enum(['asc', 'desc']).optional(),
						key: z
							.strictObject({
								description: z.string().optional(),
								fieldContext: z
									.enum([
										'metric',
										'log',
										'span',
										'trace',
										'resource',
										'scope',
										'attribute',
										'body',
										'',
									])
									.optional(),
								fieldDataType: z
									.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
									.optional(),
								name: z.string(),
								signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
								unit: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				start: z.number().int(),
			}),
		}),
	),
	'infrastructure.listNodes': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				end: z.number().int(),
				filter: z
					.strictObject({
						expression: z.string().optional(),
						filterByNodeReadiness: z
							.array(z.enum(['ready', 'not_ready', 'no_data']))
							.nullable()
							.optional(),
						filterByPodStatus: z
							.array(
								z.enum([
									'pending',
									'running',
									'failed',
									'unknown',
									'crashloopbackoff',
									'imagepullbackoff',
									'errimagepull',
									'createcontainerconfigerror',
									'containercreating',
									'oomkilled',
									'completed',
									'error',
									'containercannotrun',
									'evicted',
									'nodeaffinity',
									'nodelost',
									'shutdown',
									'unexpectedadmissionerror',
									'no_data',
								]),
							)
							.nullable()
							.optional(),
					})
					.optional(),
				groupBy: z
					.array(
						z.strictObject({
							description: z.string().optional(),
							fieldContext: z
								.enum([
									'metric',
									'log',
									'span',
									'trace',
									'resource',
									'scope',
									'attribute',
									'body',
									'',
								])
								.optional(),
							fieldDataType: z
								.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
								.optional(),
							name: z.string(),
							signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
							unit: z.string().optional(),
						}),
					)
					.nullable()
					.optional(),
				limit: z.number().int(),
				offset: z.number().int().optional(),
				orderBy: z
					.strictObject({
						direction: z.enum(['asc', 'desc']).optional(),
						key: z
							.strictObject({
								description: z.string().optional(),
								fieldContext: z
									.enum([
										'metric',
										'log',
										'span',
										'trace',
										'resource',
										'scope',
										'attribute',
										'body',
										'',
									])
									.optional(),
								fieldDataType: z
									.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
									.optional(),
								name: z.string(),
								signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
								unit: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				start: z.number().int(),
			}),
		}),
	),
	'infrastructure.listPods': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				end: z.number().int(),
				filter: z
					.strictObject({
						expression: z.string().optional(),
						filterByPodStatus: z
							.array(
								z.enum([
									'pending',
									'running',
									'failed',
									'unknown',
									'crashloopbackoff',
									'imagepullbackoff',
									'errimagepull',
									'createcontainerconfigerror',
									'containercreating',
									'oomkilled',
									'completed',
									'error',
									'containercannotrun',
									'evicted',
									'nodeaffinity',
									'nodelost',
									'shutdown',
									'unexpectedadmissionerror',
									'no_data',
								]),
							)
							.nullable()
							.optional(),
					})
					.optional(),
				groupBy: z
					.array(
						z.strictObject({
							description: z.string().optional(),
							fieldContext: z
								.enum([
									'metric',
									'log',
									'span',
									'trace',
									'resource',
									'scope',
									'attribute',
									'body',
									'',
								])
								.optional(),
							fieldDataType: z
								.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
								.optional(),
							name: z.string(),
							signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
							unit: z.string().optional(),
						}),
					)
					.nullable()
					.optional(),
				limit: z.number().int(),
				offset: z.number().int().optional(),
				orderBy: z
					.strictObject({
						direction: z.enum(['asc', 'desc']).optional(),
						key: z
							.strictObject({
								description: z.string().optional(),
								fieldContext: z
									.enum([
										'metric',
										'log',
										'span',
										'trace',
										'resource',
										'scope',
										'attribute',
										'body',
										'',
									])
									.optional(),
								fieldDataType: z
									.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
									.optional(),
								name: z.string(),
								signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
								unit: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				start: z.number().int(),
			}),
		}),
	),
	'infrastructure.listVolumes': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				end: z.number().int(),
				filter: z
					.strictObject({ expression: z.string().optional() })
					.optional(),
				groupBy: z
					.array(
						z.strictObject({
							description: z.string().optional(),
							fieldContext: z
								.enum([
									'metric',
									'log',
									'span',
									'trace',
									'resource',
									'scope',
									'attribute',
									'body',
									'',
								])
								.optional(),
							fieldDataType: z
								.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
								.optional(),
							name: z.string(),
							signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
							unit: z.string().optional(),
						}),
					)
					.nullable()
					.optional(),
				limit: z.number().int(),
				offset: z.number().int().optional(),
				orderBy: z
					.strictObject({
						direction: z.enum(['asc', 'desc']).optional(),
						key: z
							.strictObject({
								description: z.string().optional(),
								fieldContext: z
									.enum([
										'metric',
										'log',
										'span',
										'trace',
										'resource',
										'scope',
										'attribute',
										'body',
										'',
									])
									.optional(),
								fieldDataType: z
									.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
									.optional(),
								name: z.string(),
								signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
								unit: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				start: z.number().int(),
			}),
		}),
	),
	'infrastructure.listStatefulSets': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				end: z.number().int(),
				filter: z
					.strictObject({
						expression: z.string().optional(),
						filterByPodStatus: z
							.array(
								z.enum([
									'pending',
									'running',
									'failed',
									'unknown',
									'crashloopbackoff',
									'imagepullbackoff',
									'errimagepull',
									'createcontainerconfigerror',
									'containercreating',
									'oomkilled',
									'completed',
									'error',
									'containercannotrun',
									'evicted',
									'nodeaffinity',
									'nodelost',
									'shutdown',
									'unexpectedadmissionerror',
									'no_data',
								]),
							)
							.nullable()
							.optional(),
					})
					.optional(),
				groupBy: z
					.array(
						z.strictObject({
							description: z.string().optional(),
							fieldContext: z
								.enum([
									'metric',
									'log',
									'span',
									'trace',
									'resource',
									'scope',
									'attribute',
									'body',
									'',
								])
								.optional(),
							fieldDataType: z
								.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
								.optional(),
							name: z.string(),
							signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
							unit: z.string().optional(),
						}),
					)
					.nullable()
					.optional(),
				limit: z.number().int(),
				offset: z.number().int().optional(),
				orderBy: z
					.strictObject({
						direction: z.enum(['asc', 'desc']).optional(),
						key: z
							.strictObject({
								description: z.string().optional(),
								fieldContext: z
									.enum([
										'metric',
										'log',
										'span',
										'trace',
										'resource',
										'scope',
										'attribute',
										'body',
										'',
									])
									.optional(),
								fieldDataType: z
									.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
									.optional(),
								name: z.string(),
								signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
								unit: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				start: z.number().int(),
			}),
		}),
	),
	'logPipelines.list': z.lazy(() =>
		z.strictObject({
			query: z.string().optional(),
			limit: z.number().int().optional(),
			offset: z.number().int().optional(),
		}),
	),
	'logPipelines.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				description: z.string().optional(),
				displayName: z.string(),
				filter: z.string(),
				generateName: z.boolean().optional(),
				name: z.string().optional(),
				spec: z.strictObject({
					operators: z.array(
						z.strictObject({
							enabled: z.boolean(),
							name: z.string(),
							spec: z.record(z.string(), z.json()),
							type: z.string(),
						}),
					),
				}),
			}),
		}),
	),
	'logPipelines.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'logPipelines.get': z.lazy(() => z.strictObject({ id: pathId })),
	'logPipelines.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				description: z.string().optional(),
				displayName: z.string(),
				filter: z.string(),
				spec: z.strictObject({
					operators: z.array(
						z.strictObject({
							enabled: z.boolean(),
							name: z.string(),
							spec: z.record(z.string(), z.json()),
							type: z.string(),
						}),
					),
				}),
				state: z.enum(['enabled', 'disabled']),
				updatedAt: z.string(),
			}),
		}),
	),
	'logPipelines.updateLogPipelinesOrder': z.lazy(() =>
		z.strictObject({ body: z.strictObject({ ids: z.array(z.string()) }) }),
	),
	'metrics.listMetricReductionRules': z.lazy(() =>
		z.strictObject({
			orderBy: z
				.enum(['metric', 'ingested_volume', 'reduced_volume', 'last_updated'])
				.optional(),
			order: z.enum(['asc', 'desc']).optional(),
			search: z.string().optional(),
			metricName: z.string().optional(),
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'metrics.createMetricReductionRule': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				labels: z.array(z.string()).nullable(),
				matchType: z.enum(['drop', 'keep']),
				metricName: z.string(),
			}),
		}),
	),
	'metrics.deleteMetricReductionRule': z.lazy(() =>
		z.strictObject({ id: pathId }),
	),
	'metrics.getMetricReductionRule': z.lazy(() =>
		z.strictObject({ id: pathId }),
	),
	'metrics.updateMetricReductionRule': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				labels: z.array(z.string()).nullable(),
				matchType: z.enum(['drop', 'keep']),
			}),
		}),
	),
	'metrics.previewMetricReductionRule': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				labels: z.array(z.string()).nullable(),
				lookbackMs: z.number().int().optional(),
				matchType: z.enum(['drop', 'keep']),
				metricName: z.string(),
			}),
		}),
	),
	'metrics.getMetricReductionRuleStats': z.lazy(() => z.strictObject({})),
	'metrics.getMetricReductionRuleTimeseries': z.lazy(() => z.strictObject({})),
	'metrics.list': z.lazy(() =>
		z.strictObject({
			start: z.number().int().optional(),
			end: z.number().int().optional(),
			limit: z.number().int().optional(),
			searchText: z.string().optional(),
			source: z.string().optional(),
		}),
	),
	'metrics.getMetricAlerts': z.lazy(() =>
		z.strictObject({ metricName: z.string() }),
	),
	'metrics.getMetricAttributes': z.lazy(() =>
		z.strictObject({
			metricName: z.string(),
			start: z.number().int().optional(),
			end: z.number().int().optional(),
		}),
	),
	'metrics.getMetricHighlights': z.lazy(() =>
		z.strictObject({ metricName: z.string() }),
	),
	'metrics.inspect': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				end: z.number().int(),
				filter: z
					.strictObject({ expression: z.string().optional() })
					.optional(),
				metricName: z.string(),
				start: z.number().int(),
			}),
		}),
	),
	'metrics.updateMetricMetadata': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				description: z.string(),
				isMonotonic: z.boolean(),
				metricName: z.string(),
				temporality: z.enum(['delta', 'cumulative', 'unspecified', '']),
				type: z.enum([
					'gauge',
					'sum',
					'histogram',
					'summary',
					'exponentialhistogram',
				]),
				unit: z.string(),
			}),
		}),
	),
	'metrics.getMetricsOnboardingStatus': z.lazy(() => z.strictObject({})),
	'metrics.getMetricsStats': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				end: z.number().int(),
				filter: z
					.strictObject({ expression: z.string().optional() })
					.optional(),
				limit: z.number().int(),
				offset: z.number().int().optional(),
				orderBy: z
					.strictObject({
						direction: z.enum(['asc', 'desc']).optional(),
						key: z
							.strictObject({
								description: z.string().optional(),
								fieldContext: z
									.enum([
										'metric',
										'log',
										'span',
										'trace',
										'resource',
										'scope',
										'attribute',
										'body',
										'',
									])
									.optional(),
								fieldDataType: z
									.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
									.optional(),
								name: z.string(),
								signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
								unit: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				start: z.number().int(),
			}),
		}),
	),
	'metrics.getMetricsTreemap': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				end: z.number().int(),
				filter: z
					.strictObject({ expression: z.string().optional() })
					.optional(),
				limit: z.number().int(),
				mode: z.enum(['timeseries', 'samples']),
				start: z.number().int(),
			}),
		}),
	),
	'orgs.getMyOrganization': z.lazy(() => z.strictObject({})),
	'orgs.updateMyOrganization': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				alias: z.string().optional(),
				createdAt: z.string().optional(),
				displayName: z.string().optional(),
				id: stringId,
				key: z.number().int().optional(),
				name: z.string().optional(),
				updatedAt: z.string().optional(),
			}),
		}),
	),
	'quickFilter.listQuickFilters': z.lazy(() => z.strictObject({})),
	'quickFilter.getQuickFilters': z.lazy(() =>
		z.strictObject({ source: pathId }),
	),
	'quickFilter.updateQuickFilters': z.lazy(() =>
		z.strictObject({
			source: pathId,
			body: z.strictObject({
				filters: z.array(
					z.strictObject({
						description: z.string().optional(),
						fieldContext: z
							.enum([
								'metric',
								'log',
								'span',
								'trace',
								'resource',
								'scope',
								'attribute',
								'body',
								'',
							])
							.optional(),
						fieldDataType: z
							.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
							.optional(),
						name: z.string(),
						signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
						unit: z.string().optional(),
					}),
				),
			}),
		}),
	),
	'users.getUsersByRoleId': z.lazy(() => z.strictObject({ id: pathId })),
	'rules.listRuleViews': z.lazy(() => z.strictObject({})),
	'rules.createRuleView': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				data: z.strictObject({
					order: z.enum(['asc', 'desc']).optional(),
					query: z.string().optional(),
					sort: z
						.enum(['updated_at', 'created_at', 'name', 'state', 'thresholds'])
						.optional(),
					states: z.array(z.string()).optional(),
					version: z.string(),
				}),
				name: z.string(),
			}),
		}),
	),
	'rules.deleteRuleView': z.lazy(() => z.strictObject({ id: pathId })),
	'rules.updateRuleView': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				data: z.strictObject({
					order: z.enum(['asc', 'desc']).optional(),
					query: z.string().optional(),
					sort: z
						.enum(['updated_at', 'created_at', 'name', 'state', 'thresholds'])
						.optional(),
					states: z.array(z.string()).optional(),
					version: z.string(),
				}),
				name: z.string(),
			}),
		}),
	),
	'rules.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				alert: z.string(),
				alertType: z.enum([
					'METRIC_BASED_ALERT',
					'TRACES_BASED_ALERT',
					'LOGS_BASED_ALERT',
					'EXCEPTIONS_BASED_ALERT',
					'AI_TRACES_BASED_ALERT',
				]),
				annotations: z.record(z.string(), z.json()).optional(),
				condition: z.strictObject({
					absentFor: z.number().int().optional(),
					alertOnAbsent: z.boolean().optional(),
					compositeQuery: z.strictObject({
						panelType: z.enum(['value', 'table', 'graph']),
						queries: z.array(z.record(z.string(), z.json())).nullable(),
						queryType: z.enum(['builder', 'clickhouse_sql', 'promql']),
						unit: z.string().optional(),
					}),
					requireMinPoints: z.boolean().optional(),
					requiredNumPoints: z.number().int().optional(),
					seasonality: z.enum(['hourly', 'daily', 'weekly']).optional(),
					selectedQueryName: z.string(),
					thresholds: z.looseObject({
						kind: z.enum(['basic']),
						spec: z
							.array(
								z.strictObject({
									channels: z.json().nullable().optional(),
									matchType: z.enum([
										'avg',
										'sum',
										'1',
										'2',
										'3',
										'4',
										'5',
										'at_least_once',
										'all_the_times',
										'on_average',
										'in_total',
										'last',
									]),
									name: z.string(),
									op: z.enum([
										'1',
										'2',
										'3',
										'4',
										'5',
										'above',
										'below',
										'equal',
										'not_equal',
										'above_or_equal',
										'below_or_equal',
										'outside_bounds',
									]),
									recoveryTarget: z.number().nullable().optional(),
									target: z.number().nullable(),
									targetUnit: z.string().optional(),
								}),
							)
							.nullable(),
					}),
				}),
				description: z.string().optional(),
				disabled: z.boolean().optional(),
				evaluation: z.union([
					z.looseObject({
						kind: z.enum(['rolling', 'cumulative']),
						spec: z.strictObject({
							evalWindow: z.string(),
							frequency: z.string(),
						}),
					}),
					z.looseObject({
						kind: z.enum(['rolling', 'cumulative']),
						spec: z.strictObject({
							frequency: z.string(),
							schedule: z.strictObject({
								day: z.number().int().nullable().optional(),
								hour: z.number().int().nullable().optional(),
								minute: z.number().int().nullable().optional(),
								type: z.enum(['hourly', 'daily', 'weekly', 'monthly']),
								weekday: z.number().int().nullable().optional(),
							}),
							timezone: z.string(),
						}),
					}),
				]),
				labels: z.record(z.string(), z.json()).optional(),
				notificationSettings: z.strictObject({
					groupBy: z.array(z.string()).nullable().optional(),
					newGroupEvalDelay: z.string().optional(),
					renotify: z
						.strictObject({
							alertStates: z
								.array(
									z.enum([
										'inactive',
										'pending',
										'recovering',
										'firing',
										'nodata',
										'disabled',
									]),
								)
								.nullable()
								.optional(),
							enabled: z.boolean().optional(),
							interval: z.string().optional(),
						})
						.optional(),
					usePolicy: z.boolean().optional(),
				}),
				ruleType: z.enum(['threshold_rule', 'promql_rule', 'anomaly_rule']),
				schemaVersion: z.enum(['v2alpha1']),
			}),
		}),
	),
	'rules.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'rules.get': z.lazy(() => z.strictObject({ id: pathId })),
	'rules.patch': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z
				.strictObject({
					alert: z.string(),
					alertType: z.enum([
						'METRIC_BASED_ALERT',
						'TRACES_BASED_ALERT',
						'LOGS_BASED_ALERT',
						'EXCEPTIONS_BASED_ALERT',
						'AI_TRACES_BASED_ALERT',
					]),
					annotations: z.record(z.string(), z.json()).optional(),
					condition: z.strictObject({
						absentFor: z.number().int().optional(),
						alertOnAbsent: z.boolean().optional(),
						compositeQuery: z.strictObject({
							panelType: z.enum(['value', 'table', 'graph']),
							queries: z.array(z.record(z.string(), z.json())).nullable(),
							queryType: z.enum(['builder', 'clickhouse_sql', 'promql']),
							unit: z.string().optional(),
						}),
						requireMinPoints: z.boolean().optional(),
						requiredNumPoints: z.number().int().optional(),
						seasonality: z.enum(['hourly', 'daily', 'weekly']).optional(),
						selectedQueryName: z.string(),
						thresholds: z.looseObject({
							kind: z.enum(['basic']),
							spec: z
								.array(
									z.strictObject({
										channels: z.json().nullable().optional(),
										matchType: z.enum([
											'avg',
											'sum',
											'1',
											'2',
											'3',
											'4',
											'5',
											'at_least_once',
											'all_the_times',
											'on_average',
											'in_total',
											'last',
										]),
										name: z.string(),
										op: z.enum([
											'1',
											'2',
											'3',
											'4',
											'5',
											'above',
											'below',
											'equal',
											'not_equal',
											'above_or_equal',
											'below_or_equal',
											'outside_bounds',
										]),
										recoveryTarget: z.number().nullable().optional(),
										target: z.number().nullable(),
										targetUnit: z.string().optional(),
									}),
								)
								.nullable(),
						}),
					}),
					description: z.string().optional(),
					disabled: z.boolean().optional(),
					evaluation: z.union([
						z.looseObject({
							kind: z.enum(['rolling', 'cumulative']),
							spec: z.strictObject({
								evalWindow: z.string(),
								frequency: z.string(),
							}),
						}),
						z.looseObject({
							kind: z.enum(['rolling', 'cumulative']),
							spec: z.strictObject({
								frequency: z.string(),
								schedule: z.strictObject({
									day: z.number().int().nullable().optional(),
									hour: z.number().int().nullable().optional(),
									minute: z.number().int().nullable().optional(),
									type: z.enum(['hourly', 'daily', 'weekly', 'monthly']),
									weekday: z.number().int().nullable().optional(),
								}),
								timezone: z.string(),
							}),
						}),
					]),
					labels: z.record(z.string(), z.json()).optional(),
					notificationSettings: z.strictObject({
						groupBy: z.array(z.string()).nullable().optional(),
						newGroupEvalDelay: z.string().optional(),
						renotify: z
							.strictObject({
								alertStates: z
									.array(
										z.enum([
											'inactive',
											'pending',
											'recovering',
											'firing',
											'nodata',
											'disabled',
										]),
									)
									.nullable()
									.optional(),
								enabled: z.boolean().optional(),
								interval: z.string().optional(),
							})
							.optional(),
						usePolicy: z.boolean().optional(),
					}),
					ruleType: z.enum(['threshold_rule', 'promql_rule', 'anomaly_rule']),
					schemaVersion: z.enum(['v2alpha1']),
				})
				.partial()
				.refine((v) => Object.values(v).some((value) => value !== undefined)),
		}),
	),
	'rules.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				alert: z.string(),
				alertType: z.enum([
					'METRIC_BASED_ALERT',
					'TRACES_BASED_ALERT',
					'LOGS_BASED_ALERT',
					'EXCEPTIONS_BASED_ALERT',
					'AI_TRACES_BASED_ALERT',
				]),
				annotations: z.record(z.string(), z.json()).optional(),
				condition: z.strictObject({
					absentFor: z.number().int().optional(),
					alertOnAbsent: z.boolean().optional(),
					compositeQuery: z.strictObject({
						panelType: z.enum(['value', 'table', 'graph']),
						queries: z.array(z.record(z.string(), z.json())).nullable(),
						queryType: z.enum(['builder', 'clickhouse_sql', 'promql']),
						unit: z.string().optional(),
					}),
					requireMinPoints: z.boolean().optional(),
					requiredNumPoints: z.number().int().optional(),
					seasonality: z.enum(['hourly', 'daily', 'weekly']).optional(),
					selectedQueryName: z.string(),
					thresholds: z.looseObject({
						kind: z.enum(['basic']),
						spec: z
							.array(
								z.strictObject({
									channels: z.json().nullable().optional(),
									matchType: z.enum([
										'avg',
										'sum',
										'1',
										'2',
										'3',
										'4',
										'5',
										'at_least_once',
										'all_the_times',
										'on_average',
										'in_total',
										'last',
									]),
									name: z.string(),
									op: z.enum([
										'1',
										'2',
										'3',
										'4',
										'5',
										'above',
										'below',
										'equal',
										'not_equal',
										'above_or_equal',
										'below_or_equal',
										'outside_bounds',
									]),
									recoveryTarget: z.number().nullable().optional(),
									target: z.number().nullable(),
									targetUnit: z.string().optional(),
								}),
							)
							.nullable(),
					}),
				}),
				description: z.string().optional(),
				disabled: z.boolean().optional(),
				evaluation: z.union([
					z.looseObject({
						kind: z.enum(['rolling', 'cumulative']),
						spec: z.strictObject({
							evalWindow: z.string(),
							frequency: z.string(),
						}),
					}),
					z.looseObject({
						kind: z.enum(['rolling', 'cumulative']),
						spec: z.strictObject({
							frequency: z.string(),
							schedule: z.strictObject({
								day: z.number().int().nullable().optional(),
								hour: z.number().int().nullable().optional(),
								minute: z.number().int().nullable().optional(),
								type: z.enum(['hourly', 'daily', 'weekly', 'monthly']),
								weekday: z.number().int().nullable().optional(),
							}),
							timezone: z.string(),
						}),
					}),
				]),
				labels: z.record(z.string(), z.json()).optional(),
				notificationSettings: z.strictObject({
					groupBy: z.array(z.string()).nullable().optional(),
					newGroupEvalDelay: z.string().optional(),
					renotify: z
						.strictObject({
							alertStates: z
								.array(
									z.enum([
										'inactive',
										'pending',
										'recovering',
										'firing',
										'nodata',
										'disabled',
									]),
								)
								.nullable()
								.optional(),
							enabled: z.boolean().optional(),
							interval: z.string().optional(),
						})
						.optional(),
					usePolicy: z.boolean().optional(),
				}),
				ruleType: z.enum(['threshold_rule', 'promql_rule', 'anomaly_rule']),
				schemaVersion: z.enum(['v2alpha1']),
			}),
		}),
	),
	'rules.clone': z.lazy(() => z.strictObject({ id: pathId })),
	'rules.getRuleHistoryFilterKeys': z.lazy(() =>
		z.strictObject({
			id: pathId,
			signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
			source: z.enum(['audit', 'meter', '']).optional(),
			limit: z.number().int().optional(),
			startUnixMilli: z.number().int().optional(),
			endUnixMilli: z.number().int().optional(),
			fieldContext: z
				.enum([
					'metric',
					'log',
					'span',
					'trace',
					'resource',
					'scope',
					'attribute',
					'body',
					'',
				])
				.optional(),
			fieldDataType: z
				.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
				.optional(),
			metricName: z.string().optional(),
			metricNamespace: z.string().optional(),
			searchText: z.string().optional(),
		}),
	),
	'rules.getRuleHistoryFilterValues': z.lazy(() =>
		z.strictObject({
			id: pathId,
			signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
			source: z.enum(['audit', 'meter', '']).optional(),
			limit: z.number().int().optional(),
			startUnixMilli: z.number().int().optional(),
			endUnixMilli: z.number().int().optional(),
			fieldContext: z
				.enum([
					'metric',
					'log',
					'span',
					'trace',
					'resource',
					'scope',
					'attribute',
					'body',
					'',
				])
				.optional(),
			fieldDataType: z
				.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
				.optional(),
			metricName: z.string().optional(),
			metricNamespace: z.string().optional(),
			searchText: z.string().optional(),
			name: z.string().optional(),
			existingQuery: z.string().optional(),
		}),
	),
	'rules.getRuleHistoryOverallStatus': z.lazy(() =>
		z.strictObject({
			id: pathId,
			start: z.number().int(),
			end: z.number().int(),
		}),
	),
	'rules.getRuleHistoryStats': z.lazy(() =>
		z.strictObject({
			id: pathId,
			start: z.number().int(),
			end: z.number().int(),
		}),
	),
	'rules.getRuleHistoryTimeline': z.lazy(() =>
		z.strictObject({
			id: pathId,
			start: z.number().int(),
			end: z.number().int(),
			state: z
				.enum([
					'inactive',
					'pending',
					'recovering',
					'firing',
					'nodata',
					'disabled',
				])
				.optional(),
			filterExpression: z.string().optional(),
			limit: z.number().int().optional(),
			order: z.enum(['asc', 'desc']).optional(),
			cursor: z.string().optional(),
		}),
	),
	'rules.getRuleHistoryTopContributors': z.lazy(() =>
		z.strictObject({
			id: pathId,
			start: z.number().int(),
			end: z.number().int(),
		}),
	),
	'rules.test': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				alert: z.string(),
				alertType: z.enum([
					'METRIC_BASED_ALERT',
					'TRACES_BASED_ALERT',
					'LOGS_BASED_ALERT',
					'EXCEPTIONS_BASED_ALERT',
					'AI_TRACES_BASED_ALERT',
				]),
				annotations: z.record(z.string(), z.json()).optional(),
				condition: z.strictObject({
					absentFor: z.number().int().optional(),
					alertOnAbsent: z.boolean().optional(),
					compositeQuery: z.strictObject({
						panelType: z.enum(['value', 'table', 'graph']),
						queries: z.array(z.record(z.string(), z.json())).nullable(),
						queryType: z.enum(['builder', 'clickhouse_sql', 'promql']),
						unit: z.string().optional(),
					}),
					requireMinPoints: z.boolean().optional(),
					requiredNumPoints: z.number().int().optional(),
					seasonality: z.enum(['hourly', 'daily', 'weekly']).optional(),
					selectedQueryName: z.string(),
					thresholds: z.looseObject({
						kind: z.enum(['basic']),
						spec: z
							.array(
								z.strictObject({
									channels: z.json().nullable().optional(),
									matchType: z.enum([
										'avg',
										'sum',
										'1',
										'2',
										'3',
										'4',
										'5',
										'at_least_once',
										'all_the_times',
										'on_average',
										'in_total',
										'last',
									]),
									name: z.string(),
									op: z.enum([
										'1',
										'2',
										'3',
										'4',
										'5',
										'above',
										'below',
										'equal',
										'not_equal',
										'above_or_equal',
										'below_or_equal',
										'outside_bounds',
									]),
									recoveryTarget: z.number().nullable().optional(),
									target: z.number().nullable(),
									targetUnit: z.string().optional(),
								}),
							)
							.nullable(),
					}),
				}),
				description: z.string().optional(),
				disabled: z.boolean().optional(),
				evaluation: z.union([
					z.looseObject({
						kind: z.enum(['rolling', 'cumulative']),
						spec: z.strictObject({
							evalWindow: z.string(),
							frequency: z.string(),
						}),
					}),
					z.looseObject({
						kind: z.enum(['rolling', 'cumulative']),
						spec: z.strictObject({
							frequency: z.string(),
							schedule: z.strictObject({
								day: z.number().int().nullable().optional(),
								hour: z.number().int().nullable().optional(),
								minute: z.number().int().nullable().optional(),
								type: z.enum(['hourly', 'daily', 'weekly', 'monthly']),
								weekday: z.number().int().nullable().optional(),
							}),
							timezone: z.string(),
						}),
					}),
				]),
				labels: z.record(z.string(), z.json()).optional(),
				notificationSettings: z.strictObject({
					groupBy: z.array(z.string()).nullable().optional(),
					newGroupEvalDelay: z.string().optional(),
					renotify: z
						.strictObject({
							alertStates: z
								.array(
									z.enum([
										'inactive',
										'pending',
										'recovering',
										'firing',
										'nodata',
										'disabled',
									]),
								)
								.nullable()
								.optional(),
							enabled: z.boolean().optional(),
							interval: z.string().optional(),
						})
						.optional(),
					usePolicy: z.boolean().optional(),
				}),
				ruleType: z.enum(['threshold_rule', 'promql_rule', 'anomaly_rule']),
				schemaVersion: z.enum(['v2alpha1']),
			}),
		}),
	),
	'savedViews.list': z.lazy(() =>
		z.strictObject({
			source: z
				.enum([
					'traces',
					'logs',
					'metrics',
					'meter',
					'ai_observability',
					'audit',
				])
				.optional(),
			name: z.string().optional(),
		}),
	),
	'savedViews.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				generateName: z.boolean().optional(),
				name: z.string().optional(),
				schemaVersion: z.enum(['v2']),
				source: z.enum([
					'traces',
					'logs',
					'metrics',
					'meter',
					'ai_observability',
					'audit',
				]),
				spec: z.strictObject({
					display: z
						.strictObject({
							color: z.string().optional(),
							fontSize: z.string().optional(),
							format: z.string().optional(),
							maxLines: z.number().int().optional(),
						})
						.optional(),
					displayName: z.string(),
					panelType: z.enum(['value', 'graph', 'table', 'list', 'trace']),
					queries: z.array(z.record(z.string(), z.json())),
					requestType: z.enum([
						'scalar',
						'time_series',
						'raw',
						'raw_stream',
						'trace',
						'heatmap',
						'distribution',
					]),
					selectedFields: z
						.array(
							z.strictObject({
								description: z.string().optional(),
								fieldContext: z
									.enum([
										'metric',
										'log',
										'span',
										'trace',
										'resource',
										'scope',
										'attribute',
										'body',
										'',
									])
									.optional(),
								fieldDataType: z
									.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
									.optional(),
								name: z.string(),
								signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
								unit: z.string().optional(),
							}),
						)
						.optional(),
				}),
			}),
		}),
	),
	'savedViews.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'savedViews.get': z.lazy(() => z.strictObject({ id: pathId })),
	'savedViews.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				schemaVersion: z.enum(['v2']),
				source: z.enum([
					'traces',
					'logs',
					'metrics',
					'meter',
					'ai_observability',
					'audit',
				]),
				spec: z.strictObject({
					display: z
						.strictObject({
							color: z.string().optional(),
							fontSize: z.string().optional(),
							format: z.string().optional(),
							maxLines: z.number().int().optional(),
						})
						.optional(),
					displayName: z.string(),
					panelType: z.enum(['value', 'graph', 'table', 'list', 'trace']),
					queries: z.array(z.record(z.string(), z.json())),
					requestType: z.enum([
						'scalar',
						'time_series',
						'raw',
						'raw_stream',
						'trace',
						'heatmap',
						'distribution',
					]),
					selectedFields: z
						.array(
							z.strictObject({
								description: z.string().optional(),
								fieldContext: z
									.enum([
										'metric',
										'log',
										'span',
										'trace',
										'resource',
										'scope',
										'attribute',
										'body',
										'',
									])
									.optional(),
								fieldDataType: z
									.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
									.optional(),
								name: z.string(),
								signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
								unit: z.string().optional(),
							}),
						)
						.optional(),
				}),
			}),
		}),
	),
	'users.createUserRole': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({ roleId: stringId, userId: stringId }),
		}),
	),
	'users.deleteUserRole': z.lazy(() => z.strictObject({ id: pathId })),
	'users.getUserRole': z.lazy(() => z.strictObject({ id: pathId })),
	'users.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				displayName: z.string().optional(),
				email: z.string(),
				frontendBaseUrl: z.string().optional(),
				userRoles: z.array(z.strictObject({ id: stringId })).optional(),
			}),
		}),
	),
	'users.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'users.get': z.lazy(() => z.strictObject({ id: pathId })),
	'users.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({ displayName: z.string() }),
		}),
	),
	'users.getRolesByUserId': z.lazy(() => z.strictObject({ id: pathId })),
	'dashboards.listDashboardsForUser': z.lazy(() =>
		z.strictObject({
			query: z.string().optional(),
			sort: z.enum(['updated_at', 'created_at', 'name']).optional(),
			order: z.enum(['asc', 'desc']).optional(),
			limit: z.number().int().optional(),
			offset: z.number().int().optional(),
		}),
	),
	'dashboards.unpin': z.lazy(() => z.strictObject({ id: pathId })),
	'dashboards.pin': z.lazy(() => z.strictObject({ id: pathId })),
	'queries.queryVariableValues': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				query: z.string(),
				variables: z.record(z.string(), z.json()).optional(),
			}),
		}),
	),
	'metrics.getMetricDashboards': z.lazy(() =>
		z.strictObject({ metricName: z.string() }),
	),
	'rules.list': z.lazy(() =>
		z.strictObject({
			query: z.string().optional(),
			states: z.array(z.string()).optional(),
			sort: z
				.enum(['updated_at', 'created_at', 'name', 'state', 'thresholds'])
				.optional(),
			order: z.enum(['asc', 'desc']).optional(),
			limit: z.number().int().optional(),
			offset: z.number().int().optional(),
		}),
	),
	'traces.getFlamegraph': z.lazy(() =>
		z.strictObject({
			traceID: pathId,
			body: z.strictObject({
				selectFields: z
					.array(
						z.strictObject({
							description: z.string().optional(),
							fieldContext: z
								.enum([
									'metric',
									'log',
									'span',
									'trace',
									'resource',
									'scope',
									'attribute',
									'body',
									'',
								])
								.optional(),
							fieldDataType: z
								.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
								.optional(),
							name: z.string(),
							signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
							unit: z.string().optional(),
						}),
					)
					.optional(),
				selectedSpanId: stringId.optional(),
			}),
		}),
	),
	'traces.getWaterfall': z.lazy(() =>
		z.strictObject({
			traceID: pathId,
			body: z.strictObject({
				selectedSpanId: stringId.optional(),
				uncollapsedSpans: z.array(z.string()).nullable().optional(),
			}),
		}),
	),
	'serviceAccounts.me': z.lazy(() => z.strictObject({})),
	'channels.list': z.lazy(() =>
		z.strictObject({
			query: z.string().optional(),
			kind: z.string().optional(),
			sort: z.enum(['created_at', 'updated_at', 'name']).optional(),
			order: z.enum(['asc', 'desc']).optional(),
			limit: z.number().int().min(1).max(200).optional(),
			offset: z.number().int().nonnegative().optional(),
		}),
	),
	'channels.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'dashboards.edit': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z
				.array(
					z.strictObject({
						op: z.enum(['replace', 'add']),
						path: z.enum(['/spec/display/name', '/spec/display/description']),
						value: z.string(),
					}),
				)
				.min(1),
		}),
	),
	'users.list': z.lazy(() =>
		z.strictObject({
			query: z.string().optional(),
			sort: z.enum(['created_at', 'email', 'name', 'updated_at']).optional(),
			order: z.enum(['asc', 'desc']).optional(),
			limit: z.number().int().optional(),
			offset: z.number().int().optional(),
		}),
	),
	'prometheus.queryRange': z.lazy(() =>
		z.strictObject({
			query: z.string(),
			start: z.string(),
			end: z.string(),
			step: z.string(),
			timeout: z.string().optional(),
			stats: z.string().optional(),
		}),
	),
	'prometheus.query': z.lazy(() =>
		z.strictObject({
			query: z.string(),
			time: z.string().optional(),
			timeout: z.string().optional(),
			stats: z.string().optional(),
		}),
	),
	'downtime.list': z.lazy(() =>
		z.strictObject({
			active: z.boolean().optional(),
			recurring: z.boolean().optional(),
		}),
	),
	'pricing.list': z.lazy(() =>
		z.strictObject({
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			q: z.string().optional(),
			isOverride: z.boolean().optional(),
		}),
	),
	'traces.getSpan': z.lazy(() =>
		z.strictObject({ traceID: pathId, spanID: pathId }),
	),
	'metrics.getMetadata': z.lazy(() =>
		z.strictObject({ metricName: z.string() }),
	),
	'fields.listKeys': z.lazy(() =>
		z.strictObject({
			signal: z.enum(['traces', 'logs', 'metrics', '']).optional(),
			source: z.enum(['audit', 'meter', '']).optional(),
			limit: z.number().int().optional(),
			startUnixMilli: z.number().int().optional(),
			endUnixMilli: z.number().int().optional(),
			fieldContext: z
				.enum([
					'metric',
					'log',
					'span',
					'trace',
					'resource',
					'scope',
					'attribute',
					'body',
					'',
				])
				.optional(),
			fieldDataType: z
				.enum(['string', 'bool', 'float64', 'int64', 'number', ''])
				.optional(),
			metricName: z.string().optional(),
			metricNamespace: z.string().optional(),
			searchText: z.string().optional(),
		}),
	),
};
export const signozEndpointOutputSchemas = {
	'queries.range': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					data: z
						.looseObject({
							results: z
								.array(
									z.looseObject({
										queryName: z.string().nullish(),
										nextCursor: z.string().nullish(),
										rows: z
											.array(
												z.looseObject({
													timestamp: z.string().nullish(),
													data: z.record(z.string(), z.json()).nullish(),
												}),
											)
											.nullish(),
										columns: z.array(z.json()).nullish(),
										data: z.array(z.json()).nullish(),
										aggregations: z.array(z.json()).nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					meta: z
						.looseObject({
							rowsScanned: numeric.nullish(),
							bytesScanned: numeric.nullish(),
							durationMs: numeric.nullish(),
							stepIntervals: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
					warning: z.looseObject({ url: z.string().nullish() }).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'queries.preview': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					compositeQuery: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'queries.replaceVariables': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					compositeQuery: z.looseObject({}).nullish(),
					end: numeric.nullish(),
					formatOptions: z.looseObject({}).nullish(),
					noCache: z.boolean().nullish(),
					requestType: z.string().nullish(),
					schemaVersion: z.string().nullish(),
					start: numeric.nullish(),
					variables: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'aiObservability.getAiObservabilityFieldsKeys': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					complete: z.boolean().nullish(),
					keys: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'aiObservability.getAiObservabilityFieldsValues': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					complete: z.boolean().nullish(),
					values: z.looseObject({}).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'alerts.get': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					labels: z.json().nullish(),
					status: z.json().nullish(),
				}),
			),
			status: z.string().nullish(),
		}),
	),
	'downtime.createDowntimeSchedule': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					alertIds: z.array(z.string()).nullish(),
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					description: z.string().nullish(),
					id: identifier.nullish(),
					kind: z.string().nullish(),
					name: z.string().nullish(),
					schedule: z.looseObject({}).nullish(),
					scope: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'downtime.deleteDowntimeSchedule': z.lazy(() => z.null()),
	'downtime.getDowntimeSchedule': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					alertIds: z.array(z.string()).nullish(),
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					description: z.string().nullish(),
					id: identifier.nullish(),
					kind: z.string().nullish(),
					name: z.string().nullish(),
					schedule: z.looseObject({}).nullish(),
					scope: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'downtime.updateDowntimeSchedule': z.lazy(() => z.null()),
	'logs.exportRaw': z.lazy(() => FileOutputSchema),
	'fields.getFieldsValues': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					complete: z.boolean().nullish(),
					values: z.looseObject({}).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'pricing.createOrUpdateLlmPricingRules': z.lazy(() => z.null()),
	'pricing.deleteLlmPricingRule': z.lazy(() => z.null()),
	'pricing.getLlmPricingRule': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					enabled: z.boolean().nullish(),
					id: identifier.nullish(),
					isOverride: z.boolean().nullish(),
					modelName: z.string().nullish(),
					modelPattern: z.array(z.string()).nullish(),
					orgId: identifier.nullish(),
					pricing: z.looseObject({}).nullish(),
					provider: z.string().nullish(),
					sourceId: identifier.nullish(),
					syncedAt: z.string().nullish(),
					unit: z.string().nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'pricing.listUnmappedLlmModels': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ items: z.array(z.json()).nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'preferences.listOrg': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					description: z.string().nullish(),
					name: z.string().nullish(),
					value: z.json().nullish(),
				}),
			),
			status: z.string().nullish(),
		}),
	),
	'preferences.getOrg': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					allowedScopes: z.array(z.string()).nullish(),
					allowedValues: z.array(z.string()).nullish(),
					defaultValue: z.json().nullish(),
					description: z.string().nullish(),
					name: z.string().nullish(),
					value: z.json().nullish(),
					valueType: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'preferences.updateOrg': z.lazy(() => z.null()),
	'promote.listPromotedPaths': z.lazy(() =>
		z.looseObject({
			data: z
				.array(z.looseObject({}))
				.nullable()
				.transform((v) => v ?? []),
			status: z.string().nullish(),
		}),
	),
	'promote.promotePaths': z.lazy(() => z.null()),
	'promote.indexMaterializedPaths': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					indexed: z.array(z.json()).nullish(),
					skipped: z.array(z.json()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'roles.list': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					description: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			status: z.string().nullish(),
		}),
	),
	'roles.create': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ id: identifier.nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'roles.delete': z.lazy(() => z.null()),
	'roles.get': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					orgId: identifier.nullish(),
					transactionGroups: z.array(z.json()).nullish(),
					type: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'roles.update': z.lazy(() => z.null()),
	'routePolicies.getAll': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					description: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					tags: z.json().nullish(),
				}),
			),
			status: z.string().nullish(),
		}),
	),
	'routePolicies.createRoutePolicy': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					channels: z.array(z.string()).nullish(),
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					description: z.string().nullish(),
					expression: z.string().nullish(),
					id: identifier.nullish(),
					kind: z.string().nullish(),
					name: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'routePolicies.deleteRoutePolicy': z.lazy(() => z.null()),
	'routePolicies.getRoutePolicy': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					channels: z.array(z.string()).nullish(),
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					description: z.string().nullish(),
					expression: z.string().nullish(),
					id: identifier.nullish(),
					kind: z.string().nullish(),
					name: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'routePolicies.updateRoutePolicy': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					channels: z.array(z.string()).nullish(),
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					description: z.string().nullish(),
					expression: z.string().nullish(),
					id: identifier.nullish(),
					kind: z.string().nullish(),
					name: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'serviceAccounts.createServiceAccountRole': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ id: identifier.nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'serviceAccounts.deleteServiceAccountRole': z.lazy(() => z.null()),
	'serviceAccounts.getServiceAccountRole': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					id: identifier.nullish(),
					role: z
						.looseObject({
							description: z.string().nullish(),
							id: identifier.nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					roleId: identifier.nullish(),
					serviceAccountId: identifier.nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'serviceAccounts.list': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({
				reservedKeywords: z.array(z.string()).nullish(),
				serviceAccounts: z.array(z.json()),
				total: numeric.nullish(),
			}),
			status: z.string().nullish(),
		}),
	),
	'serviceAccounts.create': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ id: identifier.nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'serviceAccounts.delete': z.lazy(() => z.null()),
	'serviceAccounts.get': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					email: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					orgId: identifier.nullish(),
					serviceAccountRoles: z.array(z.json()).nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'serviceAccounts.update': z.lazy(() => z.null()),
	'serviceAccounts.getServiceAccountRoles': z.lazy(() =>
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						description: z.string().nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullable()
				.transform((v) => v ?? []),
			status: z.string().nullish(),
		}),
	),
	'spanMappers.listSpanMapperGroups': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ items: z.array(z.json()).nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'spanMappers.createSpanMapperGroup': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					condition: z.looseObject({}).nullish(),
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					enabled: z.boolean().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					orgId: identifier.nullish(),
					origin: z.string().nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
					version: numeric.nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'spanMappers.deleteSpanMapperGroup': z.lazy(() => z.null()),
	'spanMappers.updateSpanMapperGroup': z.lazy(() => z.null()),
	'spanMappers.list': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ items: z.array(z.json()).nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'spanMappers.create': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					config: z.looseObject({}).nullish(),
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					enabled: z.boolean().nullish(),
					fieldContext: z.string().nullish(),
					groupId: identifier.nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					origin: z.string().nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'spanMappers.delete': z.lazy(() => z.null()),
	'spanMappers.update': z.lazy(() => z.null()),
	'spanMappers.test': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					collectorLogs: z.array(z.string()).nullish(),
					spans: z.array(z.json()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'stats.get': z.lazy(() =>
		z.looseObject({
			data: z.record(z.string(), z.json()).nullish(),
			status: z.string().nullish(),
		}),
	),
	'subscriptions.get': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					billingPeriodEnd: numeric.nullish(),
					billingPeriodStart: numeric.nullish(),
					details: z.looseObject({}).nullish(),
					discount: numeric.nullish(),
					subscriptionStatus: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'subscriptions.create': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ redirectURL: z.string().nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'subscriptions.update': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ redirectURL: z.string().nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'traces.getTraceAggregations': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({ aggregations: z.array(z.json()).nullish() })
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'traces.getTraceHighlights': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					aiUsage: z.looseObject({}).nullish(),
					errorOrigins: z.looseObject({}).nullish(),
					links: z.looseObject({}).nullish(),
					services: z.array(z.json()).nullish(),
					timeSpent: z.looseObject({}).nullish(),
					unmarkedFailures: z.looseObject({}).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'traces.listTraceSpans': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					items: z.array(z.json()).nullish(),
					total: numeric.nullish(),
					warnings: z.array(z.string()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'traces.listTraceSpanAncestors': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					items: z.array(z.json()).nullish(),
					total: numeric.nullish(),
					warnings: z.array(z.string()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'traces.listTraceSpanChildren': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					items: z.array(z.json()).nullish(),
					total: numeric.nullish(),
					warnings: z.array(z.string()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'traces.listTraceSpanDescendants': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					items: z.array(z.json()).nullish(),
					total: numeric.nullish(),
					warnings: z.array(z.string()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'traces.getTraceSummary': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					ai: z.looseObject({}).nullish(),
					endTimestampMillis: numeric.nullish(),
					hasMissingSpans: z.boolean().nullish(),
					rootServiceEntryPoint: z.string().nullish(),
					rootServiceName: z.string().nullish(),
					rootSpanStatusCode: z.string().nullish(),
					startTimestampMillis: numeric.nullish(),
					totalErrorSpansCount: numeric.nullish(),
					totalSpansCount: numeric.nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'traces.getTraceThread': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					nextCursor: z.string().nullish(),
					prevCursor: z.string().nullish(),
					spans: z.array(z.json()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'preferences.listUser': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					description: z.string().nullish(),
					name: z.string().nullish(),
					value: z.json().nullish(),
				}),
			),
			status: z.string().nullish(),
		}),
	),
	'preferences.getUser': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					allowedScopes: z.array(z.string()).nullish(),
					allowedValues: z.array(z.string()).nullish(),
					defaultValue: z.json().nullish(),
					description: z.string().nullish(),
					name: z.string().nullish(),
					value: z.json().nullish(),
					valueType: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'preferences.updateUser': z.lazy(() => z.null()),
	'dashboards.listDashboardViews': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ views: z.array(z.json()).nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'dashboards.createDashboardView': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					data: z.looseObject({}).nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					orgId: identifier.nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'dashboards.deleteDashboardView': z.lazy(() => z.null()),
	'dashboards.updateDashboardView': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					data: z.looseObject({}).nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					orgId: identifier.nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'dashboards.list': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({
				dashboards: z.array(
					z.looseObject({
						id: identifier,
						name: z.string().nullish(),
						orgId: identifier.nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						schemaVersion: z.string().nullish(),
						source: z.string().nullish(),
						locked: z.boolean().nullish(),
						tags: z
							.array(
								z.looseObject({ key: z.string(), value: z.string().nullish() }),
							)
							.nullish(),
						spec: z
							.looseObject({
								display: z
									.looseObject({
										name: z.string().nullish(),
										description: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
					}),
				),
				reservedKeywords: z.array(z.string()).nullish(),
				tags: z.array(z.json()).nullish(),
				total: numeric.nullish(),
			}),
			status: z.string().nullish(),
		}),
	),
	'dashboards.create': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					id: identifier.nullish(),
					image: z.string().nullish(),
					locked: z.boolean().nullish(),
					name: z.string().nullish(),
					orgId: identifier.nullish(),
					schemaVersion: z.string().nullish(),
					source: z.string().nullish(),
					spec: z.looseObject({}).nullish(),
					tags: z.array(z.json()).nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'dashboards.delete': z.lazy(() => z.null()),
	'dashboards.get': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					id: identifier.nullish(),
					image: z.string().nullish(),
					locked: z.boolean().nullish(),
					name: z.string().nullish(),
					orgId: identifier.nullish(),
					schemaVersion: z.string().nullish(),
					source: z.string().nullish(),
					spec: z.looseObject({}).nullish(),
					tags: z.array(z.json()).nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'dashboards.patch': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					id: identifier.nullish(),
					image: z.string().nullish(),
					locked: z.boolean().nullish(),
					name: z.string().nullish(),
					orgId: identifier.nullish(),
					schemaVersion: z.string().nullish(),
					source: z.string().nullish(),
					spec: z.looseObject({}).nullish(),
					tags: z.array(z.json()).nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'dashboards.update': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					id: identifier.nullish(),
					image: z.string().nullish(),
					locked: z.boolean().nullish(),
					name: z.string().nullish(),
					orgId: identifier.nullish(),
					schemaVersion: z.string().nullish(),
					source: z.string().nullish(),
					spec: z.looseObject({}).nullish(),
					tags: z.array(z.json()).nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'dashboards.clone': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					id: identifier.nullish(),
					image: z.string().nullish(),
					locked: z.boolean().nullish(),
					name: z.string().nullish(),
					orgId: identifier.nullish(),
					schemaVersion: z.string().nullish(),
					source: z.string().nullish(),
					spec: z.looseObject({}).nullish(),
					tags: z.array(z.json()).nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'dashboards.unlock': z.lazy(() => z.null()),
	'dashboards.lock': z.lazy(() => z.null()),
	'dashboards.getSystem': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					image: z.string().nullish(),
					locked: z.boolean().nullish(),
					name: z.string().nullish(),
					orgId: identifier.nullish(),
					schemaVersion: z.string().nullish(),
					source: z.string().nullish(),
					spec: z.looseObject({}).nullish(),
					tags: z.array(z.json()).nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'features.get': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					description: z.string().nullish(),
					name: z.string().nullish(),
				}),
			),
			status: z.string().nullish(),
		}),
	),
	'infrastructure.getChecks': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					missingDefaultEnabledMetrics: z.array(z.json()).nullish(),
					missingOptionalMetrics: z.array(z.json()).nullish(),
					missingRequiredAttributes: z.array(z.json()).nullish(),
					presentDefaultEnabledMetrics: z.array(z.json()).nullish(),
					presentOptionalMetrics: z.array(z.json()).nullish(),
					presentRequiredAttributes: z.array(z.json()).nullish(),
					ready: z.boolean().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'infrastructure.listClusters': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({
				endTimeBeforeRetention: z.boolean().nullish(),
				records: z.array(z.json()),
				total: numeric.nullish(),
				type: z.string().nullish(),
				warning: z.looseObject({ url: z.string().nullish() }).nullish(),
			}),
			status: z.string().nullish(),
		}),
	),
	'infrastructure.listDaemonSets': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({
				endTimeBeforeRetention: z.boolean().nullish(),
				records: z.array(z.json()),
				total: numeric.nullish(),
				type: z.string().nullish(),
				warning: z.looseObject({ url: z.string().nullish() }).nullish(),
			}),
			status: z.string().nullish(),
		}),
	),
	'infrastructure.listDeployments': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({
				endTimeBeforeRetention: z.boolean().nullish(),
				records: z.array(z.json()),
				total: numeric.nullish(),
				type: z.string().nullish(),
				warning: z.looseObject({ url: z.string().nullish() }).nullish(),
			}),
			status: z.string().nullish(),
		}),
	),
	'infrastructure.listHosts': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({
				endTimeBeforeRetention: z.boolean().nullish(),
				records: z.array(z.json()),
				total: numeric.nullish(),
				type: z.string().nullish(),
				warning: z.looseObject({ url: z.string().nullish() }).nullish(),
			}),
			status: z.string().nullish(),
		}),
	),
	'infrastructure.listJobs': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({
				endTimeBeforeRetention: z.boolean().nullish(),
				records: z.array(z.json()),
				total: numeric.nullish(),
				type: z.string().nullish(),
				warning: z.looseObject({ url: z.string().nullish() }).nullish(),
			}),
			status: z.string().nullish(),
		}),
	),
	'infrastructure.listContainers': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({
				endTimeBeforeRetention: z.boolean().nullish(),
				records: z.array(z.json()),
				total: numeric.nullish(),
				type: z.string().nullish(),
				warning: z.looseObject({ url: z.string().nullish() }).nullish(),
			}),
			status: z.string().nullish(),
		}),
	),
	'infrastructure.listNamespaces': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({
				endTimeBeforeRetention: z.boolean().nullish(),
				records: z.array(z.json()),
				total: numeric.nullish(),
				type: z.string().nullish(),
				warning: z.looseObject({ url: z.string().nullish() }).nullish(),
			}),
			status: z.string().nullish(),
		}),
	),
	'infrastructure.listNodes': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({
				endTimeBeforeRetention: z.boolean().nullish(),
				records: z.array(z.json()),
				total: numeric.nullish(),
				type: z.string().nullish(),
				warning: z.looseObject({ url: z.string().nullish() }).nullish(),
			}),
			status: z.string().nullish(),
		}),
	),
	'infrastructure.listPods': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({
				endTimeBeforeRetention: z.boolean().nullish(),
				records: z.array(z.json()),
				total: numeric.nullish(),
				type: z.string().nullish(),
				warning: z.looseObject({ url: z.string().nullish() }).nullish(),
			}),
			status: z.string().nullish(),
		}),
	),
	'infrastructure.listVolumes': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({
				endTimeBeforeRetention: z.boolean().nullish(),
				records: z.array(z.json()),
				total: numeric.nullish(),
				type: z.string().nullish(),
				warning: z.looseObject({ url: z.string().nullish() }).nullish(),
			}),
			status: z.string().nullish(),
		}),
	),
	'infrastructure.listStatefulSets': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({
				endTimeBeforeRetention: z.boolean().nullish(),
				records: z.array(z.json()),
				total: numeric.nullish(),
				type: z.string().nullish(),
				warning: z.looseObject({ url: z.string().nullish() }).nullish(),
			}),
			status: z.string().nullish(),
		}),
	),
	'logPipelines.list': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					pipelines: z.array(z.json()).nullish(),
					reservedKeywords: z.array(z.string()).nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'logPipelines.create': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					description: z.string().nullish(),
					displayName: z.string().nullish(),
					filter: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					spec: z.looseObject({}).nullish(),
					state: z.string().nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
					warnings: z.array(z.json()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'logPipelines.delete': z.lazy(() => z.null()),
	'logPipelines.get': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					description: z.string().nullish(),
					displayName: z.string().nullish(),
					filter: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					spec: z.looseObject({}).nullish(),
					state: z.string().nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
					warnings: z.array(z.json()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'logPipelines.update': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					description: z.string().nullish(),
					displayName: z.string().nullish(),
					filter: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					spec: z.looseObject({}).nullish(),
					state: z.string().nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
					warnings: z.array(z.json()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'logPipelines.updateLogPipelinesOrder': z.lazy(() => z.null()),
	'metrics.listMetricReductionRules': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					rules: z.array(z.json()).nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'metrics.createMetricReductionRule': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					active: z.boolean().nullish(),
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					effectiveFrom: z.string().nullish(),
					id: identifier.nullish(),
					ingestedSamples: numeric.nullish(),
					ingestedSeries: numeric.nullish(),
					labels: z.array(z.string()).nullish(),
					matchType: z.string().nullish(),
					metricName: z.string().nullish(),
					retainedSamples: numeric.nullish(),
					retainedSeries: numeric.nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'metrics.deleteMetricReductionRule': z.lazy(() => z.null()),
	'metrics.getMetricReductionRule': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					active: z.boolean().nullish(),
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					effectiveFrom: z.string().nullish(),
					id: identifier.nullish(),
					ingestedSamples: numeric.nullish(),
					ingestedSeries: numeric.nullish(),
					labels: z.array(z.string()).nullish(),
					matchType: z.string().nullish(),
					metricName: z.string().nullish(),
					retainedSamples: numeric.nullish(),
					retainedSeries: numeric.nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'metrics.updateMetricReductionRule': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					active: z.boolean().nullish(),
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					effectiveFrom: z.string().nullish(),
					id: identifier.nullish(),
					ingestedSamples: numeric.nullish(),
					ingestedSeries: numeric.nullish(),
					labels: z.array(z.string()).nullish(),
					matchType: z.string().nullish(),
					metricName: z.string().nullish(),
					retainedSamples: numeric.nullish(),
					retainedSeries: numeric.nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'metrics.previewMetricReductionRule': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					affectedAssets: z.array(z.json()).nullish(),
					currentRetainedSeries: numeric.nullish(),
					droppedLabels: z.array(z.string()).nullish(),
					effectiveFrom: z.string().nullish(),
					ingestedSeries: numeric.nullish(),
					reductionPercent: numeric.nullish(),
					retainedSeries: numeric.nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'metrics.getMetricReductionRuleStats': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					estimatedMonthlySavingsUsd: numeric.nullish(),
					ingestedSamples: numeric.nullish(),
					ingestedSeries: numeric.nullish(),
					retainedSamples: numeric.nullish(),
					retainedSeries: numeric.nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'metrics.getMetricReductionRuleTimeseries': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					data: z.looseObject({}).nullish(),
					meta: z.looseObject({}).nullish(),
					type: z.string().nullish(),
					warning: z.looseObject({ url: z.string().nullish() }).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'metrics.list': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ metrics: z.array(z.json()).nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'metrics.getMetricAlerts': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ alerts: z.array(z.json()).nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'metrics.getMetricAttributes': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					attributes: z.array(z.json()).nullish(),
					totalKeys: numeric.nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'metrics.getMetricHighlights': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					activeTimeSeries: numeric.nullish(),
					dataPoints: numeric.nullish(),
					lastReceived: numeric.nullish(),
					totalTimeSeries: numeric.nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'metrics.inspect': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ series: z.array(z.json()).nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'metrics.updateMetricMetadata': z.lazy(() =>
		z.union([z.null(), z.looseObject({ status: z.literal('success') })]),
	),
	'metrics.getMetricsOnboardingStatus': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ hasMetrics: z.boolean().nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'metrics.getMetricsStats': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					metrics: z.array(z.json()).nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'metrics.getMetricsTreemap': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					samples: z.array(z.json()).nullish(),
					timeseries: z.array(z.json()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'orgs.getMyOrganization': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					alias: z.string().nullish(),
					createdAt: z.string().nullish(),
					displayName: z.string().nullish(),
					id: identifier.nullish(),
					key: numeric.nullish(),
					name: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'orgs.updateMyOrganization': z.lazy(() => z.null()),
	'quickFilter.listQuickFilters': z.lazy(() =>
		z.looseObject({
			data: z.array(z.looseObject({ id: identifier.nullish() })),
			status: z.string().nullish(),
		}),
	),
	'quickFilter.getQuickFilters': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					filters: z.array(z.json()).nullish(),
					id: identifier.nullish(),
					orgId: identifier.nullish(),
					source: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'quickFilter.updateQuickFilters': z.lazy(() => z.null()),
	'users.getUsersByRoleId': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					status: z.string().nullish(),
				}),
			),
			status: z.string().nullish(),
		}),
	),
	'rules.listRuleViews': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ views: z.array(z.json()).nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'rules.createRuleView': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					data: z.looseObject({}).nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					orgId: identifier.nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'rules.deleteRuleView': z.lazy(() => z.null()),
	'rules.updateRuleView': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					data: z.looseObject({}).nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					orgId: identifier.nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'rules.create': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					alert: z.string().nullish(),
					alertType: z.string().nullish(),
					annotations: z.record(z.string(), z.json()).nullish(),
					condition: z.looseObject({}).nullish(),
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					description: z.string().nullish(),
					disabled: z.boolean().nullish(),
					evaluation: z.record(z.string(), z.json()).nullish(),
					id: identifier.nullish(),
					labels: z.record(z.string(), z.json()).nullish(),
					notificationSettings: z.looseObject({}).nullish(),
					ruleType: z.string().nullish(),
					schemaVersion: z.string().nullish(),
					state: z.string().nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'rules.delete': z.lazy(() => z.null()),
	'rules.get': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					alert: z.string().nullish(),
					alertType: z.string().nullish(),
					annotations: z.record(z.string(), z.json()).nullish(),
					condition: z.looseObject({}).nullish(),
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					description: z.string().nullish(),
					disabled: z.boolean().nullish(),
					evaluation: z.record(z.string(), z.json()).nullish(),
					id: identifier.nullish(),
					labels: z.record(z.string(), z.json()).nullish(),
					notificationSettings: z.looseObject({}).nullish(),
					ruleType: z.string().nullish(),
					schemaVersion: z.string().nullish(),
					state: z.string().nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'rules.patch': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					alert: z.string().nullish(),
					alertType: z.string().nullish(),
					annotations: z.record(z.string(), z.json()).nullish(),
					condition: z.looseObject({}).nullish(),
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					description: z.string().nullish(),
					disabled: z.boolean().nullish(),
					evaluation: z.record(z.string(), z.json()).nullish(),
					id: identifier.nullish(),
					labels: z.record(z.string(), z.json()).nullish(),
					notificationSettings: z.looseObject({}).nullish(),
					ruleType: z.string().nullish(),
					schemaVersion: z.string().nullish(),
					state: z.string().nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'rules.update': z.lazy(() => z.null()),
	'rules.clone': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					alert: z.string().nullish(),
					alertType: z.string().nullish(),
					annotations: z.record(z.string(), z.json()).nullish(),
					condition: z.looseObject({}).nullish(),
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					description: z.string().nullish(),
					disabled: z.boolean().nullish(),
					evaluation: z.record(z.string(), z.json()).nullish(),
					id: identifier.nullish(),
					labels: z.record(z.string(), z.json()).nullish(),
					notificationSettings: z.looseObject({}).nullish(),
					ruleType: z.string().nullish(),
					schemaVersion: z.string().nullish(),
					state: z.string().nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'rules.getRuleHistoryFilterKeys': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					complete: z.boolean().nullish(),
					keys: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'rules.getRuleHistoryFilterValues': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					complete: z.boolean().nullish(),
					values: z.looseObject({}).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'rules.getRuleHistoryOverallStatus': z.lazy(() =>
		z.looseObject({
			data: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullable()
				.transform((v) => v ?? []),
			status: z.string().nullish(),
		}),
	),
	'rules.getRuleHistoryStats': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					currentAvgResolutionTime: numeric.nullish(),
					currentAvgResolutionTimeSeries: z
						.looseObject({ labels: z.json().nullish() })
						.nullish(),
					currentTriggersSeries: z
						.looseObject({ labels: z.json().nullish() })
						.nullish(),
					pastAvgResolutionTime: numeric.nullish(),
					pastAvgResolutionTimeSeries: z
						.looseObject({ labels: z.json().nullish() })
						.nullish(),
					pastTriggersSeries: z
						.looseObject({ labels: z.json().nullish() })
						.nullish(),
					totalCurrentTriggers: numeric.nullish(),
					totalPastTriggers: numeric.nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'rules.getRuleHistoryTimeline': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					items: z.array(z.json()).nullish(),
					nextCursor: z.string().nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'rules.getRuleHistoryTopContributors': z.lazy(() =>
		z.looseObject({
			data: z
				.array(z.looseObject({ labels: z.json().nullish() }))
				.nullable()
				.transform((v) => v ?? []),
			status: z.string().nullish(),
		}),
	),
	'rules.test': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					alertCount: numeric.nullish(),
					message: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'savedViews.list': z.lazy(() =>
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullable()
				.transform((v) => v ?? []),
			status: z.string().nullish(),
		}),
	),
	'savedViews.create': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ id: identifier.nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'savedViews.delete': z.lazy(() => z.null()),
	'savedViews.get': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					schemaVersion: z.string().nullish(),
					source: z.string().nullish(),
					spec: z.looseObject({}).nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'savedViews.update': z.lazy(() => z.null()),
	'users.createUserRole': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ id: identifier.nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'users.deleteUserRole': z.lazy(() => z.null()),
	'users.getUserRole': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					id: identifier.nullish(),
					role: z
						.looseObject({
							description: z.string().nullish(),
							id: identifier.nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					roleId: identifier.nullish(),
					updatedAt: z.string().nullish(),
					userId: identifier.nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'users.create': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({ id: identifier.nullish() }).nullish(),
			status: z.string().nullish(),
		}),
	),
	'users.delete': z.lazy(() => z.null()),
	'users.get': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					displayName: z.string().nullish(),
					email: z.string().nullish(),
					id: identifier.nullish(),
					isRoot: z.boolean().nullish(),
					orgId: identifier.nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					userRoles: z.array(z.json()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'users.update': z.lazy(() => z.null()),
	'users.getRolesByUserId': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					description: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			status: z.string().nullish(),
		}),
	),
	'dashboards.listDashboardsForUser': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					dashboards: z.array(z.json()).nullish(),
					reservedKeywords: z.array(z.string()).nullish(),
					tags: z.array(z.json()).nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'dashboards.unpin': z.lazy(() => z.null()),
	'dashboards.pin': z.lazy(() => z.null()),
	'queries.queryVariableValues': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({ variableValues: z.array(z.json()).nullish() })
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'metrics.getMetricDashboards': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({ dashboards: z.array(z.json()).nullish() })
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'rules.list': z.lazy(() =>
		z.looseObject({
			data: z.looseObject({
				labels: z.array(z.json()).nullish(),
				reservedKeywords: z.array(z.string()).nullish(),
				rules: z.array(z.json()),
				total: numeric.nullish(),
			}),
			status: z.string().nullish(),
		}),
	),
	'traces.getFlamegraph': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					endTimestampMillis: numeric.nullish(),
					hasMore: z.boolean().nullish(),
					spans: z.array(z.json()).nullish(),
					startTimestampMillis: numeric.nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'traces.getWaterfall': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					endTimestampMillis: numeric.nullish(),
					hasMissingSpans: z.boolean().nullish(),
					hasMore: z.boolean().nullish(),
					rootServiceEntryPoint: z.string().nullish(),
					rootServiceName: z.string().nullish(),
					spans: z.array(z.json()).nullish(),
					startTimestampMillis: numeric.nullish(),
					totalErrorSpansCount: numeric.nullish(),
					totalSpansCount: numeric.nullish(),
					uncollapsedSpans: z.array(z.string()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'serviceAccounts.me': z.lazy(() =>
		z.looseObject({
			status: z.string(),
			data: z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
			}),
		}),
	),
	'channels.list': z.lazy(() =>
		z.looseObject({
			status: z.string(),
			data: z.object({
				channels: z.array(
					z.object({
						id: identifier,
						name: z.string(),
						kind: z.string(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					}),
				),
				total: numeric,
			}),
		}),
	),
	'channels.delete': z.lazy(() => z.null()),
	'dashboards.edit': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					id: identifier.nullish(),
					image: z.string().nullish(),
					locked: z.boolean().nullish(),
					name: z.string().nullish(),
					orgId: identifier.nullish(),
					schemaVersion: z.string().nullish(),
					source: z.string().nullish(),
					spec: z.looseObject({}).nullish(),
					tags: z.array(z.json()).nullish(),
					updatedAt: z.string().nullish(),
					updatedBy: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'users.list': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					reservedKeywords: z.array(z.string()).nullish(),
					total: numeric.nullish(),
					users: z.array(z.json()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'prometheus.queryRange': z.lazy(() =>
		z.looseObject({
			data: z.record(z.string(), z.json()).nullish(),
			infos: z.array(z.string()).nullish(),
			status: z.string().nullish(),
			warnings: z.array(z.string()).nullish(),
		}),
	),
	'prometheus.query': z.lazy(() =>
		z.looseObject({
			data: z.record(z.string(), z.json()).nullish(),
			infos: z.array(z.string()).nullish(),
			status: z.string().nullish(),
			warnings: z.array(z.string()).nullish(),
		}),
	),
	'downtime.list': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					description: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
			status: z.string().nullish(),
		}),
	),
	'pricing.list': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					items: z.array(z.json()).nullish(),
					limit: numeric.nullish(),
					offset: numeric.nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'traces.getSpan': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					attributes: z.record(z.string(), z.json()).nullish(),
					db_name: z.string().nullish(),
					db_operation: z.string().nullish(),
					duration_nano: numeric.nullish(),
					events: z.array(z.json()).nullish(),
					external_http_method: z.string().nullish(),
					external_http_url: z.string().nullish(),
					has_error: z.boolean().nullish(),
					http_host: z.string().nullish(),
					http_method: z.string().nullish(),
					http_url: z.string().nullish(),
					kind_string: z.string().nullish(),
					name: z.string().nullish(),
					parent_span_id: identifier.nullish(),
					references: z.array(z.json()).nullish(),
					resource: z.record(z.string(), z.json()).nullish(),
					response_status_code: z.string().nullish(),
					scope: z.looseObject({ name: z.string().nullish() }).nullish(),
					span_id: identifier.nullish(),
					status_code_string: z.string().nullish(),
					status_message: z.string().nullish(),
					time_unix: numeric.nullish(),
					trace_id: identifier.nullish(),
					trace_state: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'metrics.getMetadata': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					description: z.string().nullish(),
					isMonotonic: z.boolean().nullish(),
					temporality: z.string().nullish(),
					type: z.string().nullish(),
					unit: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
	'fields.listKeys': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					complete: z.boolean().nullish(),
					keys: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
	),
};
