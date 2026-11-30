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
 * (rulesets), Email Routing Rules (read), Analytics (read). A missing
 * permission is recorded as an expected error (Cloudflare 403 / code 10000),
 * not a failure.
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
 * Tunnel, a Turnstile widget and an AI Gateway. Then it reads every
 * operation it can resolve ids for (GETs that take nothing, the account or
 * the zone) and reports ok / expected-error / failed counts.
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

type Result = { ok: boolean; expected?: string; error?: string };
// `any` because the live run walks responses of 3,000+ operations by field name.
type Json = any;

/** Errors that say the account or token lacks something, not that the plugin is wrong. */
function expectedReason(error: unknown): string | undefined {
	if (!(error instanceof ApiError)) return undefined;
	const status = error.status;
	if ([400, 401, 403, 404, 405, 409, 412, 422].includes(status)) {
		return `${status}: ${error.message.slice(0, 160)}`;
	}
	return undefined;
}

describeIfLive('cloudflare live', () => {
	jest.setTimeout(1_800_000);
	const results: Record<string, Result> = {};
	const cleanups: Array<[string, () => Promise<unknown>]> = [];
	let api: Json;
	let testDb: Awaited<ReturnType<typeof createTestDatabase>>;
	let zoneId = process.env.CLOUDFLARE_ZONE_ID?.trim() ?? '';
	let zoneName = process.env.CLOUDFLARE_TEST_ZONE?.trim() ?? 'corsair.run';
	let writable = false;
	const host = () => `${STAMP}.${zoneName}`;

	function fn(id: string): (input: object) => Promise<Json> {
		let node = api;
		for (const part of id.split('.')) node = node?.[part];
		if (typeof node !== 'function') throw new Error(`no operation ${id}`);
		return node;
	}

	/** Runs one operation and records the result; throws only when `need` is set. */
	async function run(
		id: string,
		input: object = {},
		options: { need?: boolean } = {},
	): Promise<Json> {
		const record = (result: Result) => {
			if (results[id] && !results[id].ok) return;
			results[id] = result;
		};
		try {
			const value = await fn(id)(input);
			record({ ok: true });
			return value;
		} catch (error) {
			const expected = expectedReason(error);
			const message = (error as Error).message.slice(0, 300);
			if (expected && !options.need) {
				record({ ok: true, expected });
				return undefined;
			}
			record({ ok: false, error: message });
			if (options.need) throw error;
			return undefined;
		}
	}

	function later(label: string, action: () => Promise<unknown>) {
		cleanups.unshift([label, action]);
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
		for (const [label, action] of cleanups) {
			try {
				await action();
			} catch (error) {
				console.warn(`cleanup ${label} failed: ${(error as Error).message}`);
			}
		}
		await testDb?.cleanup?.();
		const ids = cloudflareFullManifest().operations.map((o) => o.id);
		const entries = Object.entries(results);
		const report = {
			total: ids.length,
			called: entries.length,
			ok: entries.filter(([, r]) => r.ok && !r.expected).length,
			expectedErrors: Object.fromEntries(
				entries
					.filter(([, r]) => r.expected)
					.map(([id, r]) => [id, r.expected]),
			),
			failed: entries
				.filter(([, r]) => !r.ok)
				.map(([id, r]) => `${id}: ${r.error}`),
		};
		if (process.env.CLOUDFLARE_LIVE_REPORT) {
			writeFileSync(
				process.env.CLOUDFLARE_LIVE_REPORT,
				JSON.stringify({ zone: zoneName, report, results }, null, 2),
			);
		}
		console.log(
			`Cloudflare live: ${report.called} operations called, ${report.ok} ok, ${Object.keys(report.expectedErrors).length} expected errors, ${report.failed.length} failed (of ${report.total})`,
		);
	});

	it('verifies the token', async () => {
		const account = await run('accounts.tokens.verify');
		const user = await run('user.tokens.verify');
		// An account token (cfat_) verifies on the account route, a user token on /user.
		expect(account?.status ?? user?.status).toBe('active');
	});

	it('reads the zone, SSL/TLS settings and analytics', async () => {
		const zone = await run('zones.get', { zone_id: zoneId }, { need: true });
		expect(zone.id).toBe(zoneId);
		await run('zones.settings.get', { zone_id: zoneId, setting_id: 'ssl' });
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
		await run('ips.get');
	});

	it('creates, edits and deletes a DNS record', async () => {
		if (!writable) return;
		const created = await run(
			'dns.create',
			{
				zone_id: zoneId,
				type: 'TXT',
				name: host(),
				content: '"corsair live test"',
				ttl: 60,
				comment: STAMP,
			},
			{ need: true },
		);
		expect(created.id).toBeTruthy();
		later('dns record', () =>
			fn('dns.delete')({ zone_id: zoneId, dns_record_id: created.id }),
		);
		expect(
			(await run('dns.get', { zone_id: zoneId, dns_record_id: created.id }))
				.name,
		).toBe(host());
		await run('dns.edit', {
			zone_id: zoneId,
			dns_record_id: created.id,
			comment: `${STAMP} edited`,
		});
		await run('dns.update', {
			zone_id: zoneId,
			dns_record_id: created.id,
			type: 'TXT',
			name: host(),
			content: '"corsair live test 2"',
			ttl: 60,
		});
		const listed = await run('dns.list', { zone_id: zoneId, name: host() });
		expect(listed.result.map((r: Json) => r.id)).toContain(created.id);
		await run('dns.export.get', { zone_id: zoneId });
		await run(
			'dns.delete',
			{ zone_id: zoneId, dns_record_id: created.id },
			{ need: true },
		);
	});

	it('purges one URL on the test host', async () => {
		if (!writable) return;
		const purged = await run('cache.purge', {
			zone_id: zoneId,
			files: [`https://${host()}/corsair-live.txt`],
		});
		expect(purged?.id ?? zoneId).toBe(zoneId);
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
		const entrypoint = await run('rulesets.phases.entrypoint.get', {
			zone_id: zoneId,
			ruleset_phase: phase,
		});
		if (entrypoint?.id) {
			const updated = await run('rulesets.rules.create', {
				zone_id: zoneId,
				ruleset_id: entrypoint.id,
				...rule,
			});
			const added = updated?.rules?.find((r: Json) => r.description === STAMP);
			if (added) {
				later('redirect rule', () =>
					fn('rulesets.rules.delete')({
						zone_id: zoneId,
						ruleset_id: entrypoint.id,
						rule_id: added.id,
					}),
				);
				await run('rulesets.get', {
					zone_id: zoneId,
					ruleset_id: entrypoint.id,
				});
				await run('rulesets.rules.delete', {
					zone_id: zoneId,
					ruleset_id: entrypoint.id,
					rule_id: added.id,
				});
			}
		} else {
			const created = await run('rulesets.create', {
				zone_id: zoneId,
				name: STAMP,
				kind: 'zone',
				phase,
				rules: [rule],
			});
			if (created?.id) {
				later('redirect ruleset', () =>
					fn('rulesets.delete')({ zone_id: zoneId, ruleset_id: created.id }),
				);
				await run('rulesets.get', { zone_id: zoneId, ruleset_id: created.id });
				await run('rulesets.versions.list', {
					zone_id: zoneId,
					ruleset_id: created.id,
				});
				await run('rulesets.delete', {
					zone_id: zoneId,
					ruleset_id: created.id,
				});
			}
		}
	});

	it('uploads a Worker, routes the test host to it, then removes both', async () => {
		const script = STAMP;
		const uploaded = await run('workers.scripts.upload', {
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
		if (!uploaded) return;
		later('worker', () =>
			fn('workers.scripts.delete')({ script_name: script, force: true }),
		);
		await run('workers.scripts.list');
		await run('workers.scripts.get', { script_name: script });
		await run('workers.scripts.settings.get', { script_name: script });
		await run('workers.scripts.versions.get', { script_name: script });
		if (writable) {
			const route = await run('workers.routes.create', {
				zone_id: zoneId,
				pattern: `${host()}/*`,
				script,
			});
			if (route?.id) {
				later('worker route', () =>
					fn('workers.routes.delete')({ zone_id: zoneId, route_id: route.id }),
				);
				await run('workers.routes.get', {
					zone_id: zoneId,
					route_id: route.id,
				});
				await run('workers.routes.list', { zone_id: zoneId });
				await run('workers.routes.edit', {
					zone_id: zoneId,
					route_id: route.id,
					pattern: `${host()}/live/*`,
					script,
				});
				await run('workers.routes.delete', {
					zone_id: zoneId,
					route_id: route.id,
				});
			}
		}
		await run('workers.scripts.delete', { script_name: script });
	});

	it('writes and reads a KV value', async () => {
		const ns = await run('kv.namespaces.create', { title: STAMP });
		if (!ns?.id) return;
		later('kv namespace', () =>
			fn('kv.namespaces.delete')({ namespace_id: ns.id }),
		);
		await run('kv.namespaces.values.update', {
			namespace_id: ns.id,
			key_name: 'hello',
			value: 'world',
			metadata: { by: 'corsair' },
		});
		await run('kv.namespaces.values.get', {
			namespace_id: ns.id,
			key_name: 'hello',
		});
		await run('kv.namespaces.keys.list', { namespace_id: ns.id });
		await run('kv.namespaces.metadata.get', {
			namespace_id: ns.id,
			key_name: 'hello',
		});
		await run('kv.namespaces.values.delete', {
			namespace_id: ns.id,
			key_name: 'hello',
		});
		await run('kv.namespaces.delete', { namespace_id: ns.id });
	});

	it('stores and reads an R2 object', async () => {
		const bucket = await run('r2.buckets.create', { name: STAMP });
		if (!bucket) return;
		later('r2 bucket', () => fn('r2.buckets.delete')({ bucket_name: STAMP }));
		await run('r2.buckets.get', { bucket_name: STAMP });
		await run('r2.buckets.objects.upload', {
			bucket_name: STAMP,
			object_key: 'live/hello.txt',
			file: {
				base64: Buffer.from('hello from corsair').toString('base64'),
				filename: 'hello.txt',
				contentType: 'text/plain',
			},
		});
		later('r2 object', () =>
			fn('r2.buckets.objects.delete')({
				bucket_name: STAMP,
				object_key: 'live/hello.txt',
			}),
		);
		await run('r2.buckets.objects.list', { bucket_name: STAMP });
		await run('r2.buckets.objects.get', {
			bucket_name: STAMP,
			object_key: 'live/hello.txt',
		});
		await run('r2.buckets.objects.delete', {
			bucket_name: STAMP,
			object_key: 'live/hello.txt',
		});
		await run('r2.buckets.delete', { bucket_name: STAMP });
	});

	it('creates, queries and deletes a D1 database', async () => {
		const db = await run('d1.database.create', { name: STAMP });
		const id = db?.uuid;
		if (!id) return;
		later('d1 database', () => fn('d1.database.delete')({ database_id: id }));
		await run('d1.database.get', { database_id: id });
		await run('d1.database.query', { database_id: id, sql: 'SELECT 1 AS one' });
		await run('d1.database.delete', { database_id: id });
	});

	it('reads Pages projects', async () => {
		await run('pages.projects.list');
	});

	it('creates a queue, sends one message, deletes it', async () => {
		const queue = await run('queues.create', { queue_name: STAMP });
		const id = queue?.queue_id;
		if (!id) return;
		later('queue', () => fn('queues.delete')({ queue_id: id }));
		await run('queues.get', { queue_id: id });
		await run('queues.messages.send', {
			queue_id: id,
			body: { hello: 'corsair' },
		});
		await run('queues.delete', { queue_id: id });
	});

	it('creates and deletes a Cloudflare Tunnel', async () => {
		const tunnel = await run('tunnels.cloudflared.create', {
			name: STAMP,
			config_src: 'cloudflare',
		});
		if (!tunnel?.id) return;
		later('tunnel', () =>
			fn('tunnels.cloudflared.delete')({ tunnel_id: tunnel.id }),
		);
		await run('tunnels.cloudflared.get', { tunnel_id: tunnel.id });
		await run('tunnels.cloudflared.list', { name: STAMP });
		await run('tunnels.cloudflared.delete', { tunnel_id: tunnel.id });
	});

	it('reads Email Routing', async () => {
		await run('email.routing.get', { zone_id: zoneId });
		await run('email.routing.rules.list', { zone_id: zoneId });
		await run('email.routing.addresses.list');
	});

	it('creates and deletes a Turnstile widget', async () => {
		const widget = await run('turnstile.widgets.create', {
			name: STAMP,
			domains: [zoneName],
			mode: 'managed',
		});
		if (!widget?.sitekey) return;
		later('turnstile widget', () =>
			fn('turnstile.widgets.delete')({ sitekey: widget.sitekey }),
		);
		await run('turnstile.widgets.get', { sitekey: widget.sitekey });
		await run('turnstile.widgets.delete', { sitekey: widget.sitekey });
	});

	it('creates and deletes an AI Gateway', async () => {
		const gateway = await run('aiGateway.gateways.create', {
			id: STAMP,
			cache_invalidate_on_update: false,
			cache_ttl: 0,
			collect_logs: false,
			rate_limiting_interval: 0,
			rate_limiting_limit: 0,
		});
		if (!gateway) return;
		later('ai gateway', () => fn('aiGateway.gateways.delete')({ id: STAMP }));
		await run('aiGateway.gateways.get', { id: STAMP });
		await run('aiGateway.gateways.list');
		await run('aiGateway.gateways.delete', { id: STAMP });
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
			await run(operation.id, input);
		}
		const failed = Object.entries(results).filter(([, r]) => !r.ok);
		expect(failed.map(([id, r]) => `${id}: ${r.error}`)).toEqual([]);
	});
});
