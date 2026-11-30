import type { ApiRequestOptions } from 'corsair/http';
import { z } from 'zod';
import type { DatabuddyContext } from '..';
import { requestDatabuddy } from '../client';

function operation<Input extends z.ZodType, Output>(
	input: Input,
	output: z.ZodType<Output>,
	request: (args: z.output<Input>) => ApiRequestOptions,
) {
	return {
		input,
		output,
		execute: (ctx: DatabuddyContext, args: z.input<Input>) =>
			requestDatabuddy(ctx.key, request(input.parse(args)), output),
	};
}

const alarmsList = operation(
	z.object({
		body: z.looseObject({ organizationId: z.string().optional() }).optional(),
	}),
	z.array(
		z.looseObject({
			id: z.string(),
			organizationId: z.string(),
			websiteId: z.union([z.string(), z.null()]),
			name: z.string(),
			description: z.union([z.string(), z.null()]),
			enabled: z.boolean(),
			triggerType: z.string(),
			triggerConditions: z.record(z.string(), z.json()),
			state: z.union([z.string(), z.null()]),
			stateChangedAt: z.union([z.string(), z.null()]),
			lastFiredAt: z.union([z.string(), z.null()]),
			createdAt: z.string(),
			updatedAt: z.string(),
			needsSettings: z.boolean(),
			destinations: z.array(
				z.looseObject({
					id: z.string(),
					alarmId: z.string(),
					type: z.string(),
					identifier: z.string(),
					config: z.record(z.string(), z.json()),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
		}),
	),
	(args) => ({
		method: 'POST',
		url: '/alarms/list',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const alarmsCreate = operation(
	z.object({
		body: z.looseObject({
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
			triggerConditions: z.record(z.string(), z.json()),
			destinations: z
				.array(
					z.union([
						z.looseObject({
							type: z.literal('webhook'),
							identifier: z.string(),
							config: z
								.looseObject({
									headers: z
										.record(z.string(), z.string().max(2048))
										.optional(),
									method: z.enum(['GET', 'POST', 'PUT', 'PATCH']).optional(),
								})
								.catchall(z.json())
								.optional(),
						}),
						z.looseObject({
							type: z.literal('pagerduty'),
							identifier: z.string().regex(new RegExp('^[A-Za-z0-9]{32}$')),
							config: z
								.looseObject({ region: z.enum(['us', 'eu']).optional() })
								.catchall(z.json())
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
							identifier: z.string(),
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
	}),
	z.looseObject({
		id: z.string(),
		organizationId: z.string(),
		websiteId: z.union([z.string(), z.null()]),
		name: z.string(),
		description: z.union([z.string(), z.null()]),
		enabled: z.boolean(),
		triggerType: z.string(),
		triggerConditions: z.record(z.string(), z.json()),
		state: z.union([z.string(), z.null()]),
		stateChangedAt: z.union([z.string(), z.null()]),
		lastFiredAt: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
		needsSettings: z.boolean(),
		destinations: z.array(
			z.looseObject({
				id: z.string(),
				alarmId: z.string(),
				type: z.string(),
				identifier: z.string(),
				config: z.record(z.string(), z.json()),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
	}),
	(args) => ({
		method: 'POST',
		url: '/alarms/create',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const alarmsUpdate = operation(
	z.object({
		body: z.looseObject({
			alarmId: z.string(),
			name: z.string().min(1).optional(),
			description: z.union([z.string(), z.null()]).optional(),
			enabled: z.boolean().optional(),
			websiteId: z.union([z.string(), z.null()]).optional(),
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
									headers: z
										.record(z.string(), z.string().max(2048))
										.optional(),
									method: z.enum(['GET', 'POST', 'PUT', 'PATCH']).optional(),
								})
								.catchall(z.json())
								.optional(),
						}),
						z.looseObject({
							type: z.literal('pagerduty'),
							identifier: z.string().regex(new RegExp('^[A-Za-z0-9]{32}$')),
							config: z
								.looseObject({ region: z.enum(['us', 'eu']).optional() })
								.catchall(z.json())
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
							identifier: z.string(),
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
	}),
	z.looseObject({
		id: z.string(),
		organizationId: z.string(),
		websiteId: z.union([z.string(), z.null()]),
		name: z.string(),
		description: z.union([z.string(), z.null()]),
		enabled: z.boolean(),
		triggerType: z.string(),
		triggerConditions: z.record(z.string(), z.json()),
		state: z.union([z.string(), z.null()]),
		stateChangedAt: z.union([z.string(), z.null()]),
		lastFiredAt: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
		needsSettings: z.boolean(),
		destinations: z.array(
			z.looseObject({
				id: z.string(),
				alarmId: z.string(),
				type: z.string(),
				identifier: z.string(),
				config: z.record(z.string(), z.json()),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
	}),
	(args) => ({
		method: 'POST',
		url: '/alarms/update',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const alarmsDelete = operation(
	z.object({ body: z.looseObject({ alarmId: z.string() }) }),
	z.looseObject({ success: z.literal(true) }),
	(args) => ({
		method: 'POST',
		url: '/alarms/delete',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const alarmsTest = operation(
	z.object({ body: z.looseObject({ alarmId: z.string() }) }),
	z.looseObject({
		results: z.array(
			z.looseObject({
				success: z.boolean(),
				channel: z.string(),
				error: z.string().optional(),
				permanent: z.boolean().optional(),
				incidentLeftOpen: z.boolean().optional(),
			}),
		),
	}),
	(args) => ({
		method: 'POST',
		url: '/alarms/test',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const annotationsList = operation(
	z.object({
		body: z.looseObject({
			websiteId: z.string(),
			chartType: z.enum(['metrics']),
			chartContext: z
				.looseObject({
					dateRange: z.looseObject({
						start_date: z.string(),
						end_date: z.string(),
						granularity: z.enum(['hourly', 'daily', 'weekly', 'monthly']),
					}),
					filters: z
						.array(
							z.looseObject({
								field: z.string(),
								operator: z.enum(['eq', 'ne', 'gt', 'lt', 'contains']),
								value: z.string(),
							}),
						)
						.optional(),
					metrics: z.array(z.string()).optional(),
					tabId: z.string().optional(),
				})
				.optional(),
			from: z.string().optional(),
			to: z.string().optional(),
			sources: z
				.array(z.enum(['databuddy', 'github_deployment', 'github_release']))
				.min(1)
				.optional(),
			limit: z.number().int().min(1).max(1000).optional(),
		}),
	}),
	z.array(
		z.looseObject({
			annotationType: z.string(),
			chartContext: z.looseObject({
				dateRange: z.looseObject({
					start_date: z.string(),
					end_date: z.string(),
					granularity: z.string(),
				}),
				filters: z
					.array(
						z.looseObject({
							field: z.string(),
							operator: z.string(),
							value: z.string(),
						}),
					)
					.optional(),
				metrics: z.array(z.string()).optional(),
				tabId: z.string().optional(),
			}),
			chartType: z.string(),
			color: z.string(),
			createdAt: z.string(),
			createdBy: z.union([z.string(), z.null()]),
			deletedAt: z.union([z.string(), z.null()]),
			id: z.string(),
			isPublic: z.boolean(),
			source: z.string().optional(),
			sourceUrl: z.union([z.string(), z.null()]).optional(),
			tags: z.union([z.array(z.string()), z.null()]),
			text: z.string(),
			updatedAt: z.string(),
			websiteId: z.string(),
			xEndValue: z.union([z.string(), z.null()]),
			xValue: z.string(),
			yValue: z.union([z.number(), z.null()]),
		}),
	),
	(args) => ({
		method: 'POST',
		url: '/annotations/list',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const annotationsGithubMarkers = operation(
	z.object({ body: z.looseObject({ websiteId: z.string() }) }),
	z.looseObject({
		complete: z.boolean(),
		coveredFrom: z.union([z.string(), z.null()]),
		environmentMatch: z.union([z.string(), z.null()]),
		environments: z.array(
			z.looseObject({ deploys: z.number(), name: z.string() }),
		),
		releases: z.boolean(),
		repository: z.union([z.string(), z.null()]),
		selectedEnvironments: z.union([z.array(z.string()), z.null()]),
		suggestedEnvironments: z.union([z.array(z.string()), z.null()]),
		state: z.string(),
	}),
	(args) => ({
		method: 'POST',
		url: '/annotations/githubMarkers',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const annotationsGetById = operation(
	z.object({ body: z.looseObject({ id: z.string() }) }),
	z.looseObject({
		annotationType: z.string(),
		chartContext: z.looseObject({
			dateRange: z.looseObject({
				start_date: z.string(),
				end_date: z.string(),
				granularity: z.string(),
			}),
			filters: z
				.array(
					z.looseObject({
						field: z.string(),
						operator: z.string(),
						value: z.string(),
					}),
				)
				.optional(),
			metrics: z.array(z.string()).optional(),
			tabId: z.string().optional(),
		}),
		chartType: z.string(),
		color: z.string(),
		createdAt: z.string(),
		createdBy: z.union([z.string(), z.null()]),
		deletedAt: z.union([z.string(), z.null()]),
		id: z.string(),
		isPublic: z.boolean(),
		source: z.string().optional(),
		sourceUrl: z.union([z.string(), z.null()]).optional(),
		tags: z.union([z.array(z.string()), z.null()]),
		text: z.string(),
		updatedAt: z.string(),
		websiteId: z.string(),
		xEndValue: z.union([z.string(), z.null()]),
		xValue: z.string(),
		yValue: z.union([z.number(), z.null()]),
	}),
	(args) => ({
		method: 'POST',
		url: '/annotations/getById',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const annotationsCreate = operation(
	z.object({
		body: z.looseObject({
			annotationType: z.enum(['point', 'line', 'range']),
			xValue: z.string(),
			xEndValue: z.string().optional(),
			websiteId: z.string(),
			chartType: z.enum(['metrics']),
			chartContext: z.looseObject({
				dateRange: z.looseObject({
					start_date: z.string(),
					end_date: z.string(),
					granularity: z.enum(['hourly', 'daily', 'weekly', 'monthly']),
				}),
				filters: z
					.array(
						z.looseObject({
							field: z.string(),
							operator: z.enum(['eq', 'ne', 'gt', 'lt', 'contains']),
							value: z.string(),
						}),
					)
					.optional(),
				metrics: z.array(z.string()).optional(),
				tabId: z.string().optional(),
			}),
			yValue: z.number().optional(),
			text: z.string().min(1).max(500),
			tags: z.array(z.string()).optional(),
			color: z.string().optional(),
			isPublic: z.boolean().optional(),
		}),
	}),
	z.looseObject({
		annotationType: z.string(),
		chartContext: z.looseObject({
			dateRange: z.looseObject({
				start_date: z.string(),
				end_date: z.string(),
				granularity: z.string(),
			}),
			filters: z
				.array(
					z.looseObject({
						field: z.string(),
						operator: z.string(),
						value: z.string(),
					}),
				)
				.optional(),
			metrics: z.array(z.string()).optional(),
			tabId: z.string().optional(),
		}),
		chartType: z.string(),
		color: z.string(),
		createdAt: z.string(),
		createdBy: z.union([z.string(), z.null()]),
		deletedAt: z.union([z.string(), z.null()]),
		id: z.string(),
		isPublic: z.boolean(),
		source: z.string().optional(),
		sourceUrl: z.union([z.string(), z.null()]).optional(),
		tags: z.union([z.array(z.string()), z.null()]),
		text: z.string(),
		updatedAt: z.string(),
		websiteId: z.string(),
		xEndValue: z.union([z.string(), z.null()]),
		xValue: z.string(),
		yValue: z.union([z.number(), z.null()]),
	}),
	(args) => ({
		method: 'POST',
		url: '/annotations/create',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const annotationsUpdate = operation(
	z.object({
		body: z.looseObject({
			id: z.string(),
			text: z.string().min(1).max(500).optional(),
			tags: z.array(z.string()).optional(),
			color: z.string().optional(),
			isPublic: z.boolean().optional(),
		}),
	}),
	z.looseObject({
		annotationType: z.string(),
		chartContext: z.looseObject({
			dateRange: z.looseObject({
				start_date: z.string(),
				end_date: z.string(),
				granularity: z.string(),
			}),
			filters: z
				.array(
					z.looseObject({
						field: z.string(),
						operator: z.string(),
						value: z.string(),
					}),
				)
				.optional(),
			metrics: z.array(z.string()).optional(),
			tabId: z.string().optional(),
		}),
		chartType: z.string(),
		color: z.string(),
		createdAt: z.string(),
		createdBy: z.union([z.string(), z.null()]),
		deletedAt: z.union([z.string(), z.null()]),
		id: z.string(),
		isPublic: z.boolean(),
		source: z.string().optional(),
		sourceUrl: z.union([z.string(), z.null()]).optional(),
		tags: z.union([z.array(z.string()), z.null()]),
		text: z.string(),
		updatedAt: z.string(),
		websiteId: z.string(),
		xEndValue: z.union([z.string(), z.null()]),
		xValue: z.string(),
		yValue: z.union([z.number(), z.null()]),
	}),
	(args) => ({
		method: 'POST',
		url: '/annotations/update',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const annotationsDelete = operation(
	z.object({ body: z.looseObject({ id: z.string() }) }),
	z.looseObject({ success: z.literal(true) }),
	(args) => ({
		method: 'POST',
		url: '/annotations/delete',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const apiKeysSelf = operation(
	z.object({}),
	z.looseObject({
		id: z.string(),
		name: z.string(),
		prefix: z.string(),
		start: z.string(),
		type: z.string(),
		enabled: z.boolean(),
		status: z.string(),
		scopes: z.array(z.string()),
		tags: z.array(z.string()),
		expiresAt: z.union([z.string(), z.null()]),
		revokedAt: z.union([z.string(), z.null()]),
		lastUsedAt: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
		description: z.union([z.string(), z.null()]).optional(),
		resources: z.record(z.string(), z.array(z.string())).optional(),
		ratelimit: z
			.looseObject({
				enabled: z.boolean(),
				max: z.union([
					z.number().int().min(-9007199254740991).max(9007199254740991).gt(0),
					z.null(),
				]),
				window: z.union([
					z.number().int().min(-9007199254740991).max(9007199254740991).gt(0),
					z.null(),
				]),
			})
			.optional(),
		organizationId: z.string(),
	}),
	() => ({ method: 'GET', url: '/apikeys/self' }),
);
const flagsList = operation(
	z.object({
		body: z.looseObject({
			websiteId: z.string().optional(),
			organizationId: z.string().optional(),
			status: z.enum(['active', 'inactive', 'archived']).optional(),
			limit: z.number().int().min(1).max(200).optional(),
			offset: z.number().int().min(0).max(9007199254740991).optional(),
		}),
	}),
	z.array(
		z.looseObject({
			id: z.string(),
			key: z.string(),
			name: z.union([z.string(), z.null()]),
			description: z.union([z.string(), z.null()]),
			type: z.string(),
			status: z.string(),
			defaultValue: z.boolean(),
			payload: z.union([z.record(z.string(), z.json()), z.null()]),
			rules: z.union([z.array(z.json()), z.null()]),
			persistAcrossAuth: z.boolean(),
			rolloutPercentage: z.union([
				z.number().int().min(-2147483648).max(2147483647),
				z.null(),
			]),
			rolloutBy: z.union([z.string(), z.null()]),
			bucketingVersion: z.number().int().min(-2147483648).max(2147483647),
			websiteId: z.union([z.string(), z.null()]),
			organizationId: z.union([z.string(), z.null()]),
			userId: z.union([z.string(), z.null()]),
			createdBy: z.union([z.string(), z.null()]),
			variants: z.union([
				z.array(
					z.looseObject({
						key: z.string().min(1).max(50),
						value: z.json().optional(),
						weight: z.number().min(0).max(100).optional(),
						description: z.string().optional(),
						type: z.string(),
					}),
				),
				z.null(),
			]),
			dependencies: z.union([z.array(z.string()), z.null()]),
			targetGroupIds: z.union([z.array(z.string()), z.null()]),
			environment: z.union([z.string(), z.null()]),
			createdAt: z.string(),
			updatedAt: z.string(),
			deletedAt: z.union([z.string(), z.null()]),
			targetGroups: z
				.array(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						description: z.union([z.string(), z.null()]),
						color: z.string(),
						rules: z.array(z.json()),
						websiteId: z.string(),
						createdBy: z.union([z.string(), z.null()]),
						createdAt: z.string(),
						updatedAt: z.string(),
						deletedAt: z.union([z.string(), z.null()]),
					}),
				)
				.optional(),
		}),
	),
	(args) => ({
		method: 'POST',
		url: '/flags/list',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const flagsStats = operation(
	z.object({
		body: z.looseObject({
			websiteId: z.string(),
			days: z.number().int().min(1).max(90).optional(),
		}),
	}),
	z.array(
		z.looseObject({
			evaluatedUsers: z.number(),
			evaluationCount: z.number(),
			identifiedUsers: z.number(),
			key: z.string(),
			lastEvaluatedAt: z.union([z.string(), z.null()]),
		}),
	),
	(args) => ({
		method: 'POST',
		url: '/flags/stats',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const flagsExperimentResults = operation(
	z.object({
		body: z.looseObject({
			startDate: z.string().optional(),
			endDate: z.string().optional(),
			websiteId: z.string(),
			flagId: z.string(),
			goalId: z.string(),
			controlArm: z.string().min(1).optional(),
		}),
	}),
	z.looseObject({
		flagKey: z.string(),
		flagType: z.string(),
		minimumVisitorsPerArm: z
			.number()
			.int()
			.min(-9007199254740991)
			.max(9007199254740991)
			.gt(0),
		goal: z.looseObject({ id: z.string(), name: z.string() }),
		startDate: z.string(),
		endDate: z.string(),
		controlArm: z.union([z.string(), z.null()]),
		assignmentChangedAt: z.union([z.string(), z.null()]),
		randomized: z.boolean(),
		mixedExposureVisitors: z.number(),
		notRandomizedVisitors: z.number(),
		arms: z.array(
			z.looseObject({
				arm: z.string(),
				exposed: z.number(),
				converted: z.number(),
				conversionRate: z.number(),
				isControl: z.boolean(),
				comparison: z.union([
					z.looseObject({
						absoluteDifference: z.number(),
						ciHigh: z.union([z.number(), z.null()]),
						ciLow: z.union([z.number(), z.null()]),
						pValue: z.union([z.number(), z.null()]),
						adjustedPValue: z.union([z.number(), z.null()]),
						relativeLift: z.union([z.number(), z.null()]),
						significant: z.boolean(),
						testMethod: z.string(),
					}),
					z.null(),
				]),
			}),
		),
	}),
	(args) => ({
		method: 'POST',
		url: '/flags/experimentResults',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const flagsGetById = operation(
	z.object({
		body: z.looseObject({
			id: z.string(),
			websiteId: z.string().optional(),
			organizationId: z.string().optional(),
		}),
	}),
	z.looseObject({
		id: z.string(),
		key: z.string(),
		name: z.union([z.string(), z.null()]),
		description: z.union([z.string(), z.null()]),
		type: z.string(),
		status: z.string(),
		defaultValue: z.boolean(),
		payload: z.union([z.record(z.string(), z.json()), z.null()]),
		rules: z.union([z.array(z.json()), z.null()]),
		persistAcrossAuth: z.boolean(),
		rolloutPercentage: z.union([
			z.number().int().min(-2147483648).max(2147483647),
			z.null(),
		]),
		rolloutBy: z.union([z.string(), z.null()]),
		bucketingVersion: z.number().int().min(-2147483648).max(2147483647),
		websiteId: z.union([z.string(), z.null()]),
		organizationId: z.union([z.string(), z.null()]),
		userId: z.union([z.string(), z.null()]),
		createdBy: z.union([z.string(), z.null()]),
		variants: z.union([
			z.array(
				z.looseObject({
					key: z.string().min(1).max(50),
					value: z.json().optional(),
					weight: z.number().min(0).max(100).optional(),
					description: z.string().optional(),
					type: z.string(),
				}),
			),
			z.null(),
		]),
		dependencies: z.union([z.array(z.string()), z.null()]),
		targetGroupIds: z.union([z.array(z.string()), z.null()]),
		environment: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
		targetGroups: z
			.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					description: z.union([z.string(), z.null()]),
					color: z.string(),
					rules: z.array(z.json()),
					websiteId: z.string(),
					createdBy: z.union([z.string(), z.null()]),
					createdAt: z.string(),
					updatedAt: z.string(),
					deletedAt: z.union([z.string(), z.null()]),
				}),
			)
			.optional(),
	}),
	(args) => ({
		method: 'POST',
		url: '/flags/getById',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const flagsListChanges = operation(
	z.object({
		body: z.looseObject({
			id: z.string(),
			websiteId: z.string().optional(),
			organizationId: z.string().optional(),
		}),
	}),
	z.array(
		z.looseObject({
			id: z.string(),
			changeType: z.string(),
			createdAt: z.string(),
			changedBy: z.union([
				z.looseObject({
					name: z.string(),
					image: z.union([z.string(), z.null()]),
				}),
				z.null(),
			]),
			before: z.union([z.json(), z.null()]),
			after: z.union([z.json(), z.null()]),
		}),
	),
	(args) => ({
		method: 'POST',
		url: '/flags/listChanges',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const flagsGetByKey = operation(
	z.object({
		body: z.looseObject({
			key: z.string(),
			websiteId: z.string().optional(),
			organizationId: z.string().optional(),
		}),
	}),
	z.looseObject({
		id: z.string(),
		key: z.string(),
		name: z.union([z.string(), z.null()]),
		description: z.union([z.string(), z.null()]),
		type: z.string(),
		status: z.string(),
		defaultValue: z.boolean(),
		payload: z.union([z.record(z.string(), z.json()), z.null()]),
		rules: z.union([z.array(z.json()), z.null()]),
		persistAcrossAuth: z.boolean(),
		rolloutPercentage: z.union([
			z.number().int().min(-2147483648).max(2147483647),
			z.null(),
		]),
		rolloutBy: z.union([z.string(), z.null()]),
		bucketingVersion: z.number().int().min(-2147483648).max(2147483647),
		websiteId: z.union([z.string(), z.null()]),
		organizationId: z.union([z.string(), z.null()]),
		userId: z.union([z.string(), z.null()]),
		createdBy: z.union([z.string(), z.null()]),
		variants: z.union([
			z.array(
				z.looseObject({
					key: z.string().min(1).max(50),
					value: z.json().optional(),
					weight: z.number().min(0).max(100).optional(),
					description: z.string().optional(),
					type: z.string(),
				}),
			),
			z.null(),
		]),
		dependencies: z.union([z.array(z.string()), z.null()]),
		targetGroupIds: z.union([z.array(z.string()), z.null()]),
		environment: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
		targetGroups: z
			.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					description: z.union([z.string(), z.null()]),
					color: z.string(),
					rules: z.array(z.json()),
					websiteId: z.string(),
					createdBy: z.union([z.string(), z.null()]),
					createdAt: z.string(),
					updatedAt: z.string(),
					deletedAt: z.union([z.string(), z.null()]),
				}),
			)
			.optional(),
	}),
	(args) => ({
		method: 'POST',
		url: '/flags/getByKey',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const flagsCreate = operation(
	z.object({
		body: z.looseObject({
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
						type: z.enum(['user_id', 'email', 'property']),
						operator: z.enum([
							'equals',
							'contains',
							'starts_with',
							'ends_with',
							'in',
							'not_in',
							'exists',
							'not_exists',
						]),
						field: z.string().max(512).optional(),
						value: z.string().max(512).optional(),
						values: z.array(z.string().max(512)).max(5000).optional(),
						enabled: z.boolean(),
						batch: z.boolean(),
						batchValues: z.array(z.string().max(512)).max(5000).optional(),
					}),
				)
				.max(100)
				.optional(),
			variants: z
				.array(
					z.looseObject({
						key: z.string().min(1).max(50),
						value: z.json().optional(),
						weight: z.number().min(0).max(100).optional(),
						description: z.string().optional(),
						type: z.enum(['string', 'number', 'json']),
					}),
				)
				.max(100)
				.optional(),
			dependencies: z.array(z.string().min(1).max(100)).max(100).optional(),
			environment: z.union([z.string().max(100), z.null()]).optional(),
			targetGroupIds: z.array(z.string().max(100)).max(100).optional(),
			payload: z.record(z.string(), z.json()).optional(),
			persistAcrossAuth: z.boolean().optional(),
		}),
	}),
	z.looseObject({
		id: z.string(),
		key: z.string(),
		name: z.union([z.string(), z.null()]),
		description: z.union([z.string(), z.null()]),
		type: z.string(),
		status: z.string(),
		defaultValue: z.boolean(),
		payload: z.union([z.record(z.string(), z.json()), z.null()]),
		rules: z.union([z.array(z.json()), z.null()]),
		persistAcrossAuth: z.boolean(),
		rolloutPercentage: z.union([
			z.number().int().min(-2147483648).max(2147483647),
			z.null(),
		]),
		rolloutBy: z.union([z.string(), z.null()]),
		bucketingVersion: z.number().int().min(-2147483648).max(2147483647),
		websiteId: z.union([z.string(), z.null()]),
		organizationId: z.union([z.string(), z.null()]),
		userId: z.union([z.string(), z.null()]),
		createdBy: z.union([z.string(), z.null()]),
		variants: z.union([
			z.array(
				z.looseObject({
					key: z.string().min(1).max(50),
					value: z.json().optional(),
					weight: z.number().min(0).max(100).optional(),
					description: z.string().optional(),
					type: z.string(),
				}),
			),
			z.null(),
		]),
		dependencies: z.union([z.array(z.string()), z.null()]),
		targetGroupIds: z.union([z.array(z.string()), z.null()]),
		environment: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
		targetGroups: z
			.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					description: z.union([z.string(), z.null()]),
					color: z.string(),
					rules: z.array(z.json()),
					websiteId: z.string(),
					createdBy: z.union([z.string(), z.null()]),
					createdAt: z.string(),
					updatedAt: z.string(),
					deletedAt: z.union([z.string(), z.null()]),
				}),
			)
			.optional(),
	}),
	(args) => ({
		method: 'POST',
		url: '/flags/create',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const flagsUpdate = operation(
	z.object({
		body: z.looseObject({
			id: z.string(),
			expectedUpdatedAt: z.string().optional(),
			name: z.string().min(1).max(100).optional(),
			description: z.union([z.string().max(1000), z.null()]).optional(),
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
						type: z.enum(['user_id', 'email', 'property']),
						operator: z.enum([
							'equals',
							'contains',
							'starts_with',
							'ends_with',
							'in',
							'not_in',
							'exists',
							'not_exists',
						]),
						field: z.string().max(512).optional(),
						value: z.string().max(512).optional(),
						values: z.array(z.string().max(512)).max(5000).optional(),
						enabled: z.boolean(),
						batch: z.boolean(),
						batchValues: z.array(z.string().max(512)).max(5000).optional(),
					}),
				)
				.max(100)
				.optional(),
			variants: z
				.array(
					z.looseObject({
						key: z.string().min(1).max(50),
						value: z.json().optional(),
						weight: z.number().min(0).max(100).optional(),
						description: z.string().optional(),
						type: z.enum(['string', 'number', 'json']),
					}),
				)
				.max(100)
				.optional(),
			dependencies: z.array(z.string().min(1).max(100)).max(100).optional(),
			environment: z.union([z.string().max(100), z.null()]).optional(),
			targetGroupIds: z.array(z.string().max(100)).max(100).optional(),
			payload: z.record(z.string(), z.json()).optional(),
			persistAcrossAuth: z.boolean().optional(),
			bucketingVersion: z.literal(2).optional(),
		}),
	}),
	z.looseObject({
		id: z.string(),
		key: z.string(),
		name: z.union([z.string(), z.null()]),
		description: z.union([z.string(), z.null()]),
		type: z.string(),
		status: z.string(),
		defaultValue: z.boolean(),
		payload: z.union([z.record(z.string(), z.json()), z.null()]),
		rules: z.union([z.array(z.json()), z.null()]),
		persistAcrossAuth: z.boolean(),
		rolloutPercentage: z.union([
			z.number().int().min(-2147483648).max(2147483647),
			z.null(),
		]),
		rolloutBy: z.union([z.string(), z.null()]),
		bucketingVersion: z.number().int().min(-2147483648).max(2147483647),
		websiteId: z.union([z.string(), z.null()]),
		organizationId: z.union([z.string(), z.null()]),
		userId: z.union([z.string(), z.null()]),
		createdBy: z.union([z.string(), z.null()]),
		variants: z.union([
			z.array(
				z.looseObject({
					key: z.string().min(1).max(50),
					value: z.json().optional(),
					weight: z.number().min(0).max(100).optional(),
					description: z.string().optional(),
					type: z.string(),
				}),
			),
			z.null(),
		]),
		dependencies: z.union([z.array(z.string()), z.null()]),
		targetGroupIds: z.union([z.array(z.string()), z.null()]),
		environment: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
		targetGroups: z
			.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					description: z.union([z.string(), z.null()]),
					color: z.string(),
					rules: z.array(z.json()),
					websiteId: z.string(),
					createdBy: z.union([z.string(), z.null()]),
					createdAt: z.string(),
					updatedAt: z.string(),
					deletedAt: z.union([z.string(), z.null()]),
				}),
			)
			.optional(),
	}),
	(args) => ({
		method: 'POST',
		url: '/flags/update',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const flagsDelete = operation(
	z.object({ body: z.looseObject({ id: z.string() }) }),
	z.looseObject({ success: z.literal(true) }),
	(args) => ({
		method: 'POST',
		url: '/flags/delete',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const funnelsList = operation(
	z.object({ body: z.looseObject({ websiteId: z.string() }) }),
	z.array(
		z.looseObject({
			id: z.string(),
			name: z.string(),
			description: z.union([z.string(), z.null()]),
			steps: z.array(
				z.looseObject({
					type: z.string(),
					target: z.string().min(1),
					name: z.string().min(1),
					filters: z
						.array(
							z.looseObject({
								field: z.string(),
								operator: z.string(),
								value: z.union([z.string(), z.array(z.string())]),
							}),
						)
						.min(1)
						.max(10)
						.optional(),
					conditions: z.record(z.string(), z.json()).optional(),
					websiteId: z.string().min(1).optional(),
				}),
			),
			filters: z.union([
				z.array(
					z.looseObject({
						field: z.string(),
						operator: z.string(),
						value: z.union([z.string(), z.array(z.string())]),
					}),
				),
				z.null(),
			]),
			ignoreHistoricData: z.boolean(),
			conversionWindowHours: z.number().int().min(1).max(720).optional(),
			isActive: z.boolean(),
			createdAt: z.string(),
			updatedAt: z.string(),
		}),
	),
	(args) => ({
		method: 'POST',
		url: '/funnels/list',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const funnelsGetById = operation(
	z.object({ body: z.looseObject({ id: z.string() }) }),
	z.looseObject({
		id: z.string(),
		websiteId: z.string(),
		name: z.string(),
		description: z.union([z.string(), z.null()]),
		steps: z.array(
			z.looseObject({
				type: z.string(),
				target: z.string().min(1),
				name: z.string().min(1),
				filters: z
					.array(
						z.looseObject({
							field: z.string(),
							operator: z.string(),
							value: z.union([z.string(), z.array(z.string())]),
						}),
					)
					.min(1)
					.max(10)
					.optional(),
				conditions: z.record(z.string(), z.json()).optional(),
				websiteId: z.string().min(1).optional(),
			}),
		),
		filters: z.union([
			z.array(
				z.looseObject({
					field: z.string(),
					operator: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			),
			z.null(),
		]),
		ignoreHistoricData: z.boolean(),
		conversionWindowHours: z.number().int().min(1).max(720).optional(),
		isActive: z.boolean(),
		createdBy: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
	}),
	(args) => ({
		method: 'POST',
		url: '/funnels/getById',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const funnelsCreate = operation(
	z.object({
		body: z.looseObject({
			websiteId: z.string(),
			name: z.string().min(1).max(100),
			description: z.string().optional(),
			steps: z
				.array(
					z.looseObject({
						type: z.enum(['PAGE_VIEW', 'EVENT', 'CUSTOM']),
						target: z.string().min(1),
						name: z.string().min(1),
						filters: z
							.array(
								z.looseObject({
									field: z.string(),
									operator: z.enum([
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
									]),
									value: z.union([z.string(), z.array(z.string()).min(1)]),
								}),
							)
							.min(1)
							.max(10)
							.optional(),
						conditions: z.record(z.string(), z.json()).optional(),
						websiteId: z.string().min(1).optional(),
					}),
				)
				.min(2)
				.max(10),
			filters: z
				.array(
					z.looseObject({
						field: z.string(),
						operator: z.enum([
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
						]),
						value: z.union([z.string(), z.array(z.string()).min(1)]),
					}),
				)
				.optional(),
			ignoreHistoricData: z.boolean().optional(),
			conversionWindowHours: z.number().int().min(1).max(720).optional(),
			recommendationId: z.string().min(1).optional(),
		}),
	}),
	z.looseObject({
		id: z.string(),
		websiteId: z.string(),
		name: z.string(),
		description: z.union([z.string(), z.null()]),
		steps: z.array(
			z.looseObject({
				type: z.string(),
				target: z.string().min(1),
				name: z.string().min(1),
				filters: z
					.array(
						z.looseObject({
							field: z.string(),
							operator: z.string(),
							value: z.union([z.string(), z.array(z.string())]),
						}),
					)
					.min(1)
					.max(10)
					.optional(),
				conditions: z.record(z.string(), z.json()).optional(),
				websiteId: z.string().min(1).optional(),
			}),
		),
		filters: z.union([
			z.array(
				z.looseObject({
					field: z.string(),
					operator: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			),
			z.null(),
		]),
		ignoreHistoricData: z.boolean(),
		conversionWindowHours: z.number().int().min(1).max(720).optional(),
		isActive: z.boolean(),
		createdBy: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
	}),
	(args) => ({
		method: 'POST',
		url: '/funnels/create',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const funnelsUpdate = operation(
	z.object({
		body: z.looseObject({
			id: z.string(),
			name: z.string().min(1).max(100).optional(),
			description: z.string().optional(),
			steps: z
				.array(
					z.looseObject({
						type: z.enum(['PAGE_VIEW', 'EVENT', 'CUSTOM']),
						target: z.string().min(1),
						name: z.string().min(1),
						filters: z
							.array(
								z.looseObject({
									field: z.string(),
									operator: z.enum([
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
									]),
									value: z.union([z.string(), z.array(z.string()).min(1)]),
								}),
							)
							.min(1)
							.max(10)
							.optional(),
						conditions: z.record(z.string(), z.json()).optional(),
						websiteId: z.string().min(1).optional(),
					}),
				)
				.min(2)
				.max(10)
				.optional(),
			filters: z
				.array(
					z.looseObject({
						field: z.string(),
						operator: z.enum([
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
						]),
						value: z.union([z.string(), z.array(z.string()).min(1)]),
					}),
				)
				.optional(),
			ignoreHistoricData: z.boolean().optional(),
			conversionWindowHours: z.number().int().min(1).max(720).optional(),
			isActive: z.boolean().optional(),
			recommendationId: z.string().min(1).optional(),
		}),
	}),
	z.looseObject({
		id: z.string(),
		websiteId: z.string(),
		name: z.string(),
		description: z.union([z.string(), z.null()]),
		steps: z.array(
			z.looseObject({
				type: z.string(),
				target: z.string().min(1),
				name: z.string().min(1),
				filters: z
					.array(
						z.looseObject({
							field: z.string(),
							operator: z.string(),
							value: z.union([z.string(), z.array(z.string())]),
						}),
					)
					.min(1)
					.max(10)
					.optional(),
				conditions: z.record(z.string(), z.json()).optional(),
				websiteId: z.string().min(1).optional(),
			}),
		),
		filters: z.union([
			z.array(
				z.looseObject({
					field: z.string(),
					operator: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			),
			z.null(),
		]),
		ignoreHistoricData: z.boolean(),
		conversionWindowHours: z.number().int().min(1).max(720).optional(),
		isActive: z.boolean(),
		createdBy: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
	}),
	(args) => ({
		method: 'POST',
		url: '/funnels/update',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const funnelsDelete = operation(
	z.object({ body: z.looseObject({ id: z.string() }) }),
	z.looseObject({ success: z.literal(true) }),
	(args) => ({
		method: 'POST',
		url: '/funnels/delete',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const funnelsGetAnalytics = operation(
	z.object({
		body: z.looseObject({
			startDate: z.string().optional(),
			endDate: z.string().optional(),
			organizationWebsiteIds: z.json().optional(),
			organizationId: z.json().optional(),
			cohort: z
				.strictObject({
					filters: z
						.array(
							z.strictObject({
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
								value: z.union([
									z.string(),
									z.array(z.string()).min(1).max(100),
								]),
							}),
						)
						.min(1)
						.max(25),
				})
				.optional(),
			breakdown: z
				.strictObject({
					key: z.string(),
					n: z.number().int().min(1).max(20).optional(),
				})
				.optional(),
			filters: z
				.array(
					z.looseObject({
						field: z.string(),
						operator: z.enum([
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
						]),
						value: z.union([z.string(), z.array(z.string())]),
					}),
				)
				.optional(),
			funnelId: z.string(),
			websiteId: z.string(),
			singleWebsite: z.boolean().optional(),
		}),
	}),
	z.looseObject({
		overall_conversion_rate: z.number(),
		total_users_entered: z.number(),
		total_users_completed: z.number(),
		avg_completion_time: z.number(),
		avg_completion_time_formatted: z.string(),
		biggest_dropoff_step: z.number(),
		biggest_dropoff_rate: z.number(),
		duration_available: z.boolean(),
		steps_analytics: z.array(
			z.looseObject({
				step_number: z.number(),
				step_name: z.string(),
				users: z.number(),
				total_users: z.number(),
				conversion_rate: z.number(),
				dropoffs: z.number(),
				dropoff_rate: z.number(),
				avg_time_to_complete: z.number(),
				error_context_available: z.boolean(),
				error_count: z.number(),
				error_rate: z.number(),
				top_errors: z.array(
					z.looseObject({
						message: z.string(),
						error_type: z.string(),
						count: z.number(),
					}),
				),
			}),
		),
		time_series: z
			.array(
				z.looseObject({
					date: z.string(),
					users: z.number(),
					conversions: z.number(),
					conversion_rate: z.number(),
					dropoffs: z.number(),
					avg_time: z.number(),
				}),
			)
			.optional(),
		error_insights: z.looseObject({
			available: z.boolean(),
			total_errors: z.number(),
			sessions_with_errors: z.number(),
			dropoffs_with_errors: z.number(),
			error_correlation_rate: z.number(),
		}),
		trait_basis: z.literal('current').optional(),
		trait_freshness: z.string().optional(),
		trait_identity: z.string().optional(),
		trait_snapshot: z.string().optional(),
		segments: z
			.array(
				z.looseObject({
					segment_kind: z.union([z.string(), z.literal('')]),
					segment_value: z.string(),
					segment_label: z.string(),
					analytics: z.looseObject({
						overall_conversion_rate: z.number(),
						total_users_entered: z.number(),
						total_users_completed: z.number(),
						avg_completion_time: z.number(),
						avg_completion_time_formatted: z.string(),
						biggest_dropoff_step: z.number(),
						biggest_dropoff_rate: z.number(),
						duration_available: z.boolean(),
						steps_analytics: z.array(
							z.looseObject({
								step_number: z.number(),
								step_name: z.string(),
								users: z.number(),
								total_users: z.number(),
								conversion_rate: z.number(),
								dropoffs: z.number(),
								dropoff_rate: z.number(),
								avg_time_to_complete: z.number(),
								error_context_available: z.boolean(),
								error_count: z.number(),
								error_rate: z.number(),
								top_errors: z.array(
									z.looseObject({
										message: z.string(),
										error_type: z.string(),
										count: z.number(),
									}),
								),
							}),
						),
						time_series: z
							.array(
								z.looseObject({
									date: z.string(),
									users: z.number(),
									conversions: z.number(),
									conversion_rate: z.number(),
									dropoffs: z.number(),
									avg_time: z.number(),
								}),
							)
							.optional(),
						error_insights: z.looseObject({
							available: z.boolean(),
							total_errors: z.number(),
							sessions_with_errors: z.number(),
							dropoffs_with_errors: z.number(),
							error_correlation_rate: z.number(),
						}),
					}),
				}),
			)
			.optional(),
		measurement: z.looseObject({
			websiteId: z.string(),
			definitionId: z.string(),
			startDate: z.string(),
			endDate: z.string(),
			definition: z.union([
				z.looseObject({
					type: z.string(),
					target: z.string(),
					filters: z
						.array(
							z.looseObject({
								field: z.string(),
								operator: z.string(),
								value: z.union([z.string(), z.array(z.string())]),
							}),
						)
						.optional(),
					breakdown: z
						.looseObject({
							key: z.string(),
							n: z.number().int().min(1).max(20).optional(),
						})
						.optional(),
				}),
				z.looseObject({
					steps: z
						.array(
							z.looseObject({
								type: z.string(),
								target: z.string(),
								filters: z
									.array(
										z.looseObject({
											field: z.string(),
											operator: z.string(),
											value: z.union([z.string(), z.array(z.string())]),
										}),
									)
									.min(1)
									.max(10)
									.optional(),
								websiteId: z.string().min(1).optional(),
								name: z.string().min(1),
								conditions: z.record(z.string(), z.json()).optional(),
							}),
						)
						.min(2),
					filters: z
						.array(
							z.looseObject({
								field: z.string(),
								operator: z.string(),
								value: z.union([z.string(), z.array(z.string())]),
							}),
						)
						.optional(),
					breakdown: z
						.looseObject({
							key: z.string(),
							n: z.number().int().min(1).max(20).optional(),
						})
						.optional(),
					conversionWindowHours: z.number().int().min(1).max(720).optional(),
				}),
			]),
		}),
		savedDefinition: z.union([
			z.looseObject({
				type: z.string(),
				target: z.string(),
				filters: z
					.array(
						z.looseObject({
							field: z.string(),
							operator: z.string(),
							value: z.union([z.string(), z.array(z.string())]),
						}),
					)
					.optional(),
				breakdown: z
					.looseObject({
						key: z.string(),
						n: z.number().int().min(1).max(20).optional(),
					})
					.optional(),
			}),
			z.looseObject({
				steps: z
					.array(
						z.looseObject({
							type: z.string(),
							target: z.string(),
							filters: z
								.array(
									z.looseObject({
										field: z.string(),
										operator: z.string(),
										value: z.union([z.string(), z.array(z.string())]),
									}),
								)
								.min(1)
								.max(10)
								.optional(),
							websiteId: z.string().min(1).optional(),
							name: z.string().min(1),
							conditions: z.record(z.string(), z.json()).optional(),
						}),
					)
					.min(2),
				filters: z
					.array(
						z.looseObject({
							field: z.string(),
							operator: z.string(),
							value: z.union([z.string(), z.array(z.string())]),
						}),
					)
					.optional(),
				breakdown: z
					.looseObject({
						key: z.string(),
						n: z.number().int().min(1).max(20).optional(),
					})
					.optional(),
				conversionWindowHours: z.number().int().min(1).max(720).optional(),
			}),
		]),
		cohort: z
			.looseObject({
				filters: z
					.array(
						z.looseObject({
							field: z.string(),
							operator: z.string(),
							value: z.union([z.string(), z.array(z.string()).min(1).max(100)]),
						}),
					)
					.min(1)
					.max(25),
			})
			.optional(),
	}),
	(args) => ({
		method: 'POST',
		url: '/funnels/getAnalytics',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const funnelsBulkAnalytics = operation(
	z.object({
		body: z.looseObject({
			startDate: z.string().optional(),
			endDate: z.string().optional(),
			filters: z
				.array(
					z.looseObject({
						field: z.string(),
						operator: z.enum([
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
						]),
						value: z.union([z.string(), z.array(z.string())]),
					}),
				)
				.optional(),
			funnelIds: z.array(z.string()).min(1).max(100),
			websiteId: z.string(),
		}),
	}),
	z.record(
		z.string(),
		z.union([
			z.looseObject({
				ok: z.literal(true),
				data: z.looseObject({
					overall_conversion_rate: z.number(),
					total_users_entered: z.number(),
					total_users_completed: z.number(),
					avg_completion_time: z.number(),
					avg_completion_time_formatted: z.string(),
					biggest_dropoff_step: z.number(),
					biggest_dropoff_rate: z.number(),
					duration_available: z.boolean(),
					steps_analytics: z.array(
						z.looseObject({
							step_number: z.number(),
							step_name: z.string(),
							users: z.number(),
							total_users: z.number(),
							conversion_rate: z.number(),
							dropoffs: z.number(),
							dropoff_rate: z.number(),
							avg_time_to_complete: z.number(),
							error_context_available: z.boolean(),
							error_count: z.number(),
							error_rate: z.number(),
							top_errors: z.array(
								z.looseObject({
									message: z.string(),
									error_type: z.string(),
									count: z.number(),
								}),
							),
						}),
					),
					time_series: z
						.array(
							z.looseObject({
								date: z.string(),
								users: z.number(),
								conversions: z.number(),
								conversion_rate: z.number(),
								dropoffs: z.number(),
								avg_time: z.number(),
							}),
						)
						.optional(),
					error_insights: z.looseObject({
						available: z.boolean(),
						total_errors: z.number(),
						sessions_with_errors: z.number(),
						dropoffs_with_errors: z.number(),
						error_correlation_rate: z.number(),
					}),
					trait_basis: z.literal('current').optional(),
					trait_freshness: z.string().optional(),
					trait_identity: z.string().optional(),
					trait_snapshot: z.string().optional(),
					segments: z
						.array(
							z.looseObject({
								segment_kind: z.union([z.string(), z.literal('')]),
								segment_value: z.string(),
								segment_label: z.string(),
								analytics: z.looseObject({
									overall_conversion_rate: z.number(),
									total_users_entered: z.number(),
									total_users_completed: z.number(),
									avg_completion_time: z.number(),
									avg_completion_time_formatted: z.string(),
									biggest_dropoff_step: z.number(),
									biggest_dropoff_rate: z.number(),
									duration_available: z.boolean(),
									steps_analytics: z.array(
										z.looseObject({
											step_number: z.number(),
											step_name: z.string(),
											users: z.number(),
											total_users: z.number(),
											conversion_rate: z.number(),
											dropoffs: z.number(),
											dropoff_rate: z.number(),
											avg_time_to_complete: z.number(),
											error_context_available: z.boolean(),
											error_count: z.number(),
											error_rate: z.number(),
											top_errors: z.array(
												z.looseObject({
													message: z.json().optional(),
													error_type: z.json().optional(),
													count: z.json().optional(),
												}),
											),
										}),
									),
									time_series: z
										.array(
											z.looseObject({
												date: z.string(),
												users: z.number(),
												conversions: z.number(),
												conversion_rate: z.number(),
												dropoffs: z.number(),
												avg_time: z.number(),
											}),
										)
										.optional(),
									error_insights: z.looseObject({
										available: z.boolean(),
										total_errors: z.number(),
										sessions_with_errors: z.number(),
										dropoffs_with_errors: z.number(),
										error_correlation_rate: z.number(),
									}),
								}),
							}),
						)
						.optional(),
				}),
			}),
			z.looseObject({ ok: z.literal(false), error: z.string() }),
		]),
	),
	(args) => ({
		method: 'POST',
		url: '/funnels/bulkAnalytics',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const funnelsGetAnalyticsByReferrer = operation(
	z.object({
		body: z.looseObject({
			startDate: z.string().optional(),
			endDate: z.string().optional(),
			organizationWebsiteIds: z.json().optional(),
			organizationId: z.json().optional(),
			cohort: z
				.strictObject({
					filters: z
						.array(
							z.strictObject({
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
								value: z.union([
									z.string(),
									z.array(z.string()).min(1).max(100),
								]),
							}),
						)
						.min(1)
						.max(25),
				})
				.optional(),
			breakdown: z.json().optional(),
			filters: z
				.array(
					z.looseObject({
						field: z.string(),
						operator: z.enum([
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
						]),
						value: z.union([z.string(), z.array(z.string())]),
					}),
				)
				.optional(),
			funnelId: z.string(),
			websiteId: z.string(),
			singleWebsite: z.boolean().optional(),
		}),
	}),
	z.looseObject({
		referrer_analytics: z.array(
			z.looseObject({
				referrer: z.string(),
				referrer_parsed: z.looseObject({
					name: z.string(),
					type: z.string(),
					domain: z.string(),
				}),
				total_users: z.number(),
				completed_users: z.number(),
				conversion_rate: z.number(),
			}),
		),
		trait_basis: z.literal('current').optional(),
		trait_freshness: z.string().optional(),
		trait_identity: z.string().optional(),
		trait_snapshot: z.string().optional(),
		measurement: z.looseObject({
			websiteId: z.string(),
			definitionId: z.string(),
			startDate: z.string(),
			endDate: z.string(),
			definition: z.union([
				z.looseObject({
					type: z.string(),
					target: z.string(),
					filters: z
						.array(
							z.looseObject({
								field: z.string(),
								operator: z.string(),
								value: z.union([z.string(), z.array(z.string())]),
							}),
						)
						.optional(),
					breakdown: z
						.looseObject({
							key: z.string(),
							n: z.number().int().min(1).max(20).optional(),
						})
						.optional(),
				}),
				z.looseObject({
					steps: z
						.array(
							z.looseObject({
								type: z.string(),
								target: z.string(),
								filters: z
									.array(
										z.looseObject({
											field: z.string(),
											operator: z.string(),
											value: z.union([z.string(), z.array(z.string())]),
										}),
									)
									.min(1)
									.max(10)
									.optional(),
								websiteId: z.string().min(1).optional(),
								name: z.string().min(1),
								conditions: z.record(z.string(), z.json()).optional(),
							}),
						)
						.min(2),
					filters: z
						.array(
							z.looseObject({
								field: z.string(),
								operator: z.string(),
								value: z.union([z.string(), z.array(z.string())]),
							}),
						)
						.optional(),
					breakdown: z
						.looseObject({
							key: z.string(),
							n: z.number().int().min(1).max(20).optional(),
						})
						.optional(),
					conversionWindowHours: z.number().int().min(1).max(720).optional(),
				}),
			]),
		}),
		savedDefinition: z.union([
			z.looseObject({
				type: z.string(),
				target: z.string(),
				filters: z
					.array(
						z.looseObject({
							field: z.string(),
							operator: z.string(),
							value: z.union([z.string(), z.array(z.string())]),
						}),
					)
					.optional(),
				breakdown: z
					.looseObject({
						key: z.string(),
						n: z.number().int().min(1).max(20).optional(),
					})
					.optional(),
			}),
			z.looseObject({
				steps: z
					.array(
						z.looseObject({
							type: z.string(),
							target: z.string(),
							filters: z
								.array(
									z.looseObject({
										field: z.string(),
										operator: z.string(),
										value: z.union([z.string(), z.array(z.string())]),
									}),
								)
								.min(1)
								.max(10)
								.optional(),
							websiteId: z.string().min(1).optional(),
							name: z.string().min(1),
							conditions: z.record(z.string(), z.json()).optional(),
						}),
					)
					.min(2),
				filters: z
					.array(
						z.looseObject({
							field: z.string(),
							operator: z.string(),
							value: z.union([z.string(), z.array(z.string())]),
						}),
					)
					.optional(),
				breakdown: z
					.looseObject({
						key: z.string(),
						n: z.number().int().min(1).max(20).optional(),
					})
					.optional(),
				conversionWindowHours: z.number().int().min(1).max(720).optional(),
			}),
		]),
		cohort: z
			.looseObject({
				filters: z
					.array(
						z.looseObject({
							field: z.string(),
							operator: z.string(),
							value: z.union([z.string(), z.array(z.string()).min(1).max(100)]),
						}),
					)
					.min(1)
					.max(25),
			})
			.optional(),
	}),
	(args) => ({
		method: 'POST',
		url: '/funnels/getAnalyticsByReferrer',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const funnelsGetAnalyticsByLink = operation(
	z.object({
		body: z.looseObject({
			startDate: z.string().optional(),
			endDate: z.string().optional(),
			organizationWebsiteIds: z.json().optional(),
			organizationId: z.json().optional(),
			cohort: z.json().optional(),
			breakdown: z.json().optional(),
			filters: z.json().optional(),
			funnelId: z.string(),
			websiteId: z.string(),
			singleWebsite: z.boolean().optional(),
			linkId: z.string(),
		}),
	}),
	z.looseObject({
		overall_conversion_rate: z.number(),
		total_users_entered: z.number(),
		total_users_completed: z.number(),
		avg_completion_time: z.number(),
		avg_completion_time_formatted: z.string(),
		biggest_dropoff_step: z.number(),
		biggest_dropoff_rate: z.number(),
		duration_available: z.boolean(),
		steps_analytics: z.array(
			z.looseObject({
				step_number: z.number(),
				step_name: z.string(),
				users: z.number(),
				total_users: z.number(),
				conversion_rate: z.number(),
				dropoffs: z.number(),
				dropoff_rate: z.number(),
				avg_time_to_complete: z.number(),
				error_context_available: z.boolean(),
				error_count: z.number(),
				error_rate: z.number(),
				top_errors: z.array(
					z.looseObject({
						message: z.string(),
						error_type: z.string(),
						count: z.number(),
					}),
				),
			}),
		),
		time_series: z
			.array(
				z.looseObject({
					date: z.string(),
					users: z.number(),
					conversions: z.number(),
					conversion_rate: z.number(),
					dropoffs: z.number(),
					avg_time: z.number(),
				}),
			)
			.optional(),
		error_insights: z.looseObject({
			available: z.boolean(),
			total_errors: z.number(),
			sessions_with_errors: z.number(),
			dropoffs_with_errors: z.number(),
			error_correlation_rate: z.number(),
		}),
		trait_basis: z.literal('current').optional(),
		trait_freshness: z.string().optional(),
		trait_identity: z.string().optional(),
		trait_snapshot: z.string().optional(),
		segments: z
			.array(
				z.looseObject({
					segment_kind: z.union([z.string(), z.literal('')]),
					segment_value: z.string(),
					segment_label: z.string(),
					analytics: z.looseObject({
						overall_conversion_rate: z.number(),
						total_users_entered: z.number(),
						total_users_completed: z.number(),
						avg_completion_time: z.number(),
						avg_completion_time_formatted: z.string(),
						biggest_dropoff_step: z.number(),
						biggest_dropoff_rate: z.number(),
						duration_available: z.boolean(),
						steps_analytics: z.array(
							z.looseObject({
								step_number: z.number(),
								step_name: z.string(),
								users: z.number(),
								total_users: z.number(),
								conversion_rate: z.number(),
								dropoffs: z.number(),
								dropoff_rate: z.number(),
								avg_time_to_complete: z.number(),
								error_context_available: z.boolean(),
								error_count: z.number(),
								error_rate: z.number(),
								top_errors: z.array(
									z.looseObject({
										message: z.string(),
										error_type: z.string(),
										count: z.number(),
									}),
								),
							}),
						),
						time_series: z
							.array(
								z.looseObject({
									date: z.string(),
									users: z.number(),
									conversions: z.number(),
									conversion_rate: z.number(),
									dropoffs: z.number(),
									avg_time: z.number(),
								}),
							)
							.optional(),
						error_insights: z.looseObject({
							available: z.boolean(),
							total_errors: z.number(),
							sessions_with_errors: z.number(),
							dropoffs_with_errors: z.number(),
							error_correlation_rate: z.number(),
						}),
					}),
				}),
			)
			.optional(),
	}),
	(args) => ({
		method: 'POST',
		url: '/funnels/getAnalyticsByLink',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const goalsList = operation(
	z.object({ body: z.looseObject({ websiteId: z.string() }) }),
	z.array(
		z.looseObject({
			id: z.string(),
			websiteId: z.string(),
			type: z.string(),
			target: z.string(),
			name: z.string(),
			description: z.union([z.string(), z.null()]),
			filters: z.union([
				z.array(
					z.looseObject({
						field: z.string(),
						operator: z.string(),
						value: z.union([z.string(), z.array(z.string())]),
					}),
				),
				z.null(),
			]),
			ignoreHistoricData: z.boolean(),
			isActive: z.boolean(),
			createdBy: z.union([z.string(), z.null()]),
			createdAt: z.string(),
			updatedAt: z.string(),
			deletedAt: z.union([z.string(), z.null()]),
		}),
	),
	(args) => ({
		method: 'POST',
		url: '/goals/list',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const goalsGetById = operation(
	z.object({ body: z.looseObject({ id: z.string() }) }),
	z.looseObject({
		id: z.string(),
		websiteId: z.string(),
		type: z.string(),
		target: z.string(),
		name: z.string(),
		description: z.union([z.string(), z.null()]),
		filters: z.union([
			z.array(
				z.looseObject({
					field: z.string(),
					operator: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			),
			z.null(),
		]),
		ignoreHistoricData: z.boolean(),
		isActive: z.boolean(),
		createdBy: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
	}),
	(args) => ({
		method: 'POST',
		url: '/goals/getById',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const goalsCreate = operation(
	z.object({
		body: z.looseObject({
			websiteId: z.string(),
			type: z.enum(['PAGE_VIEW', 'EVENT', 'CUSTOM']),
			target: z.string().min(1),
			name: z.string().min(1).max(100),
			description: z.union([z.string(), z.null()]).optional(),
			filters: z
				.array(
					z.looseObject({
						field: z.string(),
						operator: z.enum([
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
						]),
						value: z.union([z.string(), z.array(z.string()).min(1)]),
					}),
				)
				.optional(),
			ignoreHistoricData: z.boolean().optional(),
			recommendationId: z.string().min(1).optional(),
		}),
	}),
	z.looseObject({
		id: z.string(),
		websiteId: z.string(),
		type: z.string(),
		target: z.string(),
		name: z.string(),
		description: z.union([z.string(), z.null()]),
		filters: z.union([
			z.array(
				z.looseObject({
					field: z.string(),
					operator: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			),
			z.null(),
		]),
		ignoreHistoricData: z.boolean(),
		isActive: z.boolean(),
		createdBy: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
	}),
	(args) => ({
		method: 'POST',
		url: '/goals/create',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const goalsUpdate = operation(
	z.object({
		body: z.looseObject({
			id: z.string(),
			type: z.enum(['PAGE_VIEW', 'EVENT', 'CUSTOM']).optional(),
			target: z.string().min(1).optional(),
			name: z.string().min(1).max(100).optional(),
			description: z.union([z.string(), z.null()]).optional(),
			filters: z
				.array(
					z.looseObject({
						field: z.string(),
						operator: z.enum([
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
						]),
						value: z.union([z.string(), z.array(z.string()).min(1)]),
					}),
				)
				.optional(),
			ignoreHistoricData: z.boolean().optional(),
			isActive: z.boolean().optional(),
			recommendationId: z.string().min(1).optional(),
		}),
	}),
	z.looseObject({
		id: z.string(),
		websiteId: z.string(),
		type: z.string(),
		target: z.string(),
		name: z.string(),
		description: z.union([z.string(), z.null()]),
		filters: z.union([
			z.array(
				z.looseObject({
					field: z.string(),
					operator: z.string(),
					value: z.union([z.string(), z.array(z.string())]),
				}),
			),
			z.null(),
		]),
		ignoreHistoricData: z.boolean(),
		isActive: z.boolean(),
		createdBy: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
	}),
	(args) => ({
		method: 'POST',
		url: '/goals/update',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const goalsDelete = operation(
	z.object({ body: z.looseObject({ id: z.string() }) }),
	z.looseObject({ success: z.literal(true) }),
	(args) => ({
		method: 'POST',
		url: '/goals/delete',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const goalsGetAnalytics = operation(
	z.object({
		body: z.looseObject({
			startDate: z.string().optional(),
			endDate: z.string().optional(),
			organizationWebsiteIds: z.json().optional(),
			organizationId: z.json().optional(),
			cohort: z
				.strictObject({
					filters: z
						.array(
							z.strictObject({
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
								value: z.union([
									z.string(),
									z.array(z.string()).min(1).max(100),
								]),
							}),
						)
						.min(1)
						.max(25),
				})
				.optional(),
			breakdown: z
				.strictObject({
					key: z.string(),
					n: z.number().int().min(1).max(20).optional(),
				})
				.optional(),
			filters: z
				.array(
					z.looseObject({
						field: z.string(),
						operator: z.enum([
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
						]),
						value: z.union([z.string(), z.array(z.string())]),
					}),
				)
				.optional(),
			goalId: z.string(),
			websiteId: z.string(),
		}),
	}),
	z.looseObject({
		overall_conversion_rate: z.number(),
		total_users_entered: z.number(),
		total_users_completed: z.number(),
		avg_completion_time: z.number(),
		avg_completion_time_formatted: z.string(),
		biggest_dropoff_step: z.number(),
		biggest_dropoff_rate: z.number(),
		duration_available: z.boolean(),
		steps_analytics: z.array(
			z.looseObject({
				step_number: z.number(),
				step_name: z.string(),
				users: z.number(),
				total_users: z.number(),
				conversion_rate: z.number(),
				dropoffs: z.number(),
				dropoff_rate: z.number(),
				avg_time_to_complete: z.number(),
				error_context_available: z.boolean(),
				error_count: z.number(),
				error_rate: z.number(),
				top_errors: z.array(
					z.looseObject({
						message: z.string(),
						error_type: z.string(),
						count: z.number(),
					}),
				),
			}),
		),
		time_series: z
			.array(
				z.looseObject({
					date: z.string(),
					users: z.number(),
					conversions: z.number(),
					conversion_rate: z.number(),
					dropoffs: z.number(),
					avg_time: z.number(),
				}),
			)
			.optional(),
		error_insights: z.looseObject({
			available: z.boolean(),
			total_errors: z.number(),
			sessions_with_errors: z.number(),
			dropoffs_with_errors: z.number(),
			error_correlation_rate: z.number(),
		}),
		trait_basis: z.literal('current').optional(),
		trait_freshness: z.string().optional(),
		trait_identity: z.string().optional(),
		trait_snapshot: z.string().optional(),
		segments: z
			.array(
				z.looseObject({
					segment_kind: z.union([z.string(), z.literal('')]),
					segment_value: z.string(),
					segment_label: z.string(),
					analytics: z.looseObject({
						overall_conversion_rate: z.number(),
						total_users_entered: z.number(),
						total_users_completed: z.number(),
						avg_completion_time: z.number(),
						avg_completion_time_formatted: z.string(),
						biggest_dropoff_step: z.number(),
						biggest_dropoff_rate: z.number(),
						duration_available: z.boolean(),
						steps_analytics: z.array(
							z.looseObject({
								step_number: z.number(),
								step_name: z.string(),
								users: z.number(),
								total_users: z.number(),
								conversion_rate: z.number(),
								dropoffs: z.number(),
								dropoff_rate: z.number(),
								avg_time_to_complete: z.number(),
								error_context_available: z.boolean(),
								error_count: z.number(),
								error_rate: z.number(),
								top_errors: z.array(
									z.looseObject({
										message: z.string(),
										error_type: z.string(),
										count: z.number(),
									}),
								),
							}),
						),
						time_series: z
							.array(
								z.looseObject({
									date: z.string(),
									users: z.number(),
									conversions: z.number(),
									conversion_rate: z.number(),
									dropoffs: z.number(),
									avg_time: z.number(),
								}),
							)
							.optional(),
						error_insights: z.looseObject({
							available: z.boolean(),
							total_errors: z.number(),
							sessions_with_errors: z.number(),
							dropoffs_with_errors: z.number(),
							error_correlation_rate: z.number(),
						}),
					}),
				}),
			)
			.optional(),
		measurement: z.looseObject({
			websiteId: z.string(),
			definitionId: z.string(),
			startDate: z.string(),
			endDate: z.string(),
			definition: z.union([
				z.looseObject({
					type: z.string(),
					target: z.string(),
					filters: z
						.array(
							z.looseObject({
								field: z.string(),
								operator: z.string(),
								value: z.union([z.string(), z.array(z.string())]),
							}),
						)
						.optional(),
					breakdown: z
						.looseObject({
							key: z.string(),
							n: z.number().int().min(1).max(20).optional(),
						})
						.optional(),
				}),
				z.looseObject({
					steps: z
						.array(
							z.looseObject({
								type: z.string(),
								target: z.string(),
								filters: z
									.array(
										z.looseObject({
											field: z.string(),
											operator: z.string(),
											value: z.union([z.string(), z.array(z.string())]),
										}),
									)
									.min(1)
									.max(10)
									.optional(),
								websiteId: z.string().min(1).optional(),
								name: z.string().min(1),
								conditions: z.record(z.string(), z.json()).optional(),
							}),
						)
						.min(2),
					filters: z
						.array(
							z.looseObject({
								field: z.string(),
								operator: z.string(),
								value: z.union([z.string(), z.array(z.string())]),
							}),
						)
						.optional(),
					breakdown: z
						.looseObject({
							key: z.string(),
							n: z.number().int().min(1).max(20).optional(),
						})
						.optional(),
					conversionWindowHours: z.number().int().min(1).max(720).optional(),
				}),
			]),
		}),
		savedDefinition: z.union([
			z.looseObject({
				type: z.string(),
				target: z.string(),
				filters: z
					.array(
						z.looseObject({
							field: z.string(),
							operator: z.string(),
							value: z.union([z.string(), z.array(z.string())]),
						}),
					)
					.optional(),
				breakdown: z
					.looseObject({
						key: z.string(),
						n: z.number().int().min(1).max(20).optional(),
					})
					.optional(),
			}),
			z.looseObject({
				steps: z
					.array(
						z.looseObject({
							type: z.string(),
							target: z.string(),
							filters: z
								.array(
									z.looseObject({
										field: z.string(),
										operator: z.string(),
										value: z.union([z.string(), z.array(z.string())]),
									}),
								)
								.min(1)
								.max(10)
								.optional(),
							websiteId: z.string().min(1).optional(),
							name: z.string().min(1),
							conditions: z.record(z.string(), z.json()).optional(),
						}),
					)
					.min(2),
				filters: z
					.array(
						z.looseObject({
							field: z.string(),
							operator: z.string(),
							value: z.union([z.string(), z.array(z.string())]),
						}),
					)
					.optional(),
				breakdown: z
					.looseObject({
						key: z.string(),
						n: z.number().int().min(1).max(20).optional(),
					})
					.optional(),
				conversionWindowHours: z.number().int().min(1).max(720).optional(),
			}),
		]),
		cohort: z
			.looseObject({
				filters: z
					.array(
						z.looseObject({
							field: z.string(),
							operator: z.string(),
							value: z.union([z.string(), z.array(z.string()).min(1).max(100)]),
						}),
					)
					.min(1)
					.max(25),
			})
			.optional(),
	}),
	(args) => ({
		method: 'POST',
		url: '/goals/getAnalytics',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const goalsBulkAnalytics = operation(
	z.object({
		body: z.looseObject({
			startDate: z.string().optional(),
			endDate: z.string().optional(),
			organizationWebsiteIds: z.json().optional(),
			organizationId: z.json().optional(),
			cohort: z
				.strictObject({
					filters: z
						.array(
							z.strictObject({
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
								value: z.union([
									z.string(),
									z.array(z.string()).min(1).max(100),
								]),
							}),
						)
						.min(1)
						.max(25),
				})
				.optional(),
			breakdown: z
				.strictObject({
					key: z.string(),
					n: z.number().int().min(1).max(20).optional(),
				})
				.optional(),
			filters: z
				.array(
					z.looseObject({
						field: z.string(),
						operator: z.enum([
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
						]),
						value: z.union([z.string(), z.array(z.string())]),
					}),
				)
				.optional(),
			goalIds: z.array(z.string()).min(1).max(100),
			websiteId: z.string(),
		}),
	}),
	z.record(
		z.string(),
		z.union([
			z.looseObject({
				ok: z.literal(true),
				data: z.looseObject({
					overall_conversion_rate: z.number(),
					total_users_entered: z.number(),
					total_users_completed: z.number(),
					avg_completion_time: z.number(),
					avg_completion_time_formatted: z.string(),
					biggest_dropoff_step: z.number(),
					biggest_dropoff_rate: z.number(),
					duration_available: z.boolean(),
					steps_analytics: z.array(
						z.looseObject({
							step_number: z.number(),
							step_name: z.string(),
							users: z.number(),
							total_users: z.number(),
							conversion_rate: z.number(),
							dropoffs: z.number(),
							dropoff_rate: z.number(),
							avg_time_to_complete: z.number(),
							error_context_available: z.boolean(),
							error_count: z.number(),
							error_rate: z.number(),
							top_errors: z.array(
								z.looseObject({
									message: z.string(),
									error_type: z.string(),
									count: z.number(),
								}),
							),
						}),
					),
					time_series: z
						.array(
							z.looseObject({
								date: z.string(),
								users: z.number(),
								conversions: z.number(),
								conversion_rate: z.number(),
								dropoffs: z.number(),
								avg_time: z.number(),
							}),
						)
						.optional(),
					error_insights: z.looseObject({
						available: z.boolean(),
						total_errors: z.number(),
						sessions_with_errors: z.number(),
						dropoffs_with_errors: z.number(),
						error_correlation_rate: z.number(),
					}),
					trait_basis: z.literal('current').optional(),
					trait_freshness: z.string().optional(),
					trait_identity: z.string().optional(),
					trait_snapshot: z.string().optional(),
					segments: z
						.array(
							z.looseObject({
								segment_kind: z.union([z.string(), z.literal('')]),
								segment_value: z.string(),
								segment_label: z.string(),
								analytics: z.looseObject({
									overall_conversion_rate: z.number(),
									total_users_entered: z.number(),
									total_users_completed: z.number(),
									avg_completion_time: z.number(),
									avg_completion_time_formatted: z.string(),
									biggest_dropoff_step: z.number(),
									biggest_dropoff_rate: z.number(),
									duration_available: z.boolean(),
									steps_analytics: z.array(
										z.looseObject({
											step_number: z.number(),
											step_name: z.string(),
											users: z.number(),
											total_users: z.number(),
											conversion_rate: z.number(),
											dropoffs: z.number(),
											dropoff_rate: z.number(),
											avg_time_to_complete: z.number(),
											error_context_available: z.boolean(),
											error_count: z.number(),
											error_rate: z.number(),
											top_errors: z.array(
												z.looseObject({
													message: z.json().optional(),
													error_type: z.json().optional(),
													count: z.json().optional(),
												}),
											),
										}),
									),
									time_series: z
										.array(
											z.looseObject({
												date: z.string(),
												users: z.number(),
												conversions: z.number(),
												conversion_rate: z.number(),
												dropoffs: z.number(),
												avg_time: z.number(),
											}),
										)
										.optional(),
									error_insights: z.looseObject({
										available: z.boolean(),
										total_errors: z.number(),
										sessions_with_errors: z.number(),
										dropoffs_with_errors: z.number(),
										error_correlation_rate: z.number(),
									}),
								}),
							}),
						)
						.optional(),
					measurement: z
						.looseObject({
							websiteId: z.string(),
							definitionId: z.string(),
							startDate: z.string(),
							endDate: z.string(),
							definition: z.union([
								z.looseObject({
									type: z.string(),
									target: z.string(),
									filters: z
										.array(
											z.looseObject({
												field: z.string(),
												operator: z.string(),
												value: z.union([
													z.string(),
													z.array(z.union([z.json(), z.null()])),
												]),
											}),
										)
										.optional(),
									breakdown: z
										.looseObject({
											key: z.string(),
											n: z.number().int().min(1).max(20).optional(),
										})
										.optional(),
								}),
								z.looseObject({
									steps: z
										.array(
											z.looseObject({
												type: z.string(),
												target: z.string(),
												filters: z
													.array(
														z.looseObject({
															field: z.json().optional(),
															operator: z.json().optional(),
															value: z.json().optional(),
														}),
													)
													.min(1)
													.max(10)
													.optional(),
												websiteId: z.string().min(1).optional(),
												name: z.string().min(1),
												conditions: z.record(z.string(), z.json()).optional(),
											}),
										)
										.min(2),
									filters: z
										.array(
											z.looseObject({
												field: z.string(),
												operator: z.string(),
												value: z.union([
													z.string(),
													z.array(z.union([z.json(), z.null()])),
												]),
											}),
										)
										.optional(),
									breakdown: z
										.looseObject({
											key: z.string(),
											n: z.number().int().min(1).max(20).optional(),
										})
										.optional(),
									conversionWindowHours: z
										.number()
										.int()
										.min(1)
										.max(720)
										.optional(),
								}),
							]),
						})
						.optional(),
				}),
			}),
			z.looseObject({ ok: z.literal(false), error: z.string() }),
		]),
	),
	(args) => ({
		method: 'POST',
		url: '/goals/bulkAnalytics',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const linkFoldersList = operation(
	z.object({
		body: z.looseObject({ organizationId: z.string().optional() }).optional(),
	}),
	z.array(
		z.looseObject({
			id: z.string(),
			organizationId: z.string(),
			createdBy: z.union([z.string(), z.null()]),
			name: z.string(),
			slug: z.string(),
			deletedAt: z.union([z.string(), z.null()]),
			createdAt: z.string(),
			updatedAt: z.string(),
			linkCount: z.number().int().min(0).max(9007199254740991),
		}),
	),
	(args) => ({
		method: 'POST',
		url: '/link-folders/list',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const linkFoldersCreate = operation(
	z.object({
		body: z.looseObject({
			organizationId: z.string().optional(),
			name: z.string().min(1).max(80),
			slug: z
				.string()
				.min(1)
				.max(64)
				.regex(new RegExp('^[a-z0-9_-]+$'))
				.optional(),
		}),
	}),
	z.looseObject({
		id: z.string(),
		organizationId: z.string(),
		createdBy: z.union([z.string(), z.null()]),
		name: z.string(),
		slug: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	(args) => ({
		method: 'POST',
		url: '/link-folders/create',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const linkFoldersUpdate = operation(
	z.object({
		body: z.looseObject({
			id: z.string(),
			name: z.string().min(1).max(80).optional(),
			slug: z
				.string()
				.min(1)
				.max(64)
				.regex(new RegExp('^[a-z0-9_-]+$'))
				.optional(),
		}),
	}),
	z.looseObject({
		id: z.string(),
		organizationId: z.string(),
		createdBy: z.union([z.string(), z.null()]),
		name: z.string(),
		slug: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	(args) => ({
		method: 'POST',
		url: '/link-folders/update',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const linkFoldersDelete = operation(
	z.object({ body: z.looseObject({ id: z.string() }) }),
	z.looseObject({ success: z.literal(true) }),
	(args) => ({
		method: 'POST',
		url: '/link-folders/delete',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const linksList = operation(
	z.object({
		body: z
			.looseObject({
				organizationId: z.string().optional(),
				externalId: z.string().optional(),
				folderId: z.union([z.string(), z.null()]).optional(),
				sourceType: z.string().max(64).optional(),
				sourceId: z.string().max(255).optional(),
				sourceOwnerId: z.string().max(255).optional(),
				targetDomain: z.string().max(255).optional(),
			})
			.optional(),
	}),
	z.array(
		z.looseObject({
			id: z.string(),
			organizationId: z.string(),
			createdBy: z.union([z.string(), z.null()]),
			folderId: z.union([z.string(), z.null()]),
			slug: z.string(),
			name: z.string(),
			targetUrl: z.string(),
			targetDomain: z.union([z.string(), z.null()]),
			sourceType: z.union([z.string(), z.null()]),
			sourceId: z.union([z.string(), z.null()]),
			sourceOwnerId: z.union([z.string(), z.null()]),
			expiresAt: z.union([z.string(), z.null()]),
			expiredRedirectUrl: z.union([z.string(), z.null()]),
			ogTitle: z.union([z.string(), z.null()]),
			ogDescription: z.union([z.string(), z.null()]),
			ogImageUrl: z.union([z.string(), z.null()]),
			ogVideoUrl: z.union([z.string(), z.null()]),
			iosUrl: z.union([z.string(), z.null()]),
			androidUrl: z.union([z.string(), z.null()]),
			externalId: z.union([z.string(), z.null()]),
			deepLinkApp: z.union([z.string(), z.null()]),
			deletedAt: z.union([z.string(), z.null()]),
			createdAt: z.string(),
			updatedAt: z.string(),
		}),
	),
	(args) => ({
		method: 'POST',
		url: '/links/list',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const linksPaginated = operation(
	z.object({
		body: z.looseObject({
			organizationId: z.string().optional(),
			externalId: z.string().optional(),
			folderId: z.union([z.string(), z.null()]).optional(),
			sourceType: z.string().max(64).optional(),
			sourceId: z.string().max(255).optional(),
			sourceOwnerId: z.string().max(255).optional(),
			targetDomain: z.string().max(255).optional(),
			includeTotal: z.boolean().optional(),
			limit: z.number().int().min(1).max(100).optional(),
			offset: z.number().int().min(0).max(9007199254740991).optional(),
			search: z.string().min(1).max(255).optional(),
			sort: z.enum(['newest', 'oldest', 'name-asc', 'name-desc']).optional(),
			type: z.enum(['all', 'short', 'deep']).optional(),
		}),
	}),
	z.looseObject({
		items: z.array(
			z.looseObject({
				id: z.string(),
				organizationId: z.string(),
				createdBy: z.union([z.string(), z.null()]),
				folderId: z.union([z.string(), z.null()]),
				slug: z.string(),
				name: z.string(),
				targetUrl: z.string(),
				targetDomain: z.union([z.string(), z.null()]),
				sourceType: z.union([z.string(), z.null()]),
				sourceId: z.union([z.string(), z.null()]),
				sourceOwnerId: z.union([z.string(), z.null()]),
				expiresAt: z.union([z.string(), z.null()]),
				expiredRedirectUrl: z.union([z.string(), z.null()]),
				ogTitle: z.union([z.string(), z.null()]),
				ogDescription: z.union([z.string(), z.null()]),
				ogImageUrl: z.union([z.string(), z.null()]),
				ogVideoUrl: z.union([z.string(), z.null()]),
				iosUrl: z.union([z.string(), z.null()]),
				androidUrl: z.union([z.string(), z.null()]),
				externalId: z.union([z.string(), z.null()]),
				deepLinkApp: z.union([z.string(), z.null()]),
				deletedAt: z.union([z.string(), z.null()]),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
		hasMore: z.boolean(),
		total: z.number().int().min(0).max(9007199254740991).optional(),
	}),
	(args) => ({
		method: 'POST',
		url: '/links/paginated',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const linksClickCounts = operation(
	z.object({
		body: z.looseObject({
			organizationId: z.string().optional(),
			ids: z.array(z.string().min(1)).min(1).max(100),
		}),
	}),
	z.array(
		z.looseObject({
			id: z.string(),
			total: z.number().int().min(0).max(9007199254740991),
			recent: z.number().int().min(0).max(9007199254740991),
		}),
	),
	(args) => ({
		method: 'POST',
		url: '/links/clickCounts',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const linksConversions = operation(
	z.object({
		body: z.looseObject({
			startDate: z.string(),
			endDate: z.string(),
			timezone: z.string().min(1).max(64).optional(),
			id: z.string(),
		}),
	}),
	z.union([
		z.looseObject({ status: z.literal('untagged') }),
		z.looseObject({ status: z.literal('elsewhere'), host: z.string() }),
		z.looseObject({
			status: z.literal('measured'),
			website: z.looseObject({
				id: z.string(),
				name: z.union([z.string(), z.null()]),
				domain: z.string(),
			}),
			arrival: z.looseObject({
				utm_source: z.string().optional(),
				utm_medium: z.string().optional(),
				utm_campaign: z.string().optional(),
				utm_content: z.string().optional(),
				utm_term: z.string().optional(),
			}),
			sameUtms: z.array(z.looseObject({ id: z.string(), name: z.string() })),
			visitors: z.number(),
			moreVisitors: z.boolean(),
			goals: z.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					visitors: z.number(),
				}),
			),
			funnels: z.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					steps: z.array(
						z.looseObject({ name: z.string(), visitors: z.number() }),
					),
				}),
			),
			definitions: z.looseObject({ goals: z.number(), funnels: z.number() }),
			unread: z.number(),
		}),
	]),
	(args) => ({
		method: 'POST',
		url: '/links/conversions',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const linksGet = operation(
	z.object({ body: z.looseObject({ id: z.string() }) }),
	z.looseObject({
		id: z.string(),
		organizationId: z.string(),
		createdBy: z.union([z.string(), z.null()]),
		folderId: z.union([z.string(), z.null()]),
		slug: z.string(),
		name: z.string(),
		targetUrl: z.string(),
		targetDomain: z.union([z.string(), z.null()]),
		sourceType: z.union([z.string(), z.null()]),
		sourceId: z.union([z.string(), z.null()]),
		sourceOwnerId: z.union([z.string(), z.null()]),
		expiresAt: z.union([z.string(), z.null()]),
		expiredRedirectUrl: z.union([z.string(), z.null()]),
		ogTitle: z.union([z.string(), z.null()]),
		ogDescription: z.union([z.string(), z.null()]),
		ogImageUrl: z.union([z.string(), z.null()]),
		ogVideoUrl: z.union([z.string(), z.null()]),
		iosUrl: z.union([z.string(), z.null()]),
		androidUrl: z.union([z.string(), z.null()]),
		externalId: z.union([z.string(), z.null()]),
		deepLinkApp: z.union([z.string(), z.null()]),
		deletedAt: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	(args) => ({
		method: 'POST',
		url: '/links/get',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const linksCreate = operation(
	z.object({
		body: z.looseObject({
			organizationId: z.string().optional(),
			name: z.string().min(1).max(255),
			targetUrl: z.string(),
			slug: z
				.string()
				.min(3)
				.max(50)
				.regex(new RegExp('^[A-Za-z0-9_-]+$'))
				.optional(),
			folderId: z.union([z.string(), z.null()]).optional(),
			expiresAt: z.union([z.string(), z.null()]).optional(),
			expiredRedirectUrl: z.union([z.string(), z.null()]).optional(),
			ogTitle: z.union([z.string().max(200), z.null()]).optional(),
			ogDescription: z.union([z.string().max(500), z.null()]).optional(),
			ogImageUrl: z.union([z.string(), z.null()]).optional(),
			ogVideoUrl: z.union([z.string(), z.null()]).optional(),
			iosUrl: z.union([z.string(), z.null()]).optional(),
			androidUrl: z.union([z.string(), z.null()]).optional(),
			externalId: z.union([z.string().max(255), z.null()]).optional(),
			sourceType: z.union([z.string().max(64), z.null()]).optional(),
			sourceId: z.union([z.string().max(255), z.null()]).optional(),
			sourceOwnerId: z.union([z.string().max(255), z.null()]).optional(),
			targetDomain: z.union([z.string().max(255), z.null()]).optional(),
			deepLinkApp: z
				.union([
					z.enum([
						'instagram',
						'tiktok',
						'youtube',
						'x',
						'spotify',
						'linkedin',
						'facebook',
						'whatsapp',
						'telegram',
					]),
					z.null(),
				])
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
	}),
	z.looseObject({
		id: z.string(),
		organizationId: z.string(),
		createdBy: z.union([z.string(), z.null()]),
		folderId: z.union([z.string(), z.null()]),
		slug: z.string(),
		name: z.string(),
		targetUrl: z.string(),
		targetDomain: z.union([z.string(), z.null()]),
		sourceType: z.union([z.string(), z.null()]),
		sourceId: z.union([z.string(), z.null()]),
		sourceOwnerId: z.union([z.string(), z.null()]),
		expiresAt: z.union([z.string(), z.null()]),
		expiredRedirectUrl: z.union([z.string(), z.null()]),
		ogTitle: z.union([z.string(), z.null()]),
		ogDescription: z.union([z.string(), z.null()]),
		ogImageUrl: z.union([z.string(), z.null()]),
		ogVideoUrl: z.union([z.string(), z.null()]),
		iosUrl: z.union([z.string(), z.null()]),
		androidUrl: z.union([z.string(), z.null()]),
		externalId: z.union([z.string(), z.null()]),
		deepLinkApp: z.union([z.string(), z.null()]),
		deletedAt: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	(args) => ({
		method: 'POST',
		url: '/links/create',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const linksUpdate = operation(
	z.object({
		body: z.looseObject({
			id: z.string(),
			name: z.string().min(1).max(255).optional(),
			targetUrl: z.string().optional(),
			slug: z
				.string()
				.min(3)
				.max(50)
				.regex(new RegExp('^[A-Za-z0-9_-]+$'))
				.optional(),
			folderId: z.union([z.string(), z.null()]).optional(),
			expiresAt: z.union([z.string(), z.null()]).optional(),
			expiredRedirectUrl: z.union([z.string(), z.null()]).optional(),
			ogTitle: z.union([z.string().max(200), z.null()]).optional(),
			ogDescription: z.union([z.string().max(500), z.null()]).optional(),
			ogImageUrl: z.union([z.string(), z.null()]).optional(),
			ogVideoUrl: z.union([z.string(), z.null()]).optional(),
			iosUrl: z.union([z.string(), z.null()]).optional(),
			androidUrl: z.union([z.string(), z.null()]).optional(),
			externalId: z.union([z.string().max(255), z.null()]).optional(),
			sourceType: z.union([z.string().max(64), z.null()]).optional(),
			sourceId: z.union([z.string().max(255), z.null()]).optional(),
			sourceOwnerId: z.union([z.string().max(255), z.null()]).optional(),
			targetDomain: z.union([z.string().max(255), z.null()]).optional(),
			deepLinkApp: z
				.union([
					z.enum([
						'instagram',
						'tiktok',
						'youtube',
						'x',
						'spotify',
						'linkedin',
						'facebook',
						'whatsapp',
						'telegram',
					]),
					z.null(),
				])
				.optional(),
		}),
	}),
	z.looseObject({
		id: z.string(),
		organizationId: z.string(),
		createdBy: z.union([z.string(), z.null()]),
		folderId: z.union([z.string(), z.null()]),
		slug: z.string(),
		name: z.string(),
		targetUrl: z.string(),
		targetDomain: z.union([z.string(), z.null()]),
		sourceType: z.union([z.string(), z.null()]),
		sourceId: z.union([z.string(), z.null()]),
		sourceOwnerId: z.union([z.string(), z.null()]),
		expiresAt: z.union([z.string(), z.null()]),
		expiredRedirectUrl: z.union([z.string(), z.null()]),
		ogTitle: z.union([z.string(), z.null()]),
		ogDescription: z.union([z.string(), z.null()]),
		ogImageUrl: z.union([z.string(), z.null()]),
		ogVideoUrl: z.union([z.string(), z.null()]),
		iosUrl: z.union([z.string(), z.null()]),
		androidUrl: z.union([z.string(), z.null()]),
		externalId: z.union([z.string(), z.null()]),
		deepLinkApp: z.union([z.string(), z.null()]),
		deletedAt: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	(args) => ({
		method: 'POST',
		url: '/links/update',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const linksDelete = operation(
	z.object({ body: z.looseObject({ id: z.string() }) }),
	z.looseObject({ success: z.literal(true) }),
	(args) => ({
		method: 'POST',
		url: '/links/delete',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const replaysList = operation(
	z.object({
		body: z.looseObject({
			person: z.string().max(320).optional(),
			emailOrProfileId: z.string().max(320).optional(),
			email: z.string().max(320).optional(),
			profileId: z.string().min(1).max(128).optional(),
			traits: z
				.array(
					z.looseObject({
						key: z.string().min(1).max(128),
						value: z.string().max(2048),
					}),
				)
				.max(10)
				.optional(),
			startedAfter: z.string().optional(),
			startedBefore: z.string().optional(),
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
							step: z.number().int().min(1).max(9007199254740991),
						}),
						z.looseObject({
							kind: z.literal('goal_completed'),
							goalId: z.string().min(1).max(128),
						}),
						z.looseObject({
							kind: z.literal('experiment_variant'),
							flagId: z.string().min(1).max(128),
							variant: z.string().min(1).max(500),
						}),
					]),
					endDate: z.string(),
					startDate: z.string(),
				})
				.optional(),
			event: z.string().max(200).optional(),
			issue: z.string().max(300).optional(),
			limit: z.number().int().min(1).max(200).optional(),
			segment: z
				.enum(['all', 'worth_watching', 'frustrated', 'identified', 'long'])
				.optional(),
			websiteId: z.string(),
		}),
	}),
	z.looseObject({
		categories: z.array(
			z.looseObject({ category: z.string(), sessions: z.number() }),
		),
		counts: z.record(z.string(), z.number()),
		events: z.array(z.looseObject({ name: z.string(), sessions: z.number() })),
		hasMore: z.boolean(),
		sessions: z.array(
			z.looseObject({
				browser: z.union([z.string(), z.null()]),
				category: z.union([z.string(), z.null()]),
				country: z.union([z.string(), z.null()]),
				deviceType: z.union([z.string(), z.null()]),
				displayName: z.union([z.string(), z.null()]),
				email: z.union([z.string(), z.null()]),
				endedAt: z.union([z.number(), z.null()]),
				entryPath: z.union([z.string(), z.null()]),
				exitPath: z.union([z.string(), z.null()]),
				os: z.union([z.string(), z.null()]),
				pageviews: z.number(),
				profileId: z.union([z.string(), z.null()]),
				rageClicks: z.number(),
				errors: z.number(),
				events: z.array(z.string()),
				friction: z.array(
					z.looseObject({
						clicks: z.number(),
						key: z.string(),
						kind: z.string(),
						label: z.string(),
						offsetMs: z.number(),
						path: z.union([z.string(), z.null()]),
					}),
				),
				recordedMs: z.union([z.number(), z.null()]),
				referrer: z.union([z.string(), z.null()]),
				sessionId: z.string(),
				startedAt: z.union([z.number(), z.null()]),
				traits: z.record(z.string(), z.string()),
				visitorId: z.union([z.string(), z.null()]),
				watchScore: z.union([z.number(), z.null()]),
			}),
		),
		truncated: z.boolean(),
	}),
	(args) => ({
		method: 'POST',
		url: '/replays/list',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const replaysRecorded = operation(
	z.object({
		body: z.looseObject({
			sessionIds: z.array(z.string().min(1).max(256)).max(200),
			websiteId: z.string(),
		}),
	}),
	z.looseObject({ sessionIds: z.array(z.string()) }),
	(args) => ({
		method: 'POST',
		url: '/replays/recorded',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const replaysIssues = operation(
	z.object({ body: z.looseObject({ websiteId: z.string() }) }),
	z.looseObject({
		issues: z.array(
			z.looseObject({
				clicks: z.number(),
				key: z.string(),
				kinds: z.array(z.string()),
				label: z.string(),
				leftSoon: z.number(),
				path: z.string(),
				sessions: z.number(),
			}),
		),
	}),
	(args) => ({
		method: 'POST',
		url: '/replays/issues',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const replaysEvents = operation(
	z.object({
		body: z.looseObject({
			allParts: z.boolean().optional(),
			cursor: z.string().min(1).max(1024).optional(),
			limit: z.number().int().min(1).max(1000).optional(),
			metadataOnly: z.boolean().optional(),
			partId: z.string().regex(new RegExp('^[A-Za-z0-9_-]{1,128}$')).optional(),
			sessionId: z.string().regex(new RegExp('^[A-Za-z0-9_-]{1,128}$')),
			websiteId: z.string(),
		}),
	}),
	z.looseObject({
		cutoffReason: z.union([z.string(), z.null()]),
		parts: z.array(
			z.looseObject({
				endedAt: z.union([z.number(), z.null()]),
				expandedBytes: z.union([z.number(), z.null()]),
				id: z.string(),
				reason: z.union([z.string(), z.null()]),
				startedAt: z.union([z.number(), z.null()]),
			}),
		),
		chunkParts: z.array(z.string()),
		chunks: z.array(z.string()),
		customEvents: z.array(z.looseObject({ at: z.number(), name: z.string() })),
		nextCursor: z.union([z.string(), z.null()]),
		partId: z.union([z.string(), z.null()]),
		session: z.union([
			z.looseObject({
				browser: z.union([z.string(), z.null()]),
				category: z.union([z.string(), z.null()]),
				country: z.union([z.string(), z.null()]),
				deviceType: z.union([z.string(), z.null()]),
				displayName: z.union([z.string(), z.null()]),
				email: z.union([z.string(), z.null()]),
				endedAt: z.union([z.number(), z.null()]),
				entryPath: z.union([z.string(), z.null()]),
				exitPath: z.union([z.string(), z.null()]),
				os: z.union([z.string(), z.null()]),
				pageviews: z.number(),
				profileId: z.union([z.string(), z.null()]),
				rageClicks: z.number(),
				errors: z.number(),
				events: z.array(z.string()),
				friction: z.array(
					z.looseObject({
						clicks: z.number(),
						key: z.string(),
						kind: z.string(),
						label: z.string(),
						offsetMs: z.number(),
						path: z.union([z.string(), z.null()]),
					}),
				),
				recordedMs: z.union([z.number(), z.null()]),
				referrer: z.union([z.string(), z.null()]),
				sessionId: z.string(),
				startedAt: z.union([z.number(), z.null()]),
				traits: z.record(z.string(), z.string()),
				visitorId: z.union([z.string(), z.null()]),
				watchScore: z.union([z.number(), z.null()]),
			}),
			z.null(),
		]),
		truncated: z.boolean(),
		urlTtlSeconds: z.number().gt(0),
	}),
	(args) => ({
		method: 'POST',
		url: '/replays/events',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const replaysStatus = operation(
	z.object({
		body: z.looseObject({
			sessionId: z.string().regex(new RegExp('^[A-Za-z0-9_-]{1,128}$')),
			websiteId: z.string(),
		}),
	}),
	z.looseObject({
		cutoffReason: z.union([z.string(), z.null()]),
		parts: z.array(
			z.looseObject({
				endedAt: z.union([z.number(), z.null()]),
				expandedBytes: z.union([z.number(), z.null()]),
				id: z.string(),
				reason: z.union([z.string(), z.null()]),
				startedAt: z.union([z.number(), z.null()]),
			}),
		),
	}),
	(args) => ({
		method: 'POST',
		url: '/replays/status',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const sqlQuery = operation(
	z.object({
		body: z.looseObject({
			websiteId: z.string().min(1).max(256).optional(),
			websiteIds: z.array(z.string().min(1).max(256)).min(1).max(50).optional(),
			sql: z.string().min(1).max(50000),
			params: z
				.record(
					z.string(),
					z.union([
						z.union([z.string(), z.number(), z.boolean(), z.null()]),
						z.array(z.union([z.string(), z.number(), z.boolean(), z.null()])),
					]),
				)
				.optional(),
			limit: z.number().int().min(1).max(50000).optional(),
		}),
	}),
	z.looseObject({
		columns: z.array(z.looseObject({ name: z.string(), type: z.string() })),
		rows: z.array(z.record(z.string(), z.json())),
		truncated: z.boolean(),
		elapsedMs: z.number(),
	}),
	(args) => ({
		method: 'POST',
		url: '/sql/query',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const sqlSchema = operation(
	z.object({}),
	z.looseObject({
		tables: z.array(
			z.looseObject({
				name: z.string(),
				description: z.string(),
				columns: z.array(
					z.looseObject({
						name: z.string(),
						type: z.string().optional(),
						note: z.string().optional(),
					}),
				),
				notes: z.string().optional(),
			}),
		),
	}),
	() => ({ method: 'GET', url: '/sql/schema' }),
);
const statusPageListPublic = operation(
	z.object({}),
	z.array(z.looseObject({ slug: z.string(), updatedAt: z.string() })),
	() => ({ method: 'POST', url: '/statusPage/listPublic' }),
);
const statusPageGetBySlug = operation(
	z.object({ body: z.looseObject({ slug: z.string().min(1).max(100) }) }),
	z.looseObject({
		organization: z.looseObject({
			name: z.string(),
			slug: z.string(),
			logo: z.union([z.string(), z.null()]),
		}),
		statusPage: z.looseObject({
			name: z.string(),
			description: z.union([z.string(), z.null()]),
			customDomain: z.union([z.string(), z.null()]),
			logoUrl: z.union([z.string(), z.null()]),
			faviconUrl: z.union([z.string(), z.null()]),
			websiteUrl: z.union([z.string(), z.null()]),
			supportUrl: z.union([z.string(), z.null()]),
			theme: z.union([z.string(), z.null()]),
		}),
		overallStatus: z.string(),
		monitors: z.array(
			z.looseObject({
				id: z.string(),
				statusPageMonitorId: z.string(),
				name: z.string(),
				domain: z.string().optional(),
				currentStatus: z.string(),
				freshness: z.string(),
				uptimePercentage: z.number().optional(),
				dailyData: z.array(
					z.looseObject({
						date: z.string(),
						uptime_percentage: z.number().optional(),
						total_checks: z.number().optional(),
						successful_checks: z.number().optional(),
						downtime_seconds: z.number().optional(),
						avg_response_time: z.number().optional(),
						p95_response_time: z.number().optional(),
					}),
				),
				lastCheckedAt: z.union([z.string(), z.null()]),
			}),
		),
		incidents: z.array(
			z.looseObject({
				id: z.string(),
				title: z.string(),
				status: z.string(),
				severity: z.string(),
				createdAt: z.string(),
				resolvedAt: z.union([z.string(), z.null()]),
				updates: z.array(
					z.looseObject({
						id: z.string(),
						status: z.string(),
						message: z.string(),
						createdAt: z.string(),
					}),
				),
				openDays: z.array(z.string()),
				affectedMonitors: z.array(
					z.looseObject({
						statusPageMonitorId: z.string(),
						monitorName: z.string(),
						impact: z.string(),
					}),
				),
			}),
		),
	}),
	(args) => ({
		method: 'POST',
		url: '/statusPage/getBySlug',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageGetByDomain = operation(
	z.object({ body: z.looseObject({ hostname: z.string().min(1).max(253) }) }),
	z.looseObject({
		organization: z.looseObject({
			name: z.string(),
			slug: z.string(),
			logo: z.union([z.string(), z.null()]),
		}),
		statusPage: z.looseObject({
			name: z.string(),
			description: z.union([z.string(), z.null()]),
			customDomain: z.union([z.string(), z.null()]),
			logoUrl: z.union([z.string(), z.null()]),
			faviconUrl: z.union([z.string(), z.null()]),
			websiteUrl: z.union([z.string(), z.null()]),
			supportUrl: z.union([z.string(), z.null()]),
			theme: z.union([z.string(), z.null()]),
		}),
		overallStatus: z.string(),
		monitors: z.array(
			z.looseObject({
				id: z.string(),
				statusPageMonitorId: z.string(),
				name: z.string(),
				domain: z.string().optional(),
				currentStatus: z.string(),
				freshness: z.string(),
				uptimePercentage: z.number().optional(),
				dailyData: z.array(
					z.looseObject({
						date: z.string(),
						uptime_percentage: z.number().optional(),
						total_checks: z.number().optional(),
						successful_checks: z.number().optional(),
						downtime_seconds: z.number().optional(),
						avg_response_time: z.number().optional(),
						p95_response_time: z.number().optional(),
					}),
				),
				lastCheckedAt: z.union([z.string(), z.null()]),
			}),
		),
		incidents: z.array(
			z.looseObject({
				id: z.string(),
				title: z.string(),
				status: z.string(),
				severity: z.string(),
				createdAt: z.string(),
				resolvedAt: z.union([z.string(), z.null()]),
				updates: z.array(
					z.looseObject({
						id: z.string(),
						status: z.string(),
						message: z.string(),
						createdAt: z.string(),
					}),
				),
				openDays: z.array(z.string()),
				affectedMonitors: z.array(
					z.looseObject({
						statusPageMonitorId: z.string(),
						monitorName: z.string(),
						impact: z.string(),
					}),
				),
			}),
		),
	}),
	(args) => ({
		method: 'POST',
		url: '/statusPage/getByDomain',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageList = operation(
	z.object({ body: z.looseObject({ organizationId: z.string() }) }),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/list',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageGet = operation(
	z.object({ body: z.looseObject({ statusPageId: z.string() }) }),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/get',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageCustomDomain = operation(
	z.object({ body: z.looseObject({ statusPageId: z.string() }) }),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/customDomain',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageSetCustomDomain = operation(
	z.object({
		body: z.looseObject({
			statusPageId: z.string(),
			hostname: z.union([z.string().max(300), z.null()]),
		}),
	}),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/setCustomDomain',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageVerifyCustomDomain = operation(
	z.object({ body: z.looseObject({ statusPageId: z.string() }) }),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/verifyCustomDomain',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageCreateAssetUploadUrl = operation(
	z.object({
		body: z.looseObject({
			asset: z.enum(['logo', 'favicon']),
			contentLength: z.number().int().min(-9007199254740991).max(2097152).gt(0),
			contentType: z.enum([
				'image/jpeg',
				'image/png',
				'image/vnd.microsoft.icon',
				'image/webp',
				'image/x-icon',
			]),
			organizationId: z.string(),
		}),
	}),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/createAssetUploadUrl',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageCreate = operation(
	z.object({
		body: z.looseObject({
			name: z.string().min(1).max(120),
			slug: z.string().min(1).max(100).regex(new RegExp('^[a-z0-9-]+$')),
			description: z.string().max(500).optional(),
			logoUrl: z.union([z.string().max(2048), z.null()]).optional(),
			faviconUrl: z.union([z.string().max(2048), z.null()]).optional(),
			websiteUrl: z.union([z.string().max(2048), z.null()]).optional(),
			supportUrl: z.union([z.string().max(2048), z.null()]).optional(),
			theme: z.enum(['system', 'light', 'dark']).optional(),
			organizationId: z.string().optional(),
		}),
	}),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/create',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageUpdate = operation(
	z.object({
		body: z.looseObject({
			name: z.string().min(1).max(120).optional(),
			slug: z
				.string()
				.min(1)
				.max(100)
				.regex(new RegExp('^[a-z0-9-]+$'))
				.optional(),
			description: z.string().max(500).optional(),
			logoUrl: z.union([z.string().max(2048), z.null()]).optional(),
			faviconUrl: z.union([z.string().max(2048), z.null()]).optional(),
			websiteUrl: z.union([z.string().max(2048), z.null()]).optional(),
			supportUrl: z.union([z.string().max(2048), z.null()]).optional(),
			theme: z.enum(['system', 'light', 'dark']).optional(),
			statusPageId: z.string(),
		}),
	}),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/update',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageDelete = operation(
	z.object({ body: z.looseObject({ statusPageId: z.string() }) }),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/delete',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageTransfer = operation(
	z.object({
		body: z.looseObject({
			statusPageId: z.string(),
			targetOrganizationId: z.string(),
			includeMonitors: z.boolean().optional(),
		}),
	}),
	z.looseObject({ success: z.literal(true) }),
	(args) => ({
		method: 'POST',
		url: '/statusPage/transfer',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageAddMonitor = operation(
	z.object({
		body: z.looseObject({
			statusPageId: z.string(),
			uptimeScheduleId: z.string(),
		}),
	}),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/addMonitor',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageRemoveMonitor = operation(
	z.object({
		body: z.looseObject({
			statusPageId: z.string(),
			uptimeScheduleId: z.string(),
		}),
	}),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/removeMonitor',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageReorderMonitors = operation(
	z.object({
		body: z.looseObject({
			statusPageId: z.string(),
			monitorIds: z.array(z.string()).max(1000),
		}),
	}),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/reorderMonitors',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageUpdateMonitorSettings = operation(
	z.object({
		body: z.looseObject({
			monitorId: z.string(),
			displayName: z.union([z.string().max(120), z.null()]).optional(),
			hideUrl: z.boolean().optional(),
			hideUptimePercentage: z.boolean().optional(),
			hideLatency: z.boolean().optional(),
			order: z.number().int().min(0).max(100000).optional(),
		}),
	}),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/updateMonitorSettings',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageCreateIncident = operation(
	z.object({
		body: z.looseObject({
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
	}),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/createIncident',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageUpdateIncident = operation(
	z.object({
		body: z.looseObject({
			incidentId: z.string(),
			status: z.enum(['investigating', 'identified', 'monitoring', 'resolved']),
			message: z.string().min(1).max(5000),
		}),
	}),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/updateIncident',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageDeleteIncident = operation(
	z.object({ body: z.looseObject({ incidentId: z.string() }) }),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/deleteIncident',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const statusPageListIncidents = operation(
	z.object({ body: z.looseObject({ statusPageId: z.string() }) }),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/statusPage/listIncidents',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const targetGroupsList = operation(
	z.object({ body: z.looseObject({ websiteId: z.string() }) }),
	z.array(
		z.looseObject({
			id: z.string(),
			name: z.string(),
			description: z.union([z.string(), z.null()]),
			color: z.string(),
			rules: z.array(z.json()),
			websiteId: z.string(),
			createdBy: z.union([z.string(), z.null()]),
			createdAt: z.string(),
			updatedAt: z.string(),
			deletedAt: z.union([z.string(), z.null()]),
		}),
	),
	(args) => ({
		method: 'POST',
		url: '/target-groups/list',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const targetGroupsCreate = operation(
	z.object({
		body: z.looseObject({
			websiteId: z.string(),
			name: z.string().min(1).max(100),
			description: z.string().max(500).optional(),
			color: z.string().regex(new RegExp('^#[0-9A-Fa-f]{6}$')),
			rules: z
				.array(
					z.looseObject({
						type: z.enum(['user_id', 'email', 'property']),
						operator: z.enum([
							'equals',
							'contains',
							'starts_with',
							'ends_with',
							'in',
							'not_in',
							'exists',
							'not_exists',
						]),
						field: z.string().max(512).optional(),
						value: z.string().max(512).optional(),
						values: z.array(z.string().max(512)).max(5000).optional(),
						enabled: z.boolean(),
						batch: z.boolean(),
						batchValues: z.array(z.string().max(512)).max(5000).optional(),
					}),
				)
				.max(100),
		}),
	}),
	z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.union([z.string(), z.null()]),
		color: z.string(),
		rules: z.array(z.json()),
		websiteId: z.string(),
		createdBy: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
	}),
	(args) => ({
		method: 'POST',
		url: '/target-groups/create',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const targetGroupsUpdate = operation(
	z.object({
		body: z.looseObject({
			id: z.string(),
			name: z.string().min(1).max(100).optional(),
			description: z.string().max(500).optional(),
			color: z.string().regex(new RegExp('^#[0-9A-Fa-f]{6}$')).optional(),
			rules: z
				.array(
					z.looseObject({
						type: z.enum(['user_id', 'email', 'property']),
						operator: z.enum([
							'equals',
							'contains',
							'starts_with',
							'ends_with',
							'in',
							'not_in',
							'exists',
							'not_exists',
						]),
						field: z.string().max(512).optional(),
						value: z.string().max(512).optional(),
						values: z.array(z.string().max(512)).max(5000).optional(),
						enabled: z.boolean(),
						batch: z.boolean(),
						batchValues: z.array(z.string().max(512)).max(5000).optional(),
					}),
				)
				.max(100)
				.optional(),
			expectedUpdatedAt: z.string().optional(),
		}),
	}),
	z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.union([z.string(), z.null()]),
		color: z.string(),
		rules: z.array(z.json()),
		websiteId: z.string(),
		createdBy: z.union([z.string(), z.null()]),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
	}),
	(args) => ({
		method: 'POST',
		url: '/target-groups/update',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const targetGroupsDelete = operation(
	z.object({ body: z.looseObject({ id: z.string() }) }),
	z.looseObject({ success: z.literal(true) }),
	(args) => ({
		method: 'POST',
		url: '/target-groups/delete',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const trackerGetCurrentVersions = operation(
	z.object({}),
	z.array(
		z.looseObject({
			version: z.number(),
			filename: z.string(),
			sriHash: z.string(),
			sizeBytes: z.number(),
			deployedAt: z.string(),
		}),
	),
	() => ({ method: 'POST', url: '/tracker/getCurrentVersions' }),
);
const trackerListVersions = operation(
	z.object({ body: z.looseObject({ filename: z.string().optional() }) }),
	z.array(
		z.looseObject({
			version: z.number(),
			filename: z.string(),
			sriHash: z.string(),
			sizeBytes: z.number(),
			deployedAt: z.string(),
		}),
	),
	(args) => ({
		method: 'POST',
		url: '/tracker/listVersions',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const uptimeGetScheduleByWebsiteId = operation(
	z.object({ body: z.looseObject({ websiteId: z.string() }) }),
	z.union([
		z.looseObject({
			id: z.string(),
			websiteId: z.union([z.string(), z.null()]),
			organizationId: z.string(),
			url: z.string(),
			name: z.union([z.string(), z.null()]),
			granularity: z.string(),
			isPaused: z.boolean(),
			isPublic: z.boolean(),
			timeout: z.union([z.number(), z.null()]).optional(),
			cacheBust: z.boolean(),
			createdAt: z.string(),
			updatedAt: z.string(),
			schedulerStatus: z.string(),
			website: z
				.union([
					z.looseObject({
						id: z.string(),
						name: z.union([z.string(), z.null()]),
						domain: z.string(),
					}),
					z.null(),
				])
				.optional(),
		}),
		z.null(),
	]),
	(args) => ({
		method: 'POST',
		url: '/uptime/getScheduleByWebsiteId',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const uptimeListSchedules = operation(
	z.object({
		body: z.looseObject({ organizationId: z.string().optional() }).optional(),
	}),
	z.array(
		z.looseObject({
			id: z.string(),
			websiteId: z.union([z.string(), z.null()]),
			organizationId: z.string(),
			url: z.string(),
			name: z.union([z.string(), z.null()]),
			granularity: z.string(),
			isPaused: z.boolean(),
			isPublic: z.boolean(),
			timeout: z.union([z.number(), z.null()]).optional(),
			cacheBust: z.boolean(),
			createdAt: z.string(),
			updatedAt: z.string(),
			website: z
				.union([
					z.looseObject({
						id: z.string(),
						name: z.union([z.string(), z.null()]),
						domain: z.string(),
					}),
					z.null(),
				])
				.optional(),
		}),
	),
	(args) => ({
		method: 'POST',
		url: '/uptime/listSchedules',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const uptimeGetSchedule = operation(
	z.object({ body: z.looseObject({ scheduleId: z.string() }) }),
	z.looseObject({
		id: z.string(),
		websiteId: z.union([z.string(), z.null()]),
		organizationId: z.string(),
		url: z.string(),
		name: z.union([z.string(), z.null()]),
		granularity: z.string(),
		isPaused: z.boolean(),
		isPublic: z.boolean(),
		timeout: z.union([z.number(), z.null()]).optional(),
		cacheBust: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		schedulerStatus: z.string(),
		website: z
			.union([
				z.looseObject({
					id: z.string(),
					name: z.union([z.string(), z.null()]),
					domain: z.string(),
				}),
				z.null(),
			])
			.optional(),
	}),
	(args) => ({
		method: 'POST',
		url: '/uptime/getSchedule',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const uptimeCreateSchedule = operation(
	z.object({
		body: z.looseObject({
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
				.optional(),
		}),
	}),
	z.looseObject({
		scheduleId: z.string(),
		url: z.string().optional(),
		name: z.union([z.string(), z.null()]).optional(),
		granularity: z.string().optional(),
		alerts: z.looseObject({
			alarmIds: z.array(z.string()),
			skipped: z.union([z.string(), z.null()]),
		}),
	}),
	(args) => ({
		method: 'POST',
		url: '/uptime/createSchedule',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const uptimeUpdateSchedule = operation(
	z.object({
		body: z.looseObject({
			scheduleId: z.string(),
			name: z.union([z.string(), z.null()]).optional(),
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
			timeout: z
				.union([z.number().int().min(1000).max(120000), z.null()])
				.optional(),
			cacheBust: z.boolean().optional(),
			isPublic: z.boolean().optional(),
		}),
	}),
	z.looseObject({
		scheduleId: z.string(),
		url: z.string().optional(),
		name: z.union([z.string(), z.null()]).optional(),
		granularity: z.string().optional(),
	}),
	(args) => ({
		method: 'POST',
		url: '/uptime/updateSchedule',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const uptimeDeleteSchedule = operation(
	z.object({ body: z.looseObject({ scheduleId: z.string() }) }),
	z.looseObject({ success: z.literal(true) }),
	(args) => ({
		method: 'POST',
		url: '/uptime/deleteSchedule',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const uptimePauseSchedule = operation(
	z.object({ body: z.looseObject({ scheduleId: z.string() }) }),
	z.looseObject({ success: z.literal(true), isPaused: z.literal(true) }),
	(args) => ({
		method: 'POST',
		url: '/uptime/pauseSchedule',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const uptimeTransfer = operation(
	z.object({
		body: z.looseObject({
			scheduleId: z.string(),
			targetOrganizationId: z.string(),
		}),
	}),
	z.looseObject({ success: z.literal(true) }),
	(args) => ({
		method: 'POST',
		url: '/uptime/transfer',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const uptimeManualCheck = operation(
	z.object({ body: z.looseObject({ scheduleId: z.string() }) }),
	z.looseObject({ success: z.literal(true) }),
	(args) => ({
		method: 'POST',
		url: '/uptime/manualCheck',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const uptimeResumeSchedule = operation(
	z.object({ body: z.looseObject({ scheduleId: z.string() }) }),
	z.looseObject({ success: z.literal(true), isPaused: z.literal(false) }),
	(args) => ({
		method: 'POST',
		url: '/uptime/resumeSchedule',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const websitesListManaged = operation(
	z.object({
		body: z.looseObject({ organizationId: z.string().optional() }).optional(),
	}),
	z.array(
		z.looseObject({
			id: z.string(),
			domain: z.string(),
			name: z.union([z.string(), z.null()]),
			status: z.string(),
			isPublic: z.boolean(),
			createdAt: z.string(),
			updatedAt: z.string(),
			deletedAt: z.union([z.string(), z.null()]),
			organizationId: z.string(),
			integrations: z.union([z.record(z.string(), z.json()), z.null()]),
			settings: z.union([
				z.looseObject({
					allowedIps: z.array(z.string()).optional(),
					allowedOrigins: z.array(z.string()).optional(),
					excludedIps: z.array(z.string()).optional(),
					excludedPaths: z.array(z.string()).optional(),
					ignoredTrackingOrigins: z.array(z.string()).optional(),
					reportingTimezone: z.string().optional(),
					sessionReplay: z.boolean().optional(),
					trackingIssueWarningsDisabled: z.boolean().optional(),
				}),
				z.null(),
			]),
			memberRole: z.union([z.string(), z.null()]).optional(),
			replayEnabled: z.boolean(),
		}),
	),
	(args) => ({
		method: 'POST',
		url: '/websites/list',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const websitesListWithCharts = operation(
	z.object({
		body: z.looseObject({ organizationId: z.string().optional() }).optional(),
	}),
	z.looseObject({
		websites: z.array(
			z.looseObject({
				id: z.string(),
				domain: z.string(),
				name: z.union([z.string(), z.null()]),
				status: z.string(),
				isPublic: z.boolean(),
				createdAt: z.string(),
				updatedAt: z.string(),
				deletedAt: z.union([z.string(), z.null()]),
				organizationId: z.string(),
				integrations: z.union([z.record(z.string(), z.json()), z.null()]),
				settings: z.union([
					z.looseObject({
						allowedIps: z.array(z.string()).optional(),
						allowedOrigins: z.array(z.string()).optional(),
						excludedIps: z.array(z.string()).optional(),
						excludedPaths: z.array(z.string()).optional(),
						ignoredTrackingOrigins: z.array(z.string()).optional(),
						reportingTimezone: z.string().optional(),
						sessionReplay: z.boolean().optional(),
						trackingIssueWarningsDisabled: z.boolean().optional(),
					}),
					z.null(),
				]),
				memberRole: z.union([z.string(), z.null()]).optional(),
				replayEnabled: z.boolean(),
			}),
		),
		chartData: z.record(
			z.string(),
			z.looseObject({
				data: z.array(z.looseObject({ date: z.string(), value: z.number() })),
				totalViews: z.number(),
				previousViews: z.number(),
				hasAnyData: z.boolean(),
				hasHistoricalData: z.boolean(),
				trend: z.union([
					z.looseObject({ type: z.string(), value: z.number() }),
					z.null(),
				]),
			}),
		),
		activeUsers: z.record(z.string(), z.number()),
	}),
	(args) => ({
		method: 'POST',
		url: '/websites/listWithCharts',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const websitesGetById = operation(
	z.object({ body: z.looseObject({ id: z.string() }) }),
	z.looseObject({
		id: z.string(),
		domain: z.string(),
		name: z.union([z.string(), z.null()]),
		status: z.string(),
		isPublic: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
		organizationId: z.string(),
		integrations: z.union([z.record(z.string(), z.json()), z.null()]),
		settings: z.union([
			z.looseObject({
				allowedIps: z.array(z.string()).optional(),
				allowedOrigins: z.array(z.string()).optional(),
				excludedIps: z.array(z.string()).optional(),
				excludedPaths: z.array(z.string()).optional(),
				ignoredTrackingOrigins: z.array(z.string()).optional(),
				reportingTimezone: z.string().optional(),
				sessionReplay: z.boolean().optional(),
				trackingIssueWarningsDisabled: z.boolean().optional(),
			}),
			z.null(),
		]),
		memberRole: z.union([z.string(), z.null()]).optional(),
		replayEnabled: z.boolean(),
	}),
	(args) => ({
		method: 'POST',
		url: '/websites/getById',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const websitesGetPublicSummary = operation(
	z.object({ body: z.looseObject({ id: z.string() }) }),
	z.looseObject({
		id: z.string(),
		domain: z.string(),
		name: z.union([z.string(), z.null()]),
		status: z.string(),
		isPublic: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		settings: z.union([
			z.looseObject({ reportingTimezone: z.string().optional() }),
			z.null(),
		]),
	}),
	(args) => ({
		method: 'POST',
		url: '/websites/getPublicSummary',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const websitesCreate = operation(
	z.object({
		body: z.looseObject({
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
	}),
	z.looseObject({
		id: z.string(),
		domain: z.string(),
		name: z.union([z.string(), z.null()]),
		status: z.string(),
		isPublic: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
		organizationId: z.string(),
		integrations: z.union([z.record(z.string(), z.json()), z.null()]),
		settings: z.union([
			z.looseObject({
				allowedIps: z.array(z.string()).optional(),
				allowedOrigins: z.array(z.string()).optional(),
				excludedIps: z.array(z.string()).optional(),
				excludedPaths: z.array(z.string()).optional(),
				ignoredTrackingOrigins: z.array(z.string()).optional(),
				reportingTimezone: z.string().optional(),
				sessionReplay: z.boolean().optional(),
				trackingIssueWarningsDisabled: z.boolean().optional(),
			}),
			z.null(),
		]),
		memberRole: z.union([z.string(), z.null()]).optional(),
		replayEnabled: z.boolean(),
	}),
	(args) => ({
		method: 'POST',
		url: '/websites/create',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const websitesUpdate = operation(
	z.object({
		body: z.looseObject({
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
	}),
	z.looseObject({
		id: z.string(),
		domain: z.string(),
		name: z.union([z.string(), z.null()]),
		status: z.string(),
		isPublic: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
		organizationId: z.string(),
		integrations: z.union([z.record(z.string(), z.json()), z.null()]),
		settings: z.union([
			z.looseObject({
				allowedIps: z.array(z.string()).optional(),
				allowedOrigins: z.array(z.string()).optional(),
				excludedIps: z.array(z.string()).optional(),
				excludedPaths: z.array(z.string()).optional(),
				ignoredTrackingOrigins: z.array(z.string()).optional(),
				reportingTimezone: z.string().optional(),
				sessionReplay: z.boolean().optional(),
				trackingIssueWarningsDisabled: z.boolean().optional(),
			}),
			z.null(),
		]),
		memberRole: z.union([z.string(), z.null()]).optional(),
		replayEnabled: z.boolean(),
	}),
	(args) => ({
		method: 'POST',
		url: '/websites/update',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const websitesTogglePublic = operation(
	z.object({ body: z.looseObject({ id: z.string(), isPublic: z.boolean() }) }),
	z.looseObject({
		id: z.string(),
		domain: z.string(),
		name: z.union([z.string(), z.null()]),
		status: z.string(),
		isPublic: z.boolean(),
		createdAt: z.string(),
		updatedAt: z.string(),
		deletedAt: z.union([z.string(), z.null()]),
		organizationId: z.string(),
		integrations: z.union([z.record(z.string(), z.json()), z.null()]),
		settings: z.union([
			z.looseObject({
				allowedIps: z.array(z.string()).optional(),
				allowedOrigins: z.array(z.string()).optional(),
				excludedIps: z.array(z.string()).optional(),
				excludedPaths: z.array(z.string()).optional(),
				ignoredTrackingOrigins: z.array(z.string()).optional(),
				reportingTimezone: z.string().optional(),
				sessionReplay: z.boolean().optional(),
				trackingIssueWarningsDisabled: z.boolean().optional(),
			}),
			z.null(),
		]),
		memberRole: z.union([z.string(), z.null()]).optional(),
		replayEnabled: z.boolean(),
	}),
	(args) => ({
		method: 'POST',
		url: '/websites/togglePublic',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const websitesDelete = operation(
	z.object({ body: z.looseObject({ id: z.string() }) }),
	z.looseObject({ success: z.literal(true) }),
	(args) => ({
		method: 'POST',
		url: '/websites/delete',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const websitesSetupStatus = operation(
	z.object({ body: z.looseObject({ websiteId: z.string() }) }),
	z.looseObject({
		days: z.number(),
		pageViews: z.number(),
		signedInPageViews: z.number(),
		webVitals: z.number(),
		errors: z.number(),
		browserEvents: z.number(),
		serverEvents: z.number(),
		outgoingLinks: z.number(),
		aiReads: z.number(),
		payments: z.looseObject({ total: z.number(), linked: z.number() }),
		recordings: z.number(),
		accounts: z.number(),
	}),
	(args) => ({
		method: 'POST',
		url: '/websites/setupStatus',
		body: args.body,
		mediaType: 'application/json',
	}),
);

export const additionalEndpoints = {
	alarms: {
		list: alarmsList.execute,
		create: alarmsCreate.execute,
		update: alarmsUpdate.execute,
		delete: alarmsDelete.execute,
		test: alarmsTest.execute,
	},
	annotations: {
		list: annotationsList.execute,
		githubMarkers: annotationsGithubMarkers.execute,
		getById: annotationsGetById.execute,
		create: annotationsCreate.execute,
		update: annotationsUpdate.execute,
		delete: annotationsDelete.execute,
	},
	apiKeys: { self: apiKeysSelf.execute },
	flags: {
		list: flagsList.execute,
		stats: flagsStats.execute,
		experimentResults: flagsExperimentResults.execute,
		getById: flagsGetById.execute,
		listChanges: flagsListChanges.execute,
		getByKey: flagsGetByKey.execute,
		create: flagsCreate.execute,
		update: flagsUpdate.execute,
		delete: flagsDelete.execute,
	},
	funnels: {
		list: funnelsList.execute,
		getById: funnelsGetById.execute,
		create: funnelsCreate.execute,
		update: funnelsUpdate.execute,
		delete: funnelsDelete.execute,
		getAnalytics: funnelsGetAnalytics.execute,
		bulkAnalytics: funnelsBulkAnalytics.execute,
		getAnalyticsByReferrer: funnelsGetAnalyticsByReferrer.execute,
		getAnalyticsByLink: funnelsGetAnalyticsByLink.execute,
	},
	goals: {
		list: goalsList.execute,
		getById: goalsGetById.execute,
		create: goalsCreate.execute,
		update: goalsUpdate.execute,
		delete: goalsDelete.execute,
		getAnalytics: goalsGetAnalytics.execute,
		bulkAnalytics: goalsBulkAnalytics.execute,
	},
	linkFolders: {
		list: linkFoldersList.execute,
		create: linkFoldersCreate.execute,
		update: linkFoldersUpdate.execute,
		delete: linkFoldersDelete.execute,
	},
	links: {
		list: linksList.execute,
		paginated: linksPaginated.execute,
		clickCounts: linksClickCounts.execute,
		conversions: linksConversions.execute,
		get: linksGet.execute,
		create: linksCreate.execute,
		update: linksUpdate.execute,
		delete: linksDelete.execute,
	},
	replays: {
		list: replaysList.execute,
		recorded: replaysRecorded.execute,
		issues: replaysIssues.execute,
		events: replaysEvents.execute,
		status: replaysStatus.execute,
	},
	sql: { query: sqlQuery.execute, schema: sqlSchema.execute },
	statusPage: {
		listPublic: statusPageListPublic.execute,
		getBySlug: statusPageGetBySlug.execute,
		getByDomain: statusPageGetByDomain.execute,
		list: statusPageList.execute,
		get: statusPageGet.execute,
		customDomain: statusPageCustomDomain.execute,
		setCustomDomain: statusPageSetCustomDomain.execute,
		verifyCustomDomain: statusPageVerifyCustomDomain.execute,
		createAssetUploadUrl: statusPageCreateAssetUploadUrl.execute,
		create: statusPageCreate.execute,
		update: statusPageUpdate.execute,
		delete: statusPageDelete.execute,
		transfer: statusPageTransfer.execute,
		addMonitor: statusPageAddMonitor.execute,
		removeMonitor: statusPageRemoveMonitor.execute,
		reorderMonitors: statusPageReorderMonitors.execute,
		updateMonitorSettings: statusPageUpdateMonitorSettings.execute,
		createIncident: statusPageCreateIncident.execute,
		updateIncident: statusPageUpdateIncident.execute,
		deleteIncident: statusPageDeleteIncident.execute,
		listIncidents: statusPageListIncidents.execute,
	},
	targetGroups: {
		list: targetGroupsList.execute,
		create: targetGroupsCreate.execute,
		update: targetGroupsUpdate.execute,
		delete: targetGroupsDelete.execute,
	},
	tracker: {
		getCurrentVersions: trackerGetCurrentVersions.execute,
		listVersions: trackerListVersions.execute,
	},
	uptime: {
		getScheduleByWebsiteId: uptimeGetScheduleByWebsiteId.execute,
		listSchedules: uptimeListSchedules.execute,
		getSchedule: uptimeGetSchedule.execute,
		createSchedule: uptimeCreateSchedule.execute,
		updateSchedule: uptimeUpdateSchedule.execute,
		deleteSchedule: uptimeDeleteSchedule.execute,
		pauseSchedule: uptimePauseSchedule.execute,
		transfer: uptimeTransfer.execute,
		manualCheck: uptimeManualCheck.execute,
		resumeSchedule: uptimeResumeSchedule.execute,
	},
	websites: {
		listManaged: websitesListManaged.execute,
		listWithCharts: websitesListWithCharts.execute,
		getById: websitesGetById.execute,
		getPublicSummary: websitesGetPublicSummary.execute,
		create: websitesCreate.execute,
		update: websitesUpdate.execute,
		togglePublic: websitesTogglePublic.execute,
		delete: websitesDelete.execute,
		setupStatus: websitesSetupStatus.execute,
	},
} as const;
export const additionalSchemas = {
	'alarms.list': { input: alarmsList.input, output: alarmsList.output },
	'alarms.create': { input: alarmsCreate.input, output: alarmsCreate.output },
	'alarms.update': { input: alarmsUpdate.input, output: alarmsUpdate.output },
	'alarms.delete': { input: alarmsDelete.input, output: alarmsDelete.output },
	'alarms.test': { input: alarmsTest.input, output: alarmsTest.output },
	'annotations.list': {
		input: annotationsList.input,
		output: annotationsList.output,
	},
	'annotations.githubMarkers': {
		input: annotationsGithubMarkers.input,
		output: annotationsGithubMarkers.output,
	},
	'annotations.getById': {
		input: annotationsGetById.input,
		output: annotationsGetById.output,
	},
	'annotations.create': {
		input: annotationsCreate.input,
		output: annotationsCreate.output,
	},
	'annotations.update': {
		input: annotationsUpdate.input,
		output: annotationsUpdate.output,
	},
	'annotations.delete': {
		input: annotationsDelete.input,
		output: annotationsDelete.output,
	},
	'apiKeys.self': { input: apiKeysSelf.input, output: apiKeysSelf.output },
	'flags.list': { input: flagsList.input, output: flagsList.output },
	'flags.stats': { input: flagsStats.input, output: flagsStats.output },
	'flags.experimentResults': {
		input: flagsExperimentResults.input,
		output: flagsExperimentResults.output,
	},
	'flags.getById': { input: flagsGetById.input, output: flagsGetById.output },
	'flags.listChanges': {
		input: flagsListChanges.input,
		output: flagsListChanges.output,
	},
	'flags.getByKey': {
		input: flagsGetByKey.input,
		output: flagsGetByKey.output,
	},
	'flags.create': { input: flagsCreate.input, output: flagsCreate.output },
	'flags.update': { input: flagsUpdate.input, output: flagsUpdate.output },
	'flags.delete': { input: flagsDelete.input, output: flagsDelete.output },
	'funnels.list': { input: funnelsList.input, output: funnelsList.output },
	'funnels.getById': {
		input: funnelsGetById.input,
		output: funnelsGetById.output,
	},
	'funnels.create': {
		input: funnelsCreate.input,
		output: funnelsCreate.output,
	},
	'funnels.update': {
		input: funnelsUpdate.input,
		output: funnelsUpdate.output,
	},
	'funnels.delete': {
		input: funnelsDelete.input,
		output: funnelsDelete.output,
	},
	'funnels.getAnalytics': {
		input: funnelsGetAnalytics.input,
		output: funnelsGetAnalytics.output,
	},
	'funnels.bulkAnalytics': {
		input: funnelsBulkAnalytics.input,
		output: funnelsBulkAnalytics.output,
	},
	'funnels.getAnalyticsByReferrer': {
		input: funnelsGetAnalyticsByReferrer.input,
		output: funnelsGetAnalyticsByReferrer.output,
	},
	'funnels.getAnalyticsByLink': {
		input: funnelsGetAnalyticsByLink.input,
		output: funnelsGetAnalyticsByLink.output,
	},
	'goals.list': { input: goalsList.input, output: goalsList.output },
	'goals.getById': { input: goalsGetById.input, output: goalsGetById.output },
	'goals.create': { input: goalsCreate.input, output: goalsCreate.output },
	'goals.update': { input: goalsUpdate.input, output: goalsUpdate.output },
	'goals.delete': { input: goalsDelete.input, output: goalsDelete.output },
	'goals.getAnalytics': {
		input: goalsGetAnalytics.input,
		output: goalsGetAnalytics.output,
	},
	'goals.bulkAnalytics': {
		input: goalsBulkAnalytics.input,
		output: goalsBulkAnalytics.output,
	},
	'linkFolders.list': {
		input: linkFoldersList.input,
		output: linkFoldersList.output,
	},
	'linkFolders.create': {
		input: linkFoldersCreate.input,
		output: linkFoldersCreate.output,
	},
	'linkFolders.update': {
		input: linkFoldersUpdate.input,
		output: linkFoldersUpdate.output,
	},
	'linkFolders.delete': {
		input: linkFoldersDelete.input,
		output: linkFoldersDelete.output,
	},
	'links.list': { input: linksList.input, output: linksList.output },
	'links.paginated': {
		input: linksPaginated.input,
		output: linksPaginated.output,
	},
	'links.clickCounts': {
		input: linksClickCounts.input,
		output: linksClickCounts.output,
	},
	'links.conversions': {
		input: linksConversions.input,
		output: linksConversions.output,
	},
	'links.get': { input: linksGet.input, output: linksGet.output },
	'links.create': { input: linksCreate.input, output: linksCreate.output },
	'links.update': { input: linksUpdate.input, output: linksUpdate.output },
	'links.delete': { input: linksDelete.input, output: linksDelete.output },
	'replays.list': { input: replaysList.input, output: replaysList.output },
	'replays.recorded': {
		input: replaysRecorded.input,
		output: replaysRecorded.output,
	},
	'replays.issues': {
		input: replaysIssues.input,
		output: replaysIssues.output,
	},
	'replays.events': {
		input: replaysEvents.input,
		output: replaysEvents.output,
	},
	'replays.status': {
		input: replaysStatus.input,
		output: replaysStatus.output,
	},
	'sql.query': { input: sqlQuery.input, output: sqlQuery.output },
	'sql.schema': { input: sqlSchema.input, output: sqlSchema.output },
	'statusPage.listPublic': {
		input: statusPageListPublic.input,
		output: statusPageListPublic.output,
	},
	'statusPage.getBySlug': {
		input: statusPageGetBySlug.input,
		output: statusPageGetBySlug.output,
	},
	'statusPage.getByDomain': {
		input: statusPageGetByDomain.input,
		output: statusPageGetByDomain.output,
	},
	'statusPage.list': {
		input: statusPageList.input,
		output: statusPageList.output,
	},
	'statusPage.get': {
		input: statusPageGet.input,
		output: statusPageGet.output,
	},
	'statusPage.customDomain': {
		input: statusPageCustomDomain.input,
		output: statusPageCustomDomain.output,
	},
	'statusPage.setCustomDomain': {
		input: statusPageSetCustomDomain.input,
		output: statusPageSetCustomDomain.output,
	},
	'statusPage.verifyCustomDomain': {
		input: statusPageVerifyCustomDomain.input,
		output: statusPageVerifyCustomDomain.output,
	},
	'statusPage.createAssetUploadUrl': {
		input: statusPageCreateAssetUploadUrl.input,
		output: statusPageCreateAssetUploadUrl.output,
	},
	'statusPage.create': {
		input: statusPageCreate.input,
		output: statusPageCreate.output,
	},
	'statusPage.update': {
		input: statusPageUpdate.input,
		output: statusPageUpdate.output,
	},
	'statusPage.delete': {
		input: statusPageDelete.input,
		output: statusPageDelete.output,
	},
	'statusPage.transfer': {
		input: statusPageTransfer.input,
		output: statusPageTransfer.output,
	},
	'statusPage.addMonitor': {
		input: statusPageAddMonitor.input,
		output: statusPageAddMonitor.output,
	},
	'statusPage.removeMonitor': {
		input: statusPageRemoveMonitor.input,
		output: statusPageRemoveMonitor.output,
	},
	'statusPage.reorderMonitors': {
		input: statusPageReorderMonitors.input,
		output: statusPageReorderMonitors.output,
	},
	'statusPage.updateMonitorSettings': {
		input: statusPageUpdateMonitorSettings.input,
		output: statusPageUpdateMonitorSettings.output,
	},
	'statusPage.createIncident': {
		input: statusPageCreateIncident.input,
		output: statusPageCreateIncident.output,
	},
	'statusPage.updateIncident': {
		input: statusPageUpdateIncident.input,
		output: statusPageUpdateIncident.output,
	},
	'statusPage.deleteIncident': {
		input: statusPageDeleteIncident.input,
		output: statusPageDeleteIncident.output,
	},
	'statusPage.listIncidents': {
		input: statusPageListIncidents.input,
		output: statusPageListIncidents.output,
	},
	'targetGroups.list': {
		input: targetGroupsList.input,
		output: targetGroupsList.output,
	},
	'targetGroups.create': {
		input: targetGroupsCreate.input,
		output: targetGroupsCreate.output,
	},
	'targetGroups.update': {
		input: targetGroupsUpdate.input,
		output: targetGroupsUpdate.output,
	},
	'targetGroups.delete': {
		input: targetGroupsDelete.input,
		output: targetGroupsDelete.output,
	},
	'tracker.getCurrentVersions': {
		input: trackerGetCurrentVersions.input,
		output: trackerGetCurrentVersions.output,
	},
	'tracker.listVersions': {
		input: trackerListVersions.input,
		output: trackerListVersions.output,
	},
	'uptime.getScheduleByWebsiteId': {
		input: uptimeGetScheduleByWebsiteId.input,
		output: uptimeGetScheduleByWebsiteId.output,
	},
	'uptime.listSchedules': {
		input: uptimeListSchedules.input,
		output: uptimeListSchedules.output,
	},
	'uptime.getSchedule': {
		input: uptimeGetSchedule.input,
		output: uptimeGetSchedule.output,
	},
	'uptime.createSchedule': {
		input: uptimeCreateSchedule.input,
		output: uptimeCreateSchedule.output,
	},
	'uptime.updateSchedule': {
		input: uptimeUpdateSchedule.input,
		output: uptimeUpdateSchedule.output,
	},
	'uptime.deleteSchedule': {
		input: uptimeDeleteSchedule.input,
		output: uptimeDeleteSchedule.output,
	},
	'uptime.pauseSchedule': {
		input: uptimePauseSchedule.input,
		output: uptimePauseSchedule.output,
	},
	'uptime.transfer': {
		input: uptimeTransfer.input,
		output: uptimeTransfer.output,
	},
	'uptime.manualCheck': {
		input: uptimeManualCheck.input,
		output: uptimeManualCheck.output,
	},
	'uptime.resumeSchedule': {
		input: uptimeResumeSchedule.input,
		output: uptimeResumeSchedule.output,
	},
	'websites.listManaged': {
		input: websitesListManaged.input,
		output: websitesListManaged.output,
	},
	'websites.listWithCharts': {
		input: websitesListWithCharts.input,
		output: websitesListWithCharts.output,
	},
	'websites.getById': {
		input: websitesGetById.input,
		output: websitesGetById.output,
	},
	'websites.getPublicSummary': {
		input: websitesGetPublicSummary.input,
		output: websitesGetPublicSummary.output,
	},
	'websites.create': {
		input: websitesCreate.input,
		output: websitesCreate.output,
	},
	'websites.update': {
		input: websitesUpdate.input,
		output: websitesUpdate.output,
	},
	'websites.togglePublic': {
		input: websitesTogglePublic.input,
		output: websitesTogglePublic.output,
	},
	'websites.delete': {
		input: websitesDelete.input,
		output: websitesDelete.output,
	},
	'websites.setupStatus': {
		input: websitesSetupStatus.input,
		output: websitesSetupStatus.output,
	},
} as const;
export const additionalMeta = {
	'alarms.list': { riskLevel: 'read', description: 'List alarms' },
	'alarms.create': { riskLevel: 'write', description: 'Create alarm' },
	'alarms.update': { riskLevel: 'write', description: 'Update alarm' },
	'alarms.delete': { riskLevel: 'destructive', description: 'Delete alarm' },
	'alarms.test': { riskLevel: 'destructive', description: 'Test alarm' },
	'annotations.list': { riskLevel: 'read', description: 'List annotations' },
	'annotations.githubMarkers': {
		riskLevel: 'read',
		description: 'GitHub marker coverage',
	},
	'annotations.getById': { riskLevel: 'read', description: 'Get annotation' },
	'annotations.create': {
		riskLevel: 'write',
		description: 'Create annotation',
	},
	'annotations.update': {
		riskLevel: 'write',
		description: 'Update annotation',
	},
	'annotations.delete': {
		riskLevel: 'destructive',
		description: 'Delete annotation',
	},
	'apiKeys.self': { riskLevel: 'read', description: 'Describe this API key' },
	'flags.list': { riskLevel: 'read', description: 'List flags' },
	'flags.stats': {
		riskLevel: 'read',
		description: 'Get flag evaluation stats',
	},
	'flags.experimentResults': {
		riskLevel: 'read',
		description: 'Get flag experiment results',
	},
	'flags.getById': { riskLevel: 'read', description: 'Get flag by ID' },
	'flags.listChanges': { riskLevel: 'read', description: 'List flag changes' },
	'flags.getByKey': { riskLevel: 'read', description: 'Get flag by key' },
	'flags.create': { riskLevel: 'write', description: 'Create flag' },
	'flags.update': { riskLevel: 'write', description: 'Update flag' },
	'flags.delete': { riskLevel: 'destructive', description: 'Delete flag' },
	'funnels.list': { riskLevel: 'read', description: 'List funnels' },
	'funnels.getById': { riskLevel: 'read', description: 'Get funnel' },
	'funnels.create': { riskLevel: 'write', description: 'Create funnel' },
	'funnels.update': { riskLevel: 'write', description: 'Update funnel' },
	'funnels.delete': { riskLevel: 'destructive', description: 'Delete funnel' },
	'funnels.getAnalytics': {
		riskLevel: 'read',
		description: 'Get funnel analytics',
	},
	'funnels.bulkAnalytics': {
		riskLevel: 'read',
		description: 'Get bulk funnel analytics',
	},
	'funnels.getAnalyticsByReferrer': {
		riskLevel: 'read',
		description: 'Get funnel analytics by referrer',
	},
	'funnels.getAnalyticsByLink': {
		riskLevel: 'read',
		description: 'Get funnel analytics by link',
	},
	'goals.list': { riskLevel: 'read', description: 'List goals' },
	'goals.getById': { riskLevel: 'read', description: 'Get goal' },
	'goals.create': { riskLevel: 'write', description: 'Create goal' },
	'goals.update': { riskLevel: 'write', description: 'Update goal' },
	'goals.delete': { riskLevel: 'destructive', description: 'Delete goal' },
	'goals.getAnalytics': {
		riskLevel: 'read',
		description: 'Get goal analytics',
	},
	'goals.bulkAnalytics': {
		riskLevel: 'read',
		description: 'Get bulk goal analytics',
	},
	'linkFolders.list': { riskLevel: 'read', description: 'List link folders' },
	'linkFolders.create': {
		riskLevel: 'write',
		description: 'Create link folder',
	},
	'linkFolders.update': {
		riskLevel: 'write',
		description: 'Update link folder',
	},
	'linkFolders.delete': {
		riskLevel: 'destructive',
		description: 'Delete link folder',
	},
	'links.list': { riskLevel: 'read', description: 'List links' },
	'links.paginated': {
		riskLevel: 'read',
		description: 'List links (paginated)',
	},
	'links.clickCounts': { riskLevel: 'read', description: 'Count link clicks' },
	'links.conversions': {
		riskLevel: 'read',
		description: "Get a link's conversions",
	},
	'links.get': { riskLevel: 'read', description: 'Get link' },
	'links.create': { riskLevel: 'write', description: 'Create link' },
	'links.update': { riskLevel: 'write', description: 'Update link' },
	'links.delete': { riskLevel: 'destructive', description: 'Delete link' },
	'replays.list': { riskLevel: 'read', description: 'List recorded sessions' },
	'replays.recorded': {
		riskLevel: 'read',
		description: 'Find which sessions have a recording',
	},
	'replays.issues': {
		riskLevel: 'read',
		description: 'List elements that fail to answer clicks',
	},
	'replays.events': {
		riskLevel: 'read',
		description: 'Get a session recording',
	},
	'replays.status': {
		riskLevel: 'read',
		description: 'Check a recording for new footage',
	},
	'sql.query': {
		riskLevel: 'read',
		description: 'Run read-only SQL on selected websites',
	},
	'sql.schema': {
		riskLevel: 'read',
		description: 'List the tables SQL can read',
	},
	'statusPage.listPublic': {
		riskLevel: 'read',
		description: 'List public status pages for sitemap generation',
	},
	'statusPage.getBySlug': {
		riskLevel: 'read',
		description: 'Get public status page',
	},
	'statusPage.getByDomain': {
		riskLevel: 'read',
		description: 'Get public status page by custom domain',
	},
	'statusPage.list': {
		riskLevel: 'read',
		description: 'List status pages for organization',
	},
	'statusPage.get': {
		riskLevel: 'read',
		description: 'Get status page details including monitors',
	},
	'statusPage.customDomain': {
		riskLevel: 'read',
		description: 'Get custom domain setup',
	},
	'statusPage.setCustomDomain': {
		riskLevel: 'write',
		description: 'Set or remove a status page custom domain',
	},
	'statusPage.verifyCustomDomain': {
		riskLevel: 'write',
		description: 'Verify a status page custom domain',
	},
	'statusPage.createAssetUploadUrl': {
		riskLevel: 'write',
		description: 'Create an asset upload URL',
	},
	'statusPage.create': {
		riskLevel: 'write',
		description: 'Create status page',
	},
	'statusPage.update': {
		riskLevel: 'write',
		description: 'Update status page details',
	},
	'statusPage.delete': {
		riskLevel: 'destructive',
		description: 'Delete status page',
	},
	'statusPage.transfer': {
		riskLevel: 'destructive',
		description: 'Transfer status page to another organization',
	},
	'statusPage.addMonitor': {
		riskLevel: 'write',
		description: 'Add a monitor to a status page',
	},
	'statusPage.removeMonitor': {
		riskLevel: 'write',
		description: 'Remove a monitor from a status page',
	},
	'statusPage.reorderMonitors': {
		riskLevel: 'write',
		description: 'Reorder the monitors on a status page',
	},
	'statusPage.updateMonitorSettings': {
		riskLevel: 'write',
		description: 'Update visibility settings for a status page monitor',
	},
	'statusPage.createIncident': {
		riskLevel: 'destructive',
		description: 'Create a new incident',
	},
	'statusPage.updateIncident': {
		riskLevel: 'destructive',
		description: 'Post an update to an incident',
	},
	'statusPage.deleteIncident': {
		riskLevel: 'destructive',
		description: 'Delete an incident',
	},
	'statusPage.listIncidents': {
		riskLevel: 'read',
		description: 'List incidents for a status page',
	},
	'targetGroups.list': { riskLevel: 'read', description: 'List target groups' },
	'targetGroups.create': {
		riskLevel: 'write',
		description: 'Create target group',
	},
	'targetGroups.update': {
		riskLevel: 'write',
		description: 'Update target group',
	},
	'targetGroups.delete': {
		riskLevel: 'destructive',
		description: 'Delete target group',
	},
	'tracker.getCurrentVersions': {
		riskLevel: 'read',
		description: 'Get current tracker versions',
	},
	'tracker.listVersions': {
		riskLevel: 'read',
		description: 'List all tracker versions',
	},
	'uptime.getScheduleByWebsiteId': {
		riskLevel: 'read',
		description: 'Get schedule by website',
	},
	'uptime.listSchedules': { riskLevel: 'read', description: 'List schedules' },
	'uptime.getSchedule': { riskLevel: 'read', description: 'Get schedule' },
	'uptime.createSchedule': {
		riskLevel: 'write',
		description: 'Create schedule',
	},
	'uptime.updateSchedule': {
		riskLevel: 'write',
		description: 'Update schedule',
	},
	'uptime.deleteSchedule': {
		riskLevel: 'destructive',
		description: 'Delete schedule',
	},
	'uptime.pauseSchedule': { riskLevel: 'write', description: 'Pause schedule' },
	'uptime.transfer': {
		riskLevel: 'destructive',
		description: 'Transfer monitor',
	},
	'uptime.manualCheck': { riskLevel: 'write', description: 'Manual check' },
	'uptime.resumeSchedule': {
		riskLevel: 'write',
		description: 'Resume schedule',
	},
	'websites.listManaged': { riskLevel: 'read', description: 'List websites' },
	'websites.listWithCharts': {
		riskLevel: 'read',
		description: 'List websites with charts',
	},
	'websites.getById': { riskLevel: 'read', description: 'Get website' },
	'websites.getPublicSummary': {
		riskLevel: 'read',
		description: 'Get public website summary',
	},
	'websites.create': { riskLevel: 'write', description: 'Create website' },
	'websites.update': { riskLevel: 'write', description: 'Update website' },
	'websites.togglePublic': {
		riskLevel: 'destructive',
		description: 'Toggle public',
	},
	'websites.delete': {
		riskLevel: 'destructive',
		description: 'Delete website',
	},
	'websites.setupStatus': {
		riskLevel: 'read',
		description: 'Check what each feature receives',
	},
} as const;
