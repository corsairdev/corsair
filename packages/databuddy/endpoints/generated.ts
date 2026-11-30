// Generated from https://api.databuddy.cc/openapi.json by Corsair's plugin generator kit
// (kits/plugin-gen/databuddy/gen.py, kept outside this repository).
import { z } from 'zod';
import { databuddyOperation as op } from './operation';

const alarmsCreate = op(
	'POST',
	'/alarms/create',
	true,
	z.looseObject({
		organizationId: z.string(),
		websiteId: z.string().optional(),
		name: z.string().min(1),
		description: z.string().optional(),
		enabled: z.boolean().optional(),
		triggerType: z.enum([
			'uptime',
			'error_rate',
			'traffic_spike',
			'conversion',
		]),
		triggerConditions: z
			.record(z.string(), z.json())
			.describe(
				"Settings for the trigger type. uptime: { monitorIds: string[] } with at least one monitor ID from this organization (create the monitor first). error_rate: { windowMinutes, measure: error_count|errors_per_100_pageviews, threshold, minPageviews? }, or { windowMinutes, measure: new_error_group|error_group_regressed } to be told once per error group that is new to the site's own code (not thrown in 30 days) or that someone resolved and happened again. traffic_spike: { windowMinutes, direction, percentChange, baselineDays?, minBaselineVisitors? }. conversion: { kind: goal|funnel, definitionId, measure: conversion_rate|completions, windowMinutes, percentDrop, floor?, minBaselineConversions? } for a goal or funnel on the alert's website.",
			),
		destinations: z
			.array(
				z.union([
					z.looseObject({
						type: z.literal('webhook'),
						identifier: z.string(),
						config: z
							.looseObject({
								headers: z.record(z.string(), z.string().max(2048)).optional(),
								method: z.enum(['GET', 'POST', 'PUT', 'PATCH']).optional(),
							})
							.optional(),
					}),
					z.looseObject({
						type: z.literal('pagerduty'),
						identifier: z.string().regex(new RegExp('^[A-Za-z0-9]{32}$')),
						config: z
							.looseObject({ region: z.enum(['us', 'eu']).optional() })
							.optional(),
					}),
					z.looseObject({
						type: z.literal('slack'),
						identifier: z
							.string()
							.regex(
								new RegExp(
									'^https:\\/\\/hooks\\.slack\\.com\\/services\\/T[A-Z0-9]+\\/B[A-Z0-9]+\\/[A-Za-z0-9]+$',
								),
							),
						config: z.record(z.string(), z.json()).optional(),
					}),
					z.looseObject({
						type: z.literal('email'),
						identifier: z.email(),
						config: z.record(z.string(), z.json()).optional(),
					}),
					z.looseObject({
						type: z.literal('discord'),
						identifier: z.string(),
						config: z.record(z.string(), z.json()).optional(),
					}),
					z.looseObject({
						type: z.literal('teams'),
						identifier: z.string(),
						config: z.record(z.string(), z.json()).optional(),
					}),
				]),
			)
			.min(1)
			.max(10),
	}),
	z.looseObject({
		id: z.string().optional(),
		organizationId: z.string().optional(),
		websiteId: z.string().nullable().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		enabled: z.boolean().optional(),
		triggerType: z.string().optional(),
		triggerConditions: z.record(z.string(), z.unknown()).optional(),
		state: z.string().nullable().optional(),
		stateChangedAt: z.string().nullable().optional(),
		lastFiredAt: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		needsSettings: z.boolean().optional(),
		destinations: z
			.array(
				z.looseObject({
					id: z.string().optional(),
					alarmId: z.string().optional(),
					type: z.string().optional(),
					identifier: z.string().optional(),
					config: z.record(z.string(), z.unknown()).optional(),
					createdAt: z.string().optional(),
					updatedAt: z.string().optional(),
				}),
			)
			.optional(),
	}),
);
const alarmsDelete = op(
	'POST',
	'/alarms/delete',
	true,
	z.looseObject({ alarmId: z.string() }),
	z.looseObject({ success: z.boolean().optional() }),
);
const alarmsList = op(
	'POST',
	'/alarms/list',
	true,
	z.looseObject({ organizationId: z.string().optional() }),
	z.array(
		z.looseObject({
			id: z.string().optional(),
			organizationId: z.string().optional(),
			websiteId: z.string().nullable().optional(),
			name: z.string().optional(),
			description: z.string().nullable().optional(),
			enabled: z.boolean().optional(),
			triggerType: z.string().optional(),
			triggerConditions: z.record(z.string(), z.unknown()).optional(),
			state: z.string().nullable().optional(),
			stateChangedAt: z.string().nullable().optional(),
			lastFiredAt: z.string().nullable().optional(),
			createdAt: z.string().optional(),
			updatedAt: z.string().optional(),
			needsSettings: z.boolean().optional(),
			destinations: z
				.array(
					z.looseObject({
						id: z.string().optional(),
						alarmId: z.string().optional(),
						type: z.string().optional(),
						identifier: z.string().optional(),
						config: z.record(z.string(), z.unknown()).optional(),
						createdAt: z.string().optional(),
						updatedAt: z.string().optional(),
					}),
				)
				.optional(),
		}),
	),
);
const alarmsTest = op(
	'POST',
	'/alarms/test',
	true,
	z.looseObject({ alarmId: z.string() }),
	z.looseObject({
		results: z
			.array(
				z.looseObject({
					success: z.boolean().optional(),
					channel: z.string().optional(),
					error: z.string().optional(),
					permanent: z.boolean().optional(),
					incidentLeftOpen: z.boolean().optional(),
				}),
			)
			.optional(),
	}),
);
const alarmsUpdate = op(
	'POST',
	'/alarms/update',
	true,
	z.looseObject({
		alarmId: z.string(),
		name: z.string().min(1).optional(),
		description: z.string().nullable().optional(),
		enabled: z.boolean().optional(),
		websiteId: z.string().nullable().optional(),
		triggerType: z
			.enum(['uptime', 'error_rate', 'traffic_spike', 'conversion'])
			.optional(),
		triggerConditions: z.record(z.string(), z.json()).optional(),
		destinations: z
			.array(
				z.union([
					z.looseObject({
						type: z.literal('webhook'),
						identifier: z.string(),
						config: z
							.looseObject({
								headers: z.record(z.string(), z.string().max(2048)).optional(),
								method: z.enum(['GET', 'POST', 'PUT', 'PATCH']).optional(),
							})
							.optional(),
					}),
					z.looseObject({
						type: z.literal('pagerduty'),
						identifier: z.string().regex(new RegExp('^[A-Za-z0-9]{32}$')),
						config: z
							.looseObject({ region: z.enum(['us', 'eu']).optional() })
							.optional(),
					}),
					z.looseObject({
						type: z.literal('slack'),
						identifier: z
							.string()
							.regex(
								new RegExp(
									'^https:\\/\\/hooks\\.slack\\.com\\/services\\/T[A-Z0-9]+\\/B[A-Z0-9]+\\/[A-Za-z0-9]+$',
								),
							),
						config: z.record(z.string(), z.json()).optional(),
					}),
					z.looseObject({
						type: z.literal('email'),
						identifier: z.email(),
						config: z.record(z.string(), z.json()).optional(),
					}),
					z.looseObject({
						type: z.literal('discord'),
						identifier: z.string(),
						config: z.record(z.string(), z.json()).optional(),
					}),
					z.looseObject({
						type: z.literal('teams'),
						identifier: z.string(),
						config: z.record(z.string(), z.json()).optional(),
					}),
				]),
			)
			.max(10)
			.optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		organizationId: z.string().optional(),
		websiteId: z.string().nullable().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		enabled: z.boolean().optional(),
		triggerType: z.string().optional(),
		triggerConditions: z.record(z.string(), z.unknown()).optional(),
		state: z.string().nullable().optional(),
		stateChangedAt: z.string().nullable().optional(),
		lastFiredAt: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		needsSettings: z.boolean().optional(),
		destinations: z
			.array(
				z.looseObject({
					id: z.string().optional(),
					alarmId: z.string().optional(),
					type: z.string().optional(),
					identifier: z.string().optional(),
					config: z.record(z.string(), z.unknown()).optional(),
					createdAt: z.string().optional(),
					updatedAt: z.string().optional(),
				}),
			)
			.optional(),
	}),
);
const annotationsCreate = op(
	'POST',
	'/annotations/create',
	true,
	z.looseObject({
		annotationType: z.enum(['point', 'line', 'range']),
		xValue: z.string(),
		xEndValue: z.string().optional(),
		websiteId: z.string(),
		chartType: z.enum(['metrics']),
		chartContext: z.looseObject({
			dateRange: z
				.looseObject({
					start_date: z
						.string()
						.describe(
							'Start date of the chart view containing the annotation.',
						),
					end_date: z
						.string()
						.describe('End date of the chart view containing the annotation.'),
					granularity: z
						.enum(['hourly', 'daily', 'weekly', 'monthly'])
						.describe('Time bucket used by the chart view.'),
				})
				.describe('Date range and time buckets of the chart view.'),
			filters: z
				.array(
					z.looseObject({
						field: z
							.string()
							.describe('Analytics dimension filtered in the chart view.'),
						operator: z
							.enum(['eq', 'ne', 'gt', 'lt', 'contains'])
							.describe('Comparison applied to the chart dimension.'),
						value: z.string().describe('Chart filter comparison value.'),
					}),
				)
				.describe('Predicates active in the chart view.')
				.optional(),
			metrics: z
				.array(z.string())
				.describe('Metric keys displayed in the chart view.')
				.optional(),
			tabId: z
				.string()
				.describe('Dashboard tab identifier for the chart view.')
				.optional(),
		}),
		yValue: z.number().optional(),
		text: z.string().min(1).max(500),
		tags: z.array(z.string()).optional(),
		color: z.string().optional(),
		isPublic: z.boolean().optional(),
	}),
	z.looseObject({
		annotationType: z.string().optional(),
		chartContext: z
			.looseObject({
				dateRange: z
					.looseObject({
						start_date: z.string().optional(),
						end_date: z.string().optional(),
						granularity: z.string().optional(),
					})
					.optional(),
				filters: z
					.array(
						z.looseObject({
							field: z.string().optional(),
							operator: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				metrics: z.array(z.string()).optional(),
				tabId: z.string().optional(),
			})
			.optional(),
		chartType: z.string().optional(),
		color: z.string().optional(),
		createdAt: z.string().optional(),
		createdBy: z.string().nullable().optional(),
		deletedAt: z.string().nullable().optional(),
		id: z.string().optional(),
		isPublic: z.boolean().optional(),
		source: z.string().optional(),
		sourceUrl: z.string().nullable().optional(),
		tags: z.array(z.string()).nullable().optional(),
		text: z.string().optional(),
		updatedAt: z.string().optional(),
		websiteId: z.string().optional(),
		xEndValue: z.string().nullable().optional(),
		xValue: z.string().optional(),
		yValue: z.number().nullable().optional(),
	}),
);
const annotationsDelete = op(
	'POST',
	'/annotations/delete',
	true,
	z.looseObject({ id: z.string() }),
	z.looseObject({ success: z.boolean().optional() }),
);
const annotationsGetById = op(
	'POST',
	'/annotations/getById',
	true,
	z.looseObject({ id: z.string() }),
	z.looseObject({
		annotationType: z.string().optional(),
		chartContext: z
			.looseObject({
				dateRange: z
					.looseObject({
						start_date: z.string().optional(),
						end_date: z.string().optional(),
						granularity: z.string().optional(),
					})
					.optional(),
				filters: z
					.array(
						z.looseObject({
							field: z.string().optional(),
							operator: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				metrics: z.array(z.string()).optional(),
				tabId: z.string().optional(),
			})
			.optional(),
		chartType: z.string().optional(),
		color: z.string().optional(),
		createdAt: z.string().optional(),
		createdBy: z.string().nullable().optional(),
		deletedAt: z.string().nullable().optional(),
		id: z.string().optional(),
		isPublic: z.boolean().optional(),
		source: z.string().optional(),
		sourceUrl: z.string().nullable().optional(),
		tags: z.array(z.string()).nullable().optional(),
		text: z.string().optional(),
		updatedAt: z.string().optional(),
		websiteId: z.string().optional(),
		xEndValue: z.string().nullable().optional(),
		xValue: z.string().optional(),
		yValue: z.number().nullable().optional(),
	}),
);
const annotationsGithubMarkers = op(
	'POST',
	'/annotations/githubMarkers',
	true,
	z.looseObject({ websiteId: z.string() }),
	z.looseObject({
		complete: z.boolean().optional(),
		coveredFrom: z.string().nullable().optional(),
		environmentMatch: z.string().nullable().optional(),
		environments: z
			.array(
				z.looseObject({
					deploys: z.number().optional(),
					name: z.string().optional(),
				}),
			)
			.optional(),
		releases: z.boolean().optional(),
		repository: z.string().nullable().optional(),
		selectedEnvironments: z.array(z.string()).nullable().optional(),
		suggestedEnvironments: z.array(z.string()).nullable().optional(),
		state: z.string().optional(),
	}),
);
const annotationsList = op(
	'POST',
	'/annotations/list',
	true,
	z.looseObject({
		websiteId: z.string(),
		chartType: z.enum(['metrics']),
		chartContext: z
			.looseObject({
				dateRange: z
					.looseObject({
						start_date: z
							.string()
							.describe(
								'Start date of the chart view containing the annotation.',
							),
						end_date: z
							.string()
							.describe(
								'End date of the chart view containing the annotation.',
							),
						granularity: z
							.enum(['hourly', 'daily', 'weekly', 'monthly'])
							.describe('Time bucket used by the chart view.'),
					})
					.describe('Date range and time buckets of the chart view.'),
				filters: z
					.array(
						z.looseObject({
							field: z
								.string()
								.describe('Analytics dimension filtered in the chart view.'),
							operator: z
								.enum(['eq', 'ne', 'gt', 'lt', 'contains'])
								.describe('Comparison applied to the chart dimension.'),
							value: z.string().describe('Chart filter comparison value.'),
						}),
					)
					.describe('Predicates active in the chart view.')
					.optional(),
				metrics: z
					.array(z.string())
					.describe('Metric keys displayed in the chart view.')
					.optional(),
				tabId: z
					.string()
					.describe('Dashboard tab identifier for the chart view.')
					.optional(),
			})
			.optional(),
		from: z
			.string()
			.describe(
				'Only annotations reaching this date (YYYY-MM-DD, UTC) or ISO timestamp.',
			)
			.optional(),
		to: z
			.string()
			.describe(
				'Only annotations starting by this date (YYYY-MM-DD, UTC) or ISO timestamp.',
			)
			.optional(),
		sources: z
			.array(z.enum(['databuddy', 'github_deployment', 'github_release']))
			.min(1)
			.describe(
				'Only these sources: databuddy for annotations people added, github_deployment and github_release for GitHub markers.',
			)
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Keep only the newest this many.')
			.optional(),
	}),
	z.array(
		z.looseObject({
			annotationType: z.string().optional(),
			chartContext: z
				.looseObject({
					dateRange: z
						.looseObject({
							start_date: z.string().optional(),
							end_date: z.string().optional(),
							granularity: z.string().optional(),
						})
						.optional(),
					filters: z
						.array(
							z.looseObject({
								field: z.string().optional(),
								operator: z.string().optional(),
								value: z.string().optional(),
							}),
						)
						.optional(),
					metrics: z.array(z.string()).optional(),
					tabId: z.string().optional(),
				})
				.optional(),
			chartType: z.string().optional(),
			color: z.string().optional(),
			createdAt: z.string().optional(),
			createdBy: z.string().nullable().optional(),
			deletedAt: z.string().nullable().optional(),
			id: z.string().optional(),
			isPublic: z.boolean().optional(),
			source: z.string().optional(),
			sourceUrl: z.string().nullable().optional(),
			tags: z.array(z.string()).nullable().optional(),
			text: z.string().optional(),
			updatedAt: z.string().optional(),
			websiteId: z.string().optional(),
			xEndValue: z.string().nullable().optional(),
			xValue: z.string().optional(),
			yValue: z.number().nullable().optional(),
		}),
	),
);
const annotationsUpdate = op(
	'POST',
	'/annotations/update',
	true,
	z.looseObject({
		id: z.string(),
		text: z.string().min(1).max(500).optional(),
		tags: z.array(z.string()).optional(),
		color: z.string().optional(),
		isPublic: z.boolean().optional(),
	}),
	z.looseObject({
		annotationType: z.string().optional(),
		chartContext: z
			.looseObject({
				dateRange: z
					.looseObject({
						start_date: z.string().optional(),
						end_date: z.string().optional(),
						granularity: z.string().optional(),
					})
					.optional(),
				filters: z
					.array(
						z.looseObject({
							field: z.string().optional(),
							operator: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				metrics: z.array(z.string()).optional(),
				tabId: z.string().optional(),
			})
			.optional(),
		chartType: z.string().optional(),
		color: z.string().optional(),
		createdAt: z.string().optional(),
		createdBy: z.string().nullable().optional(),
		deletedAt: z.string().nullable().optional(),
		id: z.string().optional(),
		isPublic: z.boolean().optional(),
		source: z.string().optional(),
		sourceUrl: z.string().nullable().optional(),
		tags: z.array(z.string()).nullable().optional(),
		text: z.string().optional(),
		updatedAt: z.string().optional(),
		websiteId: z.string().optional(),
		xEndValue: z.string().nullable().optional(),
		xValue: z.string().optional(),
		yValue: z.number().nullable().optional(),
	}),
);
const apiKeysRevokeSelf = op(
	'POST',
	'/apikeys/revokeSelf',
	false,
	z.object({}),
	z.looseObject({ success: z.boolean().optional() }),
);
const apiKeysSelf = op(
	'GET',
	'/apikeys/self',
	false,
	z.object({}),
	z.looseObject({
		id: z.string().optional(),
		name: z.string().optional(),
		prefix: z.string().optional(),
		start: z.string().optional(),
		type: z.string().optional(),
		enabled: z.boolean().optional(),
		status: z.string().optional(),
		scopes: z.array(z.string()).optional(),
		tags: z.array(z.string()).optional(),
		expiresAt: z.string().nullable().optional(),
		revokedAt: z.string().nullable().optional(),
		lastUsedAt: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		description: z.string().nullable().optional(),
		resources: z.record(z.string(), z.array(z.string())).optional(),
		ratelimit: z
			.looseObject({
				enabled: z.boolean().optional(),
				max: z.number().int().nullable().optional(),
				window: z.number().int().nullable().optional(),
			})
			.optional(),
		organizationId: z.string().optional(),
	}),
);
const apiKeysVerify = op(
	'POST',
	'/apikeys/verify',
	true,
	z.looseObject({
		secret: z.string().max(200).optional(),
		resource: z.string().optional(),
		requiredScopes: z
			.array(
				z.enum([
					'read:data',
					'read:logs',
					'track:events',
					'read:links',
					'write:links',
					'read:monitors',
					'write:monitors',
					'read:status_pages',
					'write:status_pages',
					'manage:websites',
					'delete:visitor_data',
					'read:flags',
					'manage:flags',
					'manage:config',
				]),
			)
			.optional(),
		mode: z.enum(['any', 'all']).optional(),
		trackUsage: z.boolean().optional(),
	}),
	z.union([
		z.looseObject({
			valid: z.boolean().optional(),
			keyId: z.string().optional(),
			ownerId: z.string().nullable().optional(),
			scopes: z.array(z.string()).optional(),
		}),
		z.looseObject({
			valid: z.boolean().optional(),
			error: z.string().optional(),
			errorCode: z.string().optional(),
			scopes: z.array(z.string()).optional(),
			matched: z.array(z.string()).optional(),
			missing: z.array(z.string()).optional(),
		}),
	]),
);
const autocompleteGet = op(
	'POST',
	'/autocomplete/get',
	true,
	z.looseObject({
		startDate: z.string().optional(),
		endDate: z.string().optional(),
		websiteId: z.string(),
	}),
	z.looseObject({
		customEvents: z.array(z.string()).optional(),
		browserEvents: z.array(z.string()).optional(),
		pagePaths: z.array(z.string()).optional(),
		browsers: z.array(z.string()).optional(),
		operatingSystems: z.array(z.string()).optional(),
		countries: z.array(z.string()).optional(),
		deviceTypes: z.array(z.string()).optional(),
		utmSources: z.array(z.string()).optional(),
		utmMediums: z.array(z.string()).optional(),
		utmCampaigns: z.array(z.string()).optional(),
	}),
);
const flagsCreate = op(
	'POST',
	'/flags/create',
	true,
	z.looseObject({
		websiteId: z.string().optional(),
		organizationId: z.string().optional(),
		key: z.string().min(1).max(100).regex(new RegExp('^[a-zA-Z0-9_-]+$')),
		name: z.string().min(1).max(100).optional(),
		description: z.string().max(1000).optional(),
		type: z.enum(['boolean', 'rollout', 'multivariant']),
		status: z.enum(['active', 'inactive', 'archived']),
		defaultValue: z.boolean(),
		rolloutPercentage: z.number().int().min(0).max(100),
		rolloutBy: z
			.union([
				z.enum(['user', 'organization', 'team']),
				z.string().regex(new RegExp('^group:[a-z0-9_]{1,64}$')),
			])
			.optional(),
		rules: z
			.array(
				z.looseObject({
					type: z
						.enum(['user_id', 'email', 'property'])
						.describe(
							'Identity attribute to match; property uses field as the attribute name.',
						),
					operator: z
						.enum([
							'equals',
							'contains',
							'starts_with',
							'ends_with',
							'in',
							'not_in',
							'exists',
							'not_exists',
						])
						.describe(
							'Comparison against the identity attribute; existence checks do not use comparison values.',
						),
					field: z
						.string()
						.max(512)
						.describe(
							'Property name supplied by the application when evaluating flags.',
						)
						.optional(),
					value: z
						.string()
						.max(512)
						.describe(
							'Single comparison value for non-membership rules when batch is false.',
						)
						.optional(),
					values: z
						.array(z.string().max(512))
						.max(5000)
						.describe('Comparison set for in or not_in when batch is false.')
						.optional(),
					enabled: z
						.boolean()
						.describe(
							'Result served to users this rule matches: true serves the flag on, false serves it off.',
						),
					batch: z
						.boolean()
						.describe(
							'Use batchValues as the comparison targets instead of value or values.',
						),
					batchValues: z
						.array(z.string().max(512))
						.max(5000)
						.describe('Comparison targets used when batch is true.')
						.optional(),
				}),
			)
			.max(100)
			.optional(),
		variants: z
			.array(
				z.looseObject({
					key: z
						.string()
						.min(1)
						.max(50)
						.describe('Stable variant identifier used in experiment results.'),
					value: z
						.json()
						.describe(
							'Application value served to users assigned this variant.',
						)
						.optional(),
					weight: z
						.number()
						.min(0)
						.max(100)
						.describe('Percentage allocation assigned to this variant.')
						.optional(),
					description: z
						.string()
						.describe(
							'Purpose of this variant for people managing the experiment.',
						)
						.optional(),
					type: z
						.enum(['string', 'number', 'json'])
						.describe('How the application value should be interpreted.'),
				}),
			)
			.max(100)
			.optional(),
		dependencies: z.array(z.string().min(1).max(100)).max(100).optional(),
		environment: z.string().max(100).nullable().optional(),
		targetGroupIds: z.array(z.string().max(100)).max(100).optional(),
		payload: z.record(z.string(), z.json()).optional(),
		persistAcrossAuth: z.boolean().optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		key: z.string().optional(),
		name: z.string().nullable().optional(),
		description: z.string().nullable().optional(),
		type: z.string().optional(),
		status: z.string().optional(),
		defaultValue: z.boolean().optional(),
		payload: z.record(z.string(), z.unknown()).nullable().optional(),
		rules: z.array(z.unknown()).nullable().optional(),
		persistAcrossAuth: z.boolean().optional(),
		rolloutPercentage: z.number().int().nullable().optional(),
		rolloutBy: z.string().nullable().optional(),
		bucketingVersion: z.number().int().optional(),
		websiteId: z.string().nullable().optional(),
		organizationId: z.string().nullable().optional(),
		userId: z.string().nullable().optional(),
		createdBy: z.string().nullable().optional(),
		variants: z
			.array(
				z.looseObject({
					key: z.string().optional(),
					value: z.unknown().optional(),
					weight: z.number().optional(),
					description: z.string().optional(),
					type: z.string().optional(),
				}),
			)
			.nullable()
			.optional(),
		dependencies: z.array(z.string()).nullable().optional(),
		targetGroupIds: z.array(z.string()).nullable().optional(),
		environment: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
		targetGroups: z
			.array(
				z.looseObject({
					id: z.string().optional(),
					name: z.string().optional(),
					description: z.string().nullable().optional(),
					color: z.string().optional(),
					rules: z.array(z.unknown()).optional(),
					websiteId: z.string().optional(),
					createdBy: z.string().nullable().optional(),
					createdAt: z.string().optional(),
					updatedAt: z.string().optional(),
					deletedAt: z.string().nullable().optional(),
				}),
			)
			.optional(),
	}),
);
const flagsDelete = op(
	'POST',
	'/flags/delete',
	true,
	z.looseObject({ id: z.string() }),
	z.looseObject({ success: z.boolean().optional() }),
);
const flagsExperimentResults = op(
	'POST',
	'/flags/experimentResults',
	true,
	z.looseObject({
		startDate: z.string().optional(),
		endDate: z.string().optional(),
		websiteId: z.string(),
		flagId: z.string(),
		goalId: z.string(),
		controlArm: z.string().min(1).optional(),
	}),
	z.looseObject({
		flagKey: z.string().optional(),
		flagType: z.string().optional(),
		minimumVisitorsPerArm: z.number().int().optional(),
		goal: z
			.looseObject({ id: z.string().optional(), name: z.string().optional() })
			.optional(),
		startDate: z.string().optional(),
		endDate: z.string().optional(),
		controlArm: z.string().nullable().optional(),
		assignmentChangedAt: z.string().nullable().optional(),
		randomized: z.boolean().optional(),
		mixedExposureVisitors: z.number().optional(),
		notRandomizedVisitors: z.number().optional(),
		arms: z
			.array(
				z.looseObject({
					arm: z.string().optional(),
					exposed: z.number().optional(),
					converted: z.number().optional(),
					conversionRate: z.number().optional(),
					isControl: z.boolean().optional(),
					comparison: z
						.looseObject({
							absoluteDifference: z.number().optional(),
							ciHigh: z.number().nullable().optional(),
							ciLow: z.number().nullable().optional(),
							pValue: z.number().nullable().optional(),
							adjustedPValue: z.number().nullable().optional(),
							relativeLift: z.number().nullable().optional(),
							significant: z.boolean().optional(),
							testMethod: z.string().optional(),
						})
						.nullable()
						.optional(),
				}),
			)
			.optional(),
	}),
);
const flagsGetById = op(
	'POST',
	'/flags/getById',
	true,
	z.looseObject({
		id: z.string(),
		websiteId: z.string().optional(),
		organizationId: z.string().optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		key: z.string().optional(),
		name: z.string().nullable().optional(),
		description: z.string().nullable().optional(),
		type: z.string().optional(),
		status: z.string().optional(),
		defaultValue: z.boolean().optional(),
		payload: z.record(z.string(), z.unknown()).nullable().optional(),
		rules: z.array(z.unknown()).nullable().optional(),
		persistAcrossAuth: z.boolean().optional(),
		rolloutPercentage: z.number().int().nullable().optional(),
		rolloutBy: z.string().nullable().optional(),
		bucketingVersion: z.number().int().optional(),
		websiteId: z.string().nullable().optional(),
		organizationId: z.string().nullable().optional(),
		userId: z.string().nullable().optional(),
		createdBy: z.string().nullable().optional(),
		variants: z
			.array(
				z.looseObject({
					key: z.string().optional(),
					value: z.unknown().optional(),
					weight: z.number().optional(),
					description: z.string().optional(),
					type: z.string().optional(),
				}),
			)
			.nullable()
			.optional(),
		dependencies: z.array(z.string()).nullable().optional(),
		targetGroupIds: z.array(z.string()).nullable().optional(),
		environment: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
		targetGroups: z
			.array(
				z.looseObject({
					id: z.string().optional(),
					name: z.string().optional(),
					description: z.string().nullable().optional(),
					color: z.string().optional(),
					rules: z.array(z.unknown()).optional(),
					websiteId: z.string().optional(),
					createdBy: z.string().nullable().optional(),
					createdAt: z.string().optional(),
					updatedAt: z.string().optional(),
					deletedAt: z.string().nullable().optional(),
				}),
			)
			.optional(),
	}),
);
const flagsGetByKey = op(
	'POST',
	'/flags/getByKey',
	true,
	z.looseObject({
		key: z.string(),
		websiteId: z.string().optional(),
		organizationId: z.string().optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		key: z.string().optional(),
		name: z.string().nullable().optional(),
		description: z.string().nullable().optional(),
		type: z.string().optional(),
		status: z.string().optional(),
		defaultValue: z.boolean().optional(),
		payload: z.record(z.string(), z.unknown()).nullable().optional(),
		rules: z.array(z.unknown()).nullable().optional(),
		persistAcrossAuth: z.boolean().optional(),
		rolloutPercentage: z.number().int().nullable().optional(),
		rolloutBy: z.string().nullable().optional(),
		bucketingVersion: z.number().int().optional(),
		websiteId: z.string().nullable().optional(),
		organizationId: z.string().nullable().optional(),
		userId: z.string().nullable().optional(),
		createdBy: z.string().nullable().optional(),
		variants: z
			.array(
				z.looseObject({
					key: z.string().optional(),
					value: z.unknown().optional(),
					weight: z.number().optional(),
					description: z.string().optional(),
					type: z.string().optional(),
				}),
			)
			.nullable()
			.optional(),
		dependencies: z.array(z.string()).nullable().optional(),
		targetGroupIds: z.array(z.string()).nullable().optional(),
		environment: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
		targetGroups: z
			.array(
				z.looseObject({
					id: z.string().optional(),
					name: z.string().optional(),
					description: z.string().nullable().optional(),
					color: z.string().optional(),
					rules: z.array(z.unknown()).optional(),
					websiteId: z.string().optional(),
					createdBy: z.string().nullable().optional(),
					createdAt: z.string().optional(),
					updatedAt: z.string().optional(),
					deletedAt: z.string().nullable().optional(),
				}),
			)
			.optional(),
	}),
);
const flagsList = op(
	'POST',
	'/flags/list',
	true,
	z.looseObject({
		websiteId: z.string().optional(),
		organizationId: z.string().optional(),
		status: z.enum(['active', 'inactive', 'archived']).optional(),
		limit: z.number().int().min(1).max(200).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	z.array(
		z.looseObject({
			id: z.string().optional(),
			key: z.string().optional(),
			name: z.string().nullable().optional(),
			description: z.string().nullable().optional(),
			type: z.string().optional(),
			status: z.string().optional(),
			defaultValue: z.boolean().optional(),
			payload: z.record(z.string(), z.unknown()).nullable().optional(),
			rules: z.array(z.unknown()).nullable().optional(),
			persistAcrossAuth: z.boolean().optional(),
			rolloutPercentage: z.number().int().nullable().optional(),
			rolloutBy: z.string().nullable().optional(),
			bucketingVersion: z.number().int().optional(),
			websiteId: z.string().nullable().optional(),
			organizationId: z.string().nullable().optional(),
			userId: z.string().nullable().optional(),
			createdBy: z.string().nullable().optional(),
			variants: z
				.array(
					z.looseObject({
						key: z.string().optional(),
						value: z.unknown().optional(),
						weight: z.number().optional(),
						description: z.string().optional(),
						type: z.string().optional(),
					}),
				)
				.nullable()
				.optional(),
			dependencies: z.array(z.string()).nullable().optional(),
			targetGroupIds: z.array(z.string()).nullable().optional(),
			environment: z.string().nullable().optional(),
			createdAt: z.string().optional(),
			updatedAt: z.string().optional(),
			deletedAt: z.string().nullable().optional(),
			targetGroups: z
				.array(
					z.looseObject({
						id: z.string().optional(),
						name: z.string().optional(),
						description: z.string().nullable().optional(),
						color: z.string().optional(),
						rules: z.array(z.unknown()).optional(),
						websiteId: z.string().optional(),
						createdBy: z.string().nullable().optional(),
						createdAt: z.string().optional(),
						updatedAt: z.string().optional(),
						deletedAt: z.string().nullable().optional(),
					}),
				)
				.optional(),
		}),
	),
);
const flagsListChanges = op(
	'POST',
	'/flags/listChanges',
	true,
	z.looseObject({
		id: z.string(),
		websiteId: z.string().optional(),
		organizationId: z.string().optional(),
	}),
	z.array(
		z.looseObject({
			id: z.string().optional(),
			changeType: z.string().optional(),
			createdAt: z.string().optional(),
			changedBy: z
				.looseObject({
					name: z.string().optional(),
					image: z.string().nullable().optional(),
				})
				.nullable()
				.optional(),
			before: z.unknown().optional(),
			after: z.unknown().optional(),
		}),
	),
);
const flagsStats = op(
	'POST',
	'/flags/stats',
	true,
	z.looseObject({
		websiteId: z.string(),
		days: z.number().int().min(1).max(90).optional(),
	}),
	z.array(
		z.looseObject({
			evaluatedUsers: z.number().optional(),
			evaluationCount: z.number().optional(),
			identifiedUsers: z.number().optional(),
			key: z.string().optional(),
			lastEvaluatedAt: z.string().nullable().optional(),
		}),
	),
);
const flagsUpdate = op(
	'POST',
	'/flags/update',
	true,
	z.looseObject({
		id: z.string(),
		expectedUpdatedAt: z.string().optional(),
		name: z.string().min(1).max(100).optional(),
		description: z.string().max(1000).nullable().optional(),
		type: z.enum(['boolean', 'rollout', 'multivariant']).optional(),
		status: z.enum(['active', 'inactive', 'archived']).optional(),
		defaultValue: z.boolean().optional(),
		rolloutPercentage: z.number().int().min(0).max(100).optional(),
		rolloutBy: z
			.union([
				z.enum(['user', 'organization', 'team']),
				z.string().regex(new RegExp('^group:[a-z0-9_]{1,64}$')),
			])
			.optional(),
		rules: z
			.array(
				z.looseObject({
					type: z
						.enum(['user_id', 'email', 'property'])
						.describe(
							'Identity attribute to match; property uses field as the attribute name.',
						),
					operator: z
						.enum([
							'equals',
							'contains',
							'starts_with',
							'ends_with',
							'in',
							'not_in',
							'exists',
							'not_exists',
						])
						.describe(
							'Comparison against the identity attribute; existence checks do not use comparison values.',
						),
					field: z
						.string()
						.max(512)
						.describe(
							'Property name supplied by the application when evaluating flags.',
						)
						.optional(),
					value: z
						.string()
						.max(512)
						.describe(
							'Single comparison value for non-membership rules when batch is false.',
						)
						.optional(),
					values: z
						.array(z.string().max(512))
						.max(5000)
						.describe('Comparison set for in or not_in when batch is false.')
						.optional(),
					enabled: z
						.boolean()
						.describe(
							'Result served to users this rule matches: true serves the flag on, false serves it off.',
						),
					batch: z
						.boolean()
						.describe(
							'Use batchValues as the comparison targets instead of value or values.',
						),
					batchValues: z
						.array(z.string().max(512))
						.max(5000)
						.describe('Comparison targets used when batch is true.')
						.optional(),
				}),
			)
			.max(100)
			.optional(),
		variants: z
			.array(
				z.looseObject({
					key: z
						.string()
						.min(1)
						.max(50)
						.describe('Stable variant identifier used in experiment results.'),
					value: z
						.json()
						.describe(
							'Application value served to users assigned this variant.',
						)
						.optional(),
					weight: z
						.number()
						.min(0)
						.max(100)
						.describe('Percentage allocation assigned to this variant.')
						.optional(),
					description: z
						.string()
						.describe(
							'Purpose of this variant for people managing the experiment.',
						)
						.optional(),
					type: z
						.enum(['string', 'number', 'json'])
						.describe('How the application value should be interpreted.'),
				}),
			)
			.max(100)
			.optional(),
		dependencies: z.array(z.string().min(1).max(100)).max(100).optional(),
		environment: z.string().max(100).nullable().optional(),
		targetGroupIds: z.array(z.string().max(100)).max(100).optional(),
		payload: z.record(z.string(), z.json()).optional(),
		persistAcrossAuth: z.boolean().optional(),
		bucketingVersion: z.literal(2).optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		key: z.string().optional(),
		name: z.string().nullable().optional(),
		description: z.string().nullable().optional(),
		type: z.string().optional(),
		status: z.string().optional(),
		defaultValue: z.boolean().optional(),
		payload: z.record(z.string(), z.unknown()).nullable().optional(),
		rules: z.array(z.unknown()).nullable().optional(),
		persistAcrossAuth: z.boolean().optional(),
		rolloutPercentage: z.number().int().nullable().optional(),
		rolloutBy: z.string().nullable().optional(),
		bucketingVersion: z.number().int().optional(),
		websiteId: z.string().nullable().optional(),
		organizationId: z.string().nullable().optional(),
		userId: z.string().nullable().optional(),
		createdBy: z.string().nullable().optional(),
		variants: z
			.array(
				z.looseObject({
					key: z.string().optional(),
					value: z.unknown().optional(),
					weight: z.number().optional(),
					description: z.string().optional(),
					type: z.string().optional(),
				}),
			)
			.nullable()
			.optional(),
		dependencies: z.array(z.string()).nullable().optional(),
		targetGroupIds: z.array(z.string()).nullable().optional(),
		environment: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
		targetGroups: z
			.array(
				z.looseObject({
					id: z.string().optional(),
					name: z.string().optional(),
					description: z.string().nullable().optional(),
					color: z.string().optional(),
					rules: z.array(z.unknown()).optional(),
					websiteId: z.string().optional(),
					createdBy: z.string().nullable().optional(),
					createdAt: z.string().optional(),
					updatedAt: z.string().optional(),
					deletedAt: z.string().nullable().optional(),
				}),
			)
			.optional(),
	}),
);
const funnelsBulkAnalytics = op(
	'POST',
	'/funnels/bulkAnalytics',
	true,
	z.looseObject({
		startDate: z.string().optional(),
		endDate: z.string().optional(),
		filters: z
			.array(
				z.looseObject({
					field: z
						.string()
						.describe(
							'Visitor dimension or properties.<key> on the conversion event.',
						),
					operator: z
						.enum([
							'contains',
							'ends_with',
							'equals',
							'in',
							'not_contains',
							'not_equals',
							'not_in',
							'starts_with',
							'is_set',
							'is_not_set',
							'gt',
							'gte',
							'lt',
							'lte',
						])
						.describe('How to compare the selected field with value.'),
					value: z
						.union([z.string(), z.array(z.string())])
						.describe(
							'Comparison text, or a list for membership matching; numeric comparisons use number text.',
						),
				}),
			)
			.optional(),
		funnelIds: z.array(z.string()).min(1).max(100),
		websiteId: z.string(),
	}),
	z.record(
		z.string(),
		z.union([
			z.looseObject({
				ok: z.boolean().optional(),
				data: z
					.looseObject({
						overall_conversion_rate: z.number().optional(),
						total_users_entered: z.number().optional(),
						total_users_completed: z.number().optional(),
						avg_completion_time: z.number().optional(),
						avg_completion_time_formatted: z.string().optional(),
						biggest_dropoff_step: z.number().optional(),
						biggest_dropoff_rate: z.number().optional(),
						duration_available: z.boolean().optional(),
						steps_analytics: z
							.array(
								z.looseObject({
									step_number: z.number().optional(),
									step_name: z.string().optional(),
									users: z.number().optional(),
									total_users: z.number().optional(),
									conversion_rate: z.number().optional(),
									dropoffs: z.number().optional(),
									dropoff_rate: z.number().optional(),
									avg_time_to_complete: z.number().optional(),
									error_context_available: z.boolean().optional(),
									error_count: z.number().optional(),
									error_rate: z.number().optional(),
									top_errors: z
										.array(
											z.looseObject({
												message: z.string().optional(),
												error_type: z.string().optional(),
												count: z.number().optional(),
											}),
										)
										.optional(),
								}),
							)
							.optional(),
						time_series: z
							.array(
								z.looseObject({
									date: z.string().optional(),
									users: z.number().optional(),
									conversions: z.number().optional(),
									conversion_rate: z.number().optional(),
									dropoffs: z.number().optional(),
									avg_time: z.number().optional(),
								}),
							)
							.optional(),
						error_insights: z
							.looseObject({
								available: z.boolean().optional(),
								total_errors: z.number().optional(),
								sessions_with_errors: z.number().optional(),
								dropoffs_with_errors: z.number().optional(),
								error_correlation_rate: z.number().optional(),
							})
							.optional(),
						trait_basis: z.string().optional(),
						trait_freshness: z.string().optional(),
						trait_identity: z.string().optional(),
						trait_snapshot: z.string().optional(),
						segments: z
							.array(
								z.looseObject({
									segment_kind: z.string().optional(),
									segment_value: z.string().optional(),
									segment_label: z.string().optional(),
									analytics: z
										.looseObject({
											overall_conversion_rate: z.number().optional(),
											total_users_entered: z.number().optional(),
											total_users_completed: z.number().optional(),
											avg_completion_time: z.number().optional(),
											avg_completion_time_formatted: z.string().optional(),
											biggest_dropoff_step: z.number().optional(),
											biggest_dropoff_rate: z.number().optional(),
											duration_available: z.boolean().optional(),
											steps_analytics: z
												.array(
													z.looseObject({
														step_number: z.number().optional(),
														step_name: z.string().optional(),
														users: z.number().optional(),
														total_users: z.number().optional(),
														conversion_rate: z.number().optional(),
														dropoffs: z.number().optional(),
														dropoff_rate: z.number().optional(),
														avg_time_to_complete: z.number().optional(),
														error_context_available: z.boolean().optional(),
														error_count: z.number().optional(),
														error_rate: z.number().optional(),
														top_errors: z
															.array(
																z.looseObject({
																	message: z.unknown().optional(),
																	error_type: z.unknown().optional(),
																	count: z.unknown().optional(),
																}),
															)
															.optional(),
													}),
												)
												.optional(),
											time_series: z
												.array(
													z.looseObject({
														date: z.string().optional(),
														users: z.number().optional(),
														conversions: z.number().optional(),
														conversion_rate: z.number().optional(),
														dropoffs: z.number().optional(),
														avg_time: z.number().optional(),
													}),
												)
												.optional(),
											error_insights: z
												.looseObject({
													available: z.boolean().optional(),
													total_errors: z.number().optional(),
													sessions_with_errors: z.number().optional(),
													dropoffs_with_errors: z.number().optional(),
													error_correlation_rate: z.number().optional(),
												})
												.optional(),
										})
										.optional(),
								}),
							)
							.optional(),
					})
					.optional(),
			}),
			z.looseObject({
				ok: z.boolean().optional(),
				error: z.string().optional(),
			}),
		]),
	),
);
const funnelsCreate = op(
	'POST',
	'/funnels/create',
	true,
	z.looseObject({
		websiteId: z.string(),
		name: z.string().min(1).max(100),
		description: z.string().optional(),
		steps: z
			.array(
				z.looseObject({
					type: z
						.enum(['PAGE_VIEW', 'EVENT', 'CUSTOM'])
						.describe(
							'Whether this step matches a page view or a named event.',
						),
					target: z
						.string()
						.min(1)
						.describe(
							'Page path for PAGE_VIEW, with * wildcards, or event name for EVENT and CUSTOM.',
						),
					name: z
						.string()
						.min(1)
						.describe('Display label identifying this step in funnel reports.'),
					filters: z
						.array(
							z.looseObject({
								field: z
									.string()
									.describe(
										'Visitor dimension or properties.<key> on the conversion event.',
									),
								operator: z
									.enum([
										'contains',
										'ends_with',
										'equals',
										'in',
										'not_contains',
										'not_equals',
										'not_in',
										'starts_with',
										'is_set',
										'is_not_set',
										'gt',
										'gte',
										'lt',
										'lte',
									])
									.describe('How to compare the selected field with value.'),
								value: z
									.union([z.string(), z.array(z.string()).min(1)])
									.describe(
										'Comparison text, or a list for membership matching; numeric comparisons use number text.',
									),
							}),
						)
						.min(1)
						.max(10)
						.describe("Predicates on properties of this step's matching event.")
						.optional(),
					conditions: z.record(z.string(), z.json()).optional(),
					websiteId: z
						.string()
						.min(1)
						.describe(
							"Website this step happens on, from the same organization. Omit for the funnel's own website.",
						)
						.optional(),
				}),
			)
			.min(2)
			.max(10),
		filters: z
			.array(
				z.looseObject({
					field: z
						.string()
						.describe(
							'Visitor dimension or properties.<key> on the conversion event.',
						),
					operator: z
						.enum([
							'contains',
							'ends_with',
							'equals',
							'in',
							'not_contains',
							'not_equals',
							'not_in',
							'starts_with',
							'is_set',
							'is_not_set',
							'gt',
							'gte',
							'lt',
							'lte',
						])
						.describe('How to compare the selected field with value.'),
					value: z
						.union([z.string(), z.array(z.string()).min(1)])
						.describe(
							'Comparison text, or a list for membership matching; numeric comparisons use number text.',
						),
				}),
			)
			.optional(),
		ignoreHistoricData: z.boolean().optional(),
		conversionWindowHours: z
			.number()
			.int()
			.min(1)
			.max(720)
			.describe(
				'Hours a visitor has to finish the funnel after the first step, 1-720. Defaults to 24.',
			)
			.optional(),
		recommendationId: z.string().min(1).optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		websiteId: z.string().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		steps: z
			.array(
				z.looseObject({
					type: z.string().optional(),
					target: z.string().optional(),
					name: z.string().optional(),
					filters: z
						.array(
							z.looseObject({
								field: z.string().optional(),
								operator: z.string().optional(),
								value: z.union([z.string(), z.array(z.string())]).optional(),
							}),
						)
						.optional(),
					conditions: z.record(z.string(), z.unknown()).optional(),
					websiteId: z.string().optional(),
				}),
			)
			.optional(),
		filters: z
			.array(
				z.looseObject({
					field: z.string().optional(),
					operator: z.string().optional(),
					value: z.union([z.string(), z.array(z.string())]).optional(),
				}),
			)
			.nullable()
			.optional(),
		ignoreHistoricData: z.boolean().optional(),
		conversionWindowHours: z.number().int().optional(),
		isActive: z.boolean().optional(),
		createdBy: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
	}),
);
const funnelsDelete = op(
	'POST',
	'/funnels/delete',
	true,
	z.looseObject({ id: z.string() }),
	z.looseObject({ success: z.boolean().optional() }),
);
const funnelsGetAnalytics = op(
	'POST',
	'/funnels/getAnalytics',
	true,
	z.looseObject({
		startDate: z.string().optional(),
		endDate: z.string().optional(),
		organizationWebsiteIds: z.never().optional(),
		organizationId: z.never().optional(),
		cohort: z
			.looseObject({
				filters: z
					.array(
						z.looseObject({
							field: z.union([
								z.string().regex(new RegExp('^trait:.*')),
								z.enum([
									'browser_name',
									'device_type',
									'os_name',
									'country',
									'utm_source',
									'utm_medium',
									'utm_campaign',
								]),
							]),
							operator: z.enum(['equals', 'not_equals', 'in', 'not_in']),
							value: z.union([z.string(), z.array(z.string()).min(1).max(100)]),
						}),
					)
					.min(1)
					.max(25),
			})
			.describe(
				'Read-only cohort. Funnel filters select first-step visitors; subsequent ordered steps may have different context. Goal filters select page-view visitors and matching completions. Saved filters are ANDed. trait:<key> uses current resolved-user traits with equals/not_equals/in/not_in; requires authenticated website read. Use the referrer breakdown tool to compare source groups. These are visitors, not attempts.',
			)
			.optional(),
		breakdown: z
			.looseObject({
				key: z
					.string()
					.describe(
						'Current profile trait key; email/name/username cannot be used.',
					),
				n: z
					.number()
					.int()
					.min(1)
					.max(20)
					.describe(
						'Top 1-20 values ranked by distinct entrants; missing and Other are additional buckets.',
					)
					.optional(),
			})
			.describe(
				'Break down conversions by one current identified-user trait: {key,n}. Private website read required; caches bypassed.',
			)
			.optional(),
		filters: z
			.array(
				z.looseObject({
					field: z
						.string()
						.describe(
							'Visitor dimension or properties.<key> on the conversion event.',
						),
					operator: z
						.enum([
							'contains',
							'ends_with',
							'equals',
							'in',
							'not_contains',
							'not_equals',
							'not_in',
							'starts_with',
							'is_set',
							'is_not_set',
							'gt',
							'gte',
							'lt',
							'lte',
						])
						.describe('How to compare the selected field with value.'),
					value: z
						.union([z.string(), z.array(z.string())])
						.describe(
							'Comparison text, or a list for membership matching; numeric comparisons use number text.',
						),
				}),
			)
			.optional(),
		funnelId: z.string(),
		websiteId: z.string(),
		singleWebsite: z
			.boolean()
			.describe(
				'true answers a funnel with a step on another website as not found. For callers whose saved results are read with access to this website alone.',
			)
			.optional(),
	}),
	z.looseObject({
		overall_conversion_rate: z.number().optional(),
		total_users_entered: z.number().optional(),
		total_users_completed: z.number().optional(),
		avg_completion_time: z.number().optional(),
		avg_completion_time_formatted: z.string().optional(),
		biggest_dropoff_step: z.number().optional(),
		biggest_dropoff_rate: z.number().optional(),
		duration_available: z.boolean().optional(),
		steps_analytics: z
			.array(
				z.looseObject({
					step_number: z.number().optional(),
					step_name: z.string().optional(),
					users: z.number().optional(),
					total_users: z.number().optional(),
					conversion_rate: z.number().optional(),
					dropoffs: z.number().optional(),
					dropoff_rate: z.number().optional(),
					avg_time_to_complete: z.number().optional(),
					error_context_available: z.boolean().optional(),
					error_count: z.number().optional(),
					error_rate: z.number().optional(),
					top_errors: z
						.array(
							z.looseObject({
								message: z.string().optional(),
								error_type: z.string().optional(),
								count: z.number().optional(),
							}),
						)
						.optional(),
				}),
			)
			.optional(),
		time_series: z
			.array(
				z.looseObject({
					date: z.string().optional(),
					users: z.number().optional(),
					conversions: z.number().optional(),
					conversion_rate: z.number().optional(),
					dropoffs: z.number().optional(),
					avg_time: z.number().optional(),
				}),
			)
			.optional(),
		error_insights: z
			.looseObject({
				available: z.boolean().optional(),
				total_errors: z.number().optional(),
				sessions_with_errors: z.number().optional(),
				dropoffs_with_errors: z.number().optional(),
				error_correlation_rate: z.number().optional(),
			})
			.optional(),
		trait_basis: z.string().optional(),
		trait_freshness: z.string().optional(),
		trait_identity: z.string().optional(),
		trait_snapshot: z.string().optional(),
		segments: z
			.array(
				z.looseObject({
					segment_kind: z.string().optional(),
					segment_value: z.string().optional(),
					segment_label: z.string().optional(),
					analytics: z
						.looseObject({
							overall_conversion_rate: z.number().optional(),
							total_users_entered: z.number().optional(),
							total_users_completed: z.number().optional(),
							avg_completion_time: z.number().optional(),
							avg_completion_time_formatted: z.string().optional(),
							biggest_dropoff_step: z.number().optional(),
							biggest_dropoff_rate: z.number().optional(),
							duration_available: z.boolean().optional(),
							steps_analytics: z
								.array(
									z.looseObject({
										step_number: z.number().optional(),
										step_name: z.string().optional(),
										users: z.number().optional(),
										total_users: z.number().optional(),
										conversion_rate: z.number().optional(),
										dropoffs: z.number().optional(),
										dropoff_rate: z.number().optional(),
										avg_time_to_complete: z.number().optional(),
										error_context_available: z.boolean().optional(),
										error_count: z.number().optional(),
										error_rate: z.number().optional(),
										top_errors: z
											.array(
												z.looseObject({
													message: z.string().optional(),
													error_type: z.string().optional(),
													count: z.number().optional(),
												}),
											)
											.optional(),
									}),
								)
								.optional(),
							time_series: z
								.array(
									z.looseObject({
										date: z.string().optional(),
										users: z.number().optional(),
										conversions: z.number().optional(),
										conversion_rate: z.number().optional(),
										dropoffs: z.number().optional(),
										avg_time: z.number().optional(),
									}),
								)
								.optional(),
							error_insights: z
								.looseObject({
									available: z.boolean().optional(),
									total_errors: z.number().optional(),
									sessions_with_errors: z.number().optional(),
									dropoffs_with_errors: z.number().optional(),
									error_correlation_rate: z.number().optional(),
								})
								.optional(),
						})
						.optional(),
				}),
			)
			.optional(),
		measurement: z
			.looseObject({
				websiteId: z.string().optional(),
				definitionId: z.string().optional(),
				startDate: z.string().optional(),
				endDate: z.string().optional(),
				definition: z
					.union([
						z.looseObject({
							type: z.string().optional(),
							target: z.string().optional(),
							filters: z
								.array(
									z.looseObject({
										field: z.string().optional(),
										operator: z.string().optional(),
										value: z
											.union([z.string(), z.array(z.string())])
											.optional(),
									}),
								)
								.optional(),
							breakdown: z
								.looseObject({
									key: z.string().optional(),
									n: z.number().int().optional(),
								})
								.optional(),
						}),
						z.looseObject({
							steps: z
								.array(
									z.looseObject({
										type: z.string().optional(),
										target: z.string().optional(),
										filters: z
											.array(
												z.looseObject({
													field: z.string().optional(),
													operator: z.string().optional(),
													value: z
														.union([z.string(), z.array(z.string())])
														.optional(),
												}),
											)
											.optional(),
										websiteId: z.string().optional(),
										name: z.string().optional(),
										conditions: z.record(z.string(), z.unknown()).optional(),
									}),
								)
								.optional(),
							filters: z
								.array(
									z.looseObject({
										field: z.string().optional(),
										operator: z.string().optional(),
										value: z
											.union([z.string(), z.array(z.string())])
											.optional(),
									}),
								)
								.optional(),
							breakdown: z
								.looseObject({
									key: z.string().optional(),
									n: z.number().int().optional(),
								})
								.optional(),
							conversionWindowHours: z.number().int().optional(),
						}),
					])
					.optional(),
			})
			.optional(),
		savedDefinition: z
			.union([
				z.looseObject({
					type: z.string().optional(),
					target: z.string().optional(),
					filters: z
						.array(
							z.looseObject({
								field: z.string().optional(),
								operator: z.string().optional(),
								value: z.union([z.string(), z.array(z.string())]).optional(),
							}),
						)
						.optional(),
					breakdown: z
						.looseObject({
							key: z.string().optional(),
							n: z.number().int().optional(),
						})
						.optional(),
				}),
				z.looseObject({
					steps: z
						.array(
							z.looseObject({
								type: z.string().optional(),
								target: z.string().optional(),
								filters: z
									.array(
										z.looseObject({
											field: z.string().optional(),
											operator: z.string().optional(),
											value: z
												.union([z.string(), z.array(z.string())])
												.optional(),
										}),
									)
									.optional(),
								websiteId: z.string().optional(),
								name: z.string().optional(),
								conditions: z.record(z.string(), z.unknown()).optional(),
							}),
						)
						.optional(),
					filters: z
						.array(
							z.looseObject({
								field: z.string().optional(),
								operator: z.string().optional(),
								value: z.union([z.string(), z.array(z.string())]).optional(),
							}),
						)
						.optional(),
					breakdown: z
						.looseObject({
							key: z.string().optional(),
							n: z.number().int().optional(),
						})
						.optional(),
					conversionWindowHours: z.number().int().optional(),
				}),
			])
			.optional(),
		cohort: z
			.looseObject({
				filters: z
					.array(
						z.looseObject({
							field: z.string().optional(),
							operator: z.string().optional(),
							value: z.union([z.string(), z.array(z.string())]).optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
);
const funnelsGetAnalyticsByLink = op(
	'POST',
	'/funnels/getAnalyticsByLink',
	true,
	z.looseObject({
		startDate: z.string().optional(),
		endDate: z.string().optional(),
		organizationWebsiteIds: z.never().optional(),
		organizationId: z.never().optional(),
		cohort: z.never().optional(),
		breakdown: z.never().optional(),
		filters: z.never().optional(),
		funnelId: z.string(),
		websiteId: z.string(),
		singleWebsite: z
			.boolean()
			.describe(
				'true answers a funnel with a step on another website as not found. For callers whose saved results are read with access to this website alone.',
			)
			.optional(),
		linkId: z.string(),
	}),
	z.looseObject({
		overall_conversion_rate: z.number().optional(),
		total_users_entered: z.number().optional(),
		total_users_completed: z.number().optional(),
		avg_completion_time: z.number().optional(),
		avg_completion_time_formatted: z.string().optional(),
		biggest_dropoff_step: z.number().optional(),
		biggest_dropoff_rate: z.number().optional(),
		duration_available: z.boolean().optional(),
		steps_analytics: z
			.array(
				z.looseObject({
					step_number: z.number().optional(),
					step_name: z.string().optional(),
					users: z.number().optional(),
					total_users: z.number().optional(),
					conversion_rate: z.number().optional(),
					dropoffs: z.number().optional(),
					dropoff_rate: z.number().optional(),
					avg_time_to_complete: z.number().optional(),
					error_context_available: z.boolean().optional(),
					error_count: z.number().optional(),
					error_rate: z.number().optional(),
					top_errors: z
						.array(
							z.looseObject({
								message: z.string().optional(),
								error_type: z.string().optional(),
								count: z.number().optional(),
							}),
						)
						.optional(),
				}),
			)
			.optional(),
		time_series: z
			.array(
				z.looseObject({
					date: z.string().optional(),
					users: z.number().optional(),
					conversions: z.number().optional(),
					conversion_rate: z.number().optional(),
					dropoffs: z.number().optional(),
					avg_time: z.number().optional(),
				}),
			)
			.optional(),
		error_insights: z
			.looseObject({
				available: z.boolean().optional(),
				total_errors: z.number().optional(),
				sessions_with_errors: z.number().optional(),
				dropoffs_with_errors: z.number().optional(),
				error_correlation_rate: z.number().optional(),
			})
			.optional(),
		trait_basis: z.string().optional(),
		trait_freshness: z.string().optional(),
		trait_identity: z.string().optional(),
		trait_snapshot: z.string().optional(),
		segments: z
			.array(
				z.looseObject({
					segment_kind: z.string().optional(),
					segment_value: z.string().optional(),
					segment_label: z.string().optional(),
					analytics: z
						.looseObject({
							overall_conversion_rate: z.number().optional(),
							total_users_entered: z.number().optional(),
							total_users_completed: z.number().optional(),
							avg_completion_time: z.number().optional(),
							avg_completion_time_formatted: z.string().optional(),
							biggest_dropoff_step: z.number().optional(),
							biggest_dropoff_rate: z.number().optional(),
							duration_available: z.boolean().optional(),
							steps_analytics: z
								.array(
									z.looseObject({
										step_number: z.number().optional(),
										step_name: z.string().optional(),
										users: z.number().optional(),
										total_users: z.number().optional(),
										conversion_rate: z.number().optional(),
										dropoffs: z.number().optional(),
										dropoff_rate: z.number().optional(),
										avg_time_to_complete: z.number().optional(),
										error_context_available: z.boolean().optional(),
										error_count: z.number().optional(),
										error_rate: z.number().optional(),
										top_errors: z
											.array(
												z.looseObject({
													message: z.string().optional(),
													error_type: z.string().optional(),
													count: z.number().optional(),
												}),
											)
											.optional(),
									}),
								)
								.optional(),
							time_series: z
								.array(
									z.looseObject({
										date: z.string().optional(),
										users: z.number().optional(),
										conversions: z.number().optional(),
										conversion_rate: z.number().optional(),
										dropoffs: z.number().optional(),
										avg_time: z.number().optional(),
									}),
								)
								.optional(),
							error_insights: z
								.looseObject({
									available: z.boolean().optional(),
									total_errors: z.number().optional(),
									sessions_with_errors: z.number().optional(),
									dropoffs_with_errors: z.number().optional(),
									error_correlation_rate: z.number().optional(),
								})
								.optional(),
						})
						.optional(),
				}),
			)
			.optional(),
	}),
);
const funnelsGetAnalyticsByReferrer = op(
	'POST',
	'/funnels/getAnalyticsByReferrer',
	true,
	z.looseObject({
		startDate: z.string().optional(),
		endDate: z.string().optional(),
		organizationWebsiteIds: z.never().optional(),
		organizationId: z.never().optional(),
		cohort: z
			.looseObject({
				filters: z
					.array(
						z.looseObject({
							field: z.union([
								z.string().regex(new RegExp('^trait:.*')),
								z.enum([
									'browser_name',
									'device_type',
									'os_name',
									'country',
									'utm_source',
									'utm_medium',
									'utm_campaign',
								]),
							]),
							operator: z.enum(['equals', 'not_equals', 'in', 'not_in']),
							value: z.union([z.string(), z.array(z.string()).min(1).max(100)]),
						}),
					)
					.min(1)
					.max(25),
			})
			.describe(
				'Read-only cohort. Funnel filters select first-step visitors; subsequent ordered steps may have different context. Goal filters select page-view visitors and matching completions. Saved filters are ANDed. trait:<key> uses current resolved-user traits with equals/not_equals/in/not_in; requires authenticated website read. Use the referrer breakdown tool to compare source groups. These are visitors, not attempts.',
			)
			.optional(),
		breakdown: z.never().optional(),
		filters: z
			.array(
				z.looseObject({
					field: z
						.string()
						.describe(
							'Visitor dimension or properties.<key> on the conversion event.',
						),
					operator: z
						.enum([
							'contains',
							'ends_with',
							'equals',
							'in',
							'not_contains',
							'not_equals',
							'not_in',
							'starts_with',
							'is_set',
							'is_not_set',
							'gt',
							'gte',
							'lt',
							'lte',
						])
						.describe('How to compare the selected field with value.'),
					value: z
						.union([z.string(), z.array(z.string())])
						.describe(
							'Comparison text, or a list for membership matching; numeric comparisons use number text.',
						),
				}),
			)
			.optional(),
		funnelId: z.string(),
		websiteId: z.string(),
		singleWebsite: z
			.boolean()
			.describe(
				'true answers a funnel with a step on another website as not found. For callers whose saved results are read with access to this website alone.',
			)
			.optional(),
	}),
	z.looseObject({
		referrer_analytics: z
			.array(
				z.looseObject({
					referrer: z.string().optional(),
					referrer_parsed: z
						.looseObject({
							name: z.string().optional(),
							type: z.string().optional(),
							domain: z.string().optional(),
						})
						.optional(),
					total_users: z.number().optional(),
					completed_users: z.number().optional(),
					conversion_rate: z.number().optional(),
				}),
			)
			.optional(),
		trait_basis: z.string().optional(),
		trait_freshness: z.string().optional(),
		trait_identity: z.string().optional(),
		trait_snapshot: z.string().optional(),
		measurement: z
			.looseObject({
				websiteId: z.string().optional(),
				definitionId: z.string().optional(),
				startDate: z.string().optional(),
				endDate: z.string().optional(),
				definition: z
					.union([
						z.looseObject({
							type: z.string().optional(),
							target: z.string().optional(),
							filters: z
								.array(
									z.looseObject({
										field: z.string().optional(),
										operator: z.string().optional(),
										value: z
											.union([z.string(), z.array(z.string())])
											.optional(),
									}),
								)
								.optional(),
							breakdown: z
								.looseObject({
									key: z.string().optional(),
									n: z.number().int().optional(),
								})
								.optional(),
						}),
						z.looseObject({
							steps: z
								.array(
									z.looseObject({
										type: z.string().optional(),
										target: z.string().optional(),
										filters: z
											.array(
												z.looseObject({
													field: z.string().optional(),
													operator: z.string().optional(),
													value: z
														.union([z.string(), z.array(z.string())])
														.optional(),
												}),
											)
											.optional(),
										websiteId: z.string().optional(),
										name: z.string().optional(),
										conditions: z.record(z.string(), z.unknown()).optional(),
									}),
								)
								.optional(),
							filters: z
								.array(
									z.looseObject({
										field: z.string().optional(),
										operator: z.string().optional(),
										value: z
											.union([z.string(), z.array(z.string())])
											.optional(),
									}),
								)
								.optional(),
							breakdown: z
								.looseObject({
									key: z.string().optional(),
									n: z.number().int().optional(),
								})
								.optional(),
							conversionWindowHours: z.number().int().optional(),
						}),
					])
					.optional(),
			})
			.optional(),
		savedDefinition: z
			.union([
				z.looseObject({
					type: z.string().optional(),
					target: z.string().optional(),
					filters: z
						.array(
							z.looseObject({
								field: z.string().optional(),
								operator: z.string().optional(),
								value: z.union([z.string(), z.array(z.string())]).optional(),
							}),
						)
						.optional(),
					breakdown: z
						.looseObject({
							key: z.string().optional(),
							n: z.number().int().optional(),
						})
						.optional(),
				}),
				z.looseObject({
					steps: z
						.array(
							z.looseObject({
								type: z.string().optional(),
								target: z.string().optional(),
								filters: z
									.array(
										z.looseObject({
											field: z.string().optional(),
											operator: z.string().optional(),
											value: z
												.union([z.string(), z.array(z.string())])
												.optional(),
										}),
									)
									.optional(),
								websiteId: z.string().optional(),
								name: z.string().optional(),
								conditions: z.record(z.string(), z.unknown()).optional(),
							}),
						)
						.optional(),
					filters: z
						.array(
							z.looseObject({
								field: z.string().optional(),
								operator: z.string().optional(),
								value: z.union([z.string(), z.array(z.string())]).optional(),
							}),
						)
						.optional(),
					breakdown: z
						.looseObject({
							key: z.string().optional(),
							n: z.number().int().optional(),
						})
						.optional(),
					conversionWindowHours: z.number().int().optional(),
				}),
			])
			.optional(),
		cohort: z
			.looseObject({
				filters: z
					.array(
						z.looseObject({
							field: z.string().optional(),
							operator: z.string().optional(),
							value: z.union([z.string(), z.array(z.string())]).optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
);
const funnelsGetById = op(
	'POST',
	'/funnels/getById',
	true,
	z.looseObject({ id: z.string() }),
	z.looseObject({
		id: z.string().optional(),
		websiteId: z.string().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		steps: z
			.array(
				z.looseObject({
					type: z.string().optional(),
					target: z.string().optional(),
					name: z.string().optional(),
					filters: z
						.array(
							z.looseObject({
								field: z.string().optional(),
								operator: z.string().optional(),
								value: z.union([z.string(), z.array(z.string())]).optional(),
							}),
						)
						.optional(),
					conditions: z.record(z.string(), z.unknown()).optional(),
					websiteId: z.string().optional(),
				}),
			)
			.optional(),
		filters: z
			.array(
				z.looseObject({
					field: z.string().optional(),
					operator: z.string().optional(),
					value: z.union([z.string(), z.array(z.string())]).optional(),
				}),
			)
			.nullable()
			.optional(),
		ignoreHistoricData: z.boolean().optional(),
		conversionWindowHours: z.number().int().optional(),
		isActive: z.boolean().optional(),
		createdBy: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
	}),
);
const funnelsList = op(
	'POST',
	'/funnels/list',
	true,
	z.looseObject({ websiteId: z.string() }),
	z.array(
		z.looseObject({
			id: z.string().optional(),
			name: z.string().optional(),
			description: z.string().nullable().optional(),
			steps: z
				.array(
					z.looseObject({
						type: z.string().optional(),
						target: z.string().optional(),
						name: z.string().optional(),
						filters: z
							.array(
								z.looseObject({
									field: z.string().optional(),
									operator: z.string().optional(),
									value: z.union([z.string(), z.array(z.string())]).optional(),
								}),
							)
							.optional(),
						conditions: z.record(z.string(), z.unknown()).optional(),
						websiteId: z.string().optional(),
					}),
				)
				.optional(),
			filters: z
				.array(
					z.looseObject({
						field: z.string().optional(),
						operator: z.string().optional(),
						value: z.union([z.string(), z.array(z.string())]).optional(),
					}),
				)
				.nullable()
				.optional(),
			ignoreHistoricData: z.boolean().optional(),
			conversionWindowHours: z.number().int().optional(),
			isActive: z.boolean().optional(),
			createdAt: z.string().optional(),
			updatedAt: z.string().optional(),
		}),
	),
);
const funnelsUpdate = op(
	'POST',
	'/funnels/update',
	true,
	z.looseObject({
		id: z.string(),
		name: z.string().min(1).max(100).optional(),
		description: z.string().optional(),
		steps: z
			.array(
				z.looseObject({
					type: z
						.enum(['PAGE_VIEW', 'EVENT', 'CUSTOM'])
						.describe(
							'Whether this step matches a page view or a named event.',
						),
					target: z
						.string()
						.min(1)
						.describe(
							'Page path for PAGE_VIEW, with * wildcards, or event name for EVENT and CUSTOM.',
						),
					name: z
						.string()
						.min(1)
						.describe('Display label identifying this step in funnel reports.'),
					filters: z
						.array(
							z.looseObject({
								field: z
									.string()
									.describe(
										'Visitor dimension or properties.<key> on the conversion event.',
									),
								operator: z
									.enum([
										'contains',
										'ends_with',
										'equals',
										'in',
										'not_contains',
										'not_equals',
										'not_in',
										'starts_with',
										'is_set',
										'is_not_set',
										'gt',
										'gte',
										'lt',
										'lte',
									])
									.describe('How to compare the selected field with value.'),
								value: z
									.union([z.string(), z.array(z.string()).min(1)])
									.describe(
										'Comparison text, or a list for membership matching; numeric comparisons use number text.',
									),
							}),
						)
						.min(1)
						.max(10)
						.describe("Predicates on properties of this step's matching event.")
						.optional(),
					conditions: z.record(z.string(), z.json()).optional(),
					websiteId: z
						.string()
						.min(1)
						.describe(
							"Website this step happens on, from the same organization. Omit for the funnel's own website.",
						)
						.optional(),
				}),
			)
			.min(2)
			.max(10)
			.optional(),
		filters: z
			.array(
				z.looseObject({
					field: z
						.string()
						.describe(
							'Visitor dimension or properties.<key> on the conversion event.',
						),
					operator: z
						.enum([
							'contains',
							'ends_with',
							'equals',
							'in',
							'not_contains',
							'not_equals',
							'not_in',
							'starts_with',
							'is_set',
							'is_not_set',
							'gt',
							'gte',
							'lt',
							'lte',
						])
						.describe('How to compare the selected field with value.'),
					value: z
						.union([z.string(), z.array(z.string()).min(1)])
						.describe(
							'Comparison text, or a list for membership matching; numeric comparisons use number text.',
						),
				}),
			)
			.optional(),
		ignoreHistoricData: z.boolean().optional(),
		conversionWindowHours: z
			.number()
			.int()
			.min(1)
			.max(720)
			.describe(
				'Hours a visitor has to finish the funnel after the first step, 1-720. Defaults to 24.',
			)
			.optional(),
		isActive: z.boolean().optional(),
		recommendationId: z.string().min(1).optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		websiteId: z.string().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		steps: z
			.array(
				z.looseObject({
					type: z.string().optional(),
					target: z.string().optional(),
					name: z.string().optional(),
					filters: z
						.array(
							z.looseObject({
								field: z.string().optional(),
								operator: z.string().optional(),
								value: z.union([z.string(), z.array(z.string())]).optional(),
							}),
						)
						.optional(),
					conditions: z.record(z.string(), z.unknown()).optional(),
					websiteId: z.string().optional(),
				}),
			)
			.optional(),
		filters: z
			.array(
				z.looseObject({
					field: z.string().optional(),
					operator: z.string().optional(),
					value: z.union([z.string(), z.array(z.string())]).optional(),
				}),
			)
			.nullable()
			.optional(),
		ignoreHistoricData: z.boolean().optional(),
		conversionWindowHours: z.number().int().optional(),
		isActive: z.boolean().optional(),
		createdBy: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
	}),
);
const goalsBulkAnalytics = op(
	'POST',
	'/goals/bulkAnalytics',
	true,
	z.looseObject({
		startDate: z.string().optional(),
		endDate: z.string().optional(),
		organizationWebsiteIds: z.never().optional(),
		organizationId: z.never().optional(),
		cohort: z
			.looseObject({
				filters: z
					.array(
						z.looseObject({
							field: z.union([
								z.string().regex(new RegExp('^trait:.*')),
								z.enum([
									'browser_name',
									'device_type',
									'os_name',
									'country',
									'utm_source',
									'utm_medium',
									'utm_campaign',
								]),
							]),
							operator: z.enum(['equals', 'not_equals', 'in', 'not_in']),
							value: z.union([z.string(), z.array(z.string()).min(1).max(100)]),
						}),
					)
					.min(1)
					.max(25),
			})
			.describe(
				'Read-only cohort. Funnel filters select first-step visitors; subsequent ordered steps may have different context. Goal filters select page-view visitors and matching completions. Saved filters are ANDed. trait:<key> uses current resolved-user traits with equals/not_equals/in/not_in; requires authenticated website read. Use the referrer breakdown tool to compare source groups. These are visitors, not attempts.',
			)
			.optional(),
		breakdown: z
			.looseObject({
				key: z
					.string()
					.describe(
						'Current profile trait key; email/name/username cannot be used.',
					),
				n: z
					.number()
					.int()
					.min(1)
					.max(20)
					.describe(
						'Top 1-20 values ranked by distinct entrants; missing and Other are additional buckets.',
					)
					.optional(),
			})
			.describe(
				'Break down conversions by one current identified-user trait: {key,n}. Private website read required; caches bypassed.',
			)
			.optional(),
		filters: z
			.array(
				z.looseObject({
					field: z
						.string()
						.describe(
							'Visitor dimension or properties.<key> on the conversion event.',
						),
					operator: z
						.enum([
							'contains',
							'ends_with',
							'equals',
							'in',
							'not_contains',
							'not_equals',
							'not_in',
							'starts_with',
							'is_set',
							'is_not_set',
							'gt',
							'gte',
							'lt',
							'lte',
						])
						.describe('How to compare the selected field with value.'),
					value: z
						.union([z.string(), z.array(z.string())])
						.describe(
							'Comparison text, or a list for membership matching; numeric comparisons use number text.',
						),
				}),
			)
			.optional(),
		goalIds: z.array(z.string()).min(1).max(100),
		websiteId: z.string(),
	}),
	z.record(
		z.string(),
		z.union([
			z.looseObject({
				ok: z.boolean().optional(),
				data: z
					.looseObject({
						overall_conversion_rate: z.number().optional(),
						total_users_entered: z.number().optional(),
						total_users_completed: z.number().optional(),
						avg_completion_time: z.number().optional(),
						avg_completion_time_formatted: z.string().optional(),
						biggest_dropoff_step: z.number().optional(),
						biggest_dropoff_rate: z.number().optional(),
						duration_available: z.boolean().optional(),
						steps_analytics: z
							.array(
								z.looseObject({
									step_number: z.number().optional(),
									step_name: z.string().optional(),
									users: z.number().optional(),
									total_users: z.number().optional(),
									conversion_rate: z.number().optional(),
									dropoffs: z.number().optional(),
									dropoff_rate: z.number().optional(),
									avg_time_to_complete: z.number().optional(),
									error_context_available: z.boolean().optional(),
									error_count: z.number().optional(),
									error_rate: z.number().optional(),
									top_errors: z
										.array(
											z.looseObject({
												message: z.string().optional(),
												error_type: z.string().optional(),
												count: z.number().optional(),
											}),
										)
										.optional(),
								}),
							)
							.optional(),
						time_series: z
							.array(
								z.looseObject({
									date: z.string().optional(),
									users: z.number().optional(),
									conversions: z.number().optional(),
									conversion_rate: z.number().optional(),
									dropoffs: z.number().optional(),
									avg_time: z.number().optional(),
								}),
							)
							.optional(),
						error_insights: z
							.looseObject({
								available: z.boolean().optional(),
								total_errors: z.number().optional(),
								sessions_with_errors: z.number().optional(),
								dropoffs_with_errors: z.number().optional(),
								error_correlation_rate: z.number().optional(),
							})
							.optional(),
						trait_basis: z.string().optional(),
						trait_freshness: z.string().optional(),
						trait_identity: z.string().optional(),
						trait_snapshot: z.string().optional(),
						segments: z
							.array(
								z.looseObject({
									segment_kind: z.string().optional(),
									segment_value: z.string().optional(),
									segment_label: z.string().optional(),
									analytics: z
										.looseObject({
											overall_conversion_rate: z.number().optional(),
											total_users_entered: z.number().optional(),
											total_users_completed: z.number().optional(),
											avg_completion_time: z.number().optional(),
											avg_completion_time_formatted: z.string().optional(),
											biggest_dropoff_step: z.number().optional(),
											biggest_dropoff_rate: z.number().optional(),
											duration_available: z.boolean().optional(),
											steps_analytics: z
												.array(
													z.looseObject({
														step_number: z.number().optional(),
														step_name: z.string().optional(),
														users: z.number().optional(),
														total_users: z.number().optional(),
														conversion_rate: z.number().optional(),
														dropoffs: z.number().optional(),
														dropoff_rate: z.number().optional(),
														avg_time_to_complete: z.number().optional(),
														error_context_available: z.boolean().optional(),
														error_count: z.number().optional(),
														error_rate: z.number().optional(),
														top_errors: z
															.array(
																z.looseObject({
																	message: z.unknown().optional(),
																	error_type: z.unknown().optional(),
																	count: z.unknown().optional(),
																}),
															)
															.optional(),
													}),
												)
												.optional(),
											time_series: z
												.array(
													z.looseObject({
														date: z.string().optional(),
														users: z.number().optional(),
														conversions: z.number().optional(),
														conversion_rate: z.number().optional(),
														dropoffs: z.number().optional(),
														avg_time: z.number().optional(),
													}),
												)
												.optional(),
											error_insights: z
												.looseObject({
													available: z.boolean().optional(),
													total_errors: z.number().optional(),
													sessions_with_errors: z.number().optional(),
													dropoffs_with_errors: z.number().optional(),
													error_correlation_rate: z.number().optional(),
												})
												.optional(),
										})
										.optional(),
								}),
							)
							.optional(),
						measurement: z
							.looseObject({
								websiteId: z.string().optional(),
								definitionId: z.string().optional(),
								startDate: z.string().optional(),
								endDate: z.string().optional(),
								definition: z
									.union([
										z.looseObject({
											type: z.string().optional(),
											target: z.string().optional(),
											filters: z
												.array(
													z.looseObject({
														field: z.string().optional(),
														operator: z.string().optional(),
														value: z
															.union([
																z.string(),
																z.array(z.unknown().nullable()),
															])
															.optional(),
													}),
												)
												.optional(),
											breakdown: z
												.looseObject({
													key: z.string().optional(),
													n: z.number().int().optional(),
												})
												.optional(),
										}),
										z.looseObject({
											steps: z
												.array(
													z.looseObject({
														type: z.string().optional(),
														target: z.string().optional(),
														filters: z
															.array(
																z.looseObject({
																	field: z.unknown().optional(),
																	operator: z.unknown().optional(),
																	value: z.unknown().optional(),
																}),
															)
															.optional(),
														websiteId: z.string().optional(),
														name: z.string().optional(),
														conditions: z
															.record(z.string(), z.unknown())
															.optional(),
													}),
												)
												.optional(),
											filters: z
												.array(
													z.looseObject({
														field: z.string().optional(),
														operator: z.string().optional(),
														value: z
															.union([
																z.string(),
																z.array(z.unknown().nullable()),
															])
															.optional(),
													}),
												)
												.optional(),
											breakdown: z
												.looseObject({
													key: z.string().optional(),
													n: z.number().int().optional(),
												})
												.optional(),
											conversionWindowHours: z.number().int().optional(),
										}),
									])
									.optional(),
							})
							.optional(),
					})
					.optional(),
			}),
			z.looseObject({
				ok: z.boolean().optional(),
				error: z.string().optional(),
			}),
		]),
	),
);
const goalsCreate = op(
	'POST',
	'/goals/create',
	true,
	z.looseObject({
		websiteId: z.string(),
		type: z.enum(['PAGE_VIEW', 'EVENT', 'CUSTOM']),
		target: z.string().min(1),
		name: z.string().min(1).max(100),
		description: z.string().nullable().optional(),
		filters: z
			.array(
				z.looseObject({
					field: z
						.string()
						.describe(
							'Visitor dimension or properties.<key> on the conversion event.',
						),
					operator: z
						.enum([
							'contains',
							'ends_with',
							'equals',
							'in',
							'not_contains',
							'not_equals',
							'not_in',
							'starts_with',
							'is_set',
							'is_not_set',
							'gt',
							'gte',
							'lt',
							'lte',
						])
						.describe('How to compare the selected field with value.'),
					value: z
						.union([z.string(), z.array(z.string()).min(1)])
						.describe(
							'Comparison text, or a list for membership matching; numeric comparisons use number text.',
						),
				}),
			)
			.optional(),
		ignoreHistoricData: z.boolean().optional(),
		recommendationId: z.string().min(1).optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		websiteId: z.string().optional(),
		type: z.string().optional(),
		target: z.string().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		filters: z
			.array(
				z.looseObject({
					field: z.string().optional(),
					operator: z.string().optional(),
					value: z.union([z.string(), z.array(z.string())]).optional(),
				}),
			)
			.nullable()
			.optional(),
		ignoreHistoricData: z.boolean().optional(),
		isActive: z.boolean().optional(),
		createdBy: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
	}),
);
const goalsDelete = op(
	'POST',
	'/goals/delete',
	true,
	z.looseObject({ id: z.string() }),
	z.looseObject({ success: z.boolean().optional() }),
);
const goalsGetAnalytics = op(
	'POST',
	'/goals/getAnalytics',
	true,
	z.looseObject({
		startDate: z.string().optional(),
		endDate: z.string().optional(),
		organizationWebsiteIds: z.never().optional(),
		organizationId: z.never().optional(),
		cohort: z
			.looseObject({
				filters: z
					.array(
						z.looseObject({
							field: z.union([
								z.string().regex(new RegExp('^trait:.*')),
								z.enum([
									'browser_name',
									'device_type',
									'os_name',
									'country',
									'utm_source',
									'utm_medium',
									'utm_campaign',
								]),
							]),
							operator: z.enum(['equals', 'not_equals', 'in', 'not_in']),
							value: z.union([z.string(), z.array(z.string()).min(1).max(100)]),
						}),
					)
					.min(1)
					.max(25),
			})
			.describe(
				'Read-only cohort. Funnel filters select first-step visitors; subsequent ordered steps may have different context. Goal filters select page-view visitors and matching completions. Saved filters are ANDed. trait:<key> uses current resolved-user traits with equals/not_equals/in/not_in; requires authenticated website read. Use the referrer breakdown tool to compare source groups. These are visitors, not attempts.',
			)
			.optional(),
		breakdown: z
			.looseObject({
				key: z
					.string()
					.describe(
						'Current profile trait key; email/name/username cannot be used.',
					),
				n: z
					.number()
					.int()
					.min(1)
					.max(20)
					.describe(
						'Top 1-20 values ranked by distinct entrants; missing and Other are additional buckets.',
					)
					.optional(),
			})
			.describe(
				'Break down conversions by one current identified-user trait: {key,n}. Private website read required; caches bypassed.',
			)
			.optional(),
		filters: z
			.array(
				z.looseObject({
					field: z
						.string()
						.describe(
							'Visitor dimension or properties.<key> on the conversion event.',
						),
					operator: z
						.enum([
							'contains',
							'ends_with',
							'equals',
							'in',
							'not_contains',
							'not_equals',
							'not_in',
							'starts_with',
							'is_set',
							'is_not_set',
							'gt',
							'gte',
							'lt',
							'lte',
						])
						.describe('How to compare the selected field with value.'),
					value: z
						.union([z.string(), z.array(z.string())])
						.describe(
							'Comparison text, or a list for membership matching; numeric comparisons use number text.',
						),
				}),
			)
			.optional(),
		goalId: z.string(),
		websiteId: z.string(),
	}),
	z.looseObject({
		overall_conversion_rate: z.number().optional(),
		total_users_entered: z.number().optional(),
		total_users_completed: z.number().optional(),
		avg_completion_time: z.number().optional(),
		avg_completion_time_formatted: z.string().optional(),
		biggest_dropoff_step: z.number().optional(),
		biggest_dropoff_rate: z.number().optional(),
		duration_available: z.boolean().optional(),
		steps_analytics: z
			.array(
				z.looseObject({
					step_number: z.number().optional(),
					step_name: z.string().optional(),
					users: z.number().optional(),
					total_users: z.number().optional(),
					conversion_rate: z.number().optional(),
					dropoffs: z.number().optional(),
					dropoff_rate: z.number().optional(),
					avg_time_to_complete: z.number().optional(),
					error_context_available: z.boolean().optional(),
					error_count: z.number().optional(),
					error_rate: z.number().optional(),
					top_errors: z
						.array(
							z.looseObject({
								message: z.string().optional(),
								error_type: z.string().optional(),
								count: z.number().optional(),
							}),
						)
						.optional(),
				}),
			)
			.optional(),
		time_series: z
			.array(
				z.looseObject({
					date: z.string().optional(),
					users: z.number().optional(),
					conversions: z.number().optional(),
					conversion_rate: z.number().optional(),
					dropoffs: z.number().optional(),
					avg_time: z.number().optional(),
				}),
			)
			.optional(),
		error_insights: z
			.looseObject({
				available: z.boolean().optional(),
				total_errors: z.number().optional(),
				sessions_with_errors: z.number().optional(),
				dropoffs_with_errors: z.number().optional(),
				error_correlation_rate: z.number().optional(),
			})
			.optional(),
		trait_basis: z.string().optional(),
		trait_freshness: z.string().optional(),
		trait_identity: z.string().optional(),
		trait_snapshot: z.string().optional(),
		segments: z
			.array(
				z.looseObject({
					segment_kind: z.string().optional(),
					segment_value: z.string().optional(),
					segment_label: z.string().optional(),
					analytics: z
						.looseObject({
							overall_conversion_rate: z.number().optional(),
							total_users_entered: z.number().optional(),
							total_users_completed: z.number().optional(),
							avg_completion_time: z.number().optional(),
							avg_completion_time_formatted: z.string().optional(),
							biggest_dropoff_step: z.number().optional(),
							biggest_dropoff_rate: z.number().optional(),
							duration_available: z.boolean().optional(),
							steps_analytics: z
								.array(
									z.looseObject({
										step_number: z.number().optional(),
										step_name: z.string().optional(),
										users: z.number().optional(),
										total_users: z.number().optional(),
										conversion_rate: z.number().optional(),
										dropoffs: z.number().optional(),
										dropoff_rate: z.number().optional(),
										avg_time_to_complete: z.number().optional(),
										error_context_available: z.boolean().optional(),
										error_count: z.number().optional(),
										error_rate: z.number().optional(),
										top_errors: z
											.array(
												z.looseObject({
													message: z.string().optional(),
													error_type: z.string().optional(),
													count: z.number().optional(),
												}),
											)
											.optional(),
									}),
								)
								.optional(),
							time_series: z
								.array(
									z.looseObject({
										date: z.string().optional(),
										users: z.number().optional(),
										conversions: z.number().optional(),
										conversion_rate: z.number().optional(),
										dropoffs: z.number().optional(),
										avg_time: z.number().optional(),
									}),
								)
								.optional(),
							error_insights: z
								.looseObject({
									available: z.boolean().optional(),
									total_errors: z.number().optional(),
									sessions_with_errors: z.number().optional(),
									dropoffs_with_errors: z.number().optional(),
									error_correlation_rate: z.number().optional(),
								})
								.optional(),
						})
						.optional(),
				}),
			)
			.optional(),
		measurement: z
			.looseObject({
				websiteId: z.string().optional(),
				definitionId: z.string().optional(),
				startDate: z.string().optional(),
				endDate: z.string().optional(),
				definition: z
					.union([
						z.looseObject({
							type: z.string().optional(),
							target: z.string().optional(),
							filters: z
								.array(
									z.looseObject({
										field: z.string().optional(),
										operator: z.string().optional(),
										value: z
											.union([z.string(), z.array(z.string())])
											.optional(),
									}),
								)
								.optional(),
							breakdown: z
								.looseObject({
									key: z.string().optional(),
									n: z.number().int().optional(),
								})
								.optional(),
						}),
						z.looseObject({
							steps: z
								.array(
									z.looseObject({
										type: z.string().optional(),
										target: z.string().optional(),
										filters: z
											.array(
												z.looseObject({
													field: z.string().optional(),
													operator: z.string().optional(),
													value: z
														.union([z.string(), z.array(z.string())])
														.optional(),
												}),
											)
											.optional(),
										websiteId: z.string().optional(),
										name: z.string().optional(),
										conditions: z.record(z.string(), z.unknown()).optional(),
									}),
								)
								.optional(),
							filters: z
								.array(
									z.looseObject({
										field: z.string().optional(),
										operator: z.string().optional(),
										value: z
											.union([z.string(), z.array(z.string())])
											.optional(),
									}),
								)
								.optional(),
							breakdown: z
								.looseObject({
									key: z.string().optional(),
									n: z.number().int().optional(),
								})
								.optional(),
							conversionWindowHours: z.number().int().optional(),
						}),
					])
					.optional(),
			})
			.optional(),
		savedDefinition: z
			.union([
				z.looseObject({
					type: z.string().optional(),
					target: z.string().optional(),
					filters: z
						.array(
							z.looseObject({
								field: z.string().optional(),
								operator: z.string().optional(),
								value: z.union([z.string(), z.array(z.string())]).optional(),
							}),
						)
						.optional(),
					breakdown: z
						.looseObject({
							key: z.string().optional(),
							n: z.number().int().optional(),
						})
						.optional(),
				}),
				z.looseObject({
					steps: z
						.array(
							z.looseObject({
								type: z.string().optional(),
								target: z.string().optional(),
								filters: z
									.array(
										z.looseObject({
											field: z.string().optional(),
											operator: z.string().optional(),
											value: z
												.union([z.string(), z.array(z.string())])
												.optional(),
										}),
									)
									.optional(),
								websiteId: z.string().optional(),
								name: z.string().optional(),
								conditions: z.record(z.string(), z.unknown()).optional(),
							}),
						)
						.optional(),
					filters: z
						.array(
							z.looseObject({
								field: z.string().optional(),
								operator: z.string().optional(),
								value: z.union([z.string(), z.array(z.string())]).optional(),
							}),
						)
						.optional(),
					breakdown: z
						.looseObject({
							key: z.string().optional(),
							n: z.number().int().optional(),
						})
						.optional(),
					conversionWindowHours: z.number().int().optional(),
				}),
			])
			.optional(),
		cohort: z
			.looseObject({
				filters: z
					.array(
						z.looseObject({
							field: z.string().optional(),
							operator: z.string().optional(),
							value: z.union([z.string(), z.array(z.string())]).optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
);
const goalsGetById = op(
	'POST',
	'/goals/getById',
	true,
	z.looseObject({ id: z.string() }),
	z.looseObject({
		id: z.string().optional(),
		websiteId: z.string().optional(),
		type: z.string().optional(),
		target: z.string().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		filters: z
			.array(
				z.looseObject({
					field: z.string().optional(),
					operator: z.string().optional(),
					value: z.union([z.string(), z.array(z.string())]).optional(),
				}),
			)
			.nullable()
			.optional(),
		ignoreHistoricData: z.boolean().optional(),
		isActive: z.boolean().optional(),
		createdBy: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
	}),
);
const goalsList = op(
	'POST',
	'/goals/list',
	true,
	z.looseObject({ websiteId: z.string() }),
	z.array(
		z.looseObject({
			id: z.string().optional(),
			websiteId: z.string().optional(),
			type: z.string().optional(),
			target: z.string().optional(),
			name: z.string().optional(),
			description: z.string().nullable().optional(),
			filters: z
				.array(
					z.looseObject({
						field: z.string().optional(),
						operator: z.string().optional(),
						value: z.union([z.string(), z.array(z.string())]).optional(),
					}),
				)
				.nullable()
				.optional(),
			ignoreHistoricData: z.boolean().optional(),
			isActive: z.boolean().optional(),
			createdBy: z.string().nullable().optional(),
			createdAt: z.string().optional(),
			updatedAt: z.string().optional(),
			deletedAt: z.string().nullable().optional(),
		}),
	),
);
const goalsUpdate = op(
	'POST',
	'/goals/update',
	true,
	z.looseObject({
		id: z.string(),
		type: z.enum(['PAGE_VIEW', 'EVENT', 'CUSTOM']).optional(),
		target: z.string().min(1).optional(),
		name: z.string().min(1).max(100).optional(),
		description: z.string().nullable().optional(),
		filters: z
			.array(
				z.looseObject({
					field: z
						.string()
						.describe(
							'Visitor dimension or properties.<key> on the conversion event.',
						),
					operator: z
						.enum([
							'contains',
							'ends_with',
							'equals',
							'in',
							'not_contains',
							'not_equals',
							'not_in',
							'starts_with',
							'is_set',
							'is_not_set',
							'gt',
							'gte',
							'lt',
							'lte',
						])
						.describe('How to compare the selected field with value.'),
					value: z
						.union([z.string(), z.array(z.string()).min(1)])
						.describe(
							'Comparison text, or a list for membership matching; numeric comparisons use number text.',
						),
				}),
			)
			.optional(),
		ignoreHistoricData: z.boolean().optional(),
		isActive: z.boolean().optional(),
		recommendationId: z.string().min(1).optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		websiteId: z.string().optional(),
		type: z.string().optional(),
		target: z.string().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		filters: z
			.array(
				z.looseObject({
					field: z.string().optional(),
					operator: z.string().optional(),
					value: z.union([z.string(), z.array(z.string())]).optional(),
				}),
			)
			.nullable()
			.optional(),
		ignoreHistoricData: z.boolean().optional(),
		isActive: z.boolean().optional(),
		createdBy: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
	}),
);
const linkFoldersCreate = op(
	'POST',
	'/link-folders/create',
	true,
	z.looseObject({
		organizationId: z.string().optional(),
		name: z.string().min(1).max(80),
		slug: z
			.string()
			.min(1)
			.max(64)
			.regex(new RegExp('^[a-z0-9_-]+$'))
			.optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		organizationId: z.string().optional(),
		createdBy: z.string().nullable().optional(),
		name: z.string().optional(),
		slug: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
	}),
);
const linkFoldersDelete = op(
	'POST',
	'/link-folders/delete',
	true,
	z.looseObject({ id: z.string() }),
	z.looseObject({ success: z.boolean().optional() }),
);
const linkFoldersList = op(
	'POST',
	'/link-folders/list',
	true,
	z.looseObject({ organizationId: z.string().optional() }),
	z.array(
		z.looseObject({
			id: z.string().optional(),
			organizationId: z.string().optional(),
			createdBy: z.string().nullable().optional(),
			name: z.string().optional(),
			slug: z.string().optional(),
			deletedAt: z.string().nullable().optional(),
			createdAt: z.string().optional(),
			updatedAt: z.string().optional(),
			linkCount: z.number().int().optional(),
		}),
	),
);
const linkFoldersUpdate = op(
	'POST',
	'/link-folders/update',
	true,
	z.looseObject({
		id: z.string(),
		name: z.string().min(1).max(80).optional(),
		slug: z
			.string()
			.min(1)
			.max(64)
			.regex(new RegExp('^[a-z0-9_-]+$'))
			.optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		organizationId: z.string().optional(),
		createdBy: z.string().nullable().optional(),
		name: z.string().optional(),
		slug: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
	}),
);
const linksClickCounts = op(
	'POST',
	'/links/clickCounts',
	true,
	z.looseObject({
		organizationId: z.string().optional(),
		ids: z.array(z.string().min(1)).min(1).max(100),
	}),
	z.array(
		z.looseObject({
			id: z.string().optional(),
			total: z.number().int().optional(),
			recent: z.number().int().optional(),
		}),
	),
);
const linksConversions = op(
	'POST',
	'/links/conversions',
	true,
	z.looseObject({
		startDate: z.string(),
		endDate: z.string(),
		timezone: z.string().min(1).max(64).optional(),
		id: z.string(),
	}),
	z.union([
		z.looseObject({ status: z.string().optional() }),
		z.looseObject({
			status: z.string().optional(),
			host: z.string().optional(),
		}),
		z.looseObject({
			status: z.string().optional(),
			website: z
				.looseObject({
					id: z.string().optional(),
					name: z.string().nullable().optional(),
					domain: z.string().optional(),
				})
				.optional(),
			arrival: z
				.looseObject({
					utm_source: z.string().optional(),
					utm_medium: z.string().optional(),
					utm_campaign: z.string().optional(),
					utm_content: z.string().optional(),
					utm_term: z.string().optional(),
				})
				.optional(),
			sameUtms: z
				.array(
					z.looseObject({
						id: z.string().optional(),
						name: z.string().optional(),
					}),
				)
				.optional(),
			visitors: z.number().optional(),
			moreVisitors: z.boolean().optional(),
			goals: z
				.array(
					z.looseObject({
						id: z.string().optional(),
						name: z.string().optional(),
						visitors: z.number().optional(),
					}),
				)
				.optional(),
			funnels: z
				.array(
					z.looseObject({
						id: z.string().optional(),
						name: z.string().optional(),
						steps: z
							.array(
								z.looseObject({
									name: z.string().optional(),
									visitors: z.number().optional(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			definitions: z
				.looseObject({
					goals: z.number().optional(),
					funnels: z.number().optional(),
				})
				.optional(),
			unread: z.number().optional(),
		}),
	]),
);
const linksCreate = op(
	'POST',
	'/links/create',
	true,
	z.looseObject({
		organizationId: z.string().optional(),
		name: z.string().min(1).max(255),
		targetUrl: z.string(),
		slug: z
			.string()
			.min(3)
			.max(50)
			.regex(new RegExp('^[A-Za-z0-9_-]+$'))
			.optional(),
		folderId: z.string().nullable().optional(),
		expiresAt: z.string().nullable().optional(),
		expiredRedirectUrl: z.string().nullable().optional(),
		ogTitle: z.string().max(200).nullable().optional(),
		ogDescription: z.string().max(500).nullable().optional(),
		ogImageUrl: z.string().nullable().optional(),
		ogVideoUrl: z.string().nullable().optional(),
		iosUrl: z.string().nullable().optional(),
		androidUrl: z.string().nullable().optional(),
		externalId: z.string().max(255).nullable().optional(),
		sourceType: z.string().max(64).nullable().optional(),
		sourceId: z.string().max(255).nullable().optional(),
		sourceOwnerId: z.string().max(255).nullable().optional(),
		targetDomain: z.string().max(255).nullable().optional(),
		deepLinkApp: z
			.enum([
				'instagram',
				'tiktok',
				'youtube',
				'x',
				'spotify',
				'linkedin',
				'facebook',
				'whatsapp',
				'telegram',
			])
			.nullable()
			.optional(),
		folder: z
			.looseObject({
				name: z.string().min(1).max(80),
				slug: z
					.string()
					.min(1)
					.max(64)
					.regex(new RegExp('^[a-z0-9_-]+$'))
					.optional(),
			})
			.optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		organizationId: z.string().optional(),
		createdBy: z.string().nullable().optional(),
		folderId: z.string().nullable().optional(),
		slug: z.string().optional(),
		name: z.string().optional(),
		targetUrl: z.string().optional(),
		targetDomain: z.string().nullable().optional(),
		sourceType: z.string().nullable().optional(),
		sourceId: z.string().nullable().optional(),
		sourceOwnerId: z.string().nullable().optional(),
		expiresAt: z.string().nullable().optional(),
		expiredRedirectUrl: z.string().nullable().optional(),
		ogTitle: z.string().nullable().optional(),
		ogDescription: z.string().nullable().optional(),
		ogImageUrl: z.string().nullable().optional(),
		ogVideoUrl: z.string().nullable().optional(),
		iosUrl: z.string().nullable().optional(),
		androidUrl: z.string().nullable().optional(),
		externalId: z.string().nullable().optional(),
		deepLinkApp: z.string().nullable().optional(),
		deletedAt: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
	}),
);
const linksDelete = op(
	'POST',
	'/links/delete',
	true,
	z.looseObject({ id: z.string() }),
	z.looseObject({ success: z.boolean().optional() }),
);
const linksGet = op(
	'POST',
	'/links/get',
	true,
	z.looseObject({ id: z.string() }),
	z.looseObject({
		id: z.string().optional(),
		organizationId: z.string().optional(),
		createdBy: z.string().nullable().optional(),
		folderId: z.string().nullable().optional(),
		slug: z.string().optional(),
		name: z.string().optional(),
		targetUrl: z.string().optional(),
		targetDomain: z.string().nullable().optional(),
		sourceType: z.string().nullable().optional(),
		sourceId: z.string().nullable().optional(),
		sourceOwnerId: z.string().nullable().optional(),
		expiresAt: z.string().nullable().optional(),
		expiredRedirectUrl: z.string().nullable().optional(),
		ogTitle: z.string().nullable().optional(),
		ogDescription: z.string().nullable().optional(),
		ogImageUrl: z.string().nullable().optional(),
		ogVideoUrl: z.string().nullable().optional(),
		iosUrl: z.string().nullable().optional(),
		androidUrl: z.string().nullable().optional(),
		externalId: z.string().nullable().optional(),
		deepLinkApp: z.string().nullable().optional(),
		deletedAt: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
	}),
);
const linksList = op(
	'POST',
	'/links/list',
	true,
	z.looseObject({
		organizationId: z.string().optional(),
		externalId: z.string().optional(),
		folderId: z.string().nullable().optional(),
		sourceType: z.string().max(64).optional(),
		sourceId: z.string().max(255).optional(),
		sourceOwnerId: z.string().max(255).optional(),
		targetDomain: z.string().max(255).optional(),
	}),
	z.array(
		z.looseObject({
			id: z.string().optional(),
			organizationId: z.string().optional(),
			createdBy: z.string().nullable().optional(),
			folderId: z.string().nullable().optional(),
			slug: z.string().optional(),
			name: z.string().optional(),
			targetUrl: z.string().optional(),
			targetDomain: z.string().nullable().optional(),
			sourceType: z.string().nullable().optional(),
			sourceId: z.string().nullable().optional(),
			sourceOwnerId: z.string().nullable().optional(),
			expiresAt: z.string().nullable().optional(),
			expiredRedirectUrl: z.string().nullable().optional(),
			ogTitle: z.string().nullable().optional(),
			ogDescription: z.string().nullable().optional(),
			ogImageUrl: z.string().nullable().optional(),
			ogVideoUrl: z.string().nullable().optional(),
			iosUrl: z.string().nullable().optional(),
			androidUrl: z.string().nullable().optional(),
			externalId: z.string().nullable().optional(),
			deepLinkApp: z.string().nullable().optional(),
			deletedAt: z.string().nullable().optional(),
			createdAt: z.string().optional(),
			updatedAt: z.string().optional(),
		}),
	),
);
const linksPaginated = op(
	'POST',
	'/links/paginated',
	true,
	z.looseObject({
		organizationId: z.string().optional(),
		externalId: z.string().optional(),
		folderId: z.string().nullable().optional(),
		sourceType: z.string().max(64).optional(),
		sourceId: z.string().max(255).optional(),
		sourceOwnerId: z.string().max(255).optional(),
		targetDomain: z.string().max(255).optional(),
		includeTotal: z.boolean().optional(),
		limit: z.number().int().min(1).max(100).optional(),
		offset: z.number().int().min(0).optional(),
		search: z.string().min(1).max(255).optional(),
		sort: z.enum(['newest', 'oldest', 'name-asc', 'name-desc']).optional(),
		type: z.enum(['all', 'short', 'deep']).optional(),
	}),
	z.looseObject({
		items: z
			.array(
				z.looseObject({
					id: z.string().optional(),
					organizationId: z.string().optional(),
					createdBy: z.string().nullable().optional(),
					folderId: z.string().nullable().optional(),
					slug: z.string().optional(),
					name: z.string().optional(),
					targetUrl: z.string().optional(),
					targetDomain: z.string().nullable().optional(),
					sourceType: z.string().nullable().optional(),
					sourceId: z.string().nullable().optional(),
					sourceOwnerId: z.string().nullable().optional(),
					expiresAt: z.string().nullable().optional(),
					expiredRedirectUrl: z.string().nullable().optional(),
					ogTitle: z.string().nullable().optional(),
					ogDescription: z.string().nullable().optional(),
					ogImageUrl: z.string().nullable().optional(),
					ogVideoUrl: z.string().nullable().optional(),
					iosUrl: z.string().nullable().optional(),
					androidUrl: z.string().nullable().optional(),
					externalId: z.string().nullable().optional(),
					deepLinkApp: z.string().nullable().optional(),
					deletedAt: z.string().nullable().optional(),
					createdAt: z.string().optional(),
					updatedAt: z.string().optional(),
				}),
			)
			.optional(),
		hasMore: z.boolean().optional(),
		total: z.number().int().optional(),
	}),
);
const linksUpdate = op(
	'POST',
	'/links/update',
	true,
	z.looseObject({
		id: z.string(),
		name: z.string().min(1).max(255).optional(),
		targetUrl: z.string().optional(),
		slug: z
			.string()
			.min(3)
			.max(50)
			.regex(new RegExp('^[A-Za-z0-9_-]+$'))
			.optional(),
		folderId: z.string().nullable().optional(),
		expiresAt: z.string().nullable().optional(),
		expiredRedirectUrl: z.string().nullable().optional(),
		ogTitle: z.string().max(200).nullable().optional(),
		ogDescription: z.string().max(500).nullable().optional(),
		ogImageUrl: z.string().nullable().optional(),
		ogVideoUrl: z.string().nullable().optional(),
		iosUrl: z.string().nullable().optional(),
		androidUrl: z.string().nullable().optional(),
		externalId: z.string().max(255).nullable().optional(),
		sourceType: z.string().max(64).nullable().optional(),
		sourceId: z.string().max(255).nullable().optional(),
		sourceOwnerId: z.string().max(255).nullable().optional(),
		targetDomain: z.string().max(255).nullable().optional(),
		deepLinkApp: z
			.enum([
				'instagram',
				'tiktok',
				'youtube',
				'x',
				'spotify',
				'linkedin',
				'facebook',
				'whatsapp',
				'telegram',
			])
			.nullable()
			.optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		organizationId: z.string().optional(),
		createdBy: z.string().nullable().optional(),
		folderId: z.string().nullable().optional(),
		slug: z.string().optional(),
		name: z.string().optional(),
		targetUrl: z.string().optional(),
		targetDomain: z.string().nullable().optional(),
		sourceType: z.string().nullable().optional(),
		sourceId: z.string().nullable().optional(),
		sourceOwnerId: z.string().nullable().optional(),
		expiresAt: z.string().nullable().optional(),
		expiredRedirectUrl: z.string().nullable().optional(),
		ogTitle: z.string().nullable().optional(),
		ogDescription: z.string().nullable().optional(),
		ogImageUrl: z.string().nullable().optional(),
		ogVideoUrl: z.string().nullable().optional(),
		iosUrl: z.string().nullable().optional(),
		androidUrl: z.string().nullable().optional(),
		externalId: z.string().nullable().optional(),
		deepLinkApp: z.string().nullable().optional(),
		deletedAt: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
	}),
);
const organizationsClearExpiredInvitations = op(
	'POST',
	'/organizations/clearExpiredInvitations',
	true,
	z.looseObject({ organizationId: z.string().min(1) }),
	z.looseObject({ deleted: z.number().optional() }),
);
const organizationsGetBillingContext = op(
	'POST',
	'/organizations/getBillingContext',
	true,
	z.looseObject({ websiteId: z.string().optional() }),
	z.looseObject({
		planId: z.string().nullable().optional(),
		isOrganization: z.boolean().optional(),
		canUserUpgrade: z.boolean().optional(),
		hasActiveSubscription: z.boolean().optional(),
		_debug: z
			.looseObject({
				userId: z.string().nullable().optional(),
				activeOrganizationId: z.string().nullable().optional(),
				customerId: z.string().nullable().optional(),
				websiteId: z.string().nullable().optional(),
				sessionId: z.string().nullable().optional(),
			})
			.optional(),
	}),
);
const organizationsGetEmailNotificationSettings = op(
	'POST',
	'/organizations/getEmailNotificationSettings',
	true,
	z.looseObject({ organizationId: z.string().optional() }),
	z.looseObject({
		aiAgents: z
			.looseObject({ weeklyDigest: z.boolean().optional() })
			.optional(),
		billing: z
			.looseObject({ usageWarnings: z.boolean().optional() })
			.optional(),
		trackingHealth: z
			.looseObject({
				cooldownMinutes: z.number().int().optional(),
				ignoredOrigins: z.array(z.unknown().nullable()).optional(),
				ignoredReasons: z.array(z.string()).optional(),
				mode: z.string().optional(),
			})
			.optional(),
	}),
);
const organizationsGetPendingInvitations = op(
	'POST',
	'/organizations/getPendingInvitations',
	true,
	z.looseObject({
		organizationId: z.string().min(1),
		includeExpired: z.boolean().optional(),
	}),
	z.array(
		z.looseObject({
			id: z.string().optional(),
			email: z.string().optional(),
			role: z.string().nullable().optional(),
			status: z.string().optional(),
			effectiveStatus: z.string().optional(),
			expiresAt: z.string().optional(),
			inviterId: z.string().optional(),
		}),
	),
);
const organizationsGetPlanUsage = op(
	'POST',
	'/organizations/getPlanUsage',
	true,
	z.looseObject({ organizationId: z.string() }),
	z
		.looseObject({
			resources: z
				.looseObject({
					status_pages: z
						.looseObject({
							used: z.number().optional(),
							limit: z.number().nullable().optional(),
							nextPlan: z.string().nullable().optional(),
						})
						.optional(),
					api_keys: z
						.looseObject({
							used: z.number().optional(),
							limit: z.number().nullable().optional(),
							nextPlan: z.string().nullable().optional(),
						})
						.optional(),
					alarms: z
						.looseObject({
							used: z.number().optional(),
							limit: z.number().nullable().optional(),
							nextPlan: z.string().nullable().optional(),
						})
						.optional(),
				})
				.optional(),
			uptimeChecks: z
				.looseObject({
					projected: z.number().optional(),
					included: z.number().optional(),
					overageAllowed: z.boolean().optional(),
					overageUsd: z.number().optional(),
					nextPlan: z.string().nullable().optional(),
				})
				.optional(),
		})
		.nullable(),
);
const organizationsUpdateAvatarSeed = op(
	'POST',
	'/organizations/updateAvatarSeed',
	true,
	z.looseObject({ organizationId: z.string().min(1), seed: z.string().min(1) }),
	z.looseObject({
		organization: z
			.looseObject({
				id: z.string().optional(),
				name: z.string().optional(),
				slug: z.string().nullable().optional(),
				logo: z.string().nullable().optional(),
				createdAt: z.string().optional(),
				metadata: z.string().nullable().optional(),
				emailNotifications: z
					.union([
						z.union([z.string(), z.number(), z.boolean()]).nullable(),
						z.record(z.string(), z.unknown()),
						z.array(z.unknown().nullable()),
					])
					.optional(),
			})
			.optional(),
	}),
);
const organizationsUpdateEmailNotificationSettings = op(
	'POST',
	'/organizations/updateEmailNotificationSettings',
	true,
	z.looseObject({
		organizationId: z.string().optional(),
		settings: z.looseObject({
			aiAgents: z
				.looseObject({ weeklyDigest: z.boolean().optional() })
				.optional(),
			billing: z
				.looseObject({ usageWarnings: z.boolean().optional() })
				.optional(),
			trackingHealth: z
				.looseObject({
					cooldownMinutes: z.number().int().min(15).max(10080).optional(),
					ignoredOrigins: z
						.array(z.string().min(1).max(255))
						.max(100)
						.optional(),
					ignoredReasons: z
						.array(
							z.enum([
								'origin_not_authorized',
								'origin_missing',
								'ip_not_authorized',
							]),
						)
						.max(10)
						.optional(),
					mode: z
						.enum(['off', 'critical_only', 'warnings_and_critical'])
						.optional(),
				})
				.optional(),
		}),
	}),
	z.looseObject({
		aiAgents: z
			.looseObject({ weeklyDigest: z.boolean().optional() })
			.optional(),
		billing: z
			.looseObject({ usageWarnings: z.boolean().optional() })
			.optional(),
		trackingHealth: z
			.looseObject({
				cooldownMinutes: z.number().int().optional(),
				ignoredOrigins: z.array(z.unknown().nullable()).optional(),
				ignoredReasons: z.array(z.string()).optional(),
				mode: z.string().optional(),
			})
			.optional(),
	}),
);
const replaysEvents = op(
	'POST',
	'/replays/events',
	true,
	z.looseObject({
		allParts: z.boolean().optional(),
		cursor: z.string().min(1).max(1024).optional(),
		limit: z.number().int().min(1).max(1000).optional(),
		metadataOnly: z.boolean().optional(),
		partId: z.string().regex(new RegExp('^[A-Za-z0-9_-]{1,128}$')).optional(),
		sessionId: z.string().regex(new RegExp('^[A-Za-z0-9_-]{1,128}$')),
		websiteId: z.string(),
	}),
	z.looseObject({
		cutoffReason: z.string().nullable().optional(),
		parts: z
			.array(
				z.looseObject({
					endedAt: z.number().nullable().optional(),
					expandedBytes: z.number().nullable().optional(),
					id: z.string().optional(),
					reason: z.string().nullable().optional(),
					startedAt: z.number().nullable().optional(),
				}),
			)
			.optional(),
		chunkParts: z.array(z.string()).optional(),
		chunks: z.array(z.string()).optional(),
		customEvents: z
			.array(
				z.looseObject({
					at: z.number().optional(),
					name: z.string().optional(),
				}),
			)
			.optional(),
		nextCursor: z.string().nullable().optional(),
		partId: z.string().nullable().optional(),
		session: z
			.looseObject({
				browser: z.string().nullable().optional(),
				category: z.string().nullable().optional(),
				country: z.string().nullable().optional(),
				deviceType: z.string().nullable().optional(),
				displayName: z.string().nullable().optional(),
				email: z.string().nullable().optional(),
				endedAt: z.number().nullable().optional(),
				entryPath: z.string().nullable().optional(),
				exitPath: z.string().nullable().optional(),
				os: z.string().nullable().optional(),
				pageviews: z.number().optional(),
				profileId: z.string().nullable().optional(),
				rageClicks: z.number().optional(),
				errors: z.number().optional(),
				events: z.array(z.string()).optional(),
				friction: z
					.array(
						z.looseObject({
							clicks: z.number().optional(),
							key: z.string().optional(),
							kind: z.string().optional(),
							label: z.string().optional(),
							offsetMs: z.number().optional(),
							path: z.string().nullable().optional(),
						}),
					)
					.optional(),
				recordedMs: z.number().nullable().optional(),
				referrer: z.string().nullable().optional(),
				sessionId: z.string().optional(),
				startedAt: z.number().nullable().optional(),
				traits: z.record(z.string(), z.string()).optional(),
				visitorId: z.string().nullable().optional(),
				watchScore: z.number().nullable().optional(),
			})
			.nullable()
			.optional(),
		truncated: z.boolean().optional(),
		urlTtlSeconds: z.number().optional(),
	}),
);
const replaysIssues = op(
	'POST',
	'/replays/issues',
	true,
	z.looseObject({ websiteId: z.string() }),
	z.looseObject({
		issues: z
			.array(
				z.looseObject({
					clicks: z.number().optional(),
					key: z.string().optional(),
					kinds: z.array(z.string()).optional(),
					label: z.string().optional(),
					leftSoon: z.number().optional(),
					path: z.string().optional(),
					sessions: z.number().optional(),
				}),
			)
			.optional(),
	}),
);
const replaysList = op(
	'POST',
	'/replays/list',
	true,
	z.looseObject({
		person: z
			.string()
			.max(320)
			.describe(
				"Case-insensitive partial match on an identified user's email, name, or profile ID.",
			)
			.optional(),
		emailOrProfileId: z
			.email()
			.max(320)
			.describe(
				'Exact email or case-sensitive profile ID for an email-shaped search.',
			)
			.optional(),
		email: z
			.email()
			.max(320)
			.describe(
				'Exact identified-user email, case-insensitive; combine with traits or profileId to narrow it.',
			)
			.optional(),
		profileId: z
			.string()
			.min(1)
			.max(128)
			.describe(
				'The stable profile ID supplied by the site with user identification.',
			)
			.optional(),
		traits: z
			.array(
				z.looseObject({
					key: z
						.string()
						.min(1)
						.max(128)
						.describe(
							'Trait key supplied by the site during user identification, such as plan.',
						),
					value: z
						.string()
						.max(2048)
						.describe('Current trait value to match, expressed as text.'),
				}),
			)
			.max(10)
			.describe(
				'Current user traits, all of which must match, such as role=editor or region=eu. These do not describe past trait values.',
			)
			.optional(),
		startedAfter: z
			.string()
			.describe('Inclusive recording start timestamp with timezone.')
			.optional(),
		startedBefore: z
			.string()
			.describe('Exclusive recording start timestamp with timezone.')
			.optional(),
		category: z
			.enum([
				'browsing',
				'evaluating',
				'signing_up',
				'using',
				'buying',
				'support',
				'other',
			])
			.optional(),
		conversion: z
			.looseObject({
				audience: z.union([
					z.looseObject({
						kind: z.literal('funnel_left'),
						funnelId: z.string().min(1).max(128),
						step: z
							.number()
							.int()
							.min(1)
							.describe(
								'The last step they reached before leaving the funnel.',
							),
					}),
					z.looseObject({
						kind: z.literal('goal_completed'),
						goalId: z.string().min(1).max(128),
					}),
					z.looseObject({
						kind: z.literal('experiment_variant'),
						flagId: z.string().min(1).max(128),
						variant: z
							.string()
							.min(1)
							.max(500)
							.describe(
								"The version the experiment's random split gave them: a variant key, or the recorded flag value.",
							),
					}),
				]),
				endDate: z.string(),
				startDate: z.string(),
			})
			.describe(
				"The people behind a saved funnel step's drop-off or a goal's completions over these calendar dates.",
			)
			.optional(),
		event: z.string().max(200).optional(),
		issue: z.string().max(300).optional(),
		limit: z.number().int().min(1).max(200).optional(),
		segment: z
			.enum(['all', 'worth_watching', 'frustrated', 'identified', 'long'])
			.optional(),
		websiteId: z.string(),
	}),
	z.looseObject({
		categories: z
			.array(
				z.looseObject({
					category: z.string().optional(),
					sessions: z.number().optional(),
				}),
			)
			.optional(),
		counts: z.record(z.string(), z.number()).optional(),
		events: z
			.array(
				z.looseObject({
					name: z.string().optional(),
					sessions: z.number().optional(),
				}),
			)
			.optional(),
		hasMore: z.boolean().optional(),
		sessions: z
			.array(
				z.looseObject({
					browser: z.string().nullable().optional(),
					category: z.string().nullable().optional(),
					country: z.string().nullable().optional(),
					deviceType: z.string().nullable().optional(),
					displayName: z.string().nullable().optional(),
					email: z.string().nullable().optional(),
					endedAt: z.number().nullable().optional(),
					entryPath: z.string().nullable().optional(),
					exitPath: z.string().nullable().optional(),
					os: z.string().nullable().optional(),
					pageviews: z.number().optional(),
					profileId: z.string().nullable().optional(),
					rageClicks: z.number().optional(),
					errors: z.number().optional(),
					events: z.array(z.string()).optional(),
					friction: z
						.array(
							z.looseObject({
								clicks: z.number().optional(),
								key: z.string().optional(),
								kind: z.string().optional(),
								label: z.string().optional(),
								offsetMs: z.number().optional(),
								path: z.string().nullable().optional(),
							}),
						)
						.optional(),
					recordedMs: z.number().nullable().optional(),
					referrer: z.string().nullable().optional(),
					sessionId: z.string().optional(),
					startedAt: z.number().nullable().optional(),
					traits: z.record(z.string(), z.string()).optional(),
					visitorId: z.string().nullable().optional(),
					watchScore: z.number().nullable().optional(),
				}),
			)
			.optional(),
		truncated: z.boolean().optional(),
	}),
);
const replaysRecorded = op(
	'POST',
	'/replays/recorded',
	true,
	z.looseObject({
		sessionIds: z.array(z.string().min(1).max(256)).max(200),
		websiteId: z.string(),
	}),
	z.looseObject({ sessionIds: z.array(z.string()).optional() }),
);
const replaysStatus = op(
	'POST',
	'/replays/status',
	true,
	z.looseObject({
		sessionId: z.string().regex(new RegExp('^[A-Za-z0-9_-]{1,128}$')),
		websiteId: z.string(),
	}),
	z.looseObject({
		cutoffReason: z.string().nullable().optional(),
		parts: z
			.array(
				z.looseObject({
					endedAt: z.number().nullable().optional(),
					expandedBytes: z.number().nullable().optional(),
					id: z.string().optional(),
					reason: z.string().nullable().optional(),
					startedAt: z.number().nullable().optional(),
				}),
			)
			.optional(),
	}),
);
const sqlQuery = op(
	'POST',
	'/sql/query',
	true,
	z.looseObject({
		websiteId: z.string().min(1).max(256).optional(),
		websiteIds: z.array(z.string().min(1).max(256)).min(1).max(50).optional(),
		sql: z.string().min(1).max(50000),
		params: z
			.record(
				z.string(),
				z.union([
					z.union([z.string(), z.number(), z.boolean()]).nullable(),
					z.array(z.union([z.string(), z.number(), z.boolean()]).nullable()),
				]),
			)
			.describe(
				'Values for {name:Type} placeholders. For one site, websiteId and websiteDomain are supplied for you.',
			)
			.optional(),
		limit: z.number().int().min(1).max(50000).optional(),
	}),
	z.looseObject({
		columns: z
			.array(
				z.looseObject({
					name: z.string().optional(),
					type: z.string().optional(),
				}),
			)
			.optional(),
		rows: z.array(z.record(z.string(), z.unknown())).optional(),
		truncated: z.boolean().optional(),
		elapsedMs: z.number().optional(),
	}),
);
const sqlSchema = op(
	'GET',
	'/sql/schema',
	false,
	z.object({}),
	z.looseObject({
		tables: z
			.array(
				z.looseObject({
					name: z.string().optional(),
					description: z.string().optional(),
					columns: z
						.array(
							z.looseObject({
								name: z.string().optional(),
								type: z.string().optional(),
								note: z.string().optional(),
							}),
						)
						.optional(),
					notes: z.string().optional(),
				}),
			)
			.optional(),
	}),
);
const statusPageAddMonitor = op(
	'POST',
	'/statusPage/addMonitor',
	true,
	z.looseObject({ statusPageId: z.string(), uptimeScheduleId: z.string() }),
	z.unknown(),
);
const statusPageCreate = op(
	'POST',
	'/statusPage/create',
	true,
	z.looseObject({
		name: z.string().min(1).max(120),
		slug: z.string().min(1).max(100).regex(new RegExp('^[a-z0-9-]+$')),
		description: z.string().max(500).optional(),
		logoUrl: z.string().max(2048).nullable().optional(),
		faviconUrl: z.string().max(2048).nullable().optional(),
		websiteUrl: z.string().max(2048).nullable().optional(),
		supportUrl: z.string().max(2048).nullable().optional(),
		theme: z.enum(['system', 'light', 'dark']).optional(),
		organizationId: z.string().optional(),
	}),
	z.unknown(),
);
const statusPageCreateAssetUploadUrl = op(
	'POST',
	'/statusPage/createAssetUploadUrl',
	true,
	z.looseObject({
		asset: z.enum(['logo', 'favicon']),
		contentLength: z.number().int().max(2097152).gt(0),
		contentType: z.enum([
			'image/jpeg',
			'image/png',
			'image/vnd.microsoft.icon',
			'image/webp',
			'image/x-icon',
		]),
		organizationId: z.string(),
	}),
	z.unknown(),
);
const statusPageCreateIncident = op(
	'POST',
	'/statusPage/createIncident',
	true,
	z.looseObject({
		statusPageId: z.string(),
		title: z.string().min(1).max(200),
		severity: z.enum(['minor', 'major', 'critical']).optional(),
		message: z.string().min(1).max(5000),
		affectedMonitors: z
			.array(
				z.looseObject({
					statusPageMonitorId: z.string(),
					impact: z.enum(['degraded', 'down']),
				}),
			)
			.optional(),
	}),
	z.unknown(),
);
const statusPageCustomDomain = op(
	'POST',
	'/statusPage/customDomain',
	true,
	z.looseObject({ statusPageId: z.string() }),
	z.unknown(),
);
const statusPageDelete = op(
	'POST',
	'/statusPage/delete',
	true,
	z.looseObject({ statusPageId: z.string() }),
	z.unknown(),
);
const statusPageDeleteIncident = op(
	'POST',
	'/statusPage/deleteIncident',
	true,
	z.looseObject({ incidentId: z.string() }),
	z.unknown(),
);
const statusPageGet = op(
	'POST',
	'/statusPage/get',
	true,
	z.looseObject({ statusPageId: z.string() }),
	z.unknown(),
);
const statusPageGetByDomain = op(
	'POST',
	'/statusPage/getByDomain',
	true,
	z.looseObject({ hostname: z.string().min(1).max(253) }),
	z.looseObject({
		organization: z
			.looseObject({
				name: z.string().optional(),
				slug: z.string().optional(),
				logo: z.string().nullable().optional(),
			})
			.optional(),
		statusPage: z
			.looseObject({
				name: z.string().optional(),
				description: z.string().nullable().optional(),
				customDomain: z.string().nullable().optional(),
				logoUrl: z.string().nullable().optional(),
				faviconUrl: z.string().nullable().optional(),
				websiteUrl: z.string().nullable().optional(),
				supportUrl: z.string().nullable().optional(),
				theme: z.string().nullable().optional(),
			})
			.optional(),
		overallStatus: z.string().optional(),
		monitors: z
			.array(
				z.looseObject({
					id: z.string().optional(),
					statusPageMonitorId: z.string().optional(),
					name: z.string().optional(),
					domain: z.string().optional(),
					currentStatus: z.string().optional(),
					freshness: z.string().optional(),
					uptimePercentage: z.number().optional(),
					dailyData: z
						.array(
							z.looseObject({
								date: z.string().optional(),
								uptime_percentage: z.number().optional(),
								total_checks: z.number().optional(),
								successful_checks: z.number().optional(),
								downtime_seconds: z.number().optional(),
								avg_response_time: z.number().optional(),
								p95_response_time: z.number().optional(),
							}),
						)
						.optional(),
					lastCheckedAt: z.string().nullable().optional(),
				}),
			)
			.optional(),
		incidents: z
			.array(
				z.looseObject({
					id: z.string().optional(),
					title: z.string().optional(),
					status: z.string().optional(),
					severity: z.string().optional(),
					createdAt: z.string().optional(),
					resolvedAt: z.string().nullable().optional(),
					updates: z
						.array(
							z.looseObject({
								id: z.string().optional(),
								status: z.string().optional(),
								message: z.string().optional(),
								createdAt: z.string().optional(),
							}),
						)
						.optional(),
					openDays: z.array(z.string()).optional(),
					affectedMonitors: z
						.array(
							z.looseObject({
								statusPageMonitorId: z.string().optional(),
								monitorName: z.string().optional(),
								impact: z.string().optional(),
							}),
						)
						.optional(),
				}),
			)
			.optional(),
	}),
);
const statusPageGetBySlug = op(
	'POST',
	'/statusPage/getBySlug',
	true,
	z.looseObject({ slug: z.string().min(1).max(100) }),
	z.looseObject({
		organization: z
			.looseObject({
				name: z.string().optional(),
				slug: z.string().optional(),
				logo: z.string().nullable().optional(),
			})
			.optional(),
		statusPage: z
			.looseObject({
				name: z.string().optional(),
				description: z.string().nullable().optional(),
				customDomain: z.string().nullable().optional(),
				logoUrl: z.string().nullable().optional(),
				faviconUrl: z.string().nullable().optional(),
				websiteUrl: z.string().nullable().optional(),
				supportUrl: z.string().nullable().optional(),
				theme: z.string().nullable().optional(),
			})
			.optional(),
		overallStatus: z.string().optional(),
		monitors: z
			.array(
				z.looseObject({
					id: z.string().optional(),
					statusPageMonitorId: z.string().optional(),
					name: z.string().optional(),
					domain: z.string().optional(),
					currentStatus: z.string().optional(),
					freshness: z.string().optional(),
					uptimePercentage: z.number().optional(),
					dailyData: z
						.array(
							z.looseObject({
								date: z.string().optional(),
								uptime_percentage: z.number().optional(),
								total_checks: z.number().optional(),
								successful_checks: z.number().optional(),
								downtime_seconds: z.number().optional(),
								avg_response_time: z.number().optional(),
								p95_response_time: z.number().optional(),
							}),
						)
						.optional(),
					lastCheckedAt: z.string().nullable().optional(),
				}),
			)
			.optional(),
		incidents: z
			.array(
				z.looseObject({
					id: z.string().optional(),
					title: z.string().optional(),
					status: z.string().optional(),
					severity: z.string().optional(),
					createdAt: z.string().optional(),
					resolvedAt: z.string().nullable().optional(),
					updates: z
						.array(
							z.looseObject({
								id: z.string().optional(),
								status: z.string().optional(),
								message: z.string().optional(),
								createdAt: z.string().optional(),
							}),
						)
						.optional(),
					openDays: z.array(z.string()).optional(),
					affectedMonitors: z
						.array(
							z.looseObject({
								statusPageMonitorId: z.string().optional(),
								monitorName: z.string().optional(),
								impact: z.string().optional(),
							}),
						)
						.optional(),
				}),
			)
			.optional(),
	}),
);
const statusPageList = op(
	'POST',
	'/statusPage/list',
	true,
	z.looseObject({ organizationId: z.string() }),
	z.unknown(),
);
const statusPageListIncidents = op(
	'POST',
	'/statusPage/listIncidents',
	true,
	z.looseObject({ statusPageId: z.string() }),
	z.unknown(),
);
const statusPageListPublic = op(
	'POST',
	'/statusPage/listPublic',
	false,
	z.object({}),
	z.array(
		z.looseObject({
			slug: z.string().optional(),
			updatedAt: z.string().optional(),
		}),
	),
);
const statusPageRemoveMonitor = op(
	'POST',
	'/statusPage/removeMonitor',
	true,
	z.looseObject({ statusPageId: z.string(), uptimeScheduleId: z.string() }),
	z.unknown(),
);
const statusPageReorderMonitors = op(
	'POST',
	'/statusPage/reorderMonitors',
	true,
	z.looseObject({
		statusPageId: z.string(),
		monitorIds: z.array(z.string()).max(1000),
	}),
	z.unknown(),
);
const statusPageSetCustomDomain = op(
	'POST',
	'/statusPage/setCustomDomain',
	true,
	z.looseObject({
		statusPageId: z.string(),
		hostname: z.string().max(300).nullable(),
	}),
	z.unknown(),
);
const statusPageTransfer = op(
	'POST',
	'/statusPage/transfer',
	true,
	z.looseObject({
		statusPageId: z.string(),
		targetOrganizationId: z.string(),
		includeMonitors: z.boolean().optional(),
	}),
	z.looseObject({ success: z.boolean().optional() }),
);
const statusPageUpdate = op(
	'POST',
	'/statusPage/update',
	true,
	z.looseObject({
		name: z.string().min(1).max(120).optional(),
		slug: z
			.string()
			.min(1)
			.max(100)
			.regex(new RegExp('^[a-z0-9-]+$'))
			.optional(),
		description: z.string().max(500).optional(),
		logoUrl: z.string().max(2048).nullable().optional(),
		faviconUrl: z.string().max(2048).nullable().optional(),
		websiteUrl: z.string().max(2048).nullable().optional(),
		supportUrl: z.string().max(2048).nullable().optional(),
		theme: z.enum(['system', 'light', 'dark']).optional(),
		statusPageId: z.string(),
	}),
	z.unknown(),
);
const statusPageUpdateIncident = op(
	'POST',
	'/statusPage/updateIncident',
	true,
	z.looseObject({
		incidentId: z.string(),
		status: z.enum(['investigating', 'identified', 'monitoring', 'resolved']),
		message: z.string().min(1).max(5000),
	}),
	z.unknown(),
);
const statusPageUpdateMonitorSettings = op(
	'POST',
	'/statusPage/updateMonitorSettings',
	true,
	z.looseObject({
		monitorId: z.string(),
		displayName: z.string().max(120).nullable().optional(),
		hideUrl: z.boolean().optional(),
		hideUptimePercentage: z.boolean().optional(),
		hideLatency: z.boolean().optional(),
		order: z.number().int().min(0).max(100000).optional(),
	}),
	z.unknown(),
);
const statusPageVerifyCustomDomain = op(
	'POST',
	'/statusPage/verifyCustomDomain',
	true,
	z.looseObject({ statusPageId: z.string() }),
	z.unknown(),
);
const targetGroupsCreate = op(
	'POST',
	'/target-groups/create',
	true,
	z.looseObject({
		websiteId: z.string(),
		name: z.string().min(1).max(100),
		description: z.string().max(500).optional(),
		color: z.string().regex(new RegExp('^#[0-9A-Fa-f]{6}$')),
		rules: z
			.array(
				z.looseObject({
					type: z
						.enum(['user_id', 'email', 'property'])
						.describe(
							'Identity attribute to match; property uses field as the attribute name.',
						),
					operator: z
						.enum([
							'equals',
							'contains',
							'starts_with',
							'ends_with',
							'in',
							'not_in',
							'exists',
							'not_exists',
						])
						.describe(
							'Comparison against the identity attribute; existence checks do not use comparison values.',
						),
					field: z
						.string()
						.max(512)
						.describe(
							'Property name supplied by the application when evaluating flags.',
						)
						.optional(),
					value: z
						.string()
						.max(512)
						.describe(
							'Single comparison value for non-membership rules when batch is false.',
						)
						.optional(),
					values: z
						.array(z.string().max(512))
						.max(5000)
						.describe('Comparison set for in or not_in when batch is false.')
						.optional(),
					enabled: z
						.boolean()
						.describe(
							'Result served to users this rule matches: true serves the flag on, false serves it off.',
						),
					batch: z
						.boolean()
						.describe(
							'Use batchValues as the comparison targets instead of value or values.',
						),
					batchValues: z
						.array(z.string().max(512))
						.max(5000)
						.describe('Comparison targets used when batch is true.')
						.optional(),
				}),
			)
			.max(100),
	}),
	z.looseObject({
		id: z.string().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		color: z.string().optional(),
		rules: z.array(z.unknown()).optional(),
		websiteId: z.string().optional(),
		createdBy: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
	}),
);
const targetGroupsDelete = op(
	'POST',
	'/target-groups/delete',
	true,
	z.looseObject({ id: z.string() }),
	z.looseObject({ success: z.boolean().optional() }),
);
const targetGroupsList = op(
	'POST',
	'/target-groups/list',
	true,
	z.looseObject({ websiteId: z.string() }),
	z.array(
		z.looseObject({
			id: z.string().optional(),
			name: z.string().optional(),
			description: z.string().nullable().optional(),
			color: z.string().optional(),
			rules: z.array(z.unknown()).optional(),
			websiteId: z.string().optional(),
			createdBy: z.string().nullable().optional(),
			createdAt: z.string().optional(),
			updatedAt: z.string().optional(),
			deletedAt: z.string().nullable().optional(),
		}),
	),
);
const targetGroupsUpdate = op(
	'POST',
	'/target-groups/update',
	true,
	z.looseObject({
		id: z.string(),
		name: z.string().min(1).max(100).optional(),
		description: z.string().max(500).optional(),
		color: z.string().regex(new RegExp('^#[0-9A-Fa-f]{6}$')).optional(),
		rules: z
			.array(
				z.looseObject({
					type: z
						.enum(['user_id', 'email', 'property'])
						.describe(
							'Identity attribute to match; property uses field as the attribute name.',
						),
					operator: z
						.enum([
							'equals',
							'contains',
							'starts_with',
							'ends_with',
							'in',
							'not_in',
							'exists',
							'not_exists',
						])
						.describe(
							'Comparison against the identity attribute; existence checks do not use comparison values.',
						),
					field: z
						.string()
						.max(512)
						.describe(
							'Property name supplied by the application when evaluating flags.',
						)
						.optional(),
					value: z
						.string()
						.max(512)
						.describe(
							'Single comparison value for non-membership rules when batch is false.',
						)
						.optional(),
					values: z
						.array(z.string().max(512))
						.max(5000)
						.describe('Comparison set for in or not_in when batch is false.')
						.optional(),
					enabled: z
						.boolean()
						.describe(
							'Result served to users this rule matches: true serves the flag on, false serves it off.',
						),
					batch: z
						.boolean()
						.describe(
							'Use batchValues as the comparison targets instead of value or values.',
						),
					batchValues: z
						.array(z.string().max(512))
						.max(5000)
						.describe('Comparison targets used when batch is true.')
						.optional(),
				}),
			)
			.max(100)
			.optional(),
		expectedUpdatedAt: z.string().optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		color: z.string().optional(),
		rules: z.array(z.unknown()).optional(),
		websiteId: z.string().optional(),
		createdBy: z.string().nullable().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
	}),
);
const trackerGetCurrentVersions = op(
	'POST',
	'/tracker/getCurrentVersions',
	false,
	z.object({}),
	z.array(
		z.looseObject({
			version: z.number().optional(),
			filename: z.string().optional(),
			sriHash: z.string().optional(),
			sizeBytes: z.number().optional(),
			deployedAt: z.string().optional(),
		}),
	),
);
const trackerListVersions = op(
	'POST',
	'/tracker/listVersions',
	true,
	z.looseObject({ filename: z.string().optional() }),
	z.array(
		z.looseObject({
			version: z.number().optional(),
			filename: z.string().optional(),
			sriHash: z.string().optional(),
			sizeBytes: z.number().optional(),
			deployedAt: z.string().optional(),
		}),
	),
);
const uptimeCreateSchedule = op(
	'POST',
	'/uptime/createSchedule',
	true,
	z.looseObject({
		url: z.string(),
		name: z.string().optional(),
		organizationId: z.string().optional(),
		websiteId: z.string().optional(),
		granularity: z.enum([
			'minute',
			'five_minutes',
			'ten_minutes',
			'thirty_minutes',
			'hour',
			'six_hours',
			'twelve_hours',
			'day',
		]),
		timeout: z.number().int().min(1000).max(120000).optional(),
		cacheBust: z.boolean().optional(),
		isPublic: z.boolean().optional(),
		alerts: z
			.looseObject({
				alarmIds: z.array(z.string()).max(50),
				emailMe: z.boolean(),
			})
			.describe(
				"Who hears when this monitor goes down: uptime alert IDs to add it to, and whether to email the caller. Omit to add it to the organization's main uptime alert, or, when there is none, to an alert that emails the caller.",
			)
			.optional(),
	}),
	z.looseObject({
		scheduleId: z.string().optional(),
		url: z.string().optional(),
		name: z.string().nullable().optional(),
		granularity: z.string().optional(),
		alerts: z
			.looseObject({
				alarmIds: z.array(z.string()).optional(),
				skipped: z.string().nullable().optional(),
			})
			.optional(),
	}),
);
const uptimeDeleteSchedule = op(
	'POST',
	'/uptime/deleteSchedule',
	true,
	z.looseObject({ scheduleId: z.string() }),
	z.looseObject({ success: z.boolean().optional() }),
);
const uptimeGetSchedule = op(
	'POST',
	'/uptime/getSchedule',
	true,
	z.looseObject({ scheduleId: z.string() }),
	z.looseObject({
		id: z.string().optional(),
		websiteId: z.string().nullable().optional(),
		organizationId: z.string().optional(),
		url: z.string().optional(),
		name: z.string().nullable().optional(),
		granularity: z.string().optional(),
		isPaused: z.boolean().optional(),
		isPublic: z.boolean().optional(),
		timeout: z.number().nullable().optional(),
		cacheBust: z.boolean().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		schedulerStatus: z.string().optional(),
		website: z
			.looseObject({
				id: z.string().optional(),
				name: z.string().nullable().optional(),
				domain: z.string().optional(),
			})
			.nullable()
			.optional(),
	}),
);
const uptimeGetScheduleByWebsiteId = op(
	'POST',
	'/uptime/getScheduleByWebsiteId',
	true,
	z.looseObject({ websiteId: z.string() }),
	z
		.looseObject({
			id: z.string().optional(),
			websiteId: z.string().nullable().optional(),
			organizationId: z.string().optional(),
			url: z.string().optional(),
			name: z.string().nullable().optional(),
			granularity: z.string().optional(),
			isPaused: z.boolean().optional(),
			isPublic: z.boolean().optional(),
			timeout: z.number().nullable().optional(),
			cacheBust: z.boolean().optional(),
			createdAt: z.string().optional(),
			updatedAt: z.string().optional(),
			schedulerStatus: z.string().optional(),
			website: z
				.looseObject({
					id: z.string().optional(),
					name: z.string().nullable().optional(),
					domain: z.string().optional(),
				})
				.nullable()
				.optional(),
		})
		.nullable(),
);
const uptimeListSchedules = op(
	'POST',
	'/uptime/listSchedules',
	true,
	z.looseObject({ organizationId: z.string().optional() }),
	z.array(
		z.looseObject({
			id: z.string().optional(),
			websiteId: z.string().nullable().optional(),
			organizationId: z.string().optional(),
			url: z.string().optional(),
			name: z.string().nullable().optional(),
			granularity: z.string().optional(),
			isPaused: z.boolean().optional(),
			isPublic: z.boolean().optional(),
			timeout: z.number().nullable().optional(),
			cacheBust: z.boolean().optional(),
			createdAt: z.string().optional(),
			updatedAt: z.string().optional(),
			website: z
				.looseObject({
					id: z.string().optional(),
					name: z.string().nullable().optional(),
					domain: z.string().optional(),
				})
				.nullable()
				.optional(),
		}),
	),
);
const uptimeManualCheck = op(
	'POST',
	'/uptime/manualCheck',
	true,
	z.looseObject({ scheduleId: z.string() }),
	z.looseObject({ success: z.boolean().optional() }),
);
const uptimePauseSchedule = op(
	'POST',
	'/uptime/pauseSchedule',
	true,
	z.looseObject({ scheduleId: z.string() }),
	z.looseObject({
		success: z.boolean().optional(),
		isPaused: z.boolean().optional(),
	}),
);
const uptimeResumeSchedule = op(
	'POST',
	'/uptime/resumeSchedule',
	true,
	z.looseObject({ scheduleId: z.string() }),
	z.looseObject({
		success: z.boolean().optional(),
		isPaused: z.boolean().optional(),
	}),
);
const uptimeTransfer = op(
	'POST',
	'/uptime/transfer',
	true,
	z.looseObject({ scheduleId: z.string(), targetOrganizationId: z.string() }),
	z.looseObject({ success: z.boolean().optional() }),
);
const uptimeUpdateSchedule = op(
	'POST',
	'/uptime/updateSchedule',
	true,
	z.looseObject({
		scheduleId: z.string(),
		name: z.string().nullable().optional(),
		granularity: z
			.enum([
				'minute',
				'five_minutes',
				'ten_minutes',
				'thirty_minutes',
				'hour',
				'six_hours',
				'twelve_hours',
				'day',
			])
			.optional(),
		timeout: z.number().int().min(1000).max(120000).nullable().optional(),
		cacheBust: z.boolean().optional(),
		isPublic: z.boolean().optional(),
	}),
	z.looseObject({
		scheduleId: z.string().optional(),
		url: z.string().optional(),
		name: z.string().nullable().optional(),
		granularity: z.string().optional(),
	}),
);
const visitorDataDelete = op(
	'POST',
	'/visitor-data/delete',
	true,
	z.looseObject({
		websiteId: z.string().min(1),
		visitorId: z
			.string()
			.min(1)
			.max(256)
			.describe(
				'The profile id passed to identify(), or the visitor id shown on the dashboard user page.',
			),
	}),
	z.looseObject({
		requestId: z.string().optional(),
		status: z.string().optional(),
		analyticsRows: z.record(z.string(), z.number()).optional(),
		profiles: z.number().optional(),
		replays: z.number().optional(),
	}),
);
const visitorDataDeleteGroup = op(
	'POST',
	'/visitor-data/delete-group',
	true,
	z.looseObject({
		websiteId: z.string().min(1),
		groupType: z
			.string()
			.regex(new RegExp('^[a-z0-9_]{1,64}$'))
			.describe(
				"The group type, as in the group_<type> event property: organization for group_organization. Not email_domain, whose accounts Databuddy makes from members' email addresses.",
			),
		groupKey: z
			.string()
			.min(1)
			.max(256)
			.describe("The group's key exactly as sent with group() or the event."),
	}),
	z.looseObject({
		requestId: z.string().optional(),
		status: z.string().optional(),
		analyticsRows: z.record(z.string(), z.number()).optional(),
		groups: z.number().optional(),
	}),
);
const visitorDataDeletionStatus = op(
	'POST',
	'/visitor-data/deletion-status',
	true,
	z.looseObject({ websiteId: z.string().min(1), requestId: z.string().min(1) }),
	z.looseObject({
		requestId: z.string().optional(),
		status: z.string().optional(),
		requestedAt: z.string().optional(),
		completedAt: z.string().nullable().optional(),
	}),
);
const visitorDataExport = op(
	'POST',
	'/visitor-data/export',
	true,
	z.looseObject({
		websiteId: z.string().min(1),
		visitorId: z
			.string()
			.min(1)
			.max(256)
			.describe(
				'The profile id passed to identify(), or the visitor id shown on the dashboard user page.',
			),
		pageSize: z.number().int().max(50000).gt(0).optional(),
		page: z.string().min(1).max(128).optional(),
	}),
	z.looseObject({
		filename: z.string().optional(),
		data: z.unknown().optional(),
	}),
);
const visitorDataGroupDeletionStatus = op(
	'POST',
	'/visitor-data/group-deletion-status',
	true,
	z.looseObject({ websiteId: z.string().min(1), requestId: z.string().min(1) }),
	z.looseObject({
		requestId: z.string().optional(),
		status: z.string().optional(),
		requestedAt: z.string().optional(),
		completedAt: z.string().nullable().optional(),
	}),
);
const websitesAgentInstallProgress = op(
	'POST',
	'/websites/agentInstallProgress',
	true,
	z.looseObject({
		websiteId: z.string(),
		setupSession: z
			.string()
			.min(8)
			.max(32)
			.regex(new RegExp('^[A-Za-z0-9]+$'))
			.optional(),
	}),
	z
		.looseObject({
			agent: z.string().optional(),
			status: z.string().optional(),
			framework: z.string().nullable().optional(),
			installMethod: z.string().nullable().optional(),
			steps: z.array(z.string()).optional(),
			issues: z
				.array(
					z.looseObject({
						code: z.string().optional(),
						message: z.string().optional(),
						resolved: z.boolean().optional(),
					}),
				)
				.optional(),
			errorMessage: z.string().nullable().optional(),
			reportedAt: z.string().optional(),
		})
		.nullable(),
);
const websitesCheckAgentSetup = op(
	'POST',
	'/websites/checkAgentSetup',
	true,
	z.looseObject({ websiteId: z.string() }),
	z.looseObject({
		homepage: z.boolean().optional(),
		llmsTxt: z.boolean().optional(),
		probes: z
			.looseObject({
				homepage: z
					.looseObject({
						status: z.number().nullable().optional(),
						blockedBy: z.string().nullable().optional(),
					})
					.optional(),
				llmsTxt: z
					.looseObject({
						status: z.number().nullable().optional(),
						blockedBy: z.string().nullable().optional(),
					})
					.optional(),
			})
			.optional(),
		controlStatus: z.number().nullable().optional(),
	}),
);
const websitesCheckAiRobots = op(
	'POST',
	'/websites/checkAiRobots',
	true,
	z.looseObject({
		websiteId: z.string(),
		userAgents: z.array(z.string()).max(1000),
	}),
	z.looseObject({
		hasRobotsTxt: z.boolean().optional(),
		access: z.array(z.string()).optional(),
		blockedSince: z.array(z.string().nullable()).optional(),
	}),
);
const websitesCreate = op(
	'POST',
	'/websites/create',
	true,
	z.looseObject({
		name: z
			.string()
			.min(1)
			.max(100)
			.regex(new RegExp('^[a-zA-Z0-9\\s\\-_.]+$')),
		domain: z
			.string()
			.min(1)
			.max(253)
			.regex(
				new RegExp(
					'^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\\.)+[a-zA-Z]{2,63}$',
				),
			),
		subdomain: z
			.string()
			.max(63)
			.regex(new RegExp('^[a-zA-Z0-9-]*$'))
			.optional(),
		organizationId: z.string().optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		domain: z.string().optional(),
		name: z.string().nullable().optional(),
		status: z.string().optional(),
		isPublic: z.boolean().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
		organizationId: z.string().optional(),
		integrations: z.record(z.string(), z.unknown()).nullable().optional(),
		settings: z
			.looseObject({
				allowedIps: z.array(z.string()).optional(),
				allowedOrigins: z.array(z.string()).optional(),
				excludedIps: z.array(z.string()).optional(),
				excludedPaths: z.array(z.string()).optional(),
				ignoredTrackingOrigins: z.array(z.string()).optional(),
				reportingTimezone: z.string().optional(),
				sessionReplay: z.boolean().optional(),
				trackingIssueWarningsDisabled: z.boolean().optional(),
			})
			.nullable()
			.optional(),
		memberRole: z.string().nullable().optional(),
		replayEnabled: z.boolean().optional(),
	}),
);
const websitesDelete = op(
	'POST',
	'/websites/delete',
	true,
	z.looseObject({ id: z.string() }),
	z.looseObject({ success: z.boolean().optional() }),
);
const websitesExportDownload = op(
	'POST',
	'/websites/exportDownload',
	true,
	z.looseObject({
		websiteId: z.string().min(1),
		format: z.enum(['csv', 'json', 'txt', 'proto']).optional(),
		startDate: z
			.string()
			.regex(new RegExp('^\\d{4}-\\d{2}-\\d{2}$'))
			.optional(),
		endDate: z.string().regex(new RegExp('^\\d{4}-\\d{2}-\\d{2}$')).optional(),
		timezone: z.string().min(1).optional(),
	}),
	z.looseObject({
		filename: z.string().optional(),
		data: z.string().optional(),
		metadata: z.record(z.string(), z.unknown()).optional(),
	}),
);
const websitesGetById = op(
	'POST',
	'/websites/getById',
	true,
	z.looseObject({ id: z.string() }),
	z.looseObject({
		id: z.string().optional(),
		domain: z.string().optional(),
		name: z.string().nullable().optional(),
		status: z.string().optional(),
		isPublic: z.boolean().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
		organizationId: z.string().optional(),
		integrations: z.record(z.string(), z.unknown()).nullable().optional(),
		settings: z
			.looseObject({
				allowedIps: z.array(z.string()).optional(),
				allowedOrigins: z.array(z.string()).optional(),
				excludedIps: z.array(z.string()).optional(),
				excludedPaths: z.array(z.string()).optional(),
				ignoredTrackingOrigins: z.array(z.string()).optional(),
				reportingTimezone: z.string().optional(),
				sessionReplay: z.boolean().optional(),
				trackingIssueWarningsDisabled: z.boolean().optional(),
			})
			.nullable()
			.optional(),
		memberRole: z.string().nullable().optional(),
		replayEnabled: z.boolean().optional(),
	}),
);
const websitesGetPublicSummary = op(
	'POST',
	'/websites/getPublicSummary',
	true,
	z.looseObject({ id: z.string() }),
	z.looseObject({
		id: z.string().optional(),
		domain: z.string().optional(),
		name: z.string().nullable().optional(),
		status: z.string().optional(),
		isPublic: z.boolean().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		settings: z
			.looseObject({ reportingTimezone: z.string().optional() })
			.nullable()
			.optional(),
	}),
);
const websitesIsTrackingSetup = op(
	'POST',
	'/websites/isTrackingSetup',
	true,
	z.looseObject({ websiteId: z.string() }),
	z.looseObject({
		state: z.string().optional(),
		blocked_traffic_check: z.string().optional(),
		tracking_setup: z.boolean().optional(),
		integration_type: z.string().nullable().optional(),
		has_events: z.boolean().optional(),
		recent_events: z.number().optional(),
		status_message: z.string().optional(),
		tracking_issue: z
			.looseObject({
				count: z.number().optional(),
				expectedDomain: z.string().nullable().optional(),
				fix: z.string().optional(),
				lastSeen: z.string().nullable().optional(),
				message: z.string().optional(),
				origin: z.string().nullable().optional(),
				originHost: z.string().nullable().optional(),
				severity: z.string().optional(),
				type: z.string().optional(),
			})
			.nullable()
			.optional(),
		local_install: z
			.looseObject({
				host: z.string().optional(),
				seen_at: z.string().optional(),
			})
			.nullable()
			.optional(),
	}),
);
const websitesList = op(
	'POST',
	'/websites/list',
	true,
	z.looseObject({ organizationId: z.string().optional() }),
	z.array(
		z.looseObject({
			id: z.string().optional(),
			domain: z.string().optional(),
			name: z.string().nullable().optional(),
			status: z.string().optional(),
			isPublic: z.boolean().optional(),
			createdAt: z.string().optional(),
			updatedAt: z.string().optional(),
			deletedAt: z.string().nullable().optional(),
			organizationId: z.string().optional(),
			integrations: z.record(z.string(), z.unknown()).nullable().optional(),
			settings: z
				.looseObject({
					allowedIps: z.array(z.string()).optional(),
					allowedOrigins: z.array(z.string()).optional(),
					excludedIps: z.array(z.string()).optional(),
					excludedPaths: z.array(z.string()).optional(),
					ignoredTrackingOrigins: z.array(z.string()).optional(),
					reportingTimezone: z.string().optional(),
					sessionReplay: z.boolean().optional(),
					trackingIssueWarningsDisabled: z.boolean().optional(),
				})
				.nullable()
				.optional(),
			memberRole: z.string().nullable().optional(),
			replayEnabled: z.boolean().optional(),
		}),
	),
);
const websitesListWithCharts = op(
	'POST',
	'/websites/listWithCharts',
	true,
	z.looseObject({ organizationId: z.string().optional() }),
	z.looseObject({
		websites: z
			.array(
				z.looseObject({
					id: z.string().optional(),
					domain: z.string().optional(),
					name: z.string().nullable().optional(),
					status: z.string().optional(),
					isPublic: z.boolean().optional(),
					createdAt: z.string().optional(),
					updatedAt: z.string().optional(),
					deletedAt: z.string().nullable().optional(),
					organizationId: z.string().optional(),
					integrations: z.record(z.string(), z.unknown()).nullable().optional(),
					settings: z
						.looseObject({
							allowedIps: z.array(z.string()).optional(),
							allowedOrigins: z.array(z.string()).optional(),
							excludedIps: z.array(z.string()).optional(),
							excludedPaths: z.array(z.string()).optional(),
							ignoredTrackingOrigins: z.array(z.string()).optional(),
							reportingTimezone: z.string().optional(),
							sessionReplay: z.boolean().optional(),
							trackingIssueWarningsDisabled: z.boolean().optional(),
						})
						.nullable()
						.optional(),
					memberRole: z.string().nullable().optional(),
					replayEnabled: z.boolean().optional(),
				}),
			)
			.optional(),
		chartData: z
			.record(
				z.string(),
				z.looseObject({
					data: z
						.array(
							z.looseObject({
								date: z.string().optional(),
								value: z.number().optional(),
							}),
						)
						.optional(),
					totalViews: z.number().optional(),
					previousViews: z.number().optional(),
					hasAnyData: z.boolean().optional(),
					hasHistoricalData: z.boolean().optional(),
					trend: z
						.looseObject({
							type: z.string().optional(),
							value: z.number().optional(),
						})
						.nullable()
						.optional(),
				}),
			)
			.optional(),
		activeUsers: z.record(z.string(), z.number()).optional(),
	}),
);
const websitesSetupStatus = op(
	'POST',
	'/websites/setupStatus',
	true,
	z.looseObject({ websiteId: z.string() }),
	z.looseObject({
		days: z.number().optional(),
		pageViews: z.number().optional(),
		signedInPageViews: z.number().optional(),
		webVitals: z.number().optional(),
		errors: z.number().optional(),
		browserEvents: z.number().optional(),
		serverEvents: z.number().optional(),
		outgoingLinks: z.number().optional(),
		aiReads: z.number().optional(),
		payments: z
			.looseObject({
				total: z.number().optional(),
				linked: z.number().optional(),
			})
			.optional(),
		recordings: z.number().optional(),
		accounts: z.number().optional(),
	}),
);
const websitesTogglePublic = op(
	'POST',
	'/websites/togglePublic',
	true,
	z.looseObject({ id: z.string(), isPublic: z.boolean() }),
	z.looseObject({
		id: z.string().optional(),
		domain: z.string().optional(),
		name: z.string().nullable().optional(),
		status: z.string().optional(),
		isPublic: z.boolean().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
		organizationId: z.string().optional(),
		integrations: z.record(z.string(), z.unknown()).nullable().optional(),
		settings: z
			.looseObject({
				allowedIps: z.array(z.string()).optional(),
				allowedOrigins: z.array(z.string()).optional(),
				excludedIps: z.array(z.string()).optional(),
				excludedPaths: z.array(z.string()).optional(),
				ignoredTrackingOrigins: z.array(z.string()).optional(),
				reportingTimezone: z.string().optional(),
				sessionReplay: z.boolean().optional(),
				trackingIssueWarningsDisabled: z.boolean().optional(),
			})
			.nullable()
			.optional(),
		memberRole: z.string().nullable().optional(),
		replayEnabled: z.boolean().optional(),
	}),
);
const websitesTrackingRequests = op(
	'POST',
	'/websites/trackingRequests',
	true,
	z.looseObject({ websiteId: z.string() }),
	z.looseObject({
		accepted: z.number().optional(),
		days: z.number().optional(),
		notCounted: z
			.array(
				z.looseObject({
					count: z.number().optional(),
					example: z.string().nullable().optional(),
					reason: z.string().optional(),
				}),
			)
			.optional(),
	}),
);
const websitesTransfer = op(
	'POST',
	'/websites/transfer',
	true,
	z.looseObject({
		websiteId: z.string(),
		organizationId: z.string().optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		domain: z.string().optional(),
		name: z.string().nullable().optional(),
		status: z.string().optional(),
		isPublic: z.boolean().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
		organizationId: z.string().optional(),
		integrations: z.record(z.string(), z.unknown()).nullable().optional(),
		settings: z
			.looseObject({
				allowedIps: z.array(z.string()).optional(),
				allowedOrigins: z.array(z.string()).optional(),
				excludedIps: z.array(z.string()).optional(),
				excludedPaths: z.array(z.string()).optional(),
				ignoredTrackingOrigins: z.array(z.string()).optional(),
				reportingTimezone: z.string().optional(),
				sessionReplay: z.boolean().optional(),
				trackingIssueWarningsDisabled: z.boolean().optional(),
			})
			.nullable()
			.optional(),
		memberRole: z.string().nullable().optional(),
		replayEnabled: z.boolean().optional(),
	}),
);
const websitesTransferToOrganization = op(
	'POST',
	'/websites/transferToOrganization',
	true,
	z.looseObject({ websiteId: z.string(), targetOrganizationId: z.string() }),
	z.looseObject({
		id: z.string().optional(),
		domain: z.string().optional(),
		name: z.string().nullable().optional(),
		status: z.string().optional(),
		isPublic: z.boolean().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
		organizationId: z.string().optional(),
		integrations: z.record(z.string(), z.unknown()).nullable().optional(),
		settings: z
			.looseObject({
				allowedIps: z.array(z.string()).optional(),
				allowedOrigins: z.array(z.string()).optional(),
				excludedIps: z.array(z.string()).optional(),
				excludedPaths: z.array(z.string()).optional(),
				ignoredTrackingOrigins: z.array(z.string()).optional(),
				reportingTimezone: z.string().optional(),
				sessionReplay: z.boolean().optional(),
				trackingIssueWarningsDisabled: z.boolean().optional(),
			})
			.nullable()
			.optional(),
		memberRole: z.string().nullable().optional(),
		replayEnabled: z.boolean().optional(),
	}),
);
const websitesUpdate = op(
	'POST',
	'/websites/update',
	true,
	z.looseObject({
		id: z.string(),
		name: z
			.string()
			.min(1)
			.max(100)
			.regex(new RegExp('^[a-zA-Z0-9\\s\\-_.]+$')),
		domain: z
			.string()
			.min(1)
			.max(253)
			.regex(
				new RegExp(
					'^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\\.)+[a-zA-Z]{2,63}$',
				),
			)
			.optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		domain: z.string().optional(),
		name: z.string().nullable().optional(),
		status: z.string().optional(),
		isPublic: z.boolean().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
		organizationId: z.string().optional(),
		integrations: z.record(z.string(), z.unknown()).nullable().optional(),
		settings: z
			.looseObject({
				allowedIps: z.array(z.string()).optional(),
				allowedOrigins: z.array(z.string()).optional(),
				excludedIps: z.array(z.string()).optional(),
				excludedPaths: z.array(z.string()).optional(),
				ignoredTrackingOrigins: z.array(z.string()).optional(),
				reportingTimezone: z.string().optional(),
				sessionReplay: z.boolean().optional(),
				trackingIssueWarningsDisabled: z.boolean().optional(),
			})
			.nullable()
			.optional(),
		memberRole: z.string().nullable().optional(),
		replayEnabled: z.boolean().optional(),
	}),
);
const websitesUpdateSettings = op(
	'POST',
	'/websites/updateSettings',
	true,
	z.looseObject({
		id: z.string(),
		settings: z
			.looseObject({
				allowedIps: z
					.array(
						z.union([
							z.string(),
							z
								.string()
								.regex(
									new RegExp(
										'^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$',
									),
								),
							z
								.string()
								.regex(
									new RegExp(
										'^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$',
									),
								),
						]),
					)
					.optional(),
				allowedOrigins: z.array(z.string().min(1)).optional(),
				excludedIps: z
					.array(
						z.union([
							z.string(),
							z
								.string()
								.regex(
									new RegExp(
										'^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$',
									),
								),
							z
								.string()
								.regex(
									new RegExp(
										'^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$',
									),
								),
						]),
					)
					.optional(),
				excludedPaths: z
					.array(
						z.string().max(255).regex(new RegExp('^\\/(?:[^\\s*?#]+\\*?)?$')),
					)
					.optional(),
				ignoredTrackingOrigins: z.array(z.string().min(1).max(255)).optional(),
				reportingTimezone: z
					.union([z.string().min(1), z.literal('')])
					.optional(),
				sessionReplay: z.boolean().optional(),
				trackingIssueWarningsDisabled: z.boolean().optional(),
			})
			.optional(),
	}),
	z.looseObject({
		id: z.string().optional(),
		domain: z.string().optional(),
		name: z.string().nullable().optional(),
		status: z.string().optional(),
		isPublic: z.boolean().optional(),
		createdAt: z.string().optional(),
		updatedAt: z.string().optional(),
		deletedAt: z.string().nullable().optional(),
		organizationId: z.string().optional(),
		integrations: z.record(z.string(), z.unknown()).nullable().optional(),
		settings: z
			.looseObject({
				allowedIps: z.array(z.string()).optional(),
				allowedOrigins: z.array(z.string()).optional(),
				excludedIps: z.array(z.string()).optional(),
				excludedPaths: z.array(z.string()).optional(),
				ignoredTrackingOrigins: z.array(z.string()).optional(),
				reportingTimezone: z.string().optional(),
				sessionReplay: z.boolean().optional(),
				trackingIssueWarningsDisabled: z.boolean().optional(),
			})
			.nullable()
			.optional(),
		memberRole: z.string().nullable().optional(),
		replayEnabled: z.boolean().optional(),
	}),
);

export const generatedEndpoints = {
	alarms: {
		create: alarmsCreate.run,
		delete: alarmsDelete.run,
		list: alarmsList.run,
		test: alarmsTest.run,
		update: alarmsUpdate.run,
	},
	annotations: {
		create: annotationsCreate.run,
		delete: annotationsDelete.run,
		getById: annotationsGetById.run,
		githubMarkers: annotationsGithubMarkers.run,
		list: annotationsList.run,
		update: annotationsUpdate.run,
	},
	apiKeys: {
		revokeSelf: apiKeysRevokeSelf.run,
		self: apiKeysSelf.run,
		verify: apiKeysVerify.run,
	},
	autocomplete: {
		get: autocompleteGet.run,
	},
	flags: {
		create: flagsCreate.run,
		delete: flagsDelete.run,
		experimentResults: flagsExperimentResults.run,
		getById: flagsGetById.run,
		getByKey: flagsGetByKey.run,
		list: flagsList.run,
		listChanges: flagsListChanges.run,
		stats: flagsStats.run,
		update: flagsUpdate.run,
	},
	funnels: {
		bulkAnalytics: funnelsBulkAnalytics.run,
		create: funnelsCreate.run,
		delete: funnelsDelete.run,
		getAnalytics: funnelsGetAnalytics.run,
		getAnalyticsByLink: funnelsGetAnalyticsByLink.run,
		getAnalyticsByReferrer: funnelsGetAnalyticsByReferrer.run,
		getById: funnelsGetById.run,
		list: funnelsList.run,
		update: funnelsUpdate.run,
	},
	goals: {
		bulkAnalytics: goalsBulkAnalytics.run,
		create: goalsCreate.run,
		delete: goalsDelete.run,
		getAnalytics: goalsGetAnalytics.run,
		getById: goalsGetById.run,
		list: goalsList.run,
		update: goalsUpdate.run,
	},
	linkFolders: {
		create: linkFoldersCreate.run,
		delete: linkFoldersDelete.run,
		list: linkFoldersList.run,
		update: linkFoldersUpdate.run,
	},
	links: {
		clickCounts: linksClickCounts.run,
		conversions: linksConversions.run,
		create: linksCreate.run,
		delete: linksDelete.run,
		get: linksGet.run,
		list: linksList.run,
		paginated: linksPaginated.run,
		update: linksUpdate.run,
	},
	organizations: {
		clearExpiredInvitations: organizationsClearExpiredInvitations.run,
		getBillingContext: organizationsGetBillingContext.run,
		getEmailNotificationSettings: organizationsGetEmailNotificationSettings.run,
		getPendingInvitations: organizationsGetPendingInvitations.run,
		getPlanUsage: organizationsGetPlanUsage.run,
		updateAvatarSeed: organizationsUpdateAvatarSeed.run,
		updateEmailNotificationSettings:
			organizationsUpdateEmailNotificationSettings.run,
	},
	replays: {
		events: replaysEvents.run,
		issues: replaysIssues.run,
		list: replaysList.run,
		recorded: replaysRecorded.run,
		status: replaysStatus.run,
	},
	sql: {
		query: sqlQuery.run,
		schema: sqlSchema.run,
	},
	statusPage: {
		addMonitor: statusPageAddMonitor.run,
		create: statusPageCreate.run,
		createAssetUploadUrl: statusPageCreateAssetUploadUrl.run,
		createIncident: statusPageCreateIncident.run,
		customDomain: statusPageCustomDomain.run,
		delete: statusPageDelete.run,
		deleteIncident: statusPageDeleteIncident.run,
		get: statusPageGet.run,
		getByDomain: statusPageGetByDomain.run,
		getBySlug: statusPageGetBySlug.run,
		list: statusPageList.run,
		listIncidents: statusPageListIncidents.run,
		listPublic: statusPageListPublic.run,
		removeMonitor: statusPageRemoveMonitor.run,
		reorderMonitors: statusPageReorderMonitors.run,
		setCustomDomain: statusPageSetCustomDomain.run,
		transfer: statusPageTransfer.run,
		update: statusPageUpdate.run,
		updateIncident: statusPageUpdateIncident.run,
		updateMonitorSettings: statusPageUpdateMonitorSettings.run,
		verifyCustomDomain: statusPageVerifyCustomDomain.run,
	},
	targetGroups: {
		create: targetGroupsCreate.run,
		delete: targetGroupsDelete.run,
		list: targetGroupsList.run,
		update: targetGroupsUpdate.run,
	},
	tracker: {
		getCurrentVersions: trackerGetCurrentVersions.run,
		listVersions: trackerListVersions.run,
	},
	uptime: {
		createSchedule: uptimeCreateSchedule.run,
		deleteSchedule: uptimeDeleteSchedule.run,
		getSchedule: uptimeGetSchedule.run,
		getScheduleByWebsiteId: uptimeGetScheduleByWebsiteId.run,
		listSchedules: uptimeListSchedules.run,
		manualCheck: uptimeManualCheck.run,
		pauseSchedule: uptimePauseSchedule.run,
		resumeSchedule: uptimeResumeSchedule.run,
		transfer: uptimeTransfer.run,
		updateSchedule: uptimeUpdateSchedule.run,
	},
	visitorData: {
		delete: visitorDataDelete.run,
		deleteGroup: visitorDataDeleteGroup.run,
		deletionStatus: visitorDataDeletionStatus.run,
		export: visitorDataExport.run,
		groupDeletionStatus: visitorDataGroupDeletionStatus.run,
	},
	websites: {
		agentInstallProgress: websitesAgentInstallProgress.run,
		checkAgentSetup: websitesCheckAgentSetup.run,
		checkAiRobots: websitesCheckAiRobots.run,
		create: websitesCreate.run,
		delete: websitesDelete.run,
		exportDownload: websitesExportDownload.run,
		getById: websitesGetById.run,
		getPublicSummary: websitesGetPublicSummary.run,
		isTrackingSetup: websitesIsTrackingSetup.run,
		list: websitesList.run,
		listWithCharts: websitesListWithCharts.run,
		setupStatus: websitesSetupStatus.run,
		togglePublic: websitesTogglePublic.run,
		trackingRequests: websitesTrackingRequests.run,
		transfer: websitesTransfer.run,
		transferToOrganization: websitesTransferToOrganization.run,
		update: websitesUpdate.run,
		updateSettings: websitesUpdateSettings.run,
	},
} as const;

export const generatedSchemas = {
	'alarms.create': { input: alarmsCreate.input, output: alarmsCreate.output },
	'alarms.delete': { input: alarmsDelete.input, output: alarmsDelete.output },
	'alarms.list': { input: alarmsList.input, output: alarmsList.output },
	'alarms.test': { input: alarmsTest.input, output: alarmsTest.output },
	'alarms.update': { input: alarmsUpdate.input, output: alarmsUpdate.output },
	'annotations.create': {
		input: annotationsCreate.input,
		output: annotationsCreate.output,
	},
	'annotations.delete': {
		input: annotationsDelete.input,
		output: annotationsDelete.output,
	},
	'annotations.getById': {
		input: annotationsGetById.input,
		output: annotationsGetById.output,
	},
	'annotations.githubMarkers': {
		input: annotationsGithubMarkers.input,
		output: annotationsGithubMarkers.output,
	},
	'annotations.list': {
		input: annotationsList.input,
		output: annotationsList.output,
	},
	'annotations.update': {
		input: annotationsUpdate.input,
		output: annotationsUpdate.output,
	},
	'apiKeys.revokeSelf': {
		input: apiKeysRevokeSelf.input,
		output: apiKeysRevokeSelf.output,
	},
	'apiKeys.self': { input: apiKeysSelf.input, output: apiKeysSelf.output },
	'apiKeys.verify': {
		input: apiKeysVerify.input,
		output: apiKeysVerify.output,
	},
	'autocomplete.get': {
		input: autocompleteGet.input,
		output: autocompleteGet.output,
	},
	'flags.create': { input: flagsCreate.input, output: flagsCreate.output },
	'flags.delete': { input: flagsDelete.input, output: flagsDelete.output },
	'flags.experimentResults': {
		input: flagsExperimentResults.input,
		output: flagsExperimentResults.output,
	},
	'flags.getById': { input: flagsGetById.input, output: flagsGetById.output },
	'flags.getByKey': {
		input: flagsGetByKey.input,
		output: flagsGetByKey.output,
	},
	'flags.list': { input: flagsList.input, output: flagsList.output },
	'flags.listChanges': {
		input: flagsListChanges.input,
		output: flagsListChanges.output,
	},
	'flags.stats': { input: flagsStats.input, output: flagsStats.output },
	'flags.update': { input: flagsUpdate.input, output: flagsUpdate.output },
	'funnels.bulkAnalytics': {
		input: funnelsBulkAnalytics.input,
		output: funnelsBulkAnalytics.output,
	},
	'funnels.create': {
		input: funnelsCreate.input,
		output: funnelsCreate.output,
	},
	'funnels.delete': {
		input: funnelsDelete.input,
		output: funnelsDelete.output,
	},
	'funnels.getAnalytics': {
		input: funnelsGetAnalytics.input,
		output: funnelsGetAnalytics.output,
	},
	'funnels.getAnalyticsByLink': {
		input: funnelsGetAnalyticsByLink.input,
		output: funnelsGetAnalyticsByLink.output,
	},
	'funnels.getAnalyticsByReferrer': {
		input: funnelsGetAnalyticsByReferrer.input,
		output: funnelsGetAnalyticsByReferrer.output,
	},
	'funnels.getById': {
		input: funnelsGetById.input,
		output: funnelsGetById.output,
	},
	'funnels.list': { input: funnelsList.input, output: funnelsList.output },
	'funnels.update': {
		input: funnelsUpdate.input,
		output: funnelsUpdate.output,
	},
	'goals.bulkAnalytics': {
		input: goalsBulkAnalytics.input,
		output: goalsBulkAnalytics.output,
	},
	'goals.create': { input: goalsCreate.input, output: goalsCreate.output },
	'goals.delete': { input: goalsDelete.input, output: goalsDelete.output },
	'goals.getAnalytics': {
		input: goalsGetAnalytics.input,
		output: goalsGetAnalytics.output,
	},
	'goals.getById': { input: goalsGetById.input, output: goalsGetById.output },
	'goals.list': { input: goalsList.input, output: goalsList.output },
	'goals.update': { input: goalsUpdate.input, output: goalsUpdate.output },
	'linkFolders.create': {
		input: linkFoldersCreate.input,
		output: linkFoldersCreate.output,
	},
	'linkFolders.delete': {
		input: linkFoldersDelete.input,
		output: linkFoldersDelete.output,
	},
	'linkFolders.list': {
		input: linkFoldersList.input,
		output: linkFoldersList.output,
	},
	'linkFolders.update': {
		input: linkFoldersUpdate.input,
		output: linkFoldersUpdate.output,
	},
	'links.clickCounts': {
		input: linksClickCounts.input,
		output: linksClickCounts.output,
	},
	'links.conversions': {
		input: linksConversions.input,
		output: linksConversions.output,
	},
	'links.create': { input: linksCreate.input, output: linksCreate.output },
	'links.delete': { input: linksDelete.input, output: linksDelete.output },
	'links.get': { input: linksGet.input, output: linksGet.output },
	'links.list': { input: linksList.input, output: linksList.output },
	'links.paginated': {
		input: linksPaginated.input,
		output: linksPaginated.output,
	},
	'links.update': { input: linksUpdate.input, output: linksUpdate.output },
	'organizations.clearExpiredInvitations': {
		input: organizationsClearExpiredInvitations.input,
		output: organizationsClearExpiredInvitations.output,
	},
	'organizations.getBillingContext': {
		input: organizationsGetBillingContext.input,
		output: organizationsGetBillingContext.output,
	},
	'organizations.getEmailNotificationSettings': {
		input: organizationsGetEmailNotificationSettings.input,
		output: organizationsGetEmailNotificationSettings.output,
	},
	'organizations.getPendingInvitations': {
		input: organizationsGetPendingInvitations.input,
		output: organizationsGetPendingInvitations.output,
	},
	'organizations.getPlanUsage': {
		input: organizationsGetPlanUsage.input,
		output: organizationsGetPlanUsage.output,
	},
	'organizations.updateAvatarSeed': {
		input: organizationsUpdateAvatarSeed.input,
		output: organizationsUpdateAvatarSeed.output,
	},
	'organizations.updateEmailNotificationSettings': {
		input: organizationsUpdateEmailNotificationSettings.input,
		output: organizationsUpdateEmailNotificationSettings.output,
	},
	'replays.events': {
		input: replaysEvents.input,
		output: replaysEvents.output,
	},
	'replays.issues': {
		input: replaysIssues.input,
		output: replaysIssues.output,
	},
	'replays.list': { input: replaysList.input, output: replaysList.output },
	'replays.recorded': {
		input: replaysRecorded.input,
		output: replaysRecorded.output,
	},
	'replays.status': {
		input: replaysStatus.input,
		output: replaysStatus.output,
	},
	'sql.query': { input: sqlQuery.input, output: sqlQuery.output },
	'sql.schema': { input: sqlSchema.input, output: sqlSchema.output },
	'statusPage.addMonitor': {
		input: statusPageAddMonitor.input,
		output: statusPageAddMonitor.output,
	},
	'statusPage.create': {
		input: statusPageCreate.input,
		output: statusPageCreate.output,
	},
	'statusPage.createAssetUploadUrl': {
		input: statusPageCreateAssetUploadUrl.input,
		output: statusPageCreateAssetUploadUrl.output,
	},
	'statusPage.createIncident': {
		input: statusPageCreateIncident.input,
		output: statusPageCreateIncident.output,
	},
	'statusPage.customDomain': {
		input: statusPageCustomDomain.input,
		output: statusPageCustomDomain.output,
	},
	'statusPage.delete': {
		input: statusPageDelete.input,
		output: statusPageDelete.output,
	},
	'statusPage.deleteIncident': {
		input: statusPageDeleteIncident.input,
		output: statusPageDeleteIncident.output,
	},
	'statusPage.get': {
		input: statusPageGet.input,
		output: statusPageGet.output,
	},
	'statusPage.getByDomain': {
		input: statusPageGetByDomain.input,
		output: statusPageGetByDomain.output,
	},
	'statusPage.getBySlug': {
		input: statusPageGetBySlug.input,
		output: statusPageGetBySlug.output,
	},
	'statusPage.list': {
		input: statusPageList.input,
		output: statusPageList.output,
	},
	'statusPage.listIncidents': {
		input: statusPageListIncidents.input,
		output: statusPageListIncidents.output,
	},
	'statusPage.listPublic': {
		input: statusPageListPublic.input,
		output: statusPageListPublic.output,
	},
	'statusPage.removeMonitor': {
		input: statusPageRemoveMonitor.input,
		output: statusPageRemoveMonitor.output,
	},
	'statusPage.reorderMonitors': {
		input: statusPageReorderMonitors.input,
		output: statusPageReorderMonitors.output,
	},
	'statusPage.setCustomDomain': {
		input: statusPageSetCustomDomain.input,
		output: statusPageSetCustomDomain.output,
	},
	'statusPage.transfer': {
		input: statusPageTransfer.input,
		output: statusPageTransfer.output,
	},
	'statusPage.update': {
		input: statusPageUpdate.input,
		output: statusPageUpdate.output,
	},
	'statusPage.updateIncident': {
		input: statusPageUpdateIncident.input,
		output: statusPageUpdateIncident.output,
	},
	'statusPage.updateMonitorSettings': {
		input: statusPageUpdateMonitorSettings.input,
		output: statusPageUpdateMonitorSettings.output,
	},
	'statusPage.verifyCustomDomain': {
		input: statusPageVerifyCustomDomain.input,
		output: statusPageVerifyCustomDomain.output,
	},
	'targetGroups.create': {
		input: targetGroupsCreate.input,
		output: targetGroupsCreate.output,
	},
	'targetGroups.delete': {
		input: targetGroupsDelete.input,
		output: targetGroupsDelete.output,
	},
	'targetGroups.list': {
		input: targetGroupsList.input,
		output: targetGroupsList.output,
	},
	'targetGroups.update': {
		input: targetGroupsUpdate.input,
		output: targetGroupsUpdate.output,
	},
	'tracker.getCurrentVersions': {
		input: trackerGetCurrentVersions.input,
		output: trackerGetCurrentVersions.output,
	},
	'tracker.listVersions': {
		input: trackerListVersions.input,
		output: trackerListVersions.output,
	},
	'uptime.createSchedule': {
		input: uptimeCreateSchedule.input,
		output: uptimeCreateSchedule.output,
	},
	'uptime.deleteSchedule': {
		input: uptimeDeleteSchedule.input,
		output: uptimeDeleteSchedule.output,
	},
	'uptime.getSchedule': {
		input: uptimeGetSchedule.input,
		output: uptimeGetSchedule.output,
	},
	'uptime.getScheduleByWebsiteId': {
		input: uptimeGetScheduleByWebsiteId.input,
		output: uptimeGetScheduleByWebsiteId.output,
	},
	'uptime.listSchedules': {
		input: uptimeListSchedules.input,
		output: uptimeListSchedules.output,
	},
	'uptime.manualCheck': {
		input: uptimeManualCheck.input,
		output: uptimeManualCheck.output,
	},
	'uptime.pauseSchedule': {
		input: uptimePauseSchedule.input,
		output: uptimePauseSchedule.output,
	},
	'uptime.resumeSchedule': {
		input: uptimeResumeSchedule.input,
		output: uptimeResumeSchedule.output,
	},
	'uptime.transfer': {
		input: uptimeTransfer.input,
		output: uptimeTransfer.output,
	},
	'uptime.updateSchedule': {
		input: uptimeUpdateSchedule.input,
		output: uptimeUpdateSchedule.output,
	},
	'visitorData.delete': {
		input: visitorDataDelete.input,
		output: visitorDataDelete.output,
	},
	'visitorData.deleteGroup': {
		input: visitorDataDeleteGroup.input,
		output: visitorDataDeleteGroup.output,
	},
	'visitorData.deletionStatus': {
		input: visitorDataDeletionStatus.input,
		output: visitorDataDeletionStatus.output,
	},
	'visitorData.export': {
		input: visitorDataExport.input,
		output: visitorDataExport.output,
	},
	'visitorData.groupDeletionStatus': {
		input: visitorDataGroupDeletionStatus.input,
		output: visitorDataGroupDeletionStatus.output,
	},
	'websites.agentInstallProgress': {
		input: websitesAgentInstallProgress.input,
		output: websitesAgentInstallProgress.output,
	},
	'websites.checkAgentSetup': {
		input: websitesCheckAgentSetup.input,
		output: websitesCheckAgentSetup.output,
	},
	'websites.checkAiRobots': {
		input: websitesCheckAiRobots.input,
		output: websitesCheckAiRobots.output,
	},
	'websites.create': {
		input: websitesCreate.input,
		output: websitesCreate.output,
	},
	'websites.delete': {
		input: websitesDelete.input,
		output: websitesDelete.output,
	},
	'websites.exportDownload': {
		input: websitesExportDownload.input,
		output: websitesExportDownload.output,
	},
	'websites.getById': {
		input: websitesGetById.input,
		output: websitesGetById.output,
	},
	'websites.getPublicSummary': {
		input: websitesGetPublicSummary.input,
		output: websitesGetPublicSummary.output,
	},
	'websites.isTrackingSetup': {
		input: websitesIsTrackingSetup.input,
		output: websitesIsTrackingSetup.output,
	},
	'websites.list': { input: websitesList.input, output: websitesList.output },
	'websites.listWithCharts': {
		input: websitesListWithCharts.input,
		output: websitesListWithCharts.output,
	},
	'websites.setupStatus': {
		input: websitesSetupStatus.input,
		output: websitesSetupStatus.output,
	},
	'websites.togglePublic': {
		input: websitesTogglePublic.input,
		output: websitesTogglePublic.output,
	},
	'websites.trackingRequests': {
		input: websitesTrackingRequests.input,
		output: websitesTrackingRequests.output,
	},
	'websites.transfer': {
		input: websitesTransfer.input,
		output: websitesTransfer.output,
	},
	'websites.transferToOrganization': {
		input: websitesTransferToOrganization.input,
		output: websitesTransferToOrganization.output,
	},
	'websites.update': {
		input: websitesUpdate.input,
		output: websitesUpdate.output,
	},
	'websites.updateSettings': {
		input: websitesUpdateSettings.input,
		output: websitesUpdateSettings.output,
	},
} as const;

export const generatedMeta = {
	'alarms.create': {
		riskLevel: 'write',
		description: 'Creates a new alarm with destinations.',
	},
	'alarms.delete': {
		riskLevel: 'destructive',
		description: 'Deletes an alarm and all its destinations.',
	},
	'alarms.list': {
		riskLevel: 'read',
		description: 'Returns alarms for the organization.',
	},
	'alarms.test': {
		riskLevel: 'destructive',
		description: 'Sends a test notification to all configured channels.',
	},
	'alarms.update': {
		riskLevel: 'write',
		description: 'Updates an existing alarm and its destinations.',
	},
	'annotations.create': {
		riskLevel: 'write',
		description:
			'Creates a new annotation. Requires website update permission.',
	},
	'annotations.delete': {
		riskLevel: 'destructive',
		description:
			'Soft-deletes an annotation. Requires website delete permission.',
	},
	'annotations.getById': {
		riskLevel: 'read',
		description:
			'Returns a single annotation added in Databuddy by id. GitHub markers have no saved copy, so their ids are refused with a bad request. Requires website read permission.',
	},
	'annotations.githubMarkers': {
		riskLevel: 'read',
		description:
			"Returns how far a website's GitHub chart markers reach, the production environments its linked repository deploys to, and the website's choice of environments and releases. Requires website read permission.",
	},
	'annotations.list': {
		riskLevel: 'read',
		description:
			"Returns a website's annotations on a chart type, newest first, with the successful production deploys and published releases of its linked GitHub repository from the last 365 days, as far back as GitHub could be read (annotations.githubMarkers says how far). from, to and sources narrow the list; limit keeps the newest. GitHub markers are read-only. Requires website read permission.",
	},
	'annotations.update': {
		riskLevel: 'write',
		description:
			'Updates an annotation. Members can update their own annotations; owners, admins and API keys can update any.',
	},
	'apiKeys.revokeSelf': {
		riskLevel: 'destructive',
		description:
			'Permanently revokes the API key sending the request, so an agent can discard a key it no longer needs or suspects has leaked. Any valid key can call this, whatever its scopes. This cannot be undone. The key that sends the request stops working at once, for every caller.',
	},
	'apiKeys.self': {
		riskLevel: 'read',
		description:
			'Returns the API key sending the request: its name, organization, scopes, website access, expiry and rate limit. Never returns the secret. Any valid key can call this, whatever its scopes.',
	},
	'apiKeys.verify': {
		riskLevel: 'read',
		description:
			'Validates an API key (from header or body) and optionally checks scopes. Can be used without auth to test a key. Through this plugin the call still needs a configured key; pass the key to check as secret.',
	},
	'autocomplete.get': {
		riskLevel: 'read',
		description: 'Returns autocomplete suggestions for analytics filters.',
	},
	'flags.create': {
		riskLevel: 'write',
		description:
			'Creates a new feature flag. Requires feature flags plan and scope update permission.',
	},
	'flags.delete': {
		riskLevel: 'destructive',
		description:
			'Soft-deletes a flag (archives it). Requires scope delete permission.',
	},
	'flags.experimentResults': {
		riskLevel: 'read',
		description:
			"Compares goal conversion across a flag's variants for visitors the random split assigned, against the control arm, since the versions or their split last changed. With several variants, significance uses Holm's correction. Boolean flags have no random split and are never significant. Requires website read permission.",
	},
	'flags.getById': {
		riskLevel: 'read',
		description: 'Returns a single flag by id. Requires scope read permission.',
	},
	'flags.getByKey': {
		riskLevel: 'read',
		description:
			'Returns a single active flag by key. Requires scope read permission.',
	},
	'flags.list': {
		riskLevel: 'read',
		description:
			'Returns all flags for a website or organization. Requires scope read permission.',
	},
	'flags.listChanges': {
		riskLevel: 'read',
		description:
			"Returns a flag's latest 50 configuration changes, newest first, with who made each one and the flag's settings before and after. Requires scope read permission.",
	},
	'flags.stats': {
		riskLevel: 'read',
		description:
			'Returns recent feature flag evaluation stats for a website. Requires scope read permission.',
	},
	'flags.update': {
		riskLevel: 'write',
		description: 'Updates an existing flag. Requires scope update permission.',
	},
	'funnels.bulkAnalytics': {
		riskLevel: 'read',
		description:
			"Returns conversion analytics for several funnels over one period. A funnel that can't be measured reports why instead of failing the rest. Requires website read permission.",
	},
	'funnels.create': {
		riskLevel: 'write',
		description:
			'Creates a new funnel. Requires funnels feature and website update permission.',
	},
	'funnels.delete': {
		riskLevel: 'destructive',
		description: 'Soft-deletes a funnel. Requires website delete permission.',
	},
	'funnels.getAnalytics': {
		riskLevel: 'read',
		description:
			'Returns funnel conversion analytics. Requires website read permission.',
	},
	'funnels.getAnalyticsByLink': {
		riskLevel: 'read',
		description:
			"Returns funnel analytics for the visitors who arrived through one of the organization's short links: those whose landing page carried the source, medium and campaign UTMs the link's destination sets. A link whose destination sets none has no visitors to follow. Requires website read permission.",
	},
	'funnels.getAnalyticsByReferrer': {
		riskLevel: 'read',
		description:
			'Returns funnel analytics broken down by referrer. Requires website read permission.',
	},
	'funnels.getById': {
		riskLevel: 'read',
		description:
			'Returns a single funnel by id; website is resolved from the funnel. Requires website read permission.',
	},
	'funnels.list': {
		riskLevel: 'read',
		description:
			'Returns all funnels for a website. Requires website read permission.',
	},
	'funnels.update': {
		riskLevel: 'write',
		description:
			'Updates an existing funnel. Requires website update permission.',
	},
	'goals.bulkAnalytics': {
		riskLevel: 'read',
		description:
			'Returns conversion analytics for multiple goals. Requires website read permission.',
	},
	'goals.create': {
		riskLevel: 'write',
		description:
			'Creates a new conversion goal. Requires goals feature and website update permission.',
	},
	'goals.delete': {
		riskLevel: 'destructive',
		description: 'Soft-deletes a goal. Requires website delete permission.',
	},
	'goals.getAnalytics': {
		riskLevel: 'read',
		description:
			'Returns conversion analytics for a single goal. Requires website read permission.',
	},
	'goals.getById': {
		riskLevel: 'read',
		description:
			'Returns a single goal by id; website is resolved from the goal. Requires website read permission.',
	},
	'goals.list': {
		riskLevel: 'read',
		description:
			'Returns all goals for a website. Requires website read permission.',
	},
	'goals.update': {
		riskLevel: 'write',
		description:
			'Updates an existing goal. Requires website update permission.',
	},
	'linkFolders.create': {
		riskLevel: 'write',
		description:
			'Creates a folder used to organize short links. Requires write:links scope.',
	},
	'linkFolders.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a link folder and moves contained links to Unfiled. Requires write:links scope.',
	},
	'linkFolders.list': {
		riskLevel: 'read',
		description:
			'Returns folders used to organize short links inside an organization. Requires read:links scope.',
	},
	'linkFolders.update': {
		riskLevel: 'write',
		description: 'Updates a link folder. Requires write:links scope.',
	},
	'links.clickCounts': {
		riskLevel: 'read',
		description:
			"Returns lifetime clicks and clicks in the last 7 days for up to 100 of the organization's links in one call. Links that aren't the organization's are left out. Requires read:links scope.",
	},
	'links.conversions': {
		riskLevel: 'read',
		description:
			"For one short link and range: the visitors who arrived on the organization's website through it, matched on exactly the UTMs its destination sets (a visit carrying any UTM the link leaves unset doesn't match), and how many of them reached each active goal and each step of the most recently changed funnels. sameUtms lists the organization's other links to that website with the same UTMs, whose visitors can't be told apart and are counted here too. For revenue from the same visitors, read revenue_overview filtered by arrived_via_link with this link's ID. Status untagged means the destination sets no UTMs; elsewhere means it isn't one of the organization's websites. Requires read:links scope and website read permission.",
	},
	'links.create': {
		riskLevel: 'write',
		description:
			'Creates a new short link. To file it, pass folderId for an existing folder, or folder ({ name, slug? }) to use the folder with that slug and create it if missing; the slug defaults to one derived from name. Requires write:links scope.',
	},
	'links.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a link by id. Requires write:links scope.',
	},
	'links.get': {
		riskLevel: 'read',
		description:
			'Returns a single link by id; the organization is resolved from the link. Requires read:links scope.',
	},
	'links.list': {
		riskLevel: 'read',
		description:
			'Returns up to the 1000 most recent links for the organization. Optional organizationId defaults to the active organization from the session. Use the paginated endpoint for larger organizations. Requires read:links scope.',
	},
	'links.paginated': {
		riskLevel: 'read',
		description:
			'Returns a page of links for the organization with server-side search, sort, type filter, and offset pagination. Set includeTotal only when an exact filtered count is needed. Requires read:links scope.',
	},
	'links.update': {
		riskLevel: 'write',
		description: 'Updates an existing link. Requires write:links scope.',
	},
	'organizations.clearExpiredInvitations': {
		riskLevel: 'write',
		description:
			'Deletes expired and accepted invitations for an organization.',
	},
	'organizations.getBillingContext': {
		riskLevel: 'read',
		description:
			'Returns billing context for the requested website or active organization, with a free-tier fallback.',
	},
	'organizations.getEmailNotificationSettings': {
		riskLevel: 'read',
		description: 'Returns email notification settings for an organization.',
	},
	'organizations.getPendingInvitations': {
		riskLevel: 'read',
		description: 'Returns pending invitations for an organization.',
	},
	'organizations.getPlanUsage': {
		riskLevel: 'read',
		description:
			"Returns the organization's usage against its plan limits: counted resources and projected monthly uptime checks. Null when billing is off.",
	},
	'organizations.updateAvatarSeed': {
		riskLevel: 'write',
		description:
			'Updates organization avatar seed. Requires org update permission.',
	},
	'organizations.updateEmailNotificationSettings': {
		riskLevel: 'write',
		description:
			'Updates email notification settings for an organization. Requires org update permission.',
	},
	'replays.events': {
		riskLevel: 'read',
		description:
			"Returns a page of download URLs for a session's recording. With allParts, pages run through the whole recording in playback order, with the session metadata on the first page: pass nextCursor as cursor until it is null. Without it, a page covers one part: select partId from parts and pass nextCursor as cursor within that part; metadataOnly returns status without download URLs. Requires website read permission and replay enabled. API key scope: read:data.",
	},
	'replays.issues': {
		riskLevel: 'read',
		description:
			"Groups the last week's unanswered clicks in processed recordings by page and element, most widespread first. Requires website read permission and replay enabled for the website. API key scope: read:data.",
	},
	'replays.list': {
		riskLevel: 'read',
		description:
			'Lists recordings by identified-user email, profile id, current traits, recording start time, and behavior. Requires website read permission (read:data for API keys) and replay enabled. Check hasMore and truncated before treating results as exhaustive.',
	},
	'replays.recorded': {
		riskLevel: 'read',
		description:
			'Returns the given session ids that have a processed recording, so other pages can link to the replay. Empty when session replay is off for the website. Requires website read permission. API key scope: read:data.',
	},
	'replays.status': {
		riskLevel: 'read',
		description:
			"Returns a session recording's parts and how it ended, without download URLs or session metadata, so a viewer can tell when more footage has arrived. Requires website read permission and replay enabled. API key scope: read:data.",
	},
	'sql.query': {
		riskLevel: 'read',
		description:
			'Runs one read-only ClickHouse SELECT or WITH query over the selected websites. Pass websiteId or websiteIds. All sites must belong to one organization and the caller needs read permission for each (read:data for API keys). Returns up to limit rows (default 10000, at most 50000); truncated is true when the query had more. Queries stop after 20 seconds, 5 GB read, or a 10 MB result. GET /sql/schema lists the tables and columns.',
	},
	'sql.schema': {
		riskLevel: 'read',
		description:
			'Lists the analytics tables and columns POST /sql/query can read, with column types and the counting rules for each table.',
	},
	'statusPage.addMonitor': {
		riskLevel: 'write',
		description:
			'Adds a monitor to a status page. Requires write:status_pages scope.',
	},
	'statusPage.create': {
		riskLevel: 'write',
		description: 'Creates a status page. Requires write:status_pages scope.',
	},
	'statusPage.createAssetUploadUrl': {
		riskLevel: 'write',
		description:
			'Returns a short-lived presigned URL for uploading a status page logo or favicon. Requires write:status_pages scope.',
	},
	'statusPage.createIncident': {
		riskLevel: 'destructive',
		description:
			'Creates a new status page incident. Requires write:status_pages scope. Publishes the incident on the public status page.',
	},
	'statusPage.customDomain': {
		riskLevel: 'read',
		description:
			'Returns the custom domain, the DNS records it needs, and whether each one is in place. Requires read:status_pages scope.',
	},
	'statusPage.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a status page. Requires write:status_pages scope.',
	},
	'statusPage.deleteIncident': {
		riskLevel: 'destructive',
		description:
			'Deletes a status page incident. Requires write:status_pages scope.',
	},
	'statusPage.get': {
		riskLevel: 'read',
		description:
			'Returns status page details including monitors. Requires read:status_pages scope.',
	},
	'statusPage.getByDomain': {
		riskLevel: 'read',
		description: 'Get public status page by custom domain.',
	},
	'statusPage.getBySlug': {
		riskLevel: 'read',
		description: 'Get public status page.',
	},
	'statusPage.list': {
		riskLevel: 'read',
		description:
			'Lists status pages for an organization. Requires read:status_pages scope.',
	},
	'statusPage.listIncidents': {
		riskLevel: 'read',
		description:
			'Lists incidents for a status page. Requires read:status_pages scope.',
	},
	'statusPage.listPublic': {
		riskLevel: 'read',
		description: 'List public status pages for sitemap generation.',
	},
	'statusPage.removeMonitor': {
		riskLevel: 'write',
		description:
			'Removes a monitor from a status page. Requires write:status_pages scope.',
	},
	'statusPage.reorderMonitors': {
		riskLevel: 'write',
		description:
			'Sets the display order of every monitor on a status page. Requires write:status_pages scope.',
	},
	'statusPage.setCustomDomain': {
		riskLevel: 'write',
		description:
			'Sets the hostname a status page should be served on, or removes it when null. The domain serves the page only after verifyCustomDomain reports it active. Requires write:status_pages scope.',
	},
	'statusPage.transfer': {
		riskLevel: 'destructive',
		description:
			'Transfers a status page to another organization. Requires write:status_pages scope on source and target.',
	},
	'statusPage.update': {
		riskLevel: 'write',
		description:
			'Updates status page details. Requires write:status_pages scope.',
	},
	'statusPage.updateIncident': {
		riskLevel: 'destructive',
		description:
			'Posts an update to a status page incident. Requires write:status_pages scope. Publishes the update on the public status page.',
	},
	'statusPage.updateMonitorSettings': {
		riskLevel: 'write',
		description:
			'Updates visibility settings for a status page monitor. Requires write:status_pages scope.',
	},
	'statusPage.verifyCustomDomain': {
		riskLevel: 'write',
		description:
			'Checks the ownership TXT record and connects the custom domain. It goes live once its DNS points at Databuddy; until then the status is connecting. Requires write:status_pages scope.',
	},
	'targetGroups.create': {
		riskLevel: 'write',
		description:
			'Creates a new target group. Requires feature flag update permission.',
	},
	'targetGroups.delete': {
		riskLevel: 'destructive',
		description:
			'Soft-deletes a target group. Requires feature flag delete permission.',
	},
	'targetGroups.list': {
		riskLevel: 'read',
		description:
			'Returns all target groups for a website. Requires feature flag read permission.',
	},
	'targetGroups.update': {
		riskLevel: 'write',
		description:
			'Updates an existing target group. Requires feature flag update permission.',
	},
	'tracker.getCurrentVersions': {
		riskLevel: 'read',
		description: 'Returns the current tracker script versions with SRI hashes.',
	},
	'tracker.listVersions': {
		riskLevel: 'read',
		description: 'Returns all tracker script versions.',
	},
	'uptime.createSchedule': {
		riskLevel: 'write',
		description: 'Creates an uptime monitor. Requires write:monitors scope.',
	},
	'uptime.deleteSchedule': {
		riskLevel: 'destructive',
		description: 'Deletes an uptime schedule. Requires write:monitors scope.',
	},
	'uptime.getSchedule': {
		riskLevel: 'read',
		description:
			'Returns schedule with BullMQ scheduler status. Requires read:monitors scope.',
	},
	'uptime.getScheduleByWebsiteId': {
		riskLevel: 'read',
		description:
			'Returns uptime schedule for a website with BullMQ scheduler status. Requires read:monitors scope.',
	},
	'uptime.listSchedules': {
		riskLevel: 'read',
		description:
			'Returns uptime schedules for one organization or all accessible organizations. Requires read:monitors scope.',
	},
	'uptime.manualCheck': {
		riskLevel: 'write',
		description:
			'Triggers an immediate uptime check for a monitor. Monitor must not be paused. Requires write:monitors scope.',
	},
	'uptime.pauseSchedule': {
		riskLevel: 'write',
		description: 'Pauses an uptime schedule. Requires write:monitors scope.',
	},
	'uptime.resumeSchedule': {
		riskLevel: 'write',
		description: 'Resumes an uptime schedule. Requires write:monitors scope.',
	},
	'uptime.transfer': {
		riskLevel: 'destructive',
		description:
			'Transfers an uptime monitor to another organization. Requires write:monitors scope on source and target.',
	},
	'uptime.updateSchedule': {
		riskLevel: 'write',
		description: 'Updates an uptime schedule. Requires write:monitors scope.',
	},
	'visitorData.delete': {
		riskLevel: 'destructive',
		description:
			'Erases everything stored about one visitor of a website: events, identity, traits, and replays. While earlier deletions are still being applied, answers 429 with Retry-After and records nothing; send the same request again then. Requires visitor data delete permission (delete:visitor_data or manage:websites for API keys).',
	},
	'visitorData.deleteGroup': {
		riskLevel: 'destructive',
		description:
			"Erases what was recorded for one group of a website, such as a deleted customer organization: page views, custom events, and outgoing link clicks whose group_<type> property is the key, the group's traits, and the account labels and review derived from them. The people in the group are not erased; delete each one's visitor data separately. An event carrying the key is erased whole, including any other group properties it has. While earlier deletions are still being applied, answers 429 with Retry-After and records nothing; send the same request again then. Requires visitor data delete permission (delete:visitor_data or manage:websites for API keys).",
	},
	'visitorData.deletionStatus': {
		riskLevel: 'read',
		description:
			'Reports whether a visitor data deletion has finished. Completed means the reapply window closed and nothing the request covers remains. Requires visitor data delete permission (delete:visitor_data or manage:websites for API keys).',
	},
	'visitorData.export': {
		riskLevel: 'read',
		description:
			'Exports everything stored about one visitor of a website, for an access or portability request. Requires website delete permission. API key scope: manage:websites.',
	},
	'visitorData.groupDeletionStatus': {
		riskLevel: 'read',
		description:
			'Reports whether a group data deletion has finished. Completed means the reapply window closed and nothing the request covers remains. Requires visitor data delete permission (delete:visitor_data or manage:websites for API keys).',
	},
	'websites.agentInstallProgress': {
		riskLevel: 'read',
		description:
			'Reads the latest install report a coding agent posted for a website, or for one setup session when setupSession is given. Requires website read permission.',
	},
	'websites.checkAgentSetup': {
		riskLevel: 'read',
		description:
			"Requests the website's homepage and llms.txt as GPTBot and reports whether each request was recorded through @databuddy/sdk/agents or a Vercel log drain, the HTTP status each request got, and which bot protection blocked it. Also reports the homepage status for a regular browser, so a bot rule can be told apart from a site that is down. Requires website read permission.",
	},
	'websites.checkAiRobots': {
		riskLevel: 'read',
		description:
			"Reads the website's robots.txt and reports, for each AI crawler user agent, whether it is allowed, partly blocked, or blocked, and since when a blocked crawler has been blocked. Requires website read permission.",
	},
	'websites.create': {
		riskLevel: 'write',
		description: 'Creates a website. Requires organization create permission.',
	},
	'websites.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a website. Requires delete permission.',
	},
	'websites.exportDownload': {
		riskLevel: 'read',
		description: 'Downloads analytics export. Requires read permission.',
	},
	'websites.getById': {
		riskLevel: 'read',
		description: 'Returns a website by id. Requires website read permission.',
	},
	'websites.getPublicSummary': {
		riskLevel: 'read',
		description:
			'Returns minimal public-overview metadata for a website (id, domain, name, status, reporting timezone). Public websites only.',
	},
	'websites.isTrackingSetup': {
		riskLevel: 'read',
		description:
			'Checks if tracking is set up for a website. Requires website read permission.',
	},
	'websites.list': {
		riskLevel: 'read',
		description: 'Returns websites for the active organization.',
	},
	'websites.listWithCharts': {
		riskLevel: 'read',
		description: 'Returns websites with chart data and active users.',
	},
	'websites.setupStatus': {
		riskLevel: 'read',
		description:
			'What a website sent for each feature over the last 30 days: page views and how many came from identified visitors, Web Vitals, errors, custom events from browsers and from servers, outgoing link clicks, AI crawler reads reported by its server, payments and how many carry a visitor, session recordings, and accounts sent with group(). Requires website read permission.',
	},
	'websites.togglePublic': {
		riskLevel: 'destructive',
		description:
			'Toggles website public/private. Requires update permission. Making a website public lets anyone read its overview analytics.',
	},
	'websites.trackingRequests': {
		riskLevel: 'read',
		description:
			'What a website sent over the last 7 days: events counted, and event requests turned away (one request can carry several events), grouped by why: bots, excluded by its own rules, from another domain, outside its IP allowlist, unreadable data with the most common field problem, or other. Requires website read permission.',
	},
	'websites.transfer': {
		riskLevel: 'destructive',
		description: 'Transfers a website to another organization.',
	},
	'websites.transferToOrganization': {
		riskLevel: 'destructive',
		description: 'Transfers website to target organization.',
	},
	'websites.update': {
		riskLevel: 'write',
		description: 'Updates a website. Requires update permission.',
	},
	'websites.updateSettings': {
		riskLevel: 'write',
		description: 'Updates website settings. Requires update permission.',
	},
} as const;
