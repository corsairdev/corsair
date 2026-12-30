import { createHmac, randomBytes } from 'node:crypto';
import { createCorsair, processWebhook } from 'corsair';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { rizamo } from './index';
import { documentedRequests, documentedResponses } from './test-fixtures';
import { API_KEY, errorOf, fakeRizamo } from './test-helpers';

// The plugin inside a real Corsair with a database. Only the network is fake.

const SIGNING_KEY = randomBytes(24);
const SECRET = `whsec_${SIGNING_KEY.toString('base64')}`;

const realFetch = global.fetch;
let database: ReturnType<typeof createTestDatabase>;

async function start(options: Parameters<typeof rizamo>[0] = {}) {
	await createIntegrationAndAccount(database.db, 'rizamo', 'default');
	const corsair = createCorsair({
		plugins: [rizamo(options)],
		database: database.db,
		kek: randomBytes(32).toString('base64'),
	});
	await corsair.keys.rizamo.issue_new_dek();
	await corsair.rizamo.keys.issue_new_dek();
	await corsair.rizamo.keys.set_api_key(API_KEY);
	await corsair.rizamo.keys.set_webhook_signature(SECRET);
	return corsair;
}

beforeEach(() => {
	database = createTestDatabase();
});
afterEach(() => {
	global.fetch = realFetch;
	database.cleanup();
});

describe('Rizamo in Corsair', () => {
	it('reads posts with the stored key, and finds them again in the database', async () => {
		const corsair = await start();
		const calls = fakeRizamo(documentedResponses['posts.list']);

		const answer = await corsair.rizamo.api.posts.list({ limit: 20 });

		expect(answer.items).toHaveLength(1);
		expect(calls[0]?.headers.get('authorization')).toBe(`Bearer ${API_KEY}`);
		const [stored] = await corsair.rizamo.db.posts.list();
		expect(stored?.entity_id).toBe(answer.items[0]?.id);
		expect(stored?.data).not.toHaveProperty('createdBy');
	});

	it('sends a new post again after a server error only with an Idempotency-Key', async () => {
		const corsair = await start();
		const post = documentedRequests['posts.create'];
		const calls = fakeRizamo({ error: { code: 'internal' } }, 500);

		await errorOf(corsair.rizamo.api.posts.create(post as never));
		expect(calls.splice(0)).toHaveLength(1);

		await errorOf(
			corsair.rizamo.api.posts.create({
				...post,
				idempotencyKey: 'k1',
			} as never),
		);
		expect(calls.map(({ headers }) => headers.get('idempotency-key'))).toEqual([
			'k1',
			'k1',
			'k1',
		]);
	});

	it("never uses one tenant's key for another", async () => {
		await createIntegrationAndAccount(database.db, 'rizamo', 'default');
		const corsair = createCorsair({
			plugins: [rizamo({ key: API_KEY })],
			database: database.db,
			kek: randomBytes(32).toString('base64'),
			multiTenancy: true,
		});
		const calls = fakeRizamo(documentedResponses['posts.list']);

		await corsair.withTenant('default').rizamo.api.posts.list({});
		expect(calls.splice(0)).toHaveLength(1);

		await errorOf(corsair.withTenant('b').rizamo.api.posts.list({}));
		expect(calls).toHaveLength(0);
	});

	it('gives a signed delivery to the hook, and refuses a changed one', async () => {
		const seen: string[] = [];
		const corsair = await start({
			webhookHooks: {
				post: {
					published: {
						after: async (_ctx, { data }) => {
							if (data) seen.push(data.resource.id);
						},
					},
				},
			},
		});
		const body = JSON.stringify({
			id: 'ev_01jbx3k9q8f7t2r5m4n6p8s0vw',
			type: 'post.published',
			at: '2026-11-02T09:00:04.512Z',
			actor: null,
			summary: '"Autumn menu" published on Instagram',
			resource: { type: 'post', id: 'post_01jbx3k9q8f7t2r5m4n6p8s0vx' },
			data: { status: 'published', published: [], failed: [] },
		});
		const at = String(Math.floor(Date.now() / 1000));
		const signature = createHmac('sha256', SIGNING_KEY)
			.update(`ev_01jbx3k9q8f7t2r5m4n6p8s0vw.${at}.${body}`)
			.digest('base64');
		const headers = {
			'content-type': 'application/json',
			'webhook-id': 'ev_01jbx3k9q8f7t2r5m4n6p8s0vw',
			'webhook-timestamp': at,
			'webhook-signature': `v1,${signature}`,
		};

		const taken = await processWebhook(corsair, headers, body);
		expect(taken).toMatchObject({
			plugin: 'rizamo',
			action: 'post.published',
			response: { success: true },
		});
		expect(seen).toEqual(['post_01jbx3k9q8f7t2r5m4n6p8s0vx']);

		const changed = body.replace('Autumn', 'Winter');
		const refused = await processWebhook(corsair, headers, changed);
		expect(refused.response).toMatchObject({ success: false, statusCode: 401 });
		expect(seen).toHaveLength(1);
	});
});
