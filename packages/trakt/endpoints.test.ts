// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { processManagedOAuthDelivery } from 'corsair/hub';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { request } from './client';
import { trakt, traktEndpointSchemas } from './index';

const plugin = trakt({ key: 'provided', accessToken: 'test-user' });
const api = createCorsair({ plugins: [plugin] }).trakt.api;
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: unknown }>;
};
type Operation = keyof typeof traktEndpointSchemas;
type Wire = {
	args: object;
	method: string;
	path: string;
	query: Record<string, string>;
	fixture: unknown;
	body?: object;
	risk: string;

	code: number;
	expect?: unknown;
	raw?: string;
};
const cases = require('./wire.json') as Record<Operation, Wire>;

// Keep the wire fixtures independent of the plugin route builder.
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function invoke(name: Operation, args: object): Promise<unknown> {
	const [group, action] = name.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
it('exercises every operation and example', () => {
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(traktEndpointSchemas).sort(),
	);
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(docs.apiExamples).sort(),
	);
});
for (const name of Object.keys(cases) as Operation[]) {
	const { method, path, query, fixture, args, body, risk, code, raw } =
		cases[name];
	it(name + ' matches the HTTP contract and approval level', async () => {
		const reply =
			code === 204
				? new Response(null, { status: code })
				: raw !== undefined
					? new Response(raw, { status: code })
					: Response.json(fixture, { status: code });
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(reply);
		expect(
			traktEndpointSchemas[name].input.safeParse(docs.apiExamples[name]?.args)
				.success,
		).toBe(true);
		expect(plugin.endpointMeta?.[name]?.riskLevel).toBe(risk);
		await expect(invoke(name, args)).resolves.toEqual({
			result: cases[name].expect ?? fixture,
		});
		expect(wire).toHaveBeenCalledTimes(1);
		const [target, init] = wire.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://api.trakt.tv/' + path);
		expect(Object.fromEntries(url.searchParams)).toEqual(query);
		expect(init?.method).toBe(method);
		expect(init?.redirect).toBe('manual');
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			body,
		);
		const headers = new Headers(init?.headers);
		expect(headers.get('trakt-api-key')).toBe('provided');
		expect(headers.get('trakt-api-version')).toBe('2');
		expect(headers.get('authorization')).toBe('Bearer test-user');
	});
	it(name + ' rejects a malformed response', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(null));
		await expect(invoke(name, args)).rejects.toThrow(/Invalid Trakt response/);
	});
}
it.each([401, 403, 429, 503])(
	'keeps HTTP %s and retry delay without logging private data or replaying',
	async (status) => {
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('private', {
				status,
				statusText: 'private',
				headers: { 'Retry-After': '7' },
			}),
		);
		const op = 'sync.removePlayback';
		const failure = await invoke(op, cases[op].args).catch(
			(error: unknown) => error,
		);
		expect(failure).toBeInstanceOf(ApiError);
		expect(failure).toMatchObject({ status, retryAfter: 7000 });
		expect(JSON.stringify(failure)).not.toMatch(/provided|private/);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
it('rejects malformed requests before sending', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		invoke('catalog.genres', { unrecognized: true }),
	).rejects.toThrow(/Invalid Trakt request/);
	expect(wire).not.toHaveBeenCalled();
});

it('keeps pagination totals and the no-episode and no-list responses', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json([], {
				headers: {
					'X-Pagination-Page': '2',
					'X-Pagination-Page-Count': '5',
					'X-Pagination-Item-Count': '50',
					'X-Pagination-Limit': '10',
				},
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.movies.trending({ page: 2, limit: 10 })).toEqual({
		page: 2,
		pageCount: 5,
		itemCount: 50,
		limit: 10,
		result: [],
	});
	expect(await api.shows.nextEpisode({ id: 1 })).toEqual({
		result: { status: 204 },
	});
	expect(await api.lists.get({ list_id: 'gone' })).toEqual({
		result: { status: 204 },
	});
});
it('does not return private contact fields or tokens from account settings', async () => {
	const user = { username: 'test', ids: { slug: 'test' }, private: false };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			user: { ...user, email: 'sensitive' },
			token: 'sensitive',
		}),
	);
	expect(await api.users.me({})).toEqual({ result: { user } });
});
it('refuses personal requests with only a client ID and isolates other tenants', async () => {
	const client = createCorsair({ plugins: [trakt({ key: 'local' })] });
	await expect(client.trakt.api.users.me({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	const scoped = createCorsair({ plugins: [plugin], multiTenancy: true });
	await expect(
		scoped.withTenant('someone').trakt.api.catalog.genres({ type: 'movies' }),
	).rejects.toBeInstanceOf(AuthMissingError);
});
it('uses a stored client ID and an option token independently', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'trakt');
		const app = createCorsair({
			plugins: [plugin],
			database: db,
			kek: Buffer.alloc(32, 5).toString('base64'),
		});
		await app.trakt.keys.issue_new_dek();
		await app.trakt.keys.set_api_key('stored-client');
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(cases['users.me'].fixture));
		await app.trakt.api.users.me({});
		const headers = new Headers(wire.mock.calls[0]![1]?.headers);
		expect(headers.get('trakt-api-key')).toBe('stored-client');
		expect(headers.get('authorization')).toBe('Bearer test-user');
	} finally {
		cleanup();
	}
});
it('refreshes once via auth.trakt.tv after 401 and persists the rotated token', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'trakt', 'north');
		const provider = trakt({ authType: 'oauth_2' });
		expect(provider.oauthConfig).toMatchObject({
			authUrl: 'https://auth.trakt.tv/oauth/authorize',
			pkce: true,
		});
		const app = createCorsair({
			plugins: [provider],
			database: db,
			kek: Buffer.alloc(32, 5).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.trakt.issue_new_dek();
		await app.keys.trakt.set_client_id('local');
		await app.keys.trakt.set_client_secret('test');
		await app.keys.trakt.set_redirect_url('https://corsair.dev/callback');
		const account = app.withTenant('north').trakt;
		await account.keys.issue_new_dek();
		await account.keys.set_access_token('first');
		await account.keys.set_refresh_token('previous');
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({}, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'second',
					refresh_token: 'rotated',
					expires_in: 86400,
				}),
			)
			.mockResolvedValueOnce(Response.json(cases['users.me'].fixture));
		await account.api.users.me({});
		expect(wire).toHaveBeenCalledTimes(3);
		expect(String(wire.mock.calls[1]![0])).toBe(
			'https://auth.trakt.tv/oauth/token',
		);
		expect(JSON.parse(String(wire.mock.calls[1]![1]?.body))).toMatchObject({
			grant_type: 'refresh_token',
			refresh_token: 'previous',
			client_id: 'local',
			redirect_uri: 'https://corsair.dev/callback',
		});
		expect(
			wire.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual(['Bearer first', null, 'Bearer second']);
		expect(await account.keys.get_refresh_token()).toBe('rotated');
	} finally {
		cleanup();
	}
});

it('reads the application ID delivered with a Hub OAuth account and keeps it after refresh', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'trakt', 'north');
		const provider = trakt({ authType: 'oauth_2', key: 'for-default-only' });
		const app = createCorsair({
			plugins: [provider],
			database: db,
			kek: Buffer.alloc(32, 6).toString('base64'),
			multiTenancy: true,
			hub: {
				projectApiKey: 'test-project',
				signingSecret: 'test-signature',
				apiUrl: 'https://hub.example.test',
			},
		});
		await app.keys.trakt.issue_new_dek();
		const account = app.withTenant('north').trakt;
		await account.keys.issue_new_dek();
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (url) => {
				const target = new URL(String(url));
				if (target.origin === 'https://hub.example.test') {
					if (target.pathname.endsWith('/oauth/refresh'))
						return Response.json({
							access_token: 'new-session',
							refresh_token: 'rotated',
							expires_in: 3600,
						});
					return Response.json({ ok: true });
				}
				if (target.origin === 'https://api.trakt.tv')
					return Response.json(cases['users.me'].fixture);
				throw new Error('Unexpected origin');
			});
		await processManagedOAuthDelivery(app, {
			plugin: 'trakt',
			tenantId: 'north',
			authType: 'oauth_2',
			accessToken: 'delivered',
			refreshToken: 'old',
			expiresIn: 3600,
			providerData: { app_id: 'client-for-north' },
		});
		expect(await account.keys.get_app_id()).toBe('client-for-north');
		await account.api.users.me({});
		await account.keys.set_expires_at('1');
		await account.api.users.me({});
		const calls = wire.mock.calls.filter(
			([url]) => String(url) === 'https://api.trakt.tv/users/settings',
		);
		expect(
			calls.map(([, init]) => new Headers(init?.headers).get('trakt-api-key')),
		).toEqual(['client-for-north', 'client-for-north']);
		expect(
			calls.map(([, init]) => new Headers(init?.headers).get('authorization')),
		).toEqual(['Bearer delivered', 'Bearer new-session']);
		expect(await account.keys.get_refresh_token()).toBe('rotated');
		await account.keys.set_app_id(null);
		await expect(account.api.users.me({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	} finally {
		cleanup();
	}
});

describe('sign-in through Hub', () => {
	const setup = async () => {
		const { db, cleanup } = createTestDatabase();
		await createIntegrationAndAccount(db, 'trakt', 'north');
		const app = createCorsair({
			plugins: [
				trakt({ authType: 'managed', key: 'inline', accessToken: 'inline' }),
			],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			multiTenancy: true,
			hub: {
				projectApiKey: 'test-project',
				signingSecret: 'test-signature',
				apiUrl: 'https://hub.example.test',
			},
		});
		await app.keys.trakt.issue_new_dek();
		const account = app.withTenant('north').trakt;
		await account.keys.issue_new_dek();
		const replies: Response[] = [];
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (url) => {
				const target = new URL(String(url));
				if (target.origin === 'https://hub.example.test')
					return target.pathname.endsWith('/oauth/refresh')
						? Response.json({
								access_token: 'renewed',
								refresh_token: 'rotated',
								expires_in: 604800,
							})
						: Response.json({ ok: true });
				const next = replies.shift();
				if (target.origin !== 'https://api.trakt.tv' || !next)
					throw new Error('Unexpected request');
				return next;
			});
		const deliver = (providerData: Record<string, string>) =>
			processManagedOAuthDelivery(app, {
				plugin: 'trakt',
				tenantId: 'north',
				authType: 'managed',
				accessToken: 'delivered',
				refreshToken: 'first',
				expiresIn: 604800,
				providerData,
			});
		const sent = () =>
			wire.mock.calls
				.filter(([url]) => String(url).startsWith('https://api.trakt.tv/'))
				.map(([, init]) => {
					const headers = new Headers(init?.headers);
					return [headers.get('trakt-api-key'), headers.get('authorization')];
				});
		return {
			account,
			replies,
			deliver,
			sent,
			// Status reports to Hub run in the background. Let them land before the mock goes.
			cleanup: async () => {
				await new Promise((resolve) => setTimeout(resolve, 50));
				cleanup();
			},
		};
	};

	it("sends Corsair's app ID with the person's token and keeps both after a 401", async () => {
		const { account, replies, deliver, sent, cleanup } = await setup();
		try {
			await deliver({ app_id: 'corsair-app' });
			replies.push(
				Response.json({}, { status: 401 }),
				Response.json(cases['users.me'].fixture),
			);
			await account.api.users.me({});
			expect(sent()).toEqual([
				['corsair-app', 'Bearer delivered'],
				['corsair-app', 'Bearer renewed'],
			]);
			expect(await account.keys.get_refresh_token()).toBe('rotated');
		} finally {
			await cleanup();
		}
	});

	it('asks for a sign-in instead of using the key from the options', async () => {
		const { account, deliver, sent, cleanup } = await setup();
		try {
			await expect(account.api.users.me({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			// A token without its app ID can't call Trakt.
			await deliver({});
			await expect(account.api.users.me({})).rejects.toThrow(
				'auth-missing:trakt:managed',
			);
			const bare = createCorsair({
				plugins: [trakt({ authType: 'managed', key: 'inline' })],
			});
			await expect(
				bare.trakt.api.catalog.genres({ type: 'movies' }),
			).rejects.toThrow('auth-missing:trakt:managed');
			expect(sent()).toEqual([]);
		} finally {
			await cleanup();
		}
	});
});

it('reports malformed credential overrides without echoing their contents', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const error = await request('private-token-value', {
		path: 'users/settings',
	}).catch((err: unknown) => err);
	expect(error).toBeInstanceOf(AuthMissingError);
	expect(String(error)).not.toContain('private-token-value');
	expect(wire).not.toHaveBeenCalled();
});

it('preserves complete media metadata when updating a collection item', async () => {
	const item = {
		ids: { trakt: 1 },
		collected_at: 'released',
		media_type: 'bluray',
		resolution: 'uhd_4k',
		hdr: 'dolby_vision',
		audio: 'dolby_atmos',
		audio_channels: '7.1',
		'3d': false,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(cases['sync.addCollection'].fixture, { status: 201 }),
		);
	await api.sync.addCollection({ data: { movies: [item] } });
	expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual({
		movies: [item],
	});
	for (const invalid of [
		{ hdr: 'none' },
		{ audio_channels: 7.1 },
		{ '3d': 'false' },
	]) {
		expect(
			traktEndpointSchemas['sync.addCollection'].input.safeParse({
				data: { movies: [{ ...item, ...invalid }] },
			}).success,
		).toBe(false);
	}
});

it('requests collection metadata for movies and individual episodes', async () => {
	const metadata = {
		media_type: 'bluray',
		audio_channels: '7.1',
		hdr: null,
		'3d': false,
	};
	const title = { ids: { trakt: 1 }, title: 'Example', year: 2010 };
	const movies = [{ movie: title, metadata }];
	const shows = [
		{
			show: title,
			seasons: [{ number: 1, episodes: [{ number: 2, metadata }] }],
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(movies))
		.mockResolvedValueOnce(Response.json(shows));
	expect(
		(await api.sync.collection({ type: 'movies', extended: 'metadata' }))
			.result,
	).toEqual(movies);
	expect(
		(await api.sync.collection({ type: 'shows', extended: 'full,metadata' }))
			.result,
	).toEqual(shows);
	expect(
		wire.mock.calls.map(([url]) =>
			new URL(String(url)).searchParams.get('extended'),
		),
	).toEqual(['metadata', 'full,metadata']);
});
