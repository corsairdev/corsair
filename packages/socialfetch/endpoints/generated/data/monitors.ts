// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const monitorsOperations: Record<string, () => unknown> = {
	'monitors.create': () => ({
		vendorId: 'monitors.create',
		method: 'POST',
		path: '/v1/monitors',
		fields: [
			['dryRun', 'query', 'dryRun'],
			['name', 'body', 'name'],
			['operationId', 'body', 'operationId'],
			['params', 'body', 'params'],
			['schedule', 'body', 'schedule'],
			['webhookEndpointId', 'body', 'webhookEndpointId'],
			['webhook', 'body', 'webhook'],
			['spendCapCredits', 'body', 'spendCapCredits'],
		],
		input: {
			type: 'object',
			properties: {
				dryRun: {
					type: 'boolean',
					description:
						'When true, validates the monitor and returns a cost preview without creating anything or running the baseline check.',
				},
				name: {
					type: 'string',
					minLength: 1,
					description:
						'Optional display name for the monitor. A default is generated from the source and params when omitted.',
				},
				operationId: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description:
						'Watchable public API operation id to poll. See `monitors.listSources`.',
				},
				params: {
					type: 'object',
					additionalProperties: true,
					description: 'Parameters for the watched operation.',
				},
				schedule: {
					description:
						'Polling schedule for a monitor: a fixed interval or a cron expression.',
					anyOf: [
						{
							type: 'object',
							required: ['type', 'minutes'],
							description: 'Fixed-interval polling schedule.',
							properties: {
								type: { type: 'string', enum: ['interval'] },
								minutes: {
									type: 'integer',
									minimum: 0,
									exclusiveMinimum: true,
									description: 'Polling interval in minutes.',
								},
							},
						},
						{
							type: 'object',
							required: ['type', 'expression', 'timezone'],
							description: 'Cron-based polling schedule.',
							properties: {
								type: { type: 'string', enum: ['cron'] },
								expression: {
									type: 'string',
									minLength: 1,
									description: 'Cron expression for polling.',
								},
								timezone: {
									type: 'string',
									minLength: 1,
									description:
										'IANA timezone the cron expression is evaluated in.',
								},
							},
						},
					],
				},
				webhookEndpointId: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description:
						'Existing webhook endpoint id (owned by this account) to deliver events to. Mutually exclusive with `webhook`.',
				},
				webhook: {
					type: 'object',
					required: ['url'],
					description:
						'Create a new webhook endpoint inline for this monitor. Mutually exclusive with `webhookEndpointId`.',
					properties: {
						url: {
							type: 'string',
							description: 'HTTPS URL to deliver events to.',
						},
					},
				},
				spendCapCredits: {
					type: 'integer',
					minimum: 0,
					description: 'Optional monthly credit spend cap for this monitor.',
				},
			},
			required: ['operationId', 'params', 'schedule'],
		},
		output: {
			type: 'object',
			properties: {
				id: { type: 'string' },
				name: { type: 'string' },
				operationId: { type: 'string' },
				params: { type: 'object', additionalProperties: true },
				schedule: {
					description:
						'Polling schedule for a monitor: a fixed interval or a cron expression.',
					anyOf: [
						{
							type: 'object',
							properties: {
								type: { type: 'string', enum: ['interval'] },
								minutes: { type: 'integer' },
							},
						},
						{
							type: 'object',
							properties: {
								type: { type: 'string', enum: ['cron'] },
								expression: { type: 'string' },
								timezone: { type: 'string' },
							},
						},
					],
				},
				nextRunAt: { type: 'string' },
				costPreview: {
					type: 'object',
					properties: {
						perCheckCredits: { type: 'integer' },
						perDayCredits: { type: 'integer' },
						perMonthCredits: {
							type: 'integer',
							description:
								'Estimated credits charged per 30-day month at this schedule.',
						},
					},
				},
				baseline: {
					type: 'object',
					description:
						'Result of the synchronous baseline check run at creation time. Omitted for dry runs.',
					properties: {
						outcome: { type: 'string' },
						previewItems: { type: 'array', items: { nullable: true } },
					},
				},
				webhookEndpoint: {
					type: 'object',
					description:
						'Webhook endpoint created inline for this monitor, when `webhook.url` was given.',
					properties: {
						id: { type: 'string' },
						secret: {
							type: 'string',
							description:
								'One-time signing secret for the new webhook endpoint. Shown only in this response — store it now.',
						},
					},
				},
			},
		},
	}),
	'monitors.delete': () => ({
		vendorId: 'monitors.delete',
		method: 'DELETE',
		path: '/v1/monitors/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'Monitor identifier.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: { deleted: { type: 'boolean', enum: [true] } },
		},
	}),
	'monitors.get': () => ({
		vendorId: 'monitors.get',
		method: 'GET',
		path: '/v1/monitors/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'Monitor identifier.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				id: { type: 'string' },
				name: { type: 'string' },
				operationId: { type: 'string' },
				params: { type: 'object', additionalProperties: true },
				status: {
					type: 'string',
					enum: ['active', 'paused', 'exhausted', 'broken'],
				},
				statusReason: { type: 'string', nullable: true },
				schedule: {
					description:
						'Polling schedule for a monitor: a fixed interval or a cron expression.',
					anyOf: [
						{
							type: 'object',
							properties: {
								type: { type: 'string', enum: ['interval'] },
								minutes: { type: 'integer' },
							},
						},
						{
							type: 'object',
							properties: {
								type: { type: 'string', enum: ['cron'] },
								expression: { type: 'string' },
								timezone: { type: 'string' },
							},
						},
					],
				},
				nextRunAt: { type: 'string' },
				webhookEndpointId: { type: 'string', nullable: true },
				spendCapCredits: { type: 'integer', nullable: true },
				spendThisMonth: { type: 'integer' },
				createdAt: { type: 'string' },
				updatedAt: { type: 'string' },
			},
		},
	}),
	'monitors.list': () => ({
		vendorId: 'monitors.list',
		method: 'GET',
		path: '/v1/monitors',
		fields: [['status', 'query', 'status']],
		input: {
			type: 'object',
			properties: {
				status: {
					type: 'string',
					enum: ['active', 'paused', 'exhausted', 'broken'],
					description:
						'Optional filter to only return monitors in this status.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				monitors: { type: 'array', items: { $ref: 'monitors.Data' } },
			},
		},
	}),
	'monitors.listChecks': () => ({
		vendorId: 'monitors.checks.list',
		method: 'GET',
		path: '/v1/monitors/{id}/checks',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'Monitor identifier.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				checks: {
					type: 'array',
					description:
						"Recent check history for this monitor, newest first. Each entry is a plain JSON object (`{ at, outcome, newItems?, creditsCharged?, reason? }`) taken from the monitor's check-history ring buffer.",
					items: { nullable: true },
				},
			},
		},
	}),
	'monitors.listEvents': () => ({
		vendorId: 'monitors.events.list',
		method: 'GET',
		path: '/v1/monitors/{id}/events',
		fields: [
			['id', 'path', 'id'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'Monitor identifier.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						"Opaque pagination cursor from a previous response's `data.page.nextCursor` (or legacy `data.nextCursor`).",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Maximum number of events to return. Defaults to 25 server-side.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				events: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							type: { type: 'string' },
							payload: { type: 'object', additionalProperties: true },
							creditsCharged: { type: 'integer' },
							createdAt: { type: 'string' },
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Cursor to pass in the next request when more pages exist; null on the last page.',
						},
					},
				},
			},
		},
	}),
	'monitors.listSources': () => ({
		vendorId: 'monitors.sources.list',
		method: 'GET',
		path: '/v1/monitors/sources',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				sources: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							operationId: { type: 'string' },
							displayName: { type: 'string' },
							mode: {
								type: 'string',
								enum: ['feed', 'search'],
								description:
									'How new items are detected for this source: `feed` diffs by id-set plus a timestamp watermark; `search` diffs by id-set only.',
							},
							defaultIntervalMinutes: { type: 'integer' },
							minIntervalMinutes: { type: 'integer' },
							docsTitle: { type: 'string' },
							inputHint: { type: 'string' },
							sampleEvent: {
								type: 'object',
								description:
									'Illustrative sample event envelope showing the shape a real webhook delivery for this source would have.',
								properties: {
									id: { type: 'string' },
									apiVersion: { type: 'string' },
									type: { type: 'string' },
									createdAt: { type: 'string' },
									monitor: {
										type: 'object',
										properties: {
											id: { type: 'string' },
											name: { type: 'string' },
										},
									},
									source: {
										type: 'object',
										properties: {
											operationId: { type: 'string' },
											params: { type: 'object', additionalProperties: true },
										},
									},
									data: { type: 'object', additionalProperties: true },
									billing: {
										type: 'object',
										properties: { creditsCharged: { type: 'integer' } },
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'monitors.trigger': () => ({
		vendorId: 'monitors.trigger',
		method: 'POST',
		path: '/v1/monitors/{id}/trigger',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'Monitor identifier.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: { triggered: { type: 'boolean', enum: [true] } },
		},
	}),
	'monitors.update': () => ({
		vendorId: 'monitors.update',
		method: 'PATCH',
		path: '/v1/monitors/{id}',
		fields: [
			['id', 'path', 'id'],
			['name', 'body', 'name'],
			['schedule', 'body', 'schedule'],
			['webhookEndpointId', 'body', 'webhookEndpointId'],
			['spendCapCredits', 'body', 'spendCapCredits'],
			['status', 'body', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'Monitor identifier.',
				},
				name: {
					type: 'string',
					minLength: 1,
					description: 'New display name for the monitor.',
				},
				schedule: {
					description: 'New polling schedule for the monitor.',
					anyOf: [
						{
							type: 'object',
							required: ['type', 'minutes'],
							description: 'Fixed-interval polling schedule.',
							properties: {
								type: { type: 'string', enum: ['interval'] },
								minutes: {
									type: 'integer',
									minimum: 0,
									exclusiveMinimum: true,
									description: 'Polling interval in minutes.',
								},
							},
						},
						{
							type: 'object',
							required: ['type', 'expression', 'timezone'],
							description: 'Cron-based polling schedule.',
							properties: {
								type: { type: 'string', enum: ['cron'] },
								expression: {
									type: 'string',
									minLength: 1,
									description: 'Cron expression for polling.',
								},
								timezone: {
									type: 'string',
									minLength: 1,
									description:
										'IANA timezone the cron expression is evaluated in.',
								},
							},
						},
					],
				},
				webhookEndpointId: {
					anyOf: [
						{ type: 'string', nullable: true, minLength: 1 },
						{ type: 'integer' },
					],
					description:
						'Webhook endpoint id (owned by this account) to deliver events to. Pass `null` to detach the current webhook endpoint.',
				},
				spendCapCredits: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					description:
						'Monthly credit spend cap for this monitor. Pass `null` to remove the cap.',
				},
				status: {
					type: 'string',
					enum: ['active', 'paused'],
					description:
						'Set to `paused` to pause the monitor, or `active` to resume it.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				id: { type: 'string' },
				name: { type: 'string' },
				operationId: { type: 'string' },
				params: { type: 'object', additionalProperties: true },
				status: {
					type: 'string',
					enum: ['active', 'paused', 'exhausted', 'broken'],
				},
				statusReason: { type: 'string', nullable: true },
				schedule: {
					description:
						'Polling schedule for a monitor: a fixed interval or a cron expression.',
					anyOf: [
						{
							type: 'object',
							properties: {
								type: { type: 'string', enum: ['interval'] },
								minutes: { type: 'integer' },
							},
						},
						{
							type: 'object',
							properties: {
								type: { type: 'string', enum: ['cron'] },
								expression: { type: 'string' },
								timezone: { type: 'string' },
							},
						},
					],
				},
				nextRunAt: { type: 'string' },
				webhookEndpointId: { type: 'string', nullable: true },
				spendCapCredits: { type: 'integer', nullable: true },
				spendThisMonth: { type: 'integer' },
				createdAt: { type: 'string' },
				updatedAt: { type: 'string' },
			},
		},
	}),
};
export const monitorsDefinitions: Record<string, () => unknown> = {
	'monitors.Data': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			operationId: { type: 'string' },
			params: { type: 'object', additionalProperties: true },
			status: {
				type: 'string',
				enum: ['active', 'paused', 'exhausted', 'broken'],
			},
			statusReason: { type: 'string', nullable: true },
			schedule: {
				description:
					'Polling schedule for a monitor: a fixed interval or a cron expression.',
				anyOf: [
					{
						type: 'object',
						properties: {
							type: { type: 'string', enum: ['interval'] },
							minutes: { type: 'integer' },
						},
					},
					{
						type: 'object',
						properties: {
							type: { type: 'string', enum: ['cron'] },
							expression: { type: 'string' },
							timezone: { type: 'string' },
						},
					},
				],
			},
			nextRunAt: { type: 'string' },
			webhookEndpointId: { type: 'string', nullable: true },
			spendCapCredits: { type: 'integer', nullable: true },
			spendThisMonth: { type: 'integer' },
			createdAt: { type: 'string' },
			updatedAt: { type: 'string' },
		},
	}),
};
