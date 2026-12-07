import { writeFileSync } from 'node:fs';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { cloudflareFullManifest } from './endpoints/manifest';
import { cloudflare } from './index';

/**
 * Live run against a real Cloudflare account. Skipped unless CLOUDFLARE_LIVE=1
 * and CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID are set (CI never runs
 * files named api.test.ts).
 *
 * Runbook (agent box; the Corsair-Agents vault holds the keys):
 *
 *   cd ~/Corsair/corsair-wt-cloudflare/packages/cloudflare
 *   CLOUDFLARE_LIVE=1 CLOUDFLARE_TEST_ZONE=corsair.run \
 *   CLOUDFLARE_LIVE_REPORT=$HOME/Corsair/corsair-work/cloudflare-evidence/live/run1.json \
 *     opa run --env-file ~/Corsair/corsair-brain/kits/env/corsair.env.tpl -- pnpm test:live
 *
 * corsair.env.tpl gives CLOUDFLARE_ACCOUNT_ID. It has no CLOUDFLARE_API_TOKEN
 * yet: store the account token (cfat_..., zones corsair.cloud, corsair.run,
 * lug.dev, mcpboxes.dev) in 1Password as CLOUDFLARE_API_TOKEN first and add
 * the line to the template, or pass it on the command line for one run.
 *
 * The token needs, on the account: Workers Scripts, Workers KV, Workers R2,
 * D1, Queues, Pages (read), Cloudflare Tunnel, Turnstile, AI Gateway, Email
 * Routing Addresses (read), Account Settings (read), Account API Tokens
 * (read); on the test zone: Zone, DNS, Cache Purge, Zone Settings (read),
 * SSL and Certificates (read), Workers Routes, Zone WAF / Single Redirect
 * (rulesets), Email Routing Rules (read), Analytics (read).
 *
 * Test zone: CLOUDFLARE_ZONE_ID or CLOUDFLARE_TEST_ZONE (a zone name; default
 * corsair.run). Use corsair.run or mcpboxes.dev. The run refuses to write to
 * lug.dev and corsair.cloud (reads only there).
 *
 * What it creates, all named `ct-<stamp>` and deleted at the end: one TXT
 * record `ct-<stamp>.<zone>`, a cache purge of one URL on that host, one
 * dynamic-redirect rule matching only that host (or the phase entrypoint
 * when the zone has none), one Worker plus one route on that host, a KV
 * namespace, an R2 bucket and object, a D1 database, a queue, a Cloudflare
 * Tunnel, a Turnstile widget and an AI Gateway. Every write must succeed:
 * the only errors a write test accepts are the plan and permission answers
 * listed with it (R2 not enabled on the account). The last test runs the
 * cleanups and then lists every resource type, and fails if anything named
 * `ct-<stamp>` is left.
 *
 * Then it reads every operation it can resolve ids for (GETs that take
 * nothing, the account or the zone), CLOUDFLARE_LIVE_GAP_MS apart (default
 * 300): Cloudflare allows 1,200 calls per 5 minutes per account and locks the
 * whole account's API for 5 minutes past that, for every client.
 *
 * Results fall in five buckets: ok, expected (401/403/404/405/409/412: the
 * token's permissions, the plan or a missing record stop the call), rejected
 * (400/422: the plan, or a request the sweep sent without inputs the route
 * needs; listed for review), vendor (a 5xx after core's retries: Cloudflare's
 * side) and failed (anything else: the plugin is wrong).
 * CLOUDFLARE_LIVE_REPORT=<file> writes every result there.
 */
const live = process.env.CLOUDFLARE_LIVE === '1';
const token = process.env.CLOUDFLARE_API_TOKEN?.trim();
const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
const ready = Boolean(live && token && accountId);
const describeIfLive = ready ? describe : describe.skip;
if (!ready) {
	console.warn(
		'Skipping Cloudflare live run: set CLOUDFLARE_LIVE=1, CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID (see the runbook in api.test.ts).',
	);
}

const PROTECTED_ZONES = new Set(['lug.dev', 'corsair.cloud']);
const STAMP = `ct-${Date.now().toString(36)}`;
const SWEEP_GAP_MS = Number(process.env.CLOUDFLARE_LIVE_GAP_MS ?? 300);
/** R2 is off on accounts that never enabled it in the dashboard (403, code 10042). */
const R2_OFF = /\[10042\]/;

type Bucket = 'ok' | 'expected' | 'rejected' | 'vendor' | 'failed';
type Result = { bucket: Bucket; detail?: string };
// `any` because the live run walks responses of 3,000+ operations by field name.
type Json = any;

/** Errors that say the account or token lacks something, not that the plugin is wrong. */
function bucketOf(error: unknown): Bucket {
	if (!(error instanceof ApiError)) return 'failed';
	if (error.status >= 500) return 'vendor';
	// A 400/422 can be the plan ("Customer not onboarded") or the request: the
	// sweep sends no optional inputs, and Radar answers "You must send either
	// range or start & end dates". Reported in their own bucket, not as expected.
	if (error.status === 400 || error.status === 422) return 'rejected';
	if ([401, 403, 404, 405, 409, 412].includes(error.status)) {
		return 'expected';
	}
	return 'failed';
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describeIfLive('cloudflare live', () => {
	jest.setTimeout(1_800_000);
	const results: Record<string, Result> = {};
	const cleanups: Array<{
		label: string;
		action: () => Promise<unknown>;
		done: boolean;
	}> = [];
	/** Writes that didn't succeed (beyond the plan answers each test allows). */
	const writeFailures: string[] = [];
	let api: Json;
	let testDb: Awaited<ReturnType<typeof createTestDatabase>>;
	let zoneId = process.env.CLOUDFLARE_ZONE_ID?.trim() ?? '';
	let zoneName = process.env.CLOUDFLARE_TEST_ZONE?.trim() ?? 'corsair.run';
	let writable = false;
	let leftovers: string[] = [];
	const host = () => `${STAMP}.${zoneName}`;

	function fn(id: string): (input: object) => Promise<Json> {
		let node = api;
		for (const part of id.split('.')) node = node?.[part];
		if (typeof node !== 'function') throw new Error(`no operation ${id}`);
		return node;
	}

	function record(id: string, result: Result) {
		// A failure sticks: a later success of the same operation doesn't hide it.
		const order: Bucket[] = ['ok', 'expected', 'rejected', 'vendor', 'failed'];
		const prior = results[id];
		if (prior && order.indexOf(prior.bucket) >= order.indexOf(result.bucket)) {
			return;
		}
		results[id] = result;
	}

	/** A read: any answer is recorded in its bucket; never throws unless `need`. */
	async function run(
		id: string,
		input: object = {},
		options: { need?: boolean } = {},
	): Promise<Json> {
		try {
			const value = await fn(id)(input);
			record(id, { bucket: 'ok' });
			return value;
		} catch (error) {
			const bucket = bucketOf(error);
			record(id, {
				bucket,
				detail: (error as Error).message.slice(0, 300),
			});
			if (options.need) throw error;
			return undefined;
		}
	}

	/**
	 * A write the run depends on: it must succeed. `allow` names the plan or
	 * permission answers that may stop it instead (recorded as expected).
	 */
	async function write(
		id: string,
		input: object = {},
		allow?: RegExp,
	): Promise<Json> {
		try {
			const value = await fn(id)(input);
			record(id, { bucket: 'ok' });
			return value;
		} catch (error) {
			const message = (error as Error).message.slice(0, 300);
			if (allow && error instanceof ApiError && allow.test(message)) {
				record(id, { bucket: 'expected', detail: message });
				return undefined;
			}
			const bucket = bucketOf(error);
			record(id, {
				bucket: bucket === 'vendor' ? 'vendor' : 'failed',
				detail: message,
			});
			writeFailures.push(`${id}: ${message}`);
			return undefined;
		}
	}

	/** Registers an undo; `undo` runs it now (marking it done). */
	function later(label: string, action: () => Promise<unknown>) {
		const entry = { label, action, done: false };
		cleanups.unshift(entry);
		return async (id: string, input: object) => {
			const value = await write(id, input);
			entry.done = true;
			return value;
		};
	}

	async function runCleanups() {
		for (const entry of cleanups) {
			if (entry.done) continue;
			entry.done = true;
			try {
				await entry.action();
			} catch (error) {
				console.warn(
					`cleanup ${entry.label} failed: ${(error as Error).message.slice(0, 200)}`,
				);
			}
		}
	}

	beforeAll(async () => {
		testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'cloudflare', 'default');
		const corsair = createCorsair({
			plugins: [cloudflare({ key: token as string, accountId })],
			database: testDb.db,
			kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		}) as Json;
		api = corsair.cloudflare.api;
		if (!zoneId) {
			const zones = await run('zones.list', { name: zoneName }, { need: true });
			zoneId = zones?.result?.[0]?.id ?? '';
		} else {
			const zone = await run('zones.get', { zone_id: zoneId }, { need: true });
			zoneName = zone?.name ?? zoneName;
		}
		if (!zoneId) throw new Error(`zone ${zoneName} not found for this token`);
		writable = !PROTECTED_ZONES.has(zoneName);
	});

	afterAll(async () => {
		// Normally the last test already ran them; this covers a run cut short.
		await runCleanups();
		await testDb?.cleanup?.();
		const ids = cloudflareFullManifest().operations.map((o) => o.id);
		const entries = Object.entries(results);
		const of = (bucket: Bucket) =>
			Object.fromEntries(
				entries
					.filter(([, r]) => r.bucket === bucket)
					.map(([id, r]) => [id, r.detail ?? '']),
			);
		const report = {
			total: ids.length,
			called: entries.length,
			ok: entries.filter(([, r]) => r.bucket === 'ok').length,
			expected: of('expected'),
			rejected: of('rejected'),
			vendor: of('vendor'),
			failed: of('failed'),
			writeFailures,
			leftovers,
		};
		if (process.env.CLOUDFLARE_LIVE_REPORT) {
			writeFileSync(
				process.env.CLOUDFLARE_LIVE_REPORT,
				JSON.stringify({ zone: zoneName, stamp: STAMP, report }, null, 2),
			);
		}
		console.log(
			`Cloudflare live: ${report.called} operations called, ${report.ok} ok, ${Object.keys(report.expected).length} expected, ${Object.keys(report.rejected).length} rejected 400/422, ${Object.keys(report.vendor).length} vendor 5xx, ${Object.keys(report.failed).length} failed (of ${report.total}); ${writeFailures.length} write failures, ${leftovers.length} left behind`,
		);
	});

	it('verifies the token', async () => {
		const account = await run('accounts.tokens.verify');
		// An account token (cfat_) verifies on the account route, a user token on /user.
		const user = account ? undefined : await run('user.tokens.verify');
		expect(account?.status ?? user?.status).toBe('active');
	});

	it('reads the zone, SSL/TLS settings and analytics', async () => {
		const zone = await run('zones.get', { zone_id: zoneId }, { need: true });
		expect(zone.id).toBe(zoneId);
		const ssl = await run('zones.settings.get', {
			zone_id: zoneId,
			setting_id: 'ssl',
		});
		expect(ssl?.id).toBe('ssl');
		await run('zones.settings.get', {
			zone_id: zoneId,
			setting_id: 'always_use_https',
		});
		await run('ssl.universal.settings.get', { zone_id: zoneId });
		await run('ssl.certificatePacks.list', { zone_id: zoneId });
		await run('ssl.verification.list', { zone_id: zoneId });
		await run('dnssec.get', { zone_id: zoneId });
		await run('cache.regionalTieredCache.get', { zone_id: zoneId });
		await run('analytics.latency.get', { zone_id: zoneId });
		await run('analytics.sql.introspection.get');
		const ips = await run('ips.get');
		expect(ips?.ipv4_cidrs?.length).toBeGreaterThan(0);
	});

	it('creates, edits and deletes a DNS record', async () => {
		if (!writable) return;
		const created = await write('dns.create', {
			zone_id: zoneId,
			type: 'TXT',
			name: host(),
			content: '"corsair live test"',
			ttl: 60,
			comment: STAMP,
		});
		expect(created?.id).toBeTruthy();
		const undo = later('dns record', () =>
			fn('dns.delete')({ zone_id: zoneId, dns_record_id: created.id }),
		);
		expect(
			(await write('dns.get', { zone_id: zoneId, dns_record_id: created.id }))
				?.name,
		).toBe(host());
		await write('dns.edit', {
			zone_id: zoneId,
			dns_record_id: created.id,
			comment: `${STAMP} edited`,
		});
		await write('dns.update', {
			zone_id: zoneId,
			dns_record_id: created.id,
			type: 'TXT',
			name: host(),
			content: '"corsair live test 2"',
			ttl: 60,
		});
		const listed = await write('dns.list', { zone_id: zoneId, name: host() });
		expect(listed?.result?.map((r: Json) => r.id)).toContain(created.id);
		const exported = await write('dns.export.get', { zone_id: zoneId });
		expect(exported?.text).toContain(host());
		await undo('dns.delete', { zone_id: zoneId, dns_record_id: created.id });
		expect(writeFailures).toEqual([]);
	});

	it('purges one URL on the test host', async () => {
		if (!writable) return;
		const purged = await write('cache.purge', {
			zone_id: zoneId,
			files: [`https://${host()}/corsair-live.txt`],
		});
		expect(purged?.id).toBe(zoneId);
		expect(writeFailures).toEqual([]);
	});

	it('adds and removes a redirect rule that matches only the test host', async () => {
		await run('rulesets.list', { zone_id: zoneId });
		if (!writable) return;
		const phase = 'http_request_dynamic_redirect';
		const rule = {
			description: STAMP,
			expression: `(http.host eq "${host()}")`,
			action: 'redirect',
			action_parameters: {
				from_value: {
					status_code: 302,
					target_url: { value: `https://${zoneName}/` },
				},
			},
		};
		// 404 (no entrypoint yet) is the expected answer on a zone without redirects.
		const entrypoint = await run('rulesets.phases.entrypoint.get', {
			zone_id: zoneId,
			ruleset_phase: phase,
		});
		if (entrypoint?.id) {
			const updated = await write('rulesets.rules.create', {
				zone_id: zoneId,
				ruleset_id: entrypoint.id,
				...rule,
			});
			const added = updated?.rules?.find((r: Json) => r.description === STAMP);
			expect(added?.id).toBeTruthy();
			const undo = later('redirect rule', () =>
				fn('rulesets.rules.delete')({
					zone_id: zoneId,
					ruleset_id: entrypoint.id,
					rule_id: added.id,
				}),
			);
			await write('rulesets.rules.edit', {
				zone_id: zoneId,
				ruleset_id: entrypoint.id,
				rule_id: added.id,
				...rule,
				description: `${STAMP} edited`,
			});
			await write('rulesets.get', {
				zone_id: zoneId,
				ruleset_id: entrypoint.id,
			});
			await undo('rulesets.rules.delete', {
				zone_id: zoneId,
				ruleset_id: entrypoint.id,
				rule_id: added.id,
			});
		} else {
			const created = await write('rulesets.create', {
				zone_id: zoneId,
				name: STAMP,
				kind: 'zone',
				phase,
				rules: [rule],
			});
			expect(created?.id).toBeTruthy();
			const undo = later('redirect ruleset', () =>
				fn('rulesets.delete')({ zone_id: zoneId, ruleset_id: created.id }),
			);
			const read = await write('rulesets.get', {
				zone_id: zoneId,
				ruleset_id: created.id,
			});
			expect(read?.rules?.[0]?.description).toBe(STAMP);
			await write('rulesets.versions.list', {
				zone_id: zoneId,
				ruleset_id: created.id,
			});
			await undo('rulesets.delete', {
				zone_id: zoneId,
				ruleset_id: created.id,
			});
		}
		expect(writeFailures).toEqual([]);
	});

	it('uploads a Worker, routes the test host to it, then removes both', async () => {
		const script = STAMP;
		const uploaded = await write('workers.scripts.upload', {
			script_name: script,
			metadata: { main_module: 'index.js', compatibility_date: '2026-11-01' },
			files: [
				{
					base64: Buffer.from(
						'export default { fetch() { return new Response("corsair live") } }',
					).toString('base64'),
					filename: 'index.js',
					contentType: 'application/javascript+module',
				},
			],
		});
		expect(uploaded?.id).toBe(script);
		const undoScript = later('worker', () =>
			fn('workers.scripts.delete')({ script_name: script, force: true }),
		);
		const listed = await write('workers.scripts.list');
		expect((listed?.result ?? listed)?.map?.((s: Json) => s.id)).toContain(
			script,
		);
		await write('workers.scripts.get', { script_name: script });
		await write('workers.scripts.settings.get', { script_name: script });
		await write('workers.scripts.versions.get', { script_name: script });
		if (writable) {
			const route = await write('workers.routes.create', {
				zone_id: zoneId,
				pattern: `${host()}/*`,
				script,
			});
			expect(route?.id).toBeTruthy();
			const undoRoute = later('worker route', () =>
				fn('workers.routes.delete')({ zone_id: zoneId, route_id: route.id }),
			);
			await write('workers.routes.get', {
				zone_id: zoneId,
				route_id: route.id,
			});
			await write('workers.routes.list', { zone_id: zoneId });
			await write('workers.routes.edit', {
				zone_id: zoneId,
				route_id: route.id,
				pattern: `${host()}/live/*`,
				script,
			});
			await undoRoute('workers.routes.delete', {
				zone_id: zoneId,
				route_id: route.id,
			});
		}
		await undoScript('workers.scripts.delete', { script_name: script });
		expect(writeFailures).toEqual([]);
	});

	it('writes and reads a KV value', async () => {
		const ns = await write('kv.namespaces.create', { title: STAMP });
		expect(ns?.id).toBeTruthy();
		const undo = later('kv namespace', () =>
			fn('kv.namespaces.delete')({ namespace_id: ns.id }),
		);
		await write('kv.namespaces.values.update', {
			namespace_id: ns.id,
			key_name: 'hello',
			value: 'world',
			metadata: { by: 'corsair' },
		});
		await write('kv.namespaces.values.get', {
			namespace_id: ns.id,
			key_name: 'hello',
		});
		const keys = await write('kv.namespaces.keys.list', {
			namespace_id: ns.id,
		});
		expect(keys?.result?.map((k: Json) => k.name)).toContain('hello');
		await write('kv.namespaces.metadata.get', {
			namespace_id: ns.id,
			key_name: 'hello',
		});
		await write('kv.namespaces.values.delete', {
			namespace_id: ns.id,
			key_name: 'hello',
		});
		await undo('kv.namespaces.delete', { namespace_id: ns.id });
		expect(writeFailures).toEqual([]);
	});

	it('stores and reads an R2 object (when R2 is enabled)', async () => {
		const bucket = await write('r2.buckets.create', { name: STAMP }, R2_OFF);
		if (!bucket) {
			expect(results['r2.buckets.create']?.bucket).toBe('expected');
			return;
		}
		const undoBucket = later('r2 bucket', () =>
			fn('r2.buckets.delete')({ bucket_name: STAMP }),
		);
		await write('r2.buckets.get', { bucket_name: STAMP });
		await write('r2.buckets.objects.upload', {
			bucket_name: STAMP,
			object_key: 'live/hello.txt',
			file: {
				base64: Buffer.from('hello from corsair').toString('base64'),
				filename: 'hello.txt',
				contentType: 'text/plain',
			},
		});
		const undoObject = later('r2 object', () =>
			fn('r2.buckets.objects.delete')({
				bucket_name: STAMP,
				object_key: 'live/hello.txt',
			}),
		);
		await write('r2.buckets.objects.list', { bucket_name: STAMP });
		await write('r2.buckets.objects.get', {
			bucket_name: STAMP,
			object_key: 'live/hello.txt',
		});
		await undoObject('r2.buckets.objects.delete', {
			bucket_name: STAMP,
			object_key: 'live/hello.txt',
		});
		await undoBucket('r2.buckets.delete', { bucket_name: STAMP });
		expect(writeFailures).toEqual([]);
	});

	it('creates, queries and deletes a D1 database', async () => {
		const db = await write('d1.database.create', { name: STAMP });
		const id = db?.uuid;
		expect(id).toBeTruthy();
		const undo = later('d1 database', () =>
			fn('d1.database.delete')({ database_id: id }),
		);
		await write('d1.database.get', { database_id: id });
		const queried = await write('d1.database.query', {
			database_id: id,
			sql: 'SELECT 1 AS one',
		});
		expect(queried?.[0]?.results?.[0]?.one).toBe(1);
		await undo('d1.database.delete', { database_id: id });
		expect(writeFailures).toEqual([]);
	});

	it('reads Pages projects', async () => {
		await run('pages.projects.list');
	});

	it('creates a queue, sends one message, deletes it', async () => {
		const queue = await write('queues.create', { queue_name: STAMP });
		const id = queue?.queue_id;
		expect(id).toBeTruthy();
		const undo = later('queue', () => fn('queues.delete')({ queue_id: id }));
		await write('queues.get', { queue_id: id });
		await write('queues.messages.send', {
			queue_id: id,
			body: { hello: 'corsair' },
		});
		await undo('queues.delete', { queue_id: id });
		expect(writeFailures).toEqual([]);
	});

	it('creates and deletes a Cloudflare Tunnel', async () => {
		const tunnel = await write('tunnels.cloudflared.create', {
			name: STAMP,
			config_src: 'cloudflare',
		});
		expect(tunnel?.id).toBeTruthy();
		const undo = later('tunnel', () =>
			fn('tunnels.cloudflared.delete')({ tunnel_id: tunnel.id }),
		);
		await write('tunnels.cloudflared.get', { tunnel_id: tunnel.id });
		await write('tunnels.cloudflared.list', { name: STAMP });
		await undo('tunnels.cloudflared.delete', { tunnel_id: tunnel.id });
		expect(writeFailures).toEqual([]);
	});

	it('reads Email Routing', async () => {
		await run('email.routing.get', { zone_id: zoneId });
		await run('email.routing.rules.list', { zone_id: zoneId });
		await run('email.routing.addresses.list');
	});

	it('creates and deletes a Turnstile widget', async () => {
		const widget = await write('turnstile.widgets.create', {
			name: STAMP,
			domains: [zoneName],
			mode: 'managed',
		});
		// The answer holds the widget's secret: only its sitekey is read here.
		expect(typeof widget?.sitekey).toBe('string');
		const undo = later('turnstile widget', () =>
			fn('turnstile.widgets.delete')({ sitekey: widget.sitekey }),
		);
		const read = await write('turnstile.widgets.get', {
			sitekey: widget.sitekey,
		});
		expect(read?.name).toBe(STAMP);
		await undo('turnstile.widgets.delete', { sitekey: widget.sitekey });
		expect(writeFailures).toEqual([]);
	});

	it('creates and deletes an AI Gateway', async () => {
		const gateway = await write('aiGateway.gateways.create', {
			id: STAMP,
			cache_invalidate_on_update: false,
			cache_ttl: 0,
			collect_logs: false,
			rate_limiting_interval: 0,
			rate_limiting_limit: 0,
		});
		expect(gateway?.id).toBe(STAMP);
		const undo = later('ai gateway', () =>
			fn('aiGateway.gateways.delete')({ id: STAMP }),
		);
		await write('aiGateway.gateways.get', { id: STAMP });
		await write('aiGateway.gateways.list');
		await undo('aiGateway.gateways.delete', { id: STAMP });
		expect(writeFailures).toEqual([]);
	});

	it('reads every operation it can resolve ids for', async () => {
		const manifest = cloudflareFullManifest();
		for (const operation of manifest.operations) {
			if (operation.method !== 'GET' || results[operation.id]) continue;
			if (operation.host || operation.response === 'file') continue;
			const required = (operation.input.required as string[] | undefined) ?? [];
			const input: Record<string, string> = {};
			let resolvable = true;
			for (const name of required) {
				if (name === 'zone_id') input.zone_id = zoneId;
				else resolvable = false;
			}
			if (!resolvable) continue;
			await sleep(SWEEP_GAP_MS);
			await run(operation.id, input);
		}
		// Vendor 5xx answers are reported, not counted against the plugin.
		const failed = Object.entries(results).filter(
			([, r]) => r.bucket === 'failed',
		);
		expect(failed.map(([id, r]) => `${id}: ${r.detail}`)).toEqual([]);
	});

	it('leaves nothing named after the run behind', async () => {
		await runCleanups();
		const found: string[] = [];
		const named = (value: unknown) =>
			typeof value === 'string' && value.includes(STAMP);
		const check = async (
			label: string,
			id: string,
			input: object,
			pick: (item: Json) => unknown[],
			list: (value: Json) => unknown = (value) =>
				Array.isArray(value) ? value : value?.result,
		) => {
			// A list that can't be read leaves the cleanup unverified, not clean.
			const items = list(await run(id, input));
			if (results[id]?.bucket !== 'ok' || !Array.isArray(items)) {
				found.push(
					`${label}: could not list (${results[id]?.detail ?? 'unexpected shape'})`,
				);
				return;
			}
			for (const item of items) {
				if (pick(item).some(named))
					found.push(`${label}: ${JSON.stringify(pick(item))}`);
			}
		};
		await check('dns', 'dns.list', { zone_id: zoneId, per_page: 500 }, (r) => [
			r.name,
			r.comment,
		]);
		await check('workers', 'workers.scripts.list', {}, (r) => [r.id]);
		await check('routes', 'workers.routes.list', { zone_id: zoneId }, (r) => [
			r.pattern,
			r.script,
		]);
		await check('kv', 'kv.namespaces.list', { per_page: 100 }, (r) => [
			r.title,
		]);
		await check('d1', 'd1.database.list', { name: STAMP }, (r) => [r.name]);
		await check('queues', 'queues.list', {}, (r) => [r.queue_name]);
		await check(
			'tunnels',
			'tunnels.cloudflared.list',
			{ name: STAMP, is_deleted: false },
			(r) => [r.name],
		);
		await check(
			'turnstile',
			'turnstile.widgets.list',
			{ per_page: 100 },
			(r) => [r.name],
		);
		await check(
			'ai gateways',
			'aiGateway.gateways.list',
			{ per_page: 50 },
			(r) => [r.id],
		);
		await check('zone rulesets', 'rulesets.list', { zone_id: zoneId }, (r) => [
			r.name,
		]);
		const entry = await run('rulesets.phases.entrypoint.get', {
			zone_id: zoneId,
			ruleset_phase: 'http_request_dynamic_redirect',
		});
		for (const rule of entry?.rules ?? []) {
			if (named(rule.description))
				found.push(`redirect rule: ${rule.description}`);
		}
		if (results['r2.buckets.create']?.bucket === 'ok') {
			await check(
				'r2',
				'r2.buckets.list',
				{},
				(r) => [r.name],
				(v) => v?.result?.buckets,
			);
		}
		leftovers = found;
		expect(found).toEqual([]);
	});
});
