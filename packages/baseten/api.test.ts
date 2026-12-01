import { writeFileSync } from 'node:fs';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { basetenOperations } from './endpoints/manifest';
import { baseten } from './index';

/**
 * Live run against a Baseten workspace. Skipped unless the key is set (CI
 * never runs files named api.test.ts):
 *
 *   BASETEN_API_KEY=... npx jest api.test.ts
 *
 * Free calls only. It calls every management read that takes no argument,
 * then reads by id what the first reads return, and checks the inference
 * hosts with calls that can't run a model (a model or deployment that doesn't
 * exist answers 404 before anything bills), and creates and deletes a secret
 * and an API key (free). It runs no inference and starts nothing. Routes the key's role can't use answer 403 and count as that
 * answer. BASETEN_LIVE_REPORT=<file> writes each step's outcome as JSON.
 */
const key = process.env.BASETEN_API_KEY;
const describeIfKey = key ? describe : describe.skip;
if (!key) {
	console.warn('Skipping Baseten live run: set BASETEN_API_KEY.');
}

const NO_ARGUMENT_READS = basetenOperations
	.filter(
		(op) =>
			op.method === 'GET' &&
			((op.input.required as string[] | undefined) ?? []).length === 0,
	)
	.map((op) => op.id);

type Step = { id: string; ok: boolean; status?: number; note?: string };

// `unknown` because the value is any parsed response.
function pick(value: unknown, ...path: (string | number)[]): unknown {
	let node = value;
	for (const part of path) {
		node =
			typeof node === 'object' && node !== null
				? (node as Record<string | number, unknown>)[part]
				: undefined;
	}
	return node;
}

describeIfKey('Baseten live', () => {
	jest.setTimeout(300_000);
	const steps: Step[] = [];
	let corsair: ReturnType<typeof createCorsair> | undefined;

	// `unknown` because each operation takes its own input.
	type AnyOp = (input: unknown) => Promise<unknown>;
	const op = (id: string): AnyOp => {
		// `unknown` because the walk goes through nested groups of endpoints.
		let node: unknown = (corsair as unknown as { baseten: { api: unknown } })
			.baseten.api;
		for (const part of id.split('.')) {
			node = (node as Record<string, unknown>)[part];
		}
		return node as AnyOp;
	};

	/**
	 * One call. `expect` lists the statuses that count as the right answer
	 * (200 by default; 403 where the key's role lacks the permission).
	 */
	async function step(
		id: string,
		input: unknown = {},
		allowed: number[] = [200],
	): Promise<unknown> {
		try {
			const value = await op(id)(input);
			steps.push({ id, ok: allowed.includes(200), status: 200 });
			return value;
		} catch (error) {
			const status = (error as { status?: number }).status;
			const note = (error as Error).message.slice(0, 200);
			if (key && note.includes(key)) throw new Error('key leaked in error');
			steps.push({
				id,
				ok: status !== undefined && allowed.includes(status),
				status,
				note,
			});
			return undefined;
		}
	}

	beforeAll(async () => {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'baseten', 'default');
		corsair = createCorsair({
			plugins: [baseten({ key })],
			database: testDb.db,
			kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		});
	});

	afterAll(() => {
		const report = process.env.BASETEN_LIVE_REPORT;
		if (report) writeFileSync(report, JSON.stringify(steps, null, 2));
		const summary = steps.reduce<Record<string, number>>((acc, s) => {
			const k = `${s.ok ? 'ok' : 'FAILED'} ${s.status ?? 'error'}`;
			acc[k] = (acc[k] ?? 0) + 1;
			return acc;
		}, {});
		console.log('Baseten live summary', summary);
	});

	it('answers every no-argument read with data or a clear refusal', async () => {
		for (const id of NO_ARGUMENT_READS) {
			// 400: a route that needs a selector the spec marks optional (a team
			// or date range); 403: the key's role; 404: a feature the workspace
			// doesn't have turned on.
			await step(id, {}, [200, 400, 401, 403, 404, 422]);
		}
		const refused = steps.filter((s) => !s.ok);
		expect(refused).toEqual([]);
	});

	it('reads the workspace, teams, models and the Model APIs catalog', async () => {
		const me = await step('users.getMe');
		expect(pick(me, 'user_id')).toEqual(expect.any(String));
		const org = await step('organization.get');
		expect(pick(org, 'org_id')).toEqual(expect.any(String));

		const teams = await step('teams.list');
		const teamId = pick(teams, 'teams', 0, 'id');
		expect(teamId).toEqual(expect.any(String));
		const team = await step('teams.get', { team_id: teamId });
		expect(pick(team, 'id')).toBe(teamId);
		await step('teams.models.list', { team_id: teamId });

		const models = await step('models.list');
		expect(Array.isArray(pick(models, 'models'))).toBe(true);
		await step('chains.list');
		await step('training.projects.list');

		const page = await step('modelApis.list', { limit: 3 });
		const items = pick(page, 'items') as unknown[];
		expect(items.length).toBeGreaterThan(0);
		const name = pick(items, 0, 'name');
		// Model API names hold a slash (`deepseek-ai/DeepSeek-V4.1-Flash`).
		const one = await step('modelApis.get', { model_api_name: name });
		expect(pick(one, 'name')).toBe(name);
		if (pick(page, 'pagination', 'has_more') === true) {
			const next = await step('modelApis.list', {
				limit: 3,
				cursor: pick(page, 'pagination', 'cursor'),
			});
			expect(pick(next, 'items', 0, 'name')).not.toBe(name);
		}
		await step('loops.getCapabilities');
		expect(steps.filter((s) => !s.ok)).toEqual([]);
	});

	it('answers 404 for a model that does not exist on every host', async () => {
		await step('models.get', { model_id: 'zzzzzzz' }, [404]);
		await step('deployments.list', { model_id: 'zzzzzzz' }, [404]);
		await step('deployments.production.get', { model_id: 'zzzzzzz' }, [404]);
		await step('environments.list', { model_id: 'zzzzzzz' }, [404]);
		// The deployed-model host: no such model, so nothing runs or bills.
		await step(
			'inference.getAsyncQueueStatus',
			{ modelId: 'zzzzzzz' },
			[401, 403, 404],
		);
		// Model APIs: an unknown model name is refused before any tokens run.
		await step(
			'inference.chatCompletions',
			{
				model: 'corsair-test/no-such-model',
				messages: [{ role: 'user', content: 'hi' }],
				max_tokens: 1,
			},
			[400, 404],
		);
		expect(steps.filter((s) => !s.ok)).toEqual([]);
	});

	it('creates and deletes a secret and an API key (or is refused by the role)', async () => {
		const name = `corsair_live_${Date.now().toString(36)}`;
		const secret = await step(
			'secrets.upsert',
			{ name, value: 'corsair-live-test-value' },
			[200, 403],
		);
		if (secret !== undefined) {
			expect(pick(secret, 'name')).toBe(name);
			await step('secrets.delete', { secret_name: name });
		}
		const created = await step(
			'apiKeys.create',
			{ name, type: 'PERSONAL' },
			[200, 201, 403],
		);
		// The key is `<prefix>.<secret>`; deletes take the prefix.
		const apiKey = pick(created, 'api_key');
		const prefix =
			typeof apiKey === 'string' ? apiKey.split('.')[0] : undefined;
		if (prefix) {
			await step('apiKeys.delete', { api_key_prefix: prefix });
		}
		expect(steps.filter((s) => !s.ok)).toEqual([]);
	});
});
