import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { twitch } from './index';

const originalFetch = global.fetch;

afterEach(() => {
	global.fetch = originalFetch;
});

function api() {
	return createCorsair({
		plugins: [twitch({ key: 'fixture-token', clientId: 'fixture-client' })],
	}).twitch.api;
}

const stream = {
	id: '123456789',
	user_id: '98765',
	user_login: 'sandysanderman',
	user_name: 'SandySanderman',
	game_id: '494131',
	game_name: 'Little Nightmares',
	type: 'live',
	title: 'hablamos y le damos a Little Nightmares 1',
	tags: ['Español'],
	viewer_count: 78365,
	started_at: '2021-03-10T15:04:21Z',
	language: 'es',
	thumbnail_url:
		'https://static-cdn.jtvnw.net/previews-ttv/live_user_auronplay-{width}x{height}.jpg',
	tag_ids: [],
	is_mature: false,
};

// Twitch API Reference, Get Streams. The second response represents the final page.
it('uses the cursor Twitch returns to fetch the next stream page', async () => {
	const cursor =
		'eyJiIjp7IkN1cnNvciI6ImV5SnpJam8zT0RNMk5TNDBORFF4TlRjMU1UY3hOU3dpWkNJNlptRnNjMlVzSW5RaU9uUnlkV1Y5In0sImEiOnsiQ3Vyc29yIjoiZXlKeklqb3hOVGs0TkM0MU56RXhNekExTVRZNU1ESXNJbVFpT21aaGJITmxMQ0owSWpwMGNuVmxmUT09In19';
	const urls: string[] = [];
	global.fetch = jest.fn(async (input, init) => {
		expect(init?.method).toBe('GET');
		urls.push(String(input));
		return urls.length === 1
			? Response.json({ data: [stream], pagination: { cursor } })
			: Response.json({ data: [], pagination: {} });
	});
	const streams = api().streams;
	const first = await streams.list({ first: 1 });
	expect(first.data).toEqual([stream]);
	expect(first.pagination?.cursor).toBe(cursor);
	await expect(
		streams.list({ first: 1, after: first.pagination?.cursor ?? '' }),
	).resolves.toEqual({ data: [], pagination: {} });
	expect(urls).toEqual([
		'https://api.twitch.tv/helix/streams?first=1',
		'https://api.twitch.tv/helix/streams?first=1&after=eyJiIjp7IkN1cnNvciI6ImV5SnpJam8zT0RNMk5TNDBORFF4TlRjMU1UY3hOU3dpWkNJNlptRnNjMlVzSW5RaU9uUnlkV1Y5In0sImEiOnsiQ3Vyc29yIjoiZXlKeklqb3hOVGs0TkM0MU56RXhNekExTVRZNU1ESXNJbVFpT21aaGJITmxMQ0owSWpwMGNuVmxmUT09In19',
	]);
});

it('preserves the Twitch authorization reason and maps the status', async () => {
	const errorBody = {
		error: 'Unauthorized',
		status: 401,
		message: 'Invalid OAuth token',
	};
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.twitch.tv/helix/streams');
		expect(init?.method).toBe('GET');
		return Response.json(errorBody, { status: 401 });
	});
	const error: unknown = await api()
		.streams.list({})
		.catch((cause: unknown) => cause);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 401,
		body: errorBody,
		message: 'Twitch 401: Invalid OAuth token',
	});
	expect(errorHandlers.AUTH_ERROR.match(error as ApiError)).toBe(true);
});

it('sends the documented Modify Channel Information query and body', async () => {
	const body = {
		game_id: '33214',
		title: 'there are helicopters in the game? REASON TO PLAY FORTNITE found',
		broadcaster_language: 'en',
		tags: ['LevelingUp'],
	};
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.twitch.tv/helix/channels?broadcaster_id=41245072',
		);
		expect(init?.method).toBe('PATCH');
		expect(JSON.parse(String(init?.body))).toEqual({
			game_id: '33214',
			title: 'there are helicopters in the game? REASON TO PLAY FORTNITE found',
			broadcaster_language: 'en',
			tags: ['LevelingUp'],
		});
		return new Response(null, { status: 204 });
	});
	await expect(
		api().channels.update({ broadcaster_id: '41245072', ...body }),
	).resolves.toEqual({ success: true });
});

it('deletes the video in the documented Delete Videos example', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.twitch.tv/helix/videos?id=9876');
		expect(init?.method).toBe('DELETE');
		expect(init?.body).toBeUndefined();
		return Response.json({ data: ['9876'] });
	});
	await expect(api().videos.deleteMany({ id: ['9876'] })).resolves.toEqual({
		data: ['9876'],
	});
});

it('exchanges app credentials once and sends the Bearer and Client-Id headers', async () => {
	const mock = jest.fn(
		async (input: Parameters<typeof fetch>[0], init?: RequestInit) => {
			if (String(input) === 'https://id.twitch.tv/oauth2/token') {
				expect(init?.method).toBe('POST');
				expect(String(init?.body)).toBe(
					'client_id=fixture-client&client_secret=fixture-secret&grant_type=client_credentials',
				);
				return Response.json({
					access_token: 'fixture-app-token',
					expires_in: 5011271,
					token_type: 'bearer',
				});
			}
			expect(String(input)).toBe('https://api.twitch.tv/helix/streams');
			expect(init?.method).toBe('GET');
			const headers = new Headers(init?.headers);
			expect(headers.get('authorization')).toBe('Bearer fixture-app-token');
			expect(headers.get('client-id')).toBe('fixture-client');
			return Response.json({ data: [], pagination: {} });
		},
	);
	global.fetch = mock;
	const plugin = twitch({
		clientId: 'fixture-client',
		clientSecret: 'fixture-secret',
	});
	const streams = createCorsair({ plugins: [plugin] }).twitch.api.streams;
	await streams.list({});
	await streams.list({});
	expect(mock).toHaveBeenCalledTimes(3);
	expect(twitch().oauthConfig?.scopes).toEqual(
		expect.arrayContaining([
			'channel:manage:broadcast',
			'channel:manage:polls',
			'channel:manage:videos',
			'user:write:chat',
		]),
	);
	expect(twitch({ scopes: ['user:write:chat'] }).oauthConfig?.scopes).toEqual([
		'user:write:chat',
	]);
});

it('reissues a rejected app token for reads without replaying writes', async () => {
	let exchanges = 0;
	const authorization: string[] = [];
	global.fetch = jest.fn(async (input, init) => {
		if (String(input) === 'https://id.twitch.tv/oauth2/token') {
			return Response.json({
				access_token: `fixture-app-${++exchanges}`,
				expires_in: 3600,
			});
		}
		const key = new Headers(init?.headers).get('authorization') ?? '';
		authorization.push(key);
		if (init?.method !== 'GET' || key === 'Bearer fixture-app-1') {
			return Response.json(
				{ message: 'Invalid access token' },
				{ status: 401 },
			);
		}
		return Response.json({ data: [], pagination: {} });
	});
	const connected = createCorsair({
		plugins: [
			twitch({ clientId: 'fixture-client', clientSecret: 'fixture-secret' }),
		],
	}).twitch.api;
	await expect(connected.streams.list({})).resolves.toEqual({
		data: [],
		pagination: {},
	});
	await expect(
		connected.channels.update({
			broadcaster_id: '141981764',
			title: 'Example title',
		}),
	).rejects.toMatchObject({ status: 401 });
	expect(authorization).toEqual([
		'Bearer fixture-app-1',
		'Bearer fixture-app-2',
		'Bearer fixture-app-2',
	]);
	expect(exchanges).toBe(2);
});
