// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const accountOperations: Record<string, () => unknown> = {
	'account.getBalance': () => ({
		vendorId: 'billing.balance.get',
		method: 'GET',
		path: '/v1/balance',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				balance: {
					type: 'integer',
					description:
						'Spendable credits. Grace buffer counts only after included and PAYG credits are exhausted.',
				},
				payg: {
					type: 'integer',
					description:
						'Total PAYG bucket, including pre-granted grace not yet spendable.',
				},
				paygSpendable: {
					type: 'integer',
					description:
						'PAYG credits spendable before grace. Equals `payg` when not in grace.',
				},
				graceDebtCredits: {
					type: 'integer',
					description:
						'Grace buffer for the current unpaid refill episode (0 if none). Excluded from `balance` until spendable credits are spent.',
				},
				refillState: {
					type: 'string',
					nullable: true,
					enum: ['healthy', 'grace', 'exhausted', null],
					description:
						'Auto-refill state: `healthy`, `grace`, or `exhausted`. Null when auto-refill is off.',
				},
				billingAlert: {
					type: 'string',
					enum: ['none', 'payment_action_required', 'suspended'],
					description:
						'Billing health: `none`, `payment_action_required`, or `suspended`. Check alongside `balance` for alerts.',
				},
				subscriptionIncludedRemaining: { type: 'integer' },
				subscriptionIncludedTotal: { type: 'integer' },
				subscription: {
					type: 'object',
					nullable: true,
					properties: {
						tier: {
							type: 'string',
							description:
								'Subscription tier: `starter`, `growth`, `scale`, or `custom` for a plan agreed with us.',
						},
						status: { type: 'string' },
						periodEnd: { type: 'string' },
					},
				},
				collectionStatus: {
					type: 'string',
					enum: ['current', 'base_past_due', 'suspended'],
				},
			},
		},
	}),
	'account.whoami': () => ({
		vendorId: 'auth.whoami',
		method: 'GET',
		path: '/v1/whoami',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				user: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
						email: { type: 'string', nullable: true },
					},
				},
				workspace: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						name: { type: 'string' },
						role: {
							type: 'string',
							description:
								"Role the API key's creator holds in the workspace (for example owner, admin or member).",
						},
						isPersonal: {
							type: 'boolean',
							description:
								"True when the workspace is the caller's own personal workspace rather than a shared one.",
						},
					},
				},
			},
		},
	}),
};
export const accountDefinitions: Record<string, () => unknown> = {};
