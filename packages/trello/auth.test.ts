import { createHmac } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeTrelloRequest } from './client';
import { Cards, Checklists, Labels, Lists } from './endpoints';
import { create } from './endpoints/webhooks';
import type {
	TrelloContext,
	TrelloKeyBuilderContext,
	TrelloPluginOptions,
} from './index';
import { TrelloWebhookRegistrationError, trello } from './index';
import { verifyTrelloWebhookSignature } from './webhooks/types';

const callbackURL = 'https://example.com/events';
const subscription = { callbackURL, idModel: 'board' };

function context(
	authType: TrelloKeyBuilderContext['authType'],
	overrides = {},
) {
	const keys = {
		get_access_token: async () => 'access',
		get_expires_at: async () => String(Math.floor(Date.now() / 1000) + 3600),
		get_refresh_token: async () => 'refresh',
		get_integration_credentials: async () => ({
			client_id: 'app',
			client_secret: 'fixture',
		}),
		get_api_key: async () => 'app-key',
		get_trello_token: async () => 'member-token',
		get_webhook_signature: async () => null,
		set_access_token: jest.fn(),
		set_refresh_token: jest.fn(),
		set_expires_at: jest.fn(),
		...overrides,
	};
	// The mock only implements the key methods under test. The full context
	// requires a different database-backed key manager for each auth type.
	const ctx = {
		authType,
		keys,
		tenantId: 'default',
		hub: {},
	} as unknown as TrelloKeyBuilderContext;
	return { ctx, keys };
}

const fetchMock = jest.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>();
const originalFetch = global.fetch;
beforeEach(() => {
	global.fetch = fetchMock;
	fetchMock
		.mockReset()
		.mockImplementation(async () =>
			Response.json({ ...subscription, id: 'wh', active: true }),
		);
});
afterEach(() => {
	global.fetch = originalFetch;
});

function sent() {
	const [url, init] = fetchMock.mock.calls[0]!;
	return {
		url: new URL(String(url)),
		headers: new Headers(init?.headers),
		init,
	};
}

test('Trello requests consent and S256 PKCE without a Jira audience', () => {
	expect(trello().oauthConfig).toEqual({
		providerName: 'Trello',
		authUrl: 'https://auth.atlassian.com/authorize',
		tokenUrl: 'https://auth.atlassian.com/oauth/token',
		scopes: [
			'read:board:trello',
			'write:board:trello',
			'read:organization:trello',
			'read:member:trello',
			'offline_access',
		],
		pkce: true,
		requiresRegisteredRedirect: true,
		authParams: { prompt: 'consent' },
	});
});

test.each(['oauth_2', 'managed'] as const)(
	'%s uses a bearer header for reads and webhook creation',
	async (authType) => {
		const { ctx } = context(authType);
		const key = await trello<TrelloPluginOptions>({
			authType,
			trelloApiKey: 'unused',
		}).keyBuilder!(ctx, 'endpoint');
		await makeTrelloRequest('members/me', key, { query: { fields: 'id' } });
		expect(sent().url.href).toBe(
			'https://api.trello.com/1/members/me?fields=id',
		);
		expect(sent().headers.get('Authorization')).toBe('Bearer access');
		fetchMock.mockClear();
		await create(endpointContext(key), subscription);
		expect(sent().url.href).toBe('https://api.trello.com/1/webhooks');
		expect(sent().init?.method).toBe('POST');
		expect(JSON.parse(String(sent().init?.body))).toEqual(subscription);
		expect(sent().headers.get('Authorization')).toBe('Bearer access');
	},
);

test.each(['lost', 'malformed'])(
	'a %s webhook response leaves registration uncertain without replaying the POST',
	async (response) => {
		if (response === 'lost') {
			fetchMock.mockRejectedValueOnce(new TypeError('connection reset'));
		} else {
			fetchMock.mockResolvedValueOnce(Response.json({}));
		}
		await expect(
			create(endpointContext(), subscription),
		).rejects.toBeInstanceOf(TrelloWebhookRegistrationError);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	},
);

function endpointContext(key = 'resolved') {
	return {
		key,
		db: {},
		$getAccountId: async () => 'account',
	} as TrelloContext;
}

function expectUpdate(path: string, body: object) {
	const { url, headers, init } = sent();
	expect(url.href).toBe(`https://api.trello.com/1/${path}`);
	expect(headers.get('Authorization')).toBe('Bearer resolved');
	expect(init?.method).toBe('PUT');
	expect(JSON.parse(String(init?.body))).toEqual(body);
}

test('cards.move sends the destination list with the resolved credential', async () => {
	await Cards.move(endpointContext(), { cardId: 'card', idList: 'next' });
	expectUpdate('cards/card', { idList: 'next' });
});

test('labels.update sends the new color with the resolved credential', async () => {
	await Labels.update(endpointContext(), { labelId: 'label', color: 'blue' });
	expectUpdate('labels/label', { color: 'blue' });
});

test('lists.update sends the new name with the resolved credential', async () => {
	await Lists.update(endpointContext(), { listId: 'list', name: 'Done' });
	expectUpdate('lists/list', { name: 'Done' });
});

test('checklists.delete uses the resolved credential and propagates refusal', async () => {
	fetchMock.mockResolvedValueOnce(Response.json({}, { status: 403 }));
	await expect(
		Checklists.del(endpointContext(), { checklistId: 'checklist' }),
	).rejects.toMatchObject({
		name: 'ApiError',
		status: 403,
	});
	expect(sent().url.href).toBe('https://api.trello.com/1/checklists/checklist');
	expect(sent().init?.method).toBe('DELETE');
	expect(sent().headers.get('Authorization')).toBe('Bearer resolved');
});

test('expired OAuth tokens refresh once with JSON and cache the new refresh token', async () => {
	const { ctx, keys } = context('oauth_2', { get_expires_at: async () => '1' });
	fetchMock.mockResolvedValueOnce(
		Response.json({
			access_token: 'next',
			refresh_token: 'rotated',
			expires_in: 3600,
		}),
	);
	const plugin = trello<TrelloPluginOptions>({ authType: 'oauth_2' });
	await expect(
		Promise.all([
			plugin.keyBuilder!(ctx, 'endpoint'),
			plugin.keyBuilder!(ctx, 'endpoint'),
		]),
	).resolves.toEqual(['next', 'next']);
	expect(fetchMock).toHaveBeenCalledTimes(1);
	expect(sent().url.href).toBe('https://auth.atlassian.com/oauth/token');
	expect(sent().headers.get('Content-Type')).toBe('application/json');
	expect(JSON.parse(String(sent().init?.body))).toEqual({
		grant_type: 'refresh_token',
		client_id: 'app',
		client_secret: 'fixture',
		refresh_token: 'refresh',
	});
	expect(keys.set_refresh_token).toHaveBeenCalledWith('rotated');
	expect(keys.set_access_token).toHaveBeenCalledWith('next');
});

test('API key accounts send both stored credentials and use the nested webhook route', async () => {
	const key = await trello().keyBuilder!(context('api_key').ctx, 'endpoint');
	await makeTrelloRequest('boards', key);
	expect(sent().url.searchParams.get('key')).toBe('app-key');
	expect(sent().url.searchParams.get('token')).toBe('member-token');
	expect(sent().headers.has('Authorization')).toBe(false);
	fetchMock.mockClear();
	await create(endpointContext(key), subscription);
	expect(sent().url.pathname).toBe('/1/tokens/member-token/webhooks');
	expect(sent().url.searchParams.get('key')).toBe('app-key');
});

test('legacy options still pair the app key with a direct or stored member token', async () => {
	for (const key of ['direct', undefined]) {
		const credential = await trello<TrelloPluginOptions>({
			key,
			trelloApiKey: 'legacy',
		}).keyBuilder!(
			context('api_key', {
				get_api_key: async () => 'stored',
				get_trello_token: async () => null,
			}).ctx,
			'endpoint',
		);
		fetchMock.mockClear();
		await makeTrelloRequest('boards', credential);
		expect(sent().url.searchParams.get('key')).toBe('legacy');
		expect(sent().url.searchParams.get('token')).toBe(key ?? 'stored');
	}
});

const legacyPlugin = trello<TrelloPluginOptions>({
	key: 'direct',
	trelloApiKey: 'legacy',
});

test.each(['default', 'acme'])(
	'direct credentials work for %s with or without a database unless an account is selected',
	async (tenantId) => {
		// Core omits authType and keys when no database is configured.
		const direct = {
			tenantId,
			hasExplicitAccount: false,
		} as TrelloKeyBuilderContext;
		const stored = {
			...context('api_key').ctx,
			tenantId,
			hasExplicitAccount: false,
		};
		expect(await legacyPlugin.keyBuilder!(direct, 'endpoint')).toBe(
			'legacy|direct',
		);
		expect(await legacyPlugin.keyBuilder!(stored, 'endpoint')).toBe(
			'legacy|direct',
		);
		expect(
			await legacyPlugin.keyBuilder!(
				{ ...stored, hasExplicitAccount: true },
				'endpoint',
			),
		).toBe('app-key|member-token');
	},
);

test.each(['oauth_2', 'managed'] as const)(
	'direct credentials never override a tenant’s %s account',
	async (authType) => {
		for (const tenantId of ['default', 'acme']) {
			const ctx = {
				...context(authType).ctx,
				tenantId,
				hasExplicitAccount: false,
			};
			expect(await legacyPlugin.keyBuilder!(ctx, 'endpoint')).toBe('access');
		}
	},
);

test('fails before sending an incomplete API key pair', async () => {
	await expect(
		trello().keyBuilder!(
			context('api_key', { get_trello_token: async () => null }).ctx,
			'endpoint',
		),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(fetchMock).not.toHaveBeenCalled();
});

test('verifies the raw delivery with the OAuth client secret', async () => {
	const secret = await trello<TrelloPluginOptions>({ authType: 'oauth_2' })
		.keyBuilder!(context('oauth_2').ctx, 'webhook');
	const rawBody = JSON.stringify({ webhook: subscription }, null, 2);
	const signature = createHmac('sha1', 'fixture')
		.update(rawBody + callbackURL)
		.digest('base64');
	const request = {
		rawBody,
		payload: {},
		headers: { 'x-trello-webhook': signature },
	};
	expect(verifyTrelloWebhookSignature(request, secret).valid).toBe(true);
	expect(
		verifyTrelloWebhookSignature({ ...request, rawBody: rawBody + ' ' }, secret)
			.valid,
	).toBe(false);
});

test('keeps core HTTP errors for OAuth and removes the member token from legacy webhook errors', async () => {
	fetchMock.mockImplementation(async () => Response.json({}, { status: 401 }));
	await expect(makeTrelloRequest('boards', 'access')).rejects.toMatchObject({
		name: 'ApiError',
		status: 401,
		url: 'https://api.trello.com/1/boards',
	});
	const key = await trello().keyBuilder!(context('api_key').ctx, 'endpoint');
	const failure = await create(endpointContext(key), subscription).catch(
		// Promise rejections can be arbitrary values. Check the type below.
		(error: unknown) => error,
	);
	expect(failure).toBeInstanceOf(ApiError);
	expect(failure).toMatchObject({ status: 401 });
	expect(JSON.stringify(failure)).not.toContain('member-token');
});
