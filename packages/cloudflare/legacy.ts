import type { CloudflareContext } from './index';
import {
	deleteDnsRecord,
	deleteRuleset,
	deleteWorkerRoute,
	deleteWorkerScript,
	deleteZone,
	persistDnsRecord,
	persistRuleset,
	persistWorkerRoute,
	persistWorkerScript,
	persistZone,
} from './persist';

/**
 * What the hand-written plugin (0.1.x) did beyond the API call, kept for the
 * operations it had: the older `workers.scripts.upload` input, and saving
 * zones, DNS records, Worker scripts and routes and zone rulesets to the
 * Corsair database when one is configured.
 */

// `unknown` because the caller's input is validated after this step.
type Input = Record<string, unknown>;

/**
 * `workers.scripts.upload` took `{ account_id, script_name, script_content,
 * bindings?, compatibility_date? }`. That input still works: it is sent as a
 * service-worker script in one multipart part named `script`, as before.
 */
// `unknown` because the input is the caller's raw object; the input schema validates the result.
export function adaptLegacyInput(id: string, input: unknown): unknown {
	if (id !== 'workers.scripts.upload') return input;
	if (typeof input !== 'object' || input === null) return input;
	const { script_content, bindings, compatibility_date, ...rest } =
		input as Input;
	if (typeof script_content !== 'string') return input;
	return {
		...rest,
		metadata: {
			body_part: 'script',
			...(bindings !== undefined ? { bindings } : {}),
			...(compatibility_date !== undefined ? { compatibility_date } : {}),
		},
		files: [
			{
				base64: Buffer.from(script_content, 'utf8').toString('base64'),
				filename: 'script',
				contentType: 'application/javascript',
			},
		],
	};
}

// `unknown` because each operation's output differs; these handlers read only a few fields.
function record(value: unknown): Input | undefined {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Input)
		: undefined;
}

// `unknown` because paged outputs carry their items under `result`.
function items(value: unknown): Input[] {
	const list = Array.isArray(value) ? value : record(value)?.result;
	return Array.isArray(list)
		? list.filter((item): item is Input => record(item) !== undefined)
		: [];
}

type Ids = Record<string, string>;
type After = (
	ctx: CloudflareContext,
	ids: Ids,
	// `unknown` because each operation's output differs.
	output: unknown,
	// `unknown` because query values are validated scalars or lists.
	query: Record<string, unknown>,
) => Promise<void>;

const zoneRulesets = (ids: Ids) =>
	ids.account_or_zone === 'zones' ? ids.account_or_zone_id : undefined;

const AFTER: Record<string, After> = {
	'zones.list': async (ctx, _ids, output) => {
		for (const zone of items(output)) await persistZone(zone, ctx.db);
	},
	'zones.get': async (ctx, _ids, output) => {
		const zone = record(output);
		if (zone) await persistZone(zone, ctx.db);
	},
	'zones.create': async (ctx, _ids, output) => {
		const zone = record(output);
		if (zone) await persistZone(zone, ctx.db);
	},
	'zones.edit': async (ctx, _ids, output) => {
		const zone = record(output);
		if (zone) await persistZone(zone, ctx.db);
	},
	'zones.delete': async (ctx, ids) => {
		if (ids.zone_id) await deleteZone(ids.zone_id, ctx.db);
	},
	'dns.list': async (ctx, ids, output) => {
		for (const dns of items(output)) {
			await persistDnsRecord(dns, ids.zone_id ?? '', ctx.db);
		}
	},
	'dns.get': async (ctx, ids, output) => {
		const dns = record(output);
		if (dns) await persistDnsRecord(dns, ids.zone_id ?? '', ctx.db);
	},
	'dns.create': async (ctx, ids, output) => {
		const dns = record(output);
		if (dns) await persistDnsRecord(dns, ids.zone_id ?? '', ctx.db);
	},
	'dns.edit': async (ctx, ids, output) => {
		const dns = record(output);
		if (dns) await persistDnsRecord(dns, ids.zone_id ?? '', ctx.db);
	},
	'dns.update': async (ctx, ids, output) => {
		const dns = record(output);
		if (dns) await persistDnsRecord(dns, ids.zone_id ?? '', ctx.db);
	},
	'dns.delete': async (ctx, ids) => {
		if (ids.dns_record_id) await deleteDnsRecord(ids.dns_record_id, ctx.db);
	},
	'workers.scripts.list': async (ctx, ids, output) => {
		for (const script of items(output)) {
			await persistWorkerScript(script, ids.account_id ?? '', ctx.db);
		}
	},
	'workers.scripts.upload': async (ctx, ids, output) => {
		const script = record(output);
		await persistWorkerScript(
			{ ...script, id: script?.id ?? ids.script_name },
			ids.account_id ?? '',
			ctx.db,
		);
	},
	'workers.scripts.delete': async (ctx, ids) => {
		if (ids.script_name) await deleteWorkerScript(ids.script_name, ctx.db);
	},
	'workers.routes.list': async (ctx, ids, output) => {
		for (const route of items(output)) {
			await persistWorkerRoute(route, ids.zone_id ?? '', ctx.db);
		}
	},
	'workers.routes.get': async (ctx, ids, output) => {
		const route = record(output);
		if (route) await persistWorkerRoute(route, ids.zone_id ?? '', ctx.db);
	},
	'workers.routes.create': async (ctx, ids, output) => {
		const route = record(output);
		if (route) await persistWorkerRoute(route, ids.zone_id ?? '', ctx.db);
	},
	'workers.routes.edit': async (ctx, ids, output) => {
		const route = record(output);
		if (route) await persistWorkerRoute(route, ids.zone_id ?? '', ctx.db);
	},
	'workers.routes.delete': async (ctx, ids) => {
		if (ids.route_id) await deleteWorkerRoute(ids.route_id, ctx.db);
	},
	'rulesets.list': async (ctx, ids, output) => {
		const zoneId = zoneRulesets(ids);
		if (!zoneId) return;
		for (const ruleset of items(output)) {
			await persistRuleset(ruleset, zoneId, ctx.db);
		}
	},
	'rulesets.get': async (ctx, ids, output) => {
		const zoneId = zoneRulesets(ids);
		const ruleset = record(output);
		if (zoneId && ruleset) await persistRuleset(ruleset, zoneId, ctx.db);
	},
	'rulesets.create': async (ctx, ids, output) => {
		const zoneId = zoneRulesets(ids);
		const ruleset = record(output);
		if (zoneId && ruleset) await persistRuleset(ruleset, zoneId, ctx.db);
	},
	'rulesets.update': async (ctx, ids, output) => {
		const zoneId = zoneRulesets(ids);
		const ruleset = record(output);
		if (zoneId && ruleset) await persistRuleset(ruleset, zoneId, ctx.db);
	},
	'rulesets.delete': async (ctx, ids, _output, query) => {
		// A dry run deletes nothing at Cloudflare, so nothing goes locally either.
		if (query.dry_run === true || query.dry_run === 'true') return;
		if (ids.ruleset_id) await deleteRuleset(ids.ruleset_id, ctx.db);
	},
};

/** The operations that save to the Corsair database. */
export const CLOUDFLARE_PERSISTED_OPERATIONS = Object.keys(AFTER);

/**
 * Saves what an operation returned (or removes what it deleted) when the
 * plugin has a database. A failed save is logged by persist.ts and never
 * fails the call.
 */
export async function afterCloudflareCall(
	id: string,
	ctx: CloudflareContext,
	ids: Ids,
	// `unknown` because each operation's output differs.
	output: unknown,
	// `unknown` because query values are validated scalars or lists.
	query: Record<string, unknown> = {},
): Promise<void> {
	const after = AFTER[id];
	if (!after || !ctx.db) return;
	await after(ctx, ids, output, query);
}
