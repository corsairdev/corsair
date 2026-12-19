// A promise may reject with any value. Check the failure before inspecting its fields.
import {
	AuthMissingError,
	createCorsair,
	ReconnectRequiredError,
} from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { campaignmonitor, campaignmonitorEndpointSchemas } from './index';

it('requests only selected permissions in the web application flow and rotates refresh tokens for a failed read', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'campaignmonitor', 'north');
		const plugin = campaignmonitor({
			authType: 'oauth_2',
			scopes: ['ViewReports', 'Automation'],
		});
		expect(plugin.oauthConfig).toMatchObject({
			authUrl: 'https://api.createsend.com/oauth',
			authParams: { type: 'web_server' },
			scopes: ['ViewReports,Automation'],
			requiresRegisteredRedirect: true,
		});
		expect(campaignmonitor().oauthConfig?.scopes).toEqual(['ViewReports']);
		const app = createCorsair({
			plugins: [plugin],
			database: db,
			kek: Buffer.alloc(32, 2).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.campaignmonitor.issue_new_dek();
		await app.keys.campaignmonitor.set_client_id('client');
		await app.keys.campaignmonitor.set_client_secret('sample');
		const tenant = app.withTenant('north').campaignmonitor;
		await tenant.keys.issue_new_dek();
		await tenant.keys.set_access_token('first');
		await tenant.keys.set_refresh_token('before');
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'second',
					refresh_token: 'after',
					expires_in: 3600,
				}),
			)
			.mockResolvedValueOnce(Response.json([]));
		expect(await tenant.api.clients.list({})).toEqual([]);
		expect(wire.mock.calls[1]?.[0]).toBe(
			'https://api.createsend.com/oauth/token',
		);
		expect(
			Object.fromEntries(
				new URLSearchParams(String(wire.mock.calls[1]?.[1]?.body)),
			),
		).toMatchObject({ grant_type: 'refresh_token', refresh_token: 'before' });
		expect(
			wire.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual(['Bearer first', null, 'Bearer second']);
		expect(await tenant.keys.get_refresh_token()).toBe('after');
		wire
			.mockResolvedValueOnce(new Response(null, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({ error: 'private' }, { status: 500 }),
			);
		await expect(tenant.api.clients.list({})).rejects.toThrow(
			'Campaign Monitor OAuth refresh failed',
		);
	} finally {
		cleanup();
	}
});
it('isolates tenant credentials and never substitutes an API key for a missing OAuth connection', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([]));
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'campaignmonitor', 'north');
		const app = createCorsair({
			plugins: [campaignmonitor({ key: 'fallback' })],
			database: db,
			kek: Buffer.alloc(32, 2).toString('base64'),
			multiTenancy: true,
		});
		const tenant = app.withTenant('north').campaignmonitor;
		await expect(tenant.api.clients.list({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		await expect(
			app
				.withTenant('default', { accounts: { campaignmonitor: 'missing' } })
				.campaignmonitor.api.clients.list({}),
		).rejects.toThrow();
		await expect(
			createCorsair({
				plugins: [campaignmonitor({ key: 'fallback', authType: 'oauth_2' })],
			}).campaignmonitor.api.clients.list({}),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(wire).not.toHaveBeenCalled();
		await tenant.keys.issue_new_dek();
		await tenant.keys.set_api_key('stored');
		await tenant.api.clients.list({});
		expect(
			new Headers(wire.mock.calls[0]?.[1]?.headers).get('Authorization'),
		).toBe('Basic ' + Buffer.from('stored:').toString('base64'));
	} finally {
		cleanup();
	}
});
it('refuses missing tracking choices, unsafe URLs, ambiguous audiences and invalid page sizes before sending', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const api = createCorsair({ plugins: [campaignmonitor({ key: 'fixture' })] })
		.campaignmonitor.api;
	const draft = {
		Name: 'Test',
		FromName: 'Test',
		Subject: 'News',
		FromEmail: 'from@example.org',
		ReplyTo: 'reply@example.org',
		ListIDs: ['list'],
	};
	for (const body of [
		{ ...draft, HtmlUrl: 'https://user@example.org/file' },
		{ ...draft, HtmlUrl: 'https://example.org', SegmentIDs: ['segment'] },
	]) {
		await expect(
			api.campaigns.create({ clientId: '1', body }),
		).rejects.toThrow();
	}
	await expect(
		api.subscribers.active({ listId: '1', pagesize: 9 }),
	).rejects.toThrow();
	expect(
		campaignmonitorEndpointSchemas['subscribers.add'].input.safeParse({
			listId: '1',
			body: { EmailAddress: 'test@example.com' },
		}).success,
	).toBe(false);
	expect(wire).not.toHaveBeenCalled();
});
it('keeps recipient query strings, private preview links and vendor error text out of results and errors', async () => {
	const api = createCorsair({ plugins: [campaignmonitor({ key: 'fixture' })] })
		.campaignmonitor.api;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json([
				{ CampaignID: '7', PreviewURL: 'private', ApiKey: 'private' },
			]),
		)
		.mockResolvedValueOnce(
			Response.json({ Message: 'sensitive' }, { status: 400 }),
		)
		.mockResolvedValueOnce(Response.json({ Code: 277, Message: 'private' }));
	expect(await api.campaigns.drafts({ clientId: '1' })).toEqual([
		{ CampaignID: '7' },
	]);
	const err: unknown = await api.subscribers
		.get({ listId: '1', email: 'private+tag@example.org' })
		.catch((e: unknown) => e);
	expect(String(err) + JSON.stringify(err)).not.toMatch(
		/private|sensitive|example/,
	);
	expect(String(wire.mock.calls[1]?.[0])).toContain(
		'private%2Btag%40example.org',
	);
	await expect(
		api.segments.addRules({
			segmentId: '1',
			body: { Rules: [{ RuleType: 'Name', Clause: 'NOT_PROVIDED' }] },
		}),
	).rejects.toThrow(/Invalid Campaign Monitor response/);
});

it.each([
	{ forced: false, connectUrl: 'https://hub.example.org/connect/scoped' },
	{ forced: true, connectUrl: 'https://hub.example.org/connect/scoped' },
	{ forced: false, connectUrl: null },
])(
	'preserves scoped reconnect information during OAuth refresh (forced=$forced)',
	async ({ forced, connectUrl }) => {
		const { db, cleanup } = createTestDatabase();
		try {
			const tenantId = 'north';
			const id = 'campaignmonitor';
			await createIntegrationAndAccount(db, id, tenantId);
			const plugin = campaignmonitor({ authType: 'oauth_2' });
			const app = createCorsair({
				plugins: [plugin],
				database: db,
				kek: Buffer.alloc(32, 2).toString('base64'),
				multiTenancy: true,
			});
			await app.keys.campaignmonitor.issue_new_dek();
			const { keys } = app.withTenant(tenantId).campaignmonitor;
			await keys.issue_new_dek();
			await keys.set_refresh_token('before');
			if (forced) await keys.set_access_token('first');
			const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
				Response.json(
					{
						errorType: 'reconnect_required',
						error: 'private provider detail',
						plugin: id,
						tenantId,
						connectUrl,
						reason: 'revoked',
					},
					{ status: 401 },
				),
			);
			const build = plugin.keyBuilder!;
			const ctx: Parameters<typeof build>[0] & {
				_refreshAuth?: () => Promise<string>;
			} = {
				authType: 'oauth_2',
				tenantId,
				keys,
				options: { authType: 'oauth_2' },
				hub: {
					apiUrl: 'https://hub.example.org',
					projectApiKey: 'fixture',
					signingSecret: 'fixture',
				},
			};
			const refresh = async () => {
				const initial = await build(ctx, 'endpoint');
				if (forced) {
					expect(initial).toBe('first');
					return ctx._refreshAuth!();
				}
				return initial;
			};
			const error = await refresh().catch((err: Error) => err);
			expect(error).toBeInstanceOf(ReconnectRequiredError);
			expect(error).toMatchObject({
				plugin: id,
				tenantId,
				connectUrl,
				reason: 'revoked',
				message: 'Reconnect required',
			});
			expect(String(error) + JSON.stringify(error)).not.toContain(
				'private provider detail',
			);
			expect(wire).toHaveBeenCalledTimes(1);
			expect(wire.mock.calls[0]?.[0]).toBe(
				'https://hub.example.org/oauth/refresh',
			);
		} finally {
			cleanup();
		}
	},
);
