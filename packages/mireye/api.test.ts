import { randomUUID } from 'node:crypto';
import { createCorsair } from 'corsair';
import { mireye } from './index';

// Live run against Mireye. Opt in with CORSAIR_RUN_LIVE=1 and MIREYE_API_TOKEN.
// Free calls run in full. The paid ones are kept to one of each with a
// max_cost_usd cap: one Enrich ($0.02), one Search page ($0.20), one permit
// row and one permit lookup ($0.012 each) on the Free plan. The Agent is
// asked with a $0.00 cap so nothing runs, then cancelled.
const key = process.env.MIREYE_API_TOKEN;
const runLive = process.env.CORSAIR_RUN_LIVE === '1';

if (!runLive || !key) {
	console.warn(
		'Set CORSAIR_RUN_LIVE=1 and MIREYE_API_TOKEN to run the live Mireye suite.',
	);
}

function client(apiKey: string | undefined) {
	return createCorsair({
		encryptDataAtRest: false,
		plugins: [mireye({ key: apiKey, permissions: { mode: 'open' } })],
	}).mireye.api;
}

// A public place: the Galveston Seawall.
const ADDRESS = '2201 Seawall Blvd, Galveston, TX';
const lines: string[] = [];
function log(op: string, result: string) {
	lines.push(`${op.padEnd(28)} ${result}`);
}
async function step<T>(
	op: string,
	run: () => Promise<T>,
	describe: (value: T) => string,
): Promise<T> {
	const value = await run();
	log(op, `ok   ${describe(value)}`);
	return value;
}
// Runs a call that should fail with one of the given HTTP statuses (and
// Mireye error code, when given), and fails the test on anything else.
async function expectError(
	op: string,
	run: () => Promise<unknown>,
	expected: Array<[number, string?]>,
) {
	const error = (await run().then(
		() => undefined,
		(e: unknown) => e,
	)) as { status?: number; body?: { error?: string } } | undefined;
	log(
		op,
		error
			? `HTTP ${error.status} ${error.body?.error ?? ''} (expected)`
			: 'ok (no error)',
	);
	expect(error).toBeDefined();
	const matched = expected.some(
		([status, code]) =>
			error?.status === status &&
			(code === undefined || error?.body?.error === code),
	);
	expect({ status: error?.status, code: error?.body?.error, matched }).toEqual(
		expect.objectContaining({ matched: true }),
	);
	return error;
}
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
type Loose = Record<string, unknown>;

afterAll(() => {
	if (lines.length) console.log(`Mireye live run\n${lines.join('\n')}`);
});

const live = runLive && key ? it : it.skip;

(runLive ? it : it.skip)('reads the public catalog without a key', async () => {
	const catalog = await step(
		'fields.list (no key)',
		() => client(undefined).fields.list({}),
		(c) => `${c.fields.length} fields`,
	);
	expect(catalog.fields.some((f) => f.name === 'elevation')).toBe(true);
	const error = await expectError(
		'auth (invalid key)',
		() => client('mry_corsair_invalid').account.get({}),
		[[401, 'auth_invalid']],
	);
	expect(error).toMatchObject({ status: 401 });
});

live(
	'reads catalogs, prices, account and wallet',
	async () => {
		const api = client(key);
		const enrich = await step(
			'fields.listEnrich',
			() => api.fields.listEnrich({}),
			(c) => `${c.fields.length} fields, ${c.presets.length} presets`,
		);
		expect(enrich.fields.length).toBeGreaterThan(0);
		const search = await step(
			'fields.listSearch',
			() => api.fields.listSearch({}),
			(c) => `${c.fields.length} fields`,
		);
		expect(search.fields.length).toBeGreaterThan(0);
		const plans = await step(
			'meta.plans',
			() => api.meta.plans({}),
			(p) => `currency=${p.currency}`,
		);
		expect(plans.currency).toBe('USD');
		const account = await step(
			'account.get',
			() => api.account.get({}),
			(a) => `user=${a.user ? 'returned' : 'missing'}`,
		);
		expect(account.user).toBeTruthy();
		const requests = await step(
			'account.listRequests',
			() => api.account.listRequests({ limit: 5 }),
			(r) => `${r.requests?.length} requests`,
		);
		expect(Array.isArray(requests.requests)).toBe(true);
		const wallet = await step(
			'wallet.get',
			() => api.wallet.get({}),
			(w) => `plan=${w.active_plan} available_usd=${w.available_usd}`,
		);
		expect(wallet.available_usd).toEqual(expect.any(String));
		await step(
			'wallet.listOperations',
			() => api.wallet.listOperations({ limit: 5 }),
			(w) => `${w.operations?.length} operations`,
		);
		const controls = await step(
			'wallet.getControls',
			() => api.wallet.getControls({}),
			(c) => `paused=${c.paused}`,
		);
		expect(controls.paused).toBe(false);
		const billing = await step(
			'billing.get',
			() => api.billing.get({}),
			(b) => `plan=${(b.plan as Loose | null | undefined)?.id}`,
		);
		expect(billing.plan).toBeTruthy();
	},
	120_000,
);

live(
	'geocodes, fetches, batches and runs a job',
	async () => {
		const api = client(key);
		const point = await step(
			'locations.geocode',
			() => api.locations.geocode({ address: ADDRESS }),
			(p) => `accuracy_type=${p.accuracy_type}`,
		);
		expect(point.lat).toBeCloseTo(29, 0);
		const fetched = await step(
			'locations.fetch',
			() =>
				api.locations.fetch({
					lat: point.lat,
					lng: point.lng,
					fields: ['elevation', 'nfhl_flood_zone'],
				}),
			(f) =>
				`elevation=${f.fields.elevation?.status} flood=${f.fields.nfhl_flood_zone?.status}`,
		);
		expect(fetched.fields.elevation?.value).toEqual(expect.any(Number));
		const batch = await step(
			'locations.fetchBatch',
			() =>
				api.locations.fetchBatch({
					body: {
						locations: [{ lat: 29.3, lng: -94.8 }, { address: ADDRESS }],
						fields: ['elevation'],
					},
					idempotencyKey: randomUUID(),
				}),
			(b) => `${b.results.filter((r) => r.ok).length}/${b.results.length} ok`,
		);
		expect(batch.results).toHaveLength(2);

		const run = (await step(
			'runs.submit',
			() =>
				api.runs.submit({
					body: {
						kind: 'fetch_batch',
						request: {
							locations: [
								{ lat: 29.3, lng: -94.8 },
								{ lat: 29.28, lng: -94.82 },
							],
							fields: ['elevation'],
						},
					},
				}),
			(r) => `status=${(r as Loose).status}`,
		)) as Loose;
		const runId = String(run.run_id);
		let status = '';
		for (let i = 0; i < 30; i++) {
			const state = (await api.runs.get({ runId })) as Loose;
			status = String(state.status);
			if (['done', 'failed', 'error', 'cancelled'].includes(status)) break;
			await sleep(2_000);
		}
		log('runs.get', `ok   status=${status}`);
		expect(status).toBe('done');
		const csv = await step(
			'runs.downloadArtifact csv',
			() => api.runs.downloadArtifact({ runId, format: 'csv' }),
			(c) => `${String(c).trim().split('\n').length} lines`,
		);
		expect(String(csv)).toContain('elevation');
		const geojson = await step(
			'runs.downloadArtifact geojson',
			() => api.runs.downloadArtifact({ runId, format: 'geojson' }),
			(g) =>
				`type=${typeof g === 'string' ? JSON.parse(g).type : (g as Loose).type}`,
		);
		expect(JSON.stringify(geojson)).toContain('FeatureCollection');

		const distance = await step(
			'locations.proximity',
			() =>
				api.locations.proximity({
					body: {
						op: 'distance',
						origins: ['29.30,-94.80'],
						destinations: ['29.76,-95.37'],
						mode: 'straightline',
						units: 'miles',
					},
				}),
			() => 'straight-line distance (free)',
		);
		expect(distance).toBeTruthy();
	},
	180_000,
);

live(
	'reads permits, enriches one parcel and searches one page',
	async () => {
		const api = client(key);
		await step(
			'permits.vocabulary',
			() => api.permits.vocabulary({}),
			() => 'vocabulary returned',
		);
		await step(
			'permits.coverage',
			() => api.permits.coverage({ state: 'TX' }),
			() => 'TX coverage returned',
		);
		const where = { city: 'Austin', state: 'TX' };
		const count = (await step(
			'permits.search (count)',
			() => api.permits.search({ body: { where, limit: 0 } }),
			(r) => `total=${(r as Loose).total ?? (r as Loose).count} (free count)`,
		)) as Loose;
		expect(count).toBeTruthy();
		const one = (await step(
			'permits.search',
			() =>
				api.permits.search({
					body: { where, limit: 1, max_cost_usd: '0.02' },
					idempotencyKey: randomUUID(),
				}),
			(r) =>
				`${((r as Loose).permits as unknown[] | undefined)?.length} permit, charged=${((r as Loose).billing as Loose | undefined)?.charged_usd}`,
		)) as Loose;
		const permitId = (
			(one.permits as Loose[] | undefined)?.[0] as Loose | undefined
		)?.permit_id;
		expect(permitId).toEqual(expect.any(String));
		if (typeof permitId === 'string') {
			await step(
				'permits.lookup',
				() =>
					api.permits.lookup({
						id: [permitId],
						maxCostUsd: '0.02',
						idempotencyKey: randomUUID(),
					}),
				(r) =>
					`charged=${((r as Loose).billing as Loose | undefined)?.charged_usd}`,
			);
		}
		await step(
			'permits.stats (count)',
			() =>
				api.permits.stats({
					body: { where, group_by: 'month', limit: 0 },
				}),
			() => 'free count',
		);
		// permits/parcels answered 503 permits_unavailable on 12-01; a
		// temporary outage is recorded instead of failing the run.
		await api.permits
			.byParcel({
				body: { where: { state: 'TX', county_fips: '48453' }, limit: 0 },
			})
			.then(
				() => log('permits.byParcel (count)', 'ok   free count'),
				(e: { status?: number; body?: { error?: string } }) => {
					log(
						'permits.byParcel (count)',
						`HTTP ${e.status} ${e.body?.error ?? ''} (vendor outage)`,
					);
					expect(e.status).toBe(503);
				},
			);

		const enriched = await step(
			'locations.enrich',
			() =>
				api.locations.enrich({
					body: { address: ADDRESS, fields: ['owner'], max_cost_usd: '0.05' },
					idempotencyKey: randomUUID(),
				}),
			(e) =>
				`parcel_match=${e.parcel_match.status} charged=${e.billing?.charged_usd ?? '0'}`,
		);
		expect(enriched.parcel_match.status).toEqual(expect.any(String));
		const operationId = enriched.billing?.operation_id;
		if (operationId) {
			await step(
				'operations.get',
				() => api.operations.get({ operationId }),
				(o) => `state=${(o as Loose).status ?? (o as Loose).state}`,
			);
		} else {
			await expectError(
				'operations.get (unknown id)',
				() => api.operations.get({ operationId: 'op_corsair_missing' }),
				[[404]],
			);
		}

		const page = await step(
			'parcels.search',
			() =>
				api.parcels.search({
					body: {
						filters: [
							{ field: 'state2', op: 'eq', value: 'TX' },
							{ field: 'county', op: 'eq', value: 'Loving' },
						],
						limit: 2,
						max_cost_usd: '0.20',
					},
					idempotencyKey: randomUUID(),
				}),
			(p) =>
				`${p.matches.length} matches, next_cursor=${p.next_cursor ? 'yes' : 'no'}, charged=${p.billing?.charged_usd}`,
		);
		expect(Array.isArray(page.matches)).toBe(true);
	},
	900_000,
);

live(
	'asks the Agent with a $0 cap, then cancels; field requests',
	async () => {
		const api = client(key);
		const asked = await step(
			'agent.ask',
			() =>
				api.agent.ask({
					message: 'How many parcels over 100 acres are in Loving County, TX?',
					maxCostUsd: '0.00',
				}),
			(t) => `status=${t.status}`,
		);
		const conversationId = asked.conversation_id ?? '';
		const turnId = asked.turn_id ?? '';
		expect(asked.status).toBe('awaiting_confirmation');
		const read = await step(
			'agent.getTurn',
			() => api.agent.getTurn({ conversationId, turnId }),
			(t) => `status=${t.status}`,
		);
		expect(read.status).toBe('awaiting_confirmation');
		const cancelled = await step(
			'agent.cancelTurn',
			() => api.agent.cancelTurn({ conversationId, turnId }),
			(t) => `status=${t.status}`,
		);
		expect(cancelled.status).toBe('cancelled');
		// Nothing to approve or resume on a cancelled turn: these prove the
		// routes and auth without spending anything.
		await expectError(
			'agent.confirmTurn',
			() =>
				api.agent.confirmTurn({ conversationId, turnId, maxCostUsd: '0.00' }),
			[[409, 'turn_not_resumable']],
		);
		await expectError(
			'agent.resumeTurn',
			() => api.agent.resumeTurn({ conversationId, turnId }),
			[[409, 'turn_not_resumable']],
		);
		await expectError(
			'agent.getResultRows',
			() => api.agent.getResultRows({ conversationId, resultId: 't1.s1' }),
			[[404, 'artifact_not_found']],
		);

		const request = (await step(
			'fieldRequests.create',
			() =>
				api.fieldRequests.create({
					body: {
						description:
							'Ground elevation above sea level in meters at this point.',
						example_locations: [{ lat: 29.3, lng: -94.8 }],
						// Reruns return the same request instead of filing a new one.
						idempotency_key: 'corsair-plugin-live-elevation',
					},
				}),
			(r) =>
				`request_id=${(r as Loose).request_id ? 'queued' : 'none (already in catalog)'}`,
		)) as Loose;
		if (typeof request.request_id === 'string') {
			await step(
				'fieldRequests.get',
				() => api.fieldRequests.get({ requestId: String(request.request_id) }),
				(r) => `status=${(r as Loose).status}`,
			);
		} else {
			await expectError(
				'fieldRequests.get (unknown id)',
				() => api.fieldRequests.get({ requestId: 'fr_corsair_missing' }),
				[[404]],
			);
		}
	},
	180_000,
);
