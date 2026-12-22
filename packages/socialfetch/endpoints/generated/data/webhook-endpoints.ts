// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const webhookEndpointsOperations: Record<string, () => unknown> = {
	'webhookEndpoints.create': () => ({
		vendorId: 'webhookEndpoints.create',
		method: 'POST',
		path: '/v1/webhook-endpoints',
		fields: [
			['kind', 'body', 'kind'],
			['url', 'body', 'url'],
			['description', 'body', 'description'],
		],
		input: {
			type: 'object',
			properties: {
				kind: {
					type: 'string',
					enum: ['http', 'sink'],
					description:
						'Delivery kind: `http` posts events to a customer-supplied URL; `sink` is a hosted test inbox with no URL (limited per account).',
				},
				url: {
					type: 'string',
					maxLength: 2048,
					description:
						'Destination URL to receive event deliveries. Required when `kind` is `http`; must be a public HTTPS URL.',
				},
				description: {
					type: 'string',
					maxLength: 500,
					description: 'Optional human-readable label for this endpoint.',
				},
			},
			required: ['kind'],
		},
		output: {
			type: 'object',
			properties: {
				id: { type: 'string' },
				kind: {
					type: 'string',
					enum: ['http', 'sink'],
					description:
						'Delivery kind: `http` posts events to a customer-supplied URL; `sink` is a hosted test inbox with no URL (limited per account).',
				},
				url: { type: 'string', nullable: true },
				description: { type: 'string', nullable: true },
				secret: {
					type: 'string',
					description:
						'Signing secret for verifying webhook deliveries. Shown ONLY in this response — store it now, it cannot be retrieved again.',
				},
			},
		},
	}),
	'webhookEndpoints.delete': () => ({
		vendorId: 'webhookEndpoints.delete',
		method: 'DELETE',
		path: '/v1/webhook-endpoints/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'Webhook endpoint identifier.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: { deleted: { type: 'boolean', enum: [true] } },
		},
	}),
	'webhookEndpoints.get': () => ({
		vendorId: 'webhookEndpoints.get',
		method: 'GET',
		path: '/v1/webhook-endpoints/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'Webhook endpoint identifier.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				id: { type: 'string' },
				kind: {
					type: 'string',
					enum: ['http', 'sink'],
					description:
						'Delivery kind: `http` posts events to a customer-supplied URL; `sink` is a hosted test inbox with no URL (limited per account).',
				},
				url: { type: 'string', nullable: true },
				description: { type: 'string', nullable: true },
				status: {
					type: 'string',
					enum: ['active', 'disabled', 'disabled_by_user'],
					description:
						'Endpoint lifecycle status. `disabled` is set automatically after sustained delivery failures; `disabled_by_user` is set by the caller.',
				},
				consecutiveFailures: { type: 'integer' },
				failingSince: {
					type: 'string',
					nullable: true,
					description:
						'ISO-8601 timestamp of the start of the current failure streak, or `null` when healthy.',
				},
				createdAt: { type: 'string' },
				updatedAt: { type: 'string' },
			},
		},
	}),
	'webhookEndpoints.list': () => ({
		vendorId: 'webhookEndpoints.list',
		method: 'GET',
		path: '/v1/webhook-endpoints',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				endpoints: {
					type: 'array',
					description:
						'Webhook endpoints owned by the caller, without secret material.',
					items: { $ref: 'webhookEndpoints.Data' },
				},
			},
		},
	}),
	'webhookEndpoints.listDeliveries': () => ({
		vendorId: 'webhookEndpoints.deliveries.list',
		method: 'GET',
		path: '/v1/webhook-endpoints/{id}/deliveries',
		fields: [
			['id', 'path', 'id'],
			['status', 'query', 'status'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['after', 'query', 'after'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'Webhook endpoint id.',
				},
				status: {
					type: 'string',
					enum: ['pending', 'success', 'failed'],
					description: 'Optional filter for delivery status.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Maximum deliveries to return (1–100). Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						"Opaque pagination cursor from a previous response's `data.page.nextCursor`. Prefer this over `after` for continuation.",
				},
				after: {
					type: 'string',
					description:
						'ISO-8601 entry point for tail mode (oldest-first, strictly newer than this timestamp) — e.g. `socialfetch listen`. Use `cursor` to continue after the first page. When both `cursor` and `after` are set, `cursor` wins.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				deliveries: {
					type: 'array',
					description:
						'Delivery attempts for this webhook endpoint. Newest-first by default; oldest-first when entered via `after` (tail mode).',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							eventId: { type: 'string' },
							endpointId: { type: 'string' },
							attempt: { type: 'integer' },
							status: {
								type: 'string',
								enum: ['pending', 'success', 'failed'],
							},
							requestHeaders: {
								type: 'object',
								additionalProperties: { type: 'string' },
								description:
									'The `socialfetch-*` headers sent with this delivery attempt.',
							},
							payloadText: {
								type: 'string',
								description:
									'The exact request body bytes sent (and signed) for this attempt — byte-identical across every attempt of the same event. Forward this verbatim to reproduce a signed delivery locally (e.g. `socialfetch listen`).',
							},
							responseStatus: { type: 'integer', nullable: true },
							responseBodySnippet: { type: 'string', nullable: true },
							durationMs: { type: 'integer', nullable: true },
							manual: {
								type: 'boolean',
								description:
									'True for a customer- or dashboard-triggered redelivery, vs. the automatic retry ladder.',
							},
							createdAt: { type: 'string' },
						},
					},
				},
				page: {
					type: 'object',
					description:
						'Pagination state for the current page. Pass `nextCursor` as `cursor` to continue in the same direction.',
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
	'webhookEndpoints.rotateSecret': () => ({
		vendorId: 'webhookEndpoints.rotateSecret',
		method: 'POST',
		path: '/v1/webhook-endpoints/{id}/rotate-secret',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'Webhook endpoint id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				secret: {
					type: 'string',
					description:
						'New signing secret for this webhook endpoint. Shown here exactly once — store it now.',
				},
				previousSecretExpiresAt: {
					type: 'string',
					description:
						'ISO-8601 timestamp until which the previous signing secret remains valid for verification, allowing zero-downtime rotation.',
				},
			},
		},
	}),
	'webhookEndpoints.sendTest': () => ({
		vendorId: 'webhookEndpoints.test',
		method: 'POST',
		path: '/v1/webhook-endpoints/{id}/test',
		fields: [
			['id', 'path', 'id'],
			['sampleType', 'body', 'sampleType'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'Webhook endpoint id.',
				},
				sampleType: {
					type: 'string',
					minLength: 1,
					description:
						'Optional operationId of a watchable source to shape the sample event after (e.g. `twitter.profile.tweets.list`). Omit for a generic sample event.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				status: { type: 'string', enum: ['success', 'failed'] },
				responseStatus: { type: 'integer', nullable: true },
				responseBodySnippet: { type: 'string', nullable: true },
				durationMs: { type: 'integer' },
			},
		},
	}),
	'webhookEndpoints.update': () => ({
		vendorId: 'webhookEndpoints.update',
		method: 'PATCH',
		path: '/v1/webhook-endpoints/{id}',
		fields: [
			['id', 'path', 'id'],
			['description', 'body', 'description'],
			['status', 'body', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'Webhook endpoint identifier.',
				},
				description: {
					type: 'string',
					maxLength: 500,
					description: 'New human-readable label for this endpoint.',
				},
				status: {
					type: 'string',
					enum: ['active', 'disabled_by_user'],
					description:
						'Status to set. Use `active` to re-enable, `disabled_by_user` to pause.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				id: { type: 'string' },
				kind: {
					type: 'string',
					enum: ['http', 'sink'],
					description:
						'Delivery kind: `http` posts events to a customer-supplied URL; `sink` is a hosted test inbox with no URL (limited per account).',
				},
				url: { type: 'string', nullable: true },
				description: { type: 'string', nullable: true },
				status: {
					type: 'string',
					enum: ['active', 'disabled', 'disabled_by_user'],
					description:
						'Endpoint lifecycle status. `disabled` is set automatically after sustained delivery failures; `disabled_by_user` is set by the caller.',
				},
				consecutiveFailures: { type: 'integer' },
				failingSince: {
					type: 'string',
					nullable: true,
					description:
						'ISO-8601 timestamp of the start of the current failure streak, or `null` when healthy.',
				},
				createdAt: { type: 'string' },
				updatedAt: { type: 'string' },
			},
		},
	}),
};
export const webhookEndpointsDefinitions: Record<string, () => unknown> = {
	'webhookEndpoints.Data': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			kind: {
				type: 'string',
				enum: ['http', 'sink'],
				description:
					'Delivery kind: `http` posts events to a customer-supplied URL; `sink` is a hosted test inbox with no URL (limited per account).',
			},
			url: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			status: {
				type: 'string',
				enum: ['active', 'disabled', 'disabled_by_user'],
				description:
					'Endpoint lifecycle status. `disabled` is set automatically after sustained delivery failures; `disabled_by_user` is set by the caller.',
			},
			consecutiveFailures: { type: 'integer' },
			failingSince: {
				type: 'string',
				nullable: true,
				description:
					'ISO-8601 timestamp of the start of the current failure streak, or `null` when healthy.',
			},
			createdAt: { type: 'string' },
			updatedAt: { type: 'string' },
		},
	}),
};
