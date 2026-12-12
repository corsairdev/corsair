// Generated with endpoints/operation-types.ts from Fundmomentum's OpenAPI spec:
// one entry per operation in fundmomentum-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { fundmomentumSchemaEntry } from './openapi-schema';
import { createFundmomentumOperation as op } from './operations';

export const fundmomentumEndpointsNested = {
	account: {
		getAgent: op('account.getAgent'),
		getUsage: op('account.getUsage'),
	},
	funds: {
		get: op('funds.get'),
		getSignals: op('funds.getSignals'),
		listChanges: op('funds.listChanges'),
		listPartners: op('funds.listPartners'),
		matchStartup: op('funds.matchStartup'),
		search: op('funds.search'),
	},
	limitedPartners: {
		getCoverage: op('limitedPartners.getCoverage'),
		search: op('limitedPartners.search'),
	},
	options: {
		list: op('options.list'),
	},
	subscriptions: {
		create: op('subscriptions.create'),
		delete: op('subscriptions.delete'),
		list: op('subscriptions.list'),
		sendTest: op('subscriptions.sendTest'),
	},
} as const;

export const fundmomentumEndpointSchemas = {
	'account.getAgent': fundmomentumSchemaEntry('account.getAgent'),
	'account.getUsage': fundmomentumSchemaEntry('account.getUsage'),
	'funds.get': fundmomentumSchemaEntry('funds.get'),
	'funds.getSignals': fundmomentumSchemaEntry('funds.getSignals'),
	'funds.listChanges': fundmomentumSchemaEntry('funds.listChanges'),
	'funds.listPartners': fundmomentumSchemaEntry('funds.listPartners'),
	'funds.matchStartup': fundmomentumSchemaEntry('funds.matchStartup'),
	'funds.search': fundmomentumSchemaEntry('funds.search'),
	'limitedPartners.getCoverage': fundmomentumSchemaEntry(
		'limitedPartners.getCoverage',
	),
	'limitedPartners.search': fundmomentumSchemaEntry('limitedPartners.search'),
	'options.list': fundmomentumSchemaEntry('options.list'),
	'subscriptions.create': fundmomentumSchemaEntry('subscriptions.create'),
	'subscriptions.delete': fundmomentumSchemaEntry('subscriptions.delete'),
	'subscriptions.list': fundmomentumSchemaEntry('subscriptions.list'),
	'subscriptions.sendTest': fundmomentumSchemaEntry('subscriptions.sendTest'),
} satisfies RequiredPluginEndpointSchemas<typeof fundmomentumEndpointsNested>;

export const fundmomentumEndpointMeta = {
	'account.getAgent': {
		riskLevel: 'read',
		description:
			'Balance, spend, limits and link status for the calling key. Free and never billed.',
	},
	'account.getUsage': {
		riskLevel: 'read',
		description:
			'Tier, calls or credits left, profile pulls (pulls_used, pulls_limit, pulls_remaining, pulls_resets_at) and reset time (get_usage). Free, keyless allowed, never charges.',
	},
	'funds.get': {
		riskLevel: 'read',
		description:
			'Fund profile (get_fund). Keyless allowed. The slug is a query parameter because the platform has no path parameters.',
	},
	'funds.getSignals': {
		riskLevel: 'read',
		description:
			'Investor signals (get_fund_signals). Pro, or EUR 0.10 per call: without a key the response is a real 402 with a payment challenge.',
	},
	'funds.listChanges': {
		riskLevel: 'read',
		description:
			'List changes since a timestamp. Poll with the returned etag and cursor. If nothing changes, the response reports unchanged and spends no quota or credits.',
	},
	'funds.listPartners': {
		riskLevel: 'read',
		description:
			'General Partner profiles (get_gp_profile). Pro, or EUR 0.10 per call: without a key the response is a real 402 with a payment challenge.',
	},
	'funds.matchStartup': {
		riskLevel: 'destructive',
		description:
			'Send a startup description for AI matching. A Pro key or prepaid agent credits can cover this request. Fund Momentum lists a per-call price of EUR 0.25.',
	},
	'funds.search': {
		riskLevel: 'destructive',
		description:
			'Search funds by stage, geography and industry. An agent key can spend one credit per returned fund, up to 50 per request or less with max_credits. Plans have their own row caps.',
	},
	'limitedPartners.getCoverage': {
		riskLevel: 'read',
		description:
			'LP coverage counts (check_lp_coverage). Free, keyless allowed, counts only.',
	},
	'limitedPartners.search': {
		riskLevel: 'destructive',
		description:
			'Search LP records. An agent key can spend up to 25 credits per request at one credit per row. Subscription profile pulls and daily fair-use limits apply.',
	},
	'options.list': {
		riskLevel: 'read',
		description:
			'Accepted values for stage, industry and lp_type, for dropdowns. Keyless, unmetered.',
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Subscribe an HTTPS callback to fund closes. Repeating a URL updates its filters and re-enables it. A new signing secret is stored on the connection.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a subscription by subscription_id (preferred, for Make detach) or by url.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'Subscriptions (subscription_id, url, filters, created_at, events_this_month), the plan allowance, delivery_paused_until and next_step when the monthly allowance is used up, and the last 20 deliveries.',
	},
	'subscriptions.sendTest': {
		riskLevel: 'destructive',
		description:
			'Send a signed ping to a subscription. A successful test can re-enable a disabled subscription.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof fundmomentumEndpointsNested
>;
