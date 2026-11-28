import { createCorsair } from 'corsair/core';
import { createCorsairOrm } from 'corsair/orm';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { setBoxdSdkLoader } from './client';
import { boxd } from './index';
import type { FakeSdk } from './tests/fake-sdk';
import { createFakeSdk } from './tests/fake-sdk';

const actualSdk = jest.requireActual('@boxd-sh/sdk');

let fake: FakeSdk;

beforeEach(() => {
	fake = createFakeSdk(actualSdk);
	setBoxdSdkLoader(async () => fake.sdk);
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
	setBoxdSdkLoader(undefined);
});

async function createClient(options: Parameters<typeof boxd>[0] = {}) {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'boxd', 'default');
	const corsair = createCorsair({
		plugins: [boxd(options)],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
	});
	await corsair.boxd.keys.issue_new_dek();
	return { corsair, testDb };
}

describe('boxd plugin through createCorsair', () => {
	it('fails fast when no key is stored', async () => {
		const { corsair, testDb } = await createClient();
		try {
			await expect(corsair.boxd.api.machines.list({})).rejects.toThrow(
				/auth-missing|api_key/,
			);
			expect(fake.clients).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it('runs a command with the stored key and logs only the operation', async () => {
		const { corsair, testDb } = await createClient({ region: 'fra' });
		try {
			await corsair.boxd.keys.set_api_key('key_stored_for_account');
			const out = await corsair.boxd.api.machines.exec({
				machineId: 'm-1',
				command: 'echo $SECRET',
				env: { SECRET: 'do-not-log' },
			});
			expect(out).toMatchObject({ exitCode: 3, stdout: 'hello\n' });
			expect(fake.clients[0]?.options).toMatchObject({
				apiKey: 'key_stored_for_account',
				region: 'fra',
			});
			expect(fake.clients[0]?.closed).toBe(true);

			const orm = createCorsairOrm(testDb.database);
			const events = await orm.events.findMany({
				where: { event_type: 'boxd.machines.exec' },
			});
			expect(events).toHaveLength(1);
			const text = JSON.stringify(events[0]);
			expect(text).not.toContain('do-not-log');
			expect(text).not.toContain('key_stored_for_account');
		} finally {
			testDb.cleanup();
		}
	});

	it('surfaces a missing machine as a 404 without retrying', async () => {
		const { corsair, testDb } = await createClient();
		try {
			await corsair.boxd.keys.set_api_key('key_stored_for_account');
			fake.setResult('machines.get', () => {
				throw new actualSdk.NotFoundError('VM not found', 5);
			});
			await expect(
				corsair.boxd.api.machines.get({ machineId: 'gone' }),
			).rejects.toMatchObject({ status: 404 });
			expect(fake.callsTo('machines.get')).toHaveLength(1);
		} finally {
			testDb.cleanup();
		}
	});

	it('does not make a second machine when a step after create hits a rate limit', async () => {
		const { corsair, testDb } = await createClient();
		try {
			await corsair.boxd.keys.set_api_key('key_stored_for_account');
			fake.setResult('machines.waitUntilReady', () => {
				throw new actualSdk.RateLimitError('rate limit exceeded', 8);
			});
			const error = await corsair.boxd.api.machines
				.create({ name: 'box-1' })
				.catch((e) => e);
			expect(error).toMatchObject({
				status: 429,
				body: { machineId: 'm-new' },
			});
			expect(fake.callsTo('machines.create')).toHaveLength(1);
		} finally {
			testDb.cleanup();
		}
	});

	it('retries a plain rate limit on a read', async () => {
		const { corsair, testDb } = await createClient();
		try {
			await corsair.boxd.keys.set_api_key('key_stored_for_account');
			let calls = 0;
			fake.setResult('machines.list', () => {
				calls += 1;
				if (calls === 1) {
					throw new actualSdk.RateLimitError('rate limit exceeded', 8);
				}
				return Object.assign([], { elsewhere: [], unavailable: [] });
			});
			await expect(corsair.boxd.api.machines.list({})).resolves.toMatchObject({
				machines: [],
			});
			expect(calls).toBe(2);
		} finally {
			testDb.cleanup();
		}
	});

	it('does not retry a 429 that asks to wait minutes', async () => {
		const { corsair, testDb } = await createClient();
		try {
			await corsair.boxd.keys.set_api_key('key_stored_for_account');
			fake.setResult('machines.fork', () => {
				throw new actualSdk.RateLimitError(
					"machine 'box-1' is busy. Try again in a few minutes.",
					8,
				);
			});
			await expect(
				corsair.boxd.api.machines.fork({ machineId: 'm-1' }),
			).rejects.toMatchObject({ status: 429 });
			expect(fake.callsTo('machines.fork')).toHaveLength(1);
		} finally {
			testDb.cleanup();
		}
	});
});
