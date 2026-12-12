// Generated with endpoints/operation-types.ts from Everyinfra's OpenAPI spec:
// one entry per operation in everyinfra-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { everyinfraSchemaEntry } from './openapi-schema';
import { createEveryinfraOperation as op } from './operations';

export const everyinfraEndpointsNested = {
	account: {
		get: op('account.get'),
		getPreferences: op('account.getPreferences'),
		getQuality: op('account.getQuality'),
		getRequest: op('account.getRequest'),
		listCalls: op('account.listCalls'),
		listUsage: op('account.listUsage'),
	},
	billing: {
		get: op('billing.get'),
		getMonthlyDiscount: op('billing.getMonthlyDiscount'),
		listDaily: op('billing.listDaily'),
		listLedger: op('billing.listLedger'),
	},
	catalog: {
		getAvailability: op('catalog.getAvailability'),
		getHealth: op('catalog.getHealth'),
		list: op('catalog.list'),
	},
	chat: {
		complete: op('chat.complete'),
	},
	data: {
		collect: op('data.collect'),
		getAvailability: op('data.getAvailability'),
		listCapabilities: op('data.listCapabilities'),
		listFields: op('data.listFields'),
	},
	jobs: {
		get: op('jobs.get'),
	},
	keys: {
		getUsage: op('keys.getUsage'),
		list: op('keys.list'),
	},
	market: {
		estimate: op('market.estimate'),
		getOffering: op('market.getOffering'),
		getProduct: op('market.getProduct'),
		list: op('market.list'),
		quote: op('market.quote'),
	},
	models: {
		list: op('models.list'),
	},
	search: {
		listTools: op('search.listTools'),
		run: op('search.run'),
	},
	tickets: {
		create: op('tickets.create'),
		get: op('tickets.get'),
	},
	webhooks: {
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		listDeliveries: op('webhooks.listDeliveries'),
		sendTest: op('webhooks.sendTest'),
	},
} as const;

export const everyinfraEndpointSchemas = {
	'account.get': everyinfraSchemaEntry('account.get'),
	'account.getPreferences': everyinfraSchemaEntry('account.getPreferences'),
	'account.getQuality': everyinfraSchemaEntry('account.getQuality'),
	'account.getRequest': everyinfraSchemaEntry('account.getRequest'),
	'account.listCalls': everyinfraSchemaEntry('account.listCalls'),
	'account.listUsage': everyinfraSchemaEntry('account.listUsage'),
	'billing.get': everyinfraSchemaEntry('billing.get'),
	'billing.getMonthlyDiscount': everyinfraSchemaEntry(
		'billing.getMonthlyDiscount',
	),
	'billing.listDaily': everyinfraSchemaEntry('billing.listDaily'),
	'billing.listLedger': everyinfraSchemaEntry('billing.listLedger'),
	'catalog.getAvailability': everyinfraSchemaEntry('catalog.getAvailability'),
	'catalog.getHealth': everyinfraSchemaEntry('catalog.getHealth'),
	'catalog.list': everyinfraSchemaEntry('catalog.list'),
	'chat.complete': everyinfraSchemaEntry('chat.complete'),
	'data.collect': everyinfraSchemaEntry('data.collect'),
	'data.getAvailability': everyinfraSchemaEntry('data.getAvailability'),
	'data.listCapabilities': everyinfraSchemaEntry('data.listCapabilities'),
	'data.listFields': everyinfraSchemaEntry('data.listFields'),
	'jobs.get': everyinfraSchemaEntry('jobs.get'),
	'keys.getUsage': everyinfraSchemaEntry('keys.getUsage'),
	'keys.list': everyinfraSchemaEntry('keys.list'),
	'market.estimate': everyinfraSchemaEntry('market.estimate'),
	'market.getOffering': everyinfraSchemaEntry('market.getOffering'),
	'market.getProduct': everyinfraSchemaEntry('market.getProduct'),
	'market.list': everyinfraSchemaEntry('market.list'),
	'market.quote': everyinfraSchemaEntry('market.quote'),
	'models.list': everyinfraSchemaEntry('models.list'),
	'search.listTools': everyinfraSchemaEntry('search.listTools'),
	'search.run': everyinfraSchemaEntry('search.run'),
	'tickets.create': everyinfraSchemaEntry('tickets.create'),
	'tickets.get': everyinfraSchemaEntry('tickets.get'),
	'webhooks.delete': everyinfraSchemaEntry('webhooks.delete'),
	'webhooks.get': everyinfraSchemaEntry('webhooks.get'),
	'webhooks.listDeliveries': everyinfraSchemaEntry('webhooks.listDeliveries'),
	'webhooks.sendTest': everyinfraSchemaEntry('webhooks.sendTest'),
} satisfies RequiredPluginEndpointSchemas<typeof everyinfraEndpointsNested>;

export const everyinfraEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Read-only and free: not charged and not counted against your per-minute limit. Works with any API key regardless of its product-line scope. Amounts are USD. Every paid response also carries `billing.balance_after_usd`, so you can track the balance without calling this endpoint after every request. Responses are private (`Cache-Control: private, no-store`).',
	},
	'account.getPreferences': {
		riskLevel: 'read',
		description:
			'Console language, time zone and notification switches. Needs an API key with account scope `account:read`. Full-access keys have the three read scopes (`account:read`, `requests:read`, `billing:read`) by default; keys limited to specific products do not, until the account owner enables them under API Keys in the console. Not charged; limited to 60 requests per minute per account.',
	},
	'account.getQuality': {
		riskLevel: 'read',
		description:
			'For each capability called over the last `days` UTC days (today included, up to now): calls, how many succeeded (`ok`, including `empty` ones: the call worked, there was nothing to return and it was not charged) and failed, the success rate, the median and 95th percentile latency of the successful calls, and the failures by kind (`client`, `rate_limit`, `quota`, `service`). MCP handshakes are not counted. Needs an API key with account scope `requests:read`. Full-access keys have the three read scopes (`account:read`, `requests:read`, `billing:read`) by default; keys limited to specific products do not, until the account owner enables them under API Keys in the console. Not charged; limited to 60 requests per minute per account.',
	},
	'account.getRequest': {
		riskLevel: 'read',
		description:
			"The call's status, latency, rows and charge, plus how its charge settled (charged, refunded, partially refunded) and the async job it started, if any. Needs an API key with account scope `requests:read`. Full-access keys have the three read scopes (`account:read`, `requests:read`, `billing:read`) by default; keys limited to specific products do not, until the account owner enables them under API Keys in the console. Not charged; limited to 60 requests per minute per account.",
	},
	'account.listCalls': {
		riskLevel: 'read',
		description:
			'List account calls as JSON using the supplied filters, date range and cursor. The first page includes totals.',
	},
	'account.listUsage': {
		riskLevel: 'read',
		description:
			'Calls and spend per day over the last `days` days, by product line. Needs an API key with account scope `requests:read`. Full-access keys have the three read scopes (`account:read`, `requests:read`, `billing:read`) by default; keys limited to specific products do not, until the account owner enables them under API Keys in the console. Not charged; limited to 60 requests per minute per account.',
	},
	'billing.get': {
		riskLevel: 'read',
		description:
			'Spend by product, by capability and by API key (`by_key`), free (uncharged) calls and the discount in effect over the last `days` days. Needs an API key with account scope `billing:read`. Full-access keys have the three read scopes (`account:read`, `requests:read`, `billing:read`) by default; keys limited to specific products do not, until the account owner enables them under API Keys in the console. Not charged; limited to 60 requests per minute per account.',
	},
	'billing.getMonthlyDiscount': {
		riskLevel: 'read',
		description:
			"How far this account is into this month's top-up discount: top-ups credited this Beijing-time month (face value, channel fees excluded), the multiplier in effect now, the tier reached, the next tier and how much more to top up to reach it (`remaining_usd`), when the count resets and every tier. Balance adjustments and credit codes over $1 each count too; $1 and smaller ones do not. Amounts are plain USD numbers; the response is `Cache-Control: private, no-store`. Needs an API key with account scope `billing:read`. Full-access keys have the three read scopes (`account:read`, `requests:read`, `billing:read`) by default; keys limited to specific products do not, until the account owner enables them under API Keys in the console. Not charged; limited to 60 requests per minute per account.",
	},
	'billing.listDaily': {
		riskLevel: 'read',
		description:
			"One row per day for the last `days` days, today included, split on the account's day (`day_timezone`): `spend` (call charges and rate packages, net of their refunds), `topup` (paid top-ups), `bonus` (credit codes, top-up bonuses and credit added to the account), `refund` (money returned to the payment method), `expired` (time-limited bonus credit that ran out), `adjustment` (everything else, signed) and `closing_balance` at the end of the day (today: now), each in `credits` (integers) and `usd`. Every day, the previous closing balance + topup + bonus + adjustment - spend - refund - expired = closing balance. Every `GET /portal/api/ledger` entry carries the `category` it is counted in. Needs an API key with account scope `billing:read`. Full-access keys have the three read scopes (`account:read`, `requests:read`, `billing:read`) by default; keys limited to specific products do not, until the account owner enables them under API Keys in the console. Not charged; limited to 60 requests per minute per account.",
	},
	'billing.listLedger': {
		riskLevel: 'read',
		description:
			"Append-only wallet entries, newest first: top-ups, charges, refunds, bonus credit and expiries. With `group=day`, call charges and their refunds become one `usage_day` row per day (split on the account's day, `day_timezone`), whose `calls` window lists that day's calls on `GET /portal/api/calls`; every other entry stays as it is. Each entry's `category` is the column it is counted in on `GET /portal/api/ledger/daily`. Needs an API key with account scope `billing:read`. Full-access keys have the three read scopes (`account:read`, `requests:read`, `billing:read`) by default; keys limited to specific products do not, until the account owner enables them under API Keys in the console. Not charged; limited to 60 requests per minute per account.",
	},
	'catalog.getAvailability': {
		riskLevel: 'read',
		description:
			'The same health view as `GET /api/v1/social/availability`, for the other product lines: each search tool, each AI model, captcha types, SMS numbers and rentals, email sending and proxy orders: level and health in percent for the last 24 hours (hourly) and 30 days (daily), plus the average time. Call counts are not published. Not an SLA. No API key needed. For data APIs use `GET /api/v1/social/availability`.',
	},
	'catalog.getHealth': {
		riskLevel: 'read',
		description:
			'The last 24 hours for every data capability and every product-line item in one response: level and health in percent. Each platform and product line also carries its overall level and how many entries sit at each level. Call counts are not published. Not an SLA. No API key needed. Hourly and daily history: `GET /api/v1/social/availability` and `GET /api/v1/availability`.',
	},
	'catalog.list': {
		riskLevel: 'read',
		description:
			"Every product line in one envelope with a uniform shape, so you don't have to learn six different catalog formats. Free, no auth. Returns counts by default — pass `?line=captcha` to expand one line's individual capabilities. ⚠ `sellable` is **three-state**: `true` (buyable now), `false` (listed but not currently available), and `null` (that line's catalog does not report availability — absence of the signal, not absence of capacity). Do not collapse `null` into `false`. ⚠ Line `status` distinguishes `selling` / `empty` (nothing stocked) / `blocked` (stocked but not currently reachable) / `unknown` (availability not reported).",
	},
	'chat.complete': {
		riskLevel: 'destructive',
		description:
			'Run a non-streaming chat completion. Chat requires an account top-up. Discover model IDs with models.list.',
	},
	'data.collect': {
		riskLevel: 'destructive',
		description:
			'Collect public data for a platform and action from data.listCapabilities. The selected action determines its parameters and price. Use async mode for bulk or slow requests and poll jobs.get. Set idempotencyKey to reuse an existing logical request.',
	},
	'data.getAvailability': {
		riskLevel: 'read',
		description:
			'Health of each data capability: level and health in percent for the last 24 hours with hourly buckets and for the last 30 days with daily buckets, plus the average time. Call counts are not published. Not an SLA. No API key needed. Snapshots refresh every 5 (24h) or 10 (30d) minutes; if the observations cannot be read the answer is 503, never an assumed status.',
	},
	'data.listCapabilities': {
		riskLevel: 'read',
		description:
			'Every supported platform/action pair and its required params. **Pick the smallest view you need** — the full response is ~2.2MB: - `?compact=1` — all 871 capabilities, minimal fields (~320KB). Best first call for an AI client: enough to issue a correct request. - `?platform=<name>` — one platform in full detail (params, allowed values, return fields). Use after you know which platform you want. - no params — everything, in full detail.',
	},
	'data.listFields': {
		riskLevel: 'read',
		description:
			'What every returned field means. No params = the full cross-platform dictionary; `platform` (optionally with `action`) narrows it to the fields that capability actually returns. Long-tail platform-specific fields are listed under `undocumented` **without invented meanings** — those keep their original platform semantics.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description:
			"Fetch an async job: poll until `status` is `succeeded` (rows in `results`) or `failed` (`error.reason`, `error.charged`). `submit_unknown` means the submission could not be confirmed — do not resubmit, follow `next_action`. Polling is free and does not count against the per-minute limit. Any API key on the account that may call the job's capability can read it. MCP clients use the `everyinfra_get_job` tool.",
	},
	'keys.getUsage': {
		riskLevel: 'read',
		description:
			"Calls made with one key over the last `days` days, counted back from now: how many succeeded and failed, the success rate, what they were charged (`spend`), the last call, and which of the key's alert thresholds are reached (`alerts`). MCP handshakes are not counted. Needs an API key with account scope `requests:read`. Full-access keys have the three read scopes (`account:read`, `requests:read`, `billing:read`) by default; keys limited to specific products do not, until the account owner enables them under API Keys in the console. Not charged; limited to 60 requests per minute per account.",
	},
	'keys.list': {
		riskLevel: 'read',
		description:
			"Every key's name, masked prefix, status, product-line and account scopes, per-minute limit, USD spend limit (`spend_limit`, `spent`, `spend_limit_remaining`; the limit and the remainder are null when the key has none) and last use. Key secrets are never returned here. Needs an API key with account scope `account:read`. Full-access keys have the three read scopes (`account:read`, `requests:read`, `billing:read`) by default; keys limited to specific products do not, until the account owner enables them under API Keys in the console. Not charged; limited to 60 requests per minute per account.",
	},
	'market.estimate': {
		riskLevel: 'read',
		description:
			'Read-only estimator for one marketplace offering; it never charges, reserves inventory, or creates an order. `budget` mode accepts a custom USD budget and returns the estimated quantity. `quantity` mode accepts `units` and returns the estimated USD total. Custom estimates are anonymous. The signed-in customer console can additionally select its current balance and account-specific pricing; public API keys are not used here. Results expire after 15 minutes and do not guarantee quota, inventory, or future prices.',
	},
	'market.getOffering': {
		riskLevel: 'read',
		description:
			'Free. Locates a single offering by family, product and capability id.',
	},
	'market.getProduct': {
		riskLevel: 'read',
		description:
			'Free. Returns the family summary plus one product and every offering under it, so clients do not have to download the whole family to find a product.',
	},
	'market.list': {
		riskLevel: 'read',
		description:
			'Free Infra Marketplace discovery endpoint. The default view lists product families; pass `family` to expand that family into products and offerings. API, MCP, SDK and SOCKS5 are access methods, not product categories.',
	},
	'market.quote': {
		riskLevel: 'read',
		description:
			"Estimate the total for `units` of one offering at the caller's current discount tier. Quotes are valid for 15 minutes and carry the rate snapshot they were priced with. Offerings priced by quote return `status: contact_required` instead of a number.",
	},
	'models.list': {
		riskLevel: 'read',
		description:
			'List the current AI model IDs. Default: gemini-3.6-flash. No API key needed.',
	},
	'search.listTools': {
		riskLevel: 'read',
		description:
			'Every tool, what it is good at, its params and price. Free, no auth. Small enough to read in full — start here rather than guessing tool names.',
	},
	'search.run': {
		riskLevel: 'destructive',
		description:
			'Run one of the catalog search tools. Pass the tool and its parameters in request. Prices and limits depend on the tool. Some harvest requests can take several minutes.',
	},
	'tickets.create': {
		riskLevel: 'destructive',
		description:
			"Opens a ticket with EveryInfra's human support team using any API key on the account (no extra scope; keys limited to specific products work too; nothing is charged). The account owner sees the same ticket in the console at the returned `url`, support replies there, and every reply also triggers an email to the account's verified address with a link (never the reply text). Human support is online 24/7, with a first reply within 10 minutes on average. Write one line in `subject`; in `description` say what you called (platform/action or endpoint), when (UTC), the error code and message and what you expected, and pass that call's `request_id` (and `job_id` for an async job). Never put API keys or passwords in a ticket: a description that looks like it contains one is refused with 422 `secret_in_ticket`. Write other IDs with a label (`job_id: job_…`): a bare long ID reads as a secret. Send an `Idempotency-Key` header and keep it when retrying: the same key with the same content returns the ticket opened earlier (200, `replayed: true`, header `Idempotent-Replayed: true`) and a different content gets 409 `idempotency_conflict`. Without the header, the same subject and description sent again within 24 hours return the same ticket. Check progress and support's replies with `GET /api/v1/support/tickets/{ticket_id}` (MCP: `everyinfra_get_ticket`) using the same key.",
	},
	'tickets.get': {
		riskLevel: 'read',
		description:
			"Status, what happens next and the latest 100 messages of one ticket. A key can always read the tickets it opened itself; reading the account's other tickets (opened in the console or with other keys) needs the `support:read` account scope, which the account owner enables under API Keys in the console. Anything else is 404 `ticket_not_found`. Not charged; counted in the 60 account requests per minute. The MCP tool `everyinfra_get_ticket` (argument `ticket_id`) follows the same rules and returns the same object.",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Stop deliveries; queued events are cancelled. Needs an API key with the write scope `settings:write`. Write scopes are off by default and only the account owner can grant them, signed in to the console. Every change made with a key shows up in the console's notifications. Not charged; counted in the same 60 requests per minute per account.",
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Endpoint, events, balance threshold and signing-secret hint. Needs an API key with account scope `account:read`. Full-access keys have the three read scopes (`account:read`, `requests:read`, `billing:read`) by default; keys limited to specific products do not, until the account owner enables them under API Keys in the console. Not charged; limited to 60 requests per minute per account.',
	},
	'webhooks.listDeliveries': {
		riskLevel: 'read',
		description:
			"Each event's status, attempts and the last attempt's HTTP status, latency and error kind. Needs an API key with account scope `account:read`. Full-access keys have the three read scopes (`account:read`, `requests:read`, `billing:read`) by default; keys limited to specific products do not, until the account owner enables them under API Keys in the console. Not charged; limited to 60 requests per minute per account.",
	},
	'webhooks.sendTest': {
		riskLevel: 'destructive',
		description:
			"One signed `webhook.test` delivery now, not retried; at most 5 per minute. Needs an API key with the write scope `settings:write`. Write scopes are off by default and only the account owner can grant them, signed in to the console. Every change made with a key shows up in the console's notifications. Not charged; counted in the same 60 requests per minute per account.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof everyinfraEndpointsNested
>;
