import { createCorsair } from '../core';
import {
	encryptConfig,
	encryptDEK,
	generateDEK,
} from '../core/auth/encryption';
import type { CorsairPlugin } from '../core/plugins';
import { getCorsairInternal } from '../core/utils/corsair-instance';
import { setupCorsair } from '../setup';
import { processWebhook } from '../webhooks';
import { setWebhookTenantLink } from '../webhooks/tenant-links';
import { createTestDatabase } from './setup-db';

const KEK = 'test-kek-with-at-least-32-characters!!';
type Ctx = { $getAccountId: () => Promise<string> };

describe('a shared event delivered again after one account failed', () => {
	let env: ReturnType<typeof createTestDatabase>;
	let ran: string[];
	let failing: Set<string>;
	let keyless: Set<string>;
	// Senders put anything in a body, so its values stay `unknown`.
	let deliver: (
		body: Record<string, unknown>,
		headers?: Record<string, string>,
	) => Promise<number>;

	const markers = async () =>
		(
			await env.db
				.selectFrom('corsair_events')
				.select(['account_id', 'event_type'])
				.execute()
		).map((row) => row.account_id);

	beforeEach(async () => {
		env = createTestDatabase();
		ran = [];
		failing = new Set();
		keyless = new Set();
		const slack = {
			id: 'slack',
			options: { authType: 'oauth_2' },
			authConfig: { oauth_2: { account: [] } },
			keyBuilder: async (ctx: Ctx) => {
				if (keyless.has(await ctx.$getAccountId()))
					throw new Error('[auth-missing:slack:webhook_signature]');
				return 'key';
			},
			pluginWebhookMatcher: () => true,
			pluginTenantWebhookMatcher: () => ({
				linkType: 'team_id',
				externalId: 'T1',
			}),
			webhooks: {
				message: {
					match: () => true,
					handler: async (
						ctx: Ctx,
						request: { headers: Record<string, string> },
					) => {
						if (request.headers.signature === 'forged')
							return { success: false, statusCode: 401 };
						const id = await ctx.$getAccountId();
						ran.push(id);
						if (failing.has(id)) throw new Error('database is down');
						return { success: true };
					},
				},
			},
			// Only the parts the webhook path reads. A full plugin also needs its
			// endpoint and schema types.
		} as unknown as CorsairPlugin;
		const corsair = createCorsair({
			plugins: [slack],
			database: env.db,
			kek: KEK,
			multiTenancy: true,
			multiAccount: true,
		});
		const { database } = getCorsairInternal(corsair);
		database!.isPg = false;
		await setupCorsair(corsair, { tenantId: 't1' });
		await env.db.deleteFrom('corsair_accounts').execute();
		const integration = await env.db
			.selectFrom('corsair_integrations')
			.select('id')
			.executeTakeFirstOrThrow();
		for (const [id, tenantId] of [
			['a', 't1'],
			['b', 't2'],
			['c', 't3'],
		] as const) {
			const dek = generateDEK();
			const at = new Date();
			await env.db
				.insertInto('corsair_accounts')
				.values({
					id,
					created_at: at,
					updated_at: at,
					tenant_id: tenantId,
					integration_id: integration.id,
					config: encryptConfig({ account_ref: id }, dek),
					dek: await encryptDEK(dek, KEK),
				})
				.execute();
			await setWebhookTenantLink({
				database: database!,
				kek: KEK,
				pluginId: 'slack',
				tenantId,
				accountId: id,
				link: { linkType: 'team_id', externalId: 'T1' },
			});
		}
		deliver = async (body, headers = {}) => {
			ran = [];
			const { response } = await processWebhook(corsair, headers, body);
			ran.sort();
			return response?.success
				? 200
				: ((response as { statusCode?: number }).statusCode ?? 400);
		};
		jest.spyOn(console, 'error').mockImplementation(() => {});
		jest.spyOn(console, 'warn').mockImplementation(() => {});
	});
	afterEach(() => {
		jest.restoreAllMocks();
		env.cleanup();
	});

	it('runs only the accounts that failed, until all are done', async () => {
		const event = { event_id: 'Ev1', text: 'hi' };
		failing = new Set(['b', 'c']);
		expect(await deliver(event)).toBe(500);
		expect(ran).toEqual(['a', 'b', 'c']);

		failing = new Set(['c']);
		expect(await deliver(event)).toBe(500);
		expect(ran).toEqual(['b', 'c']);

		failing = new Set();
		expect(await deliver(event)).toBe(200);
		expect(ran).toEqual(['c']);
		expect(await markers()).toEqual([]);
	});

	it('skips the account that is done when the one that failed disconnects', async () => {
		const event = { event_id: 'Ev1' };
		failing = new Set(['b', 'c']);
		await deliver(event);
		await env.db
			.deleteFrom('corsair_accounts')
			.where('id', 'in', ['b', 'c'])
			.execute();
		expect(await deliver(event)).toBe(200);
		expect(ran).toEqual([]);
	});

	it('refuses a forged copy, and still knows who is done', async () => {
		const event = { event_id: 'Ev1' };
		failing = new Set(['b']);
		await deliver(event);
		failing = new Set();
		expect(await deliver(event, { signature: 'forged' })).toBe(401);
		expect(await deliver(event)).toBe(200);
		expect(ran).toEqual(['b']);
	});

	it('stops the retries when the account left has no webhook key', async () => {
		const event = { event_id: 'Ev1' };
		failing = new Set(['b']);
		await deliver(event);
		keyless = new Set(['b']);
		expect(await deliver(event)).toBe(200);
		expect(ran).toEqual([]);
	});

	it('writes nothing when every account succeeds', async () => {
		expect(await deliver({ event_id: 'Ev1' })).toBe(200);
		expect(await markers()).toEqual([]);
	});

	it.each([
		['another event id', { event_id: 'Ev2', text: 'hi' }],
		['the same id with other content', { event_id: 'Ev1', text: 'edited' }],
	])('runs everyone for %s', async (_name, next) => {
		failing = new Set(['b']);
		await deliver({ event_id: 'Ev1', text: 'hi' });
		await deliver(next);
		expect(ran).toEqual(['a', 'b', 'c']);
	});

	it.each([
		['Stripe', { id: 'evt_1', object: 'event' }, {}],
		[
			'a delivery id header',
			{ action: 'opened' },
			{ 'X-GitHub-Delivery': 'd1' },
		],
	])('recognizes the event by %s', async (_name, body, headers) => {
		failing = new Set(['b']);
		await deliver(body, headers as Record<string, string>);
		await deliver(body, headers as Record<string, string>);
		expect(ran).toEqual(['b']);
	});

	it('never skips an event that has no id, as it may be a new one', async () => {
		// `id` names the record that changed, so a second change looks the same.
		const event = { id: 'task_1', action: 'updated' };
		failing = new Set(['b']);
		await deliver(event);
		await deliver(event);
		expect(ran).toEqual(['a', 'b', 'c']);
	});

	it('still handles the event when the markers cannot be read or saved', async () => {
		await env.db.schema.dropTable('corsair_events').execute();
		failing = new Set(['b']);
		expect(await deliver({ event_id: 'Ev1' })).toBe(500);
		expect(await deliver({ event_id: 'Ev1' })).toBe(500);
		expect(ran).toEqual(['a', 'b', 'c']);
	});

	it('drops markers of events the sender gave up on', async () => {
		failing = new Set(['b']);
		await deliver({ event_id: 'Old' });
		const later = Date.now() + 8 * 24 * 60 * 60 * 1000;
		jest.spyOn(Date, 'now').mockReturnValue(later);
		await deliver({ event_id: 'New' });
		expect((await markers()).sort()).toEqual(['a', 'c']);
		// Also when nobody finished, so there is nothing new to save.
		jest.spyOn(Date, 'now').mockReturnValue(later * 2);
		failing = new Set(['a', 'b', 'c']);
		await deliver({ event_id: 'Newer' });
		expect(await markers()).toEqual([]);
	});
});
