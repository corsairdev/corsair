import { randomUUID } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { examples } from './examples';
import {
	UnbounceDeletionReceiptError,
	unbounce,
	unbounceEndpointInputSchemas,
	unbounceEndpointOutputSchemas,
} from './index';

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
			multiAccount: true,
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
		return {
			app,
			db,
			account,
			cleanup,
			first,
			clientId,
			clientSecret,
			refresh,
		};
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

it('uses the same explicit account and the receipt ID to poll a deletion', async () => {
	const { app, db, first, cleanup } = await connect();
	try {
		const row = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		await db
			.insertInto('corsair_accounts')
			.values({ ...row, id: 'second-login' })
			.execute();
		await app
			.withTenant('team', { accounts: { unbounce: 'second-login' } })
			.unbounce.keys.set_access_token(randomUUID());
		const owner = app.withTenant('team', {
			accounts: { unbounce: row.id },
		}).unbounce;
		const pageId = examples['deletions.create'].page_id;
		const wire = mock()
			.mockResolvedValueOnce(Response.json(examples['deletions.create']))
			.mockResolvedValueOnce(Response.json(examples['deletions.get']));
		const receipt = await owner.api.deletions.create({
			pageId,
			lead_ids: ['lead-7'],
		});
		const poll = { pageId, requestId: receipt.id };
		await expect(
			app.withTenant('team').unbounce.api.deletions.get(poll),
		).rejects.toMatchObject({ code: 'account_required' });
		expect(await owner.api.deletions.get(poll)).toEqual(
			examples['deletions.get'],
		);
		expect(
			wire.mock.calls.map(([url, init]) => [init?.method, String(url)]),
		).toEqual([
			[
				'POST',
				'https://api.unbounce.com/pages/' + pageId + '/lead_deletion_request',
			],
			['GET', examples['deletions.create'].metadata.location],
		]);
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
it('only returns deletion IDs accepted by the polling endpoint', () => {
	const create = unbounceEndpointOutputSchemas['deletions.create'];
	const get = unbounceEndpointInputSchemas['deletions.get'];
	for (const id of [7, '', '..', '?query', 'wrong/path', 'abc%2F123']) {
		expect(create.safeParse({ id, status: 'pending' }).success).toBe(false);
	}
	const receipt = create.parse(examples['deletions.create']);
	expect(get.parse({ pageId: 'sample', requestId: receipt.id }).requestId).toBe(
		receipt.id,
	);
});

it('recovers a polling handle from incomplete receipts without resubmitting', async () => {
	const { account, cleanup } = await connect();
	try {
		const {
			page_id: pageId,
			id: requestId,
			metadata,
		} = examples['deletions.create'];
		const wire = mock()
			.mockResolvedValueOnce(Response.json({ metadata }))
			.mockResolvedValueOnce(Response.json(examples['deletions.get']))
			.mockResolvedValueOnce(Response.json({ id: requestId, status: false }))
			.mockResolvedValueOnce(Response.json(examples['deletions.get']));
		for (let i = 0; i < 2; i++) {
			// A rejected promise may contain a non-Error value. Narrow it before reading the polling handle.
			const error = await account.api.deletions
				.create({ pageId, lead_ids: ['lead-7'] })
				.catch((failure: unknown) => failure);
			if (!(error instanceof UnbounceDeletionReceiptError) || !error.poll)
				throw new Error('Missing polling handle');
			expect(error.poll).toEqual({ pageId, requestId });
			expect(await account.api.deletions.get(error.poll)).toEqual(
				examples['deletions.get'],
			);
		}
		expect(wire.mock.calls.map(([, init]) => init?.method)).toEqual([
			'POST',
			'GET',
			'POST',
			'GET',
		]);
	} finally {
		cleanup();
	}
});

it('refuses a malformed deletion ID even when the location identifies the original page', async () => {
	const { account, cleanup } = await connect();
	try {
		const { page_id: pageId, metadata } = examples['deletions.create'];
		const wire = mock();
		const invalid = [null, 7, '', '../123'];
		for (const id of invalid) {
			wire.mockResolvedValueOnce(
				Response.json({ id, metadata, page_id: pageId, status: 'pending' }),
			);
			await expect(
				account.api.deletions.create({ pageId, lead_ids: ['lead-7'] }),
			).rejects.toMatchObject({
				name: 'UnbounceDeletionReceiptError',
				poll: undefined,
			});
		}
		expect(wire.mock.calls.map(([, init]) => init?.method)).toEqual(
			invalid.map(() => 'POST'),
		);
	} finally {
		cleanup();
	}
});

it('never replays lost deletion requests or suggests an unsafe polling handle', async () => {
	const { account, cleanup } = await connect();
	try {
		const pageId = 'abc-123';
		const wire = mock()
			.mockRejectedValueOnce(new Error('connection closed'))
			.mockResolvedValueOnce(new Response('{'));
		for (const data of [
			{
				metadata: {
					location:
						'https://example.org/pages/abc-123/lead_deletion_request/123',
				},
			},
			{
				metadata: {
					location:
						'https://api.unbounce.com/pages/another/lead_deletion_request/123',
				},
			},
			{
				metadata: {
					location:
						'https://api.unbounce.com/pages/abc-123/lead_deletion_request/123?next=other',
				},
			},
			{
				id: '123',
				metadata: {
					location:
						'https://api.unbounce.com/pages/abc-123/lead_deletion_request/456',
				},
			},
			{ id: '123', page_id: 'other' },
			{ id: '../123' },
		])
			wire.mockResolvedValueOnce(Response.json(data));
		for (let i = 0; i < 8; i++) {
			// A rejected promise may contain a non-Error value. Check the error type before using it.
			const failure = await account.api.deletions
				.create({ pageId, all_leads: true })
				.catch((error: unknown) => error);
			expect(failure).toBeInstanceOf(UnbounceDeletionReceiptError);
			expect(failure).toMatchObject({ poll: undefined });
		}
		expect(wire).toHaveBeenCalledTimes(8);
	} finally {
		cleanup();
	}
});
