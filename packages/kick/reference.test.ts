import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { kick } from './index';

function connect() {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected Kick request'));
	return {
		fetchMock,
		api: createCorsair({ plugins: [kick({ key: 'mock-kick-channel-token' })] })
			.kick.api,
	};
}

afterEach(() => jest.restoreAllMocks());

it('sends and follows the documented category cursor', async () => {
	const { api, fetchMock } = connect();
	const category = { id: 1, name: 'Just Chatting', tags: ['IRL'] };
	const first = {
		data: [category],
		pagination: { next_cursor: 'Y2F0ZWdvcnk=' },
	};
	const last = { data: [], pagination: {} };
	fetchMock
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const page = await api.categories.list({ limit: 1 });
	expect(page).toEqual(first);
	await expect(
		api.categories.list({
			cursor: page.pagination?.next_cursor ?? '',
			limit: 1,
		}),
	).resolves.toEqual(last);
	expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
		'https://api.kick.com/public/v2/categories?limit=1',
		'https://api.kick.com/public/v2/categories?cursor=Y2F0ZWdvcnk%3D&limit=1',
	]);
});

it('posts a channel chat message with the literal Kick request body', async () => {
	const { api, fetchMock } = connect();
	const message_id = '01JBPWBS1CM7DQ1F1T4G6T37SF';
	fetchMock.mockResolvedValueOnce(
		Response.json({ data: { is_sent: true, message_id }, message: 'OK' }),
	);
	await api.chat.send({
		content: 'Hello from the channel!',
		type: 'user',
		broadcaster_user_id: 114,
	});
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://api.kick.com/public/v1/chat');
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer mock-kick-channel-token',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		content: 'Hello from the channel!',
		type: 'user',
		broadcaster_user_id: 114,
	});
});

it('deletes a channel chat message through the documented URL', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await api.chat.delete({ message_id: '01JBPWBS1CM7DQ1F1T4G6T37SF' });
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://api.kick.com/public/v1/chat/01JBPWBS1CM7DQ1F1T4G6T37SF',
	);
	expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('DELETE');
	expect(fetchMock.mock.calls[0]?.[1]?.body).toBeUndefined();
});

it('preserves Kick’s unauthorized message and status', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json({ message: 'Unauthorized' }, { status: 401 }),
	);
	const error = await api.categories
		.list({})
		.catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 401,
		message: 'Kick 401: Unauthorized',
	});
});

it('exchanges app credentials with Kick before calling the public API', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected Kick request'));
	fetchMock.mockResolvedValueOnce(
		Response.json({ access_token: 'mock-kick-app-token', expires_in: 7200 }),
	);
	fetchMock.mockResolvedValueOnce(Response.json({ data: [] }));
	const client = createCorsair({
		plugins: [
			kick({
				authType: 'api_key',
				clientId: 'kick-client',
				clientSecret: 'mock-kick-secret',
			}),
		],
	});
	await client.kick.api.categories.list({ limit: 1 });
	const [tokenUrl, tokenRequest] = fetchMock.mock.calls[0] ?? [];
	expect(tokenUrl).toBe('https://id.kick.com/oauth/token');
	expect(tokenRequest?.method).toBe('POST');
	expect(String(tokenRequest?.body)).toBe(
		'grant_type=client_credentials&client_id=kick-client&client_secret=mock-kick-secret',
	);
	expect(
		new Headers(fetchMock.mock.calls[1]?.[1]?.headers).get('Authorization'),
	).toBe('Bearer mock-kick-app-token');
});

it('rejects ambiguous filters, empty selectors, and duplicate redemption IDs before sending requests', async () => {
	const { api, fetchMock } = connect();
	await expect(
		api.channels.list({ broadcaster_user_id: [114], slug: ['trainwreckstv'] }),
	).rejects.toThrow(/IDs or slugs/);
	await expect(api.users.list({ id: [] })).rejects.toThrow(/id/);
	await expect(api.users.livestreams.list({ user_id: [] })).rejects.toThrow(
		/user_id/,
	);
	await expect(api.subscriptions.deleteMany({ id: [] })).rejects.toThrow(/id/);
	await expect(
		api.rewards.redemptions.list({
			id: ['01JBPWBS1CM7DQ1F1T4G6T37SF'],
			status: 'accepted',
		}),
	).rejects.toThrow(/cannot be combined/);
	const redemption = '01JBPWBS1CM7DQ1F1T4G6T37SF';
	await expect(
		api.rewards.redemptions.acceptMany({ ids: [redemption, redemption] }),
	).rejects.toThrow(/must be unique/);
	await expect(
		api.ads.startBreak({ id: redemption, break_duration_seconds: 30 }),
	).rejects.toThrow(/id/);
	expect(fetchMock).not.toHaveBeenCalled();
});

it('exchanges a fresh token after the app secret rotates', async () => {
	const { getKickAppToken } = await import('./auth');
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: 'before-rotation', expires_in: 7200 }),
		)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'after-rotation', expires_in: 7200 }),
		);
	await expect(
		getKickAppToken('rotating-team', 'rotating-app', 'old-mock-secret'),
	).resolves.toBe('before-rotation');
	await expect(
		getKickAppToken('rotating-team', 'rotating-app', 'new-mock-secret'),
	).resolves.toBe('after-rotation');
	await expect(
		getKickAppToken('rotating-team', 'rotating-app', 'new-mock-secret'),
	).resolves.toBe('after-rotation');
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('caches tokens per tenant when stored app credentials change', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected Kick token exchange'));
	for (const token of ['east-token', 'west-token', 'east-rotated-token']) {
		fetchMock.mockResolvedValueOnce(
			Response.json({ access_token: token, expires_in: 7200 }),
		);
	}
	const plugin = kick({ authType: 'api_key' });
	const tokenFor = (tenantId: string, secret: string) =>
		plugin.keyBuilder?.(
			{
				authType: 'api_key',
				tenantId,
				options: plugin.options,
				keys: {
					get_kick_client_id: async () => 'mock-streaming-app',
					get_api_key: async () => secret,
				},
			} as Parameters<NonNullable<typeof plugin.keyBuilder>>[0],
			'endpoint',
		);
	await expect(tokenFor('east', 'mock-east-secret')).resolves.toBe(
		'east-token',
	);
	await expect(tokenFor('west', 'mock-west-secret')).resolves.toBe(
		'west-token',
	);
	await expect(tokenFor('east', 'mock-east-secret')).resolves.toBe(
		'east-token',
	);
	await expect(tokenFor('east', 'mock-west-secret')).resolves.toBe(
		'east-rotated-token',
	);
	await expect(tokenFor('west', 'mock-west-secret')).resolves.toBe(
		'west-token',
	);
	await expect(tokenFor('east', 'mock-west-secret')).resolves.toBe(
		'east-rotated-token',
	);
	expect(fetchMock).toHaveBeenCalledTimes(3);
});
