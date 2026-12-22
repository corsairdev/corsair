// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const jobsOperations: Record<string, () => unknown> = {
	'jobs.create': () => ({
		vendorId: 'jobs.create',
		method: 'POST',
		path: '/v1/jobs',
		fields: [
			['idempotencyKey', 'header', 'idempotency-key'],
			['endpoint', 'body', 'endpoint'],
			['items', 'body', 'items'],
			['dryRun', 'body', 'dryRun'],
			['maxCredits', 'body', 'maxCredits'],
			['webhookEndpointId', 'body', 'webhookEndpointId'],
		],
		input: {
			type: 'object',
			properties: {
				idempotencyKey: {
					type: 'string',
					pattern: '^[!-~]{1,255}$',
					description:
						'A key you choose for this job, such as a UUID. A retry with the same key and body returns the job the first request made, with `Idempotent-Replayed: true`, and holds nothing more. The key is kept as long as the job is (7 days); use a new key for each job.',
				},
				endpoint: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'The endpoint to run for every input, by its id (for example `tiktok.profile.get`). Any GET data endpoint.',
				},
				items: {
					type: 'array',
					minItems: 1,
					maxItems: 1000,
					description:
						"The inputs, 1 to 1,000. Each is an object of the endpoint's params, path and query alike, as you'd send them to the endpoint itself.",
					items: { type: 'object', additionalProperties: true },
				},
				dryRun: {
					type: 'boolean',
					description:
						'When true, checks every input and returns the quote (the most this job can cost) without running anything, for 0 credits.',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Required to run the job: the most you approve it to cost. When the quote is higher, nothing runs and nothing is charged. Send the quote a dry run returned to approve exactly that.',
				},
				webhookEndpointId: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description:
						'A webhook endpoint of this workspace (see `webhookEndpoints.create`) to send a signed `job.completed` event to when the job ends.',
				},
			},
			required: ['endpoint', 'items'],
		},
		output: {
			type: 'object',
			properties: {
				dryRun: { type: 'boolean' },
				quote: {
					type: 'object',
					properties: {
						endpoint: { type: 'string' },
						itemCount: { type: 'integer' },
						credits: {
							type: 'integer',
							description:
								"The most this job can cost: every input at its endpoint's price. A run holds this much and charges only what its inputs cost.",
						},
						creditsPerItem: {
							type: 'object',
							properties: {
								min: { type: 'integer' },
								max: { type: 'integer' },
							},
						},
					},
				},
				job: { $ref: 'jobs.Job', nullable: true },
			},
		},
	}),
	'jobs.get': () => ({
		vendorId: 'jobs.get',
		method: 'GET',
		path: '/v1/jobs/{id}',
		fields: [
			['id', 'path', 'id'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 100 },
						{ type: 'integer' },
					],
					description: "The job's id.",
				},
				cursor: {
					type: 'string',
					pattern: '^\\d{1,4}$',
					description: '`data.page.nextCursor` from the previous page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description:
						'Inputs per page, 1 to 50 (20 by default). A page of large results can end sooner; follow `nextCursor`.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				job: { $ref: 'jobs.Job' },
				items: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							index: { type: 'integer' },
							params: {
								type: 'object',
								additionalProperties: { type: 'string' },
							},
							status: { type: 'string', enum: ['pending', 'ok', 'failed'] },
							creditsCharged: {
								type: 'integer',
								description:
									'What this input cost. A failed input costs nothing unless its endpoint charges that failure when called on its own.',
							},
							ms: { type: 'integer', nullable: true },
							error: {
								type: 'object',
								nullable: true,
								properties: {
									code: { type: 'string' },
									message: { type: 'string' },
								},
							},
							data: {
								nullable: true,
								description:
									"The endpoint's `data`, exactly as the endpoint returns it. Null while pending or when it failed.",
							},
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
};
export const jobsDefinitions: Record<string, () => unknown> = {
	'jobs.Job': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			endpoint: { type: 'string' },
			status: {
				type: 'string',
				enum: ['queued', 'running', 'completed', 'expired'],
				description:
					"`queued` until it starts, `running`, then `completed`. `expired` when it reached its 24-hour limit first: inputs that hadn't run failed, uncharged.",
			},
			itemCount: { type: 'integer' },
			progress: {
				type: 'object',
				properties: {
					done: { type: 'integer' },
					succeeded: { type: 'integer' },
					failed: { type: 'integer' },
					pending: { type: 'integer' },
				},
			},
			credits: {
				type: 'object',
				properties: {
					quoted: { type: 'integer' },
					charged: { type: 'integer', nullable: true },
					refunded: {
						type: 'integer',
						nullable: true,
						description:
							'The part of the quote given back: failed inputs, and inputs that cost less than their price. Null until the job has ended.',
					},
				},
			},
			webhookEndpointId: { type: 'string', nullable: true },
			createdAt: { type: 'string' },
			startedAt: { type: 'string', nullable: true },
			completedAt: { type: 'string', nullable: true },
			expiresAt: {
				type: 'string',
				description:
					'ISO 8601: when the job and its results are deleted, 7 days after it was created.',
			},
		},
	}),
};
