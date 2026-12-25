import { EventEmitter } from 'node:events';
import https from 'node:https';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { request } from './client';
import { intervalsicu, intervalsicuEndpointSchemas as schemas } from './index';
import { smoke } from './smoke';

it('exchanges a code with the registered app using form credentials', async () => {
	let form = '';
	const transport = jest.spyOn(https, 'request').mockImplementation(((
		opts: https.RequestOptions,
		callback: (res: EventEmitter) => void,
	) => {
		const req = new EventEmitter();
		return Object.assign(req, {
			write: (value: string) => {
				form = value;
			},
			end: () => {
				expect(opts.hostname).toBe('intervals.icu');
				expect(opts.path).toBe('/api/oauth/token');
				const response = Object.assign(new EventEmitter(), { statusCode: 200 });
				callback(response);
				response.emit(
					'data',
					JSON.stringify({
						access_token: 'local-access',
						scope: 'ACTIVITY:READ',
					}),
				);
				response.emit('end');
			},
		});
	}) as typeof https.request);
	const conf = intervalsicu().oauthConfig!;
	expect(conf.authUrl).toBe('https://intervals.icu/oauth/authorize');
	expect(conf.scopes.join(' ')).toBe(
		'ACTIVITY:WRITE,WELLNESS:WRITE,CALENDAR:WRITE,CHATS:WRITE,LIBRARY:WRITE,SETTINGS:WRITE',
	);
	const tokens = await exchangeCodeForTokens(
		'code',
		'client',
		'secret',
		conf,
		'https://example.org/cb',
		'verifier',
	);
	expect(tokens.access_token).toBe('local-access');
	expect(Object.fromEntries(new URLSearchParams(form))).toMatchObject({
		client_id: 'client',
		client_secret: 'secret',
		code: 'code',
		code_verifier: 'verifier',
	});
	transport.mockRestore();
});
it('uses the stored token and removes only credential fields', async () => {
	const customer = {
		token: 'your verification code is 123456',
		secret: 'user data',
		authorization: null,
		webhook_url: 'https://example.com/reset-password/{{token}}?token=abc',
	};
	const row = { id: 'i42', name: 'Ride', custom: customer };
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...row,
			icu_api_key: 'secret',
			icu_friend_invite_token: 'invite',
		}),
	);
	expect(await smoke('stored')).toEqual(row);
	expect(
		new Headers(fetcher.mock.calls[0]![1]?.headers).get('Authorization'),
	).toBe('Bearer stored');
	const edited = schemas['athletes.update'].input.parse({ id: 0, body: row });
	expect(edited.body.custom).toEqual(customer);
	expect(
		schemas['chats.get'].output.parse({
			id: 3,
			sharedFolders: [{ id: 1, shareToken: 'private', custom: customer }],
		}),
	).toEqual({ id: 3, sharedFolders: [{ id: 1, custom: customer }] });
});
it('never falls back to personal credentials or retries revoked grants', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('private', { status: 401 }));
	await expect(smoke('stored')).rejects.toMatchObject({
		name: 'AuthMissingError',
		reason: 'revoked',
		authType: 'oauth_2',
		message: expect.stringContaining('Reconnect'),
	});
	expect(fetcher).toHaveBeenCalledTimes(1);
	await expect(
		createCorsair({
			plugins: [intervalsicu({ authType: 'managed' })],
		}).intervalsicu.api.athletes.list({}),
	).rejects.toThrow();
	await expect(
		request('bad\nvalue', { path: '/api/v1/athletes', method: 'GET' }, false),
	).rejects.toThrow('oauth_2');
});
it('keeps missing and empty lists distinct, guards path segments and retains Strava stubs', () => {
	expect(schemas['activities.list'].output.parse([])).toEqual([]);
	expect(schemas['activities.list'].output.safeParse({}).success).toBe(false);
	expect(schemas['activities.get'].output.parse({})).toEqual({});
	expect(schemas['activities.get'].input.safeParse({ id: '..' }).success).toBe(
		false,
	);
	expect(
		schemas['events.create'].input.safeParse({
			id: 0,
			upsertOnUid: true,
			body: { name: 'Run' },
		}).success,
	).toBe(false);
	expect(
		schemas['library.createFolder'].input.safeParse({
			id: 0,
			body: { visibility: 'PUBLIC' },
		}).success,
	).toBe(false);
});
it('honors Retry-After and warns about a lost response to a change', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('private', { status: 429, headers: { 'Retry-After': '2' } }),
		)
		.mockRejectedValueOnce(new Error('private'));
	await expect(
		request('stored', { path: '/api/v1/athletes', method: 'GET' }, false),
	).rejects.toMatchObject({ status: 429, retryAfter: 2000 });
	await expect(
		request(
			'stored',
			{
				path: '/api/v1/chats/send-message',
				method: 'POST',
				body: { content: 'hi' },
			},
			true,
		),
	).rejects.toThrow('Check the outcome before retrying');
	expect(fetcher).toHaveBeenCalledTimes(2);
});

it('can read an existing grant without local app credentials and retry a short throttle', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(Response.json({ id: 'i42' }));
	expect(await smoke('stored')).toEqual({ id: 'i42' });
	expect(fetcher).toHaveBeenCalledTimes(2);
});
it('uses export names and returns text for CSV', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('time,watts', {
			headers: {
				'content-type': 'application/octet-stream',
				'content-disposition': 'attachment; filename="ride.csv"',
			},
		}),
	);
	expect(
		await request(
			'stored',
			{
				method: 'GET',
				path: '/api/v1/activity/i42/streams.csv',
				download: true,
			},
			false,
		),
	).toMatchObject({
		text: 'time,watts',
		filename: 'ride.csv',
		contentType: 'text/csv',
	});
});
it.each(['managed', 'oauth_2'] as const)(
	'reads a saved %s token with no local application credentials',
	async (authType) => {
		const fetcher = jest.spyOn(globalThis, 'fetch');
		const ctx = {
			tenantId: 'north',
			authType,
			hasExplicitAccount: true,
			hub: {},
			keys: {
				get_access_token: async () => 'saved-access',
				get_refresh_token: async () => null,
				get_expires_at: async () => null,
				get_integration_credentials: async () => ({}),
			},
		};
		expect(
			await intervalsicu({ authType }).keyBuilder!(ctx as never, 'endpoint'),
		).toBe('saved-access');
		expect(fetcher).not.toHaveBeenCalled();
	},
);
