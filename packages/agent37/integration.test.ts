import { createCorsair } from 'corsair/core';
import { createCorsairOrm } from 'corsair/orm';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { agent37 } from './index';
import { fakeAgent37, INSTANCE, ok, refused } from './tests/fake-agent37';

const KEY = 'sk_live_stored_0123456789';
const LIST = 'GET https://api.agent37.com/v1/instances';
const EXEC = 'POST https://sandbox.agent37.app/v1/instances/ab12cd34ef/exec';

let testDb: ReturnType<typeof createTestDatabase>;
beforeEach(() => {
	testDb = createTestDatabase();
});
afterEach(() => {
	testDb.cleanup();
	jest.restoreAllMocks();
});

async function connect(key?: string) {
	await createIntegrationAndAccount(testDb.db, 'agent37', 'default');
	const corsair = createCorsair({
		plugins: [agent37()],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
	});
	await corsair.agent37.keys.issue_new_dek();
	if (key) await corsair.agent37.keys.set_api_key(key);
	return corsair.agent37.api;
}

describe('agent37 through createCorsair', () => {
	it('stops before a request when no key is stored', async () => {
		const calls = fakeAgent37({});
		const api = await connect();
		await expect(api.sandboxes.list({})).rejects.toThrow(
			/auth-missing|api_key/,
		);
		expect(calls).toHaveLength(0);
	});

	it('uses the stored key and logs the operation, not its input', async () => {
		const calls = fakeAgent37({
			[EXEC]: ok({ exit_code: 0, stdout: 'hi', stderr: '', truncated: false }),
		});
		const api = await connect(KEY);
		const result = await api.sandboxes.exec({
			id: INSTANCE.id,
			command: 'echo hunter2',
		});
		expect(result).toMatchObject({ exit_code: 0, stdout: 'hi' });
		expect(calls[0]?.headers.get('x-agent37-key')).toBe(KEY);

		const events = await createCorsairOrm(testDb.database).events.findMany({
			where: { event_type: 'agent37.sandboxes.exec' },
		});
		expect(events).toHaveLength(1);
		expect(JSON.stringify(events)).not.toMatch(/hunter2|sk_live_/);
	});

	it('repeats a read after a 503', async () => {
		const calls = fakeAgent37({
			[LIST]: [refused(503, 'unavailable'), ok({ data: [INSTANCE] })],
		});
		const api = await connect(KEY);
		expect((await api.sandboxes.list({})).sandboxes).toHaveLength(1);
		expect(calls).toHaveLength(2);
	});

	it('sends a create once after a 503', async () => {
		const calls = fakeAgent37({
			'POST https://api.agent37.com/v1/instances': refused(503, 'unavailable'),
		});
		const api = await connect(KEY);
		await expect(api.sandboxes.create({})).rejects.toMatchObject({
			status: 503,
		});
		expect(calls).toHaveLength(1);
	});

	it('uses the key option for the default account', async () => {
		const calls = fakeAgent37({ [LIST]: ok({ data: [INSTANCE] }) });
		const corsair = createCorsair({ plugins: [agent37({ key: KEY })] });
		await corsair.agent37.api.sandboxes.list({});
		expect(calls[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
	});

	it.each([
		['another tenant', 'other', false],
		['a named account', 'default', true],
	])('never lends the key option to %s', async (_, tenantId, explicit) => {
		const build = agent37({ key: KEY }).keyBuilder!;
		const stored = async (key: string | null) =>
			build(
				// unknown: only the parts of the context that the key builder reads.
				{
					authType: 'api_key',
					tenantId,
					hasExplicitAccount: explicit,
					keys: { get_api_key: async () => key },
				} as unknown as Parameters<typeof build>[0],
				'endpoint',
			);
		await expect(stored(null)).rejects.toThrow(/auth-missing|api_key/);
		await expect(stored('sk_live_own')).resolves.toBe('sk_live_own');
	});
});
