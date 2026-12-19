import { randomUUID } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { examples } from './examples';
import { unbounce } from './index';

const redirect = 'https://app.example.org/callback';
const plugin = unbounce({ authType: 'oauth_2', key: randomUUID() });
const mock = () =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
afterEach(() => jest.restoreAllMocks());
async function connect() {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'unbounce', 'team');
		const app = createCorsair({
			plugins: [plugin],
			database: db,
			kek: Buffer.alloc(32, 6).toString('base64'),
			multiTenancy: true,
		});
		const credentials = app.keys.unbounce;
		const clientId = randomUUID(),
			clientSecret = randomUUID(),
			first = randomUUID(),
			refresh = randomUUID();
		await credentials.issue_new_dek();
		await credentials.set_client_id(clientId);
		await credentials.set_client_secret(clientSecret);
		await credentials.set_redirect_url(redirect);
		const account = app.withTenant('team').unbounce;
		await account.keys.issue_new_dek();
		await account.keys.set_access_token(first);
		await account.keys.set_refresh_token(refresh);
		return { account, cleanup, first, clientId, clientSecret, refresh };
	} catch (e) {
		cleanup();
		throw e;
	}
}
it('declares full scope and refuses to substitute personal credentials', async () => {
	expect(plugin.oauthConfig).toMatchObject({
		authUrl: 'https://api.unbounce.com/oauth/authorize',
		tokenUrl: 'https://api.unbounce.com/oauth/token',
		tokenAuthMethod: 'body',
		scopes: ['full'],
		requiresRegisteredRedirect: true,
	});
	const wire = mock();
	const app = createCorsair({ plugins: [plugin] });
	await expect(app.unbounce.api.users.me({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(wire).not.toHaveBeenCalled();
});
it.each([401, 403])(
	'refreshes only one time after a %i and saves rotating credentials',
	async (status) => {
		const { account, cleanup, first, clientId, clientSecret, refresh } =
			await connect();
		try {
			const next = randomUUID(),
				rotated = randomUUID();
			const wire = mock()
				.mockResolvedValueOnce(Response.json({}, { status }))
				.mockResolvedValueOnce(
					Response.json({
						access_token: next,
						refresh_token: rotated,
						expires_in: 600,
						scope: 'full',
					}),
				)
				.mockResolvedValueOnce(Response.json(examples['users.me']));
			expect(await account.api.users.me({})).toEqual(examples['users.me']);
			expect(wire).toHaveBeenCalledTimes(3);
			const [initial, renewal, retry] = wire.mock.calls;
			expect(String(renewal?.[0])).toBe('https://api.unbounce.com/oauth/token');
			const params = new URLSearchParams(String(renewal?.[1]?.body));
			expect(params.get('grant_type')).toBe('refresh_token');
			expect(params.get('redirect_uri')).toBe(redirect);
			expect(
				params.get('refresh_token') === refresh &&
					params.get('client_id') === clientId &&
					params.get('client_secret') === clientSecret,
			).toBe(true);
			expect(
				new Headers(initial?.[1]?.headers).get('authorization') ===
					'Bearer ' + first,
			).toBe(true);
			expect(
				new Headers(retry?.[1]?.headers).get('authorization') ===
					'Bearer ' + next,
			).toBe(true);
			expect((await account.keys.get_refresh_token()) === rotated).toBe(true);
		} finally {
			cleanup();
		}
	},
);
it('sends owner-only deletion requests with an OAuth token and never replays failures', async () => {
	const { account, cleanup, first } = await connect();
	try {
		const pageId = 'abc-123',
			leadId = 'lead-7';
		const wire = mock()
			.mockResolvedValueOnce(new Response(null, { status: 204 }))
			.mockResolvedValueOnce(Response.json(examples['deletions.create']))
			.mockResolvedValueOnce(new Response(null, { status: 403 }));
		expect(await account.api.leads.delete({ pageId, leadId })).toBeNull();
		expect(
			await account.api.deletions.create({ pageId, lead_ids: [leadId] }),
		).toEqual(examples['deletions.create']);
		await expect(
			account.api.deletions.create({ pageId, all_leads: true }),
		).rejects.toMatchObject({ status: 403 });
		expect(wire).toHaveBeenCalledTimes(3);
		expect(
			wire.mock.calls.map(([url, init]) => [String(url), init?.method]),
		).toEqual([
			['https://api.unbounce.com/pages/abc-123/leads/lead-7', 'DELETE'],
			['https://api.unbounce.com/pages/abc-123/lead_deletion_request', 'POST'],
			['https://api.unbounce.com/pages/abc-123/lead_deletion_request', 'POST'],
		]);
		expect(JSON.parse(String(wire.mock.calls[1]?.[1]?.body))).toEqual({
			lead_ids: [leadId],
		});
		expect(JSON.parse(String(wire.mock.calls[2]?.[1]?.body))).toEqual({
			all_leads: true,
		});
		expect(
			wire.mock.calls.every(
				([, init]) =>
					new Headers(init?.headers).get('authorization') === 'Bearer ' + first,
			),
		).toBe(true);
	} finally {
		cleanup();
	}
});
