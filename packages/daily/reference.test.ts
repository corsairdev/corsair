import { ApiError } from 'corsair/http';
import { createDailyOperation, getDailyInputSchema } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { DailyContext } from './index';

const documented = {
	rooms: {
		total_count: 2,
		data: [
			{
				id: '5e3cf703-5547-47d6-a371-37b1f0b4427f',
				name: 'w2pp2cf4kltgFACPKXmX',
				api_created: false,
				privacy: 'public',
				url: 'https://api-demo.daily.co/w2pp2cf4kltgFACPKXmX',
				created_at: '2019-01-26T09:01:22.000Z',
				config: {
					start_video_off: true,
				},
			},
			{
				id: 'd61cd7b2-a273-42b4-89bd-be763fd562c1',
				name: 'hello',
				api_created: false,
				privacy: 'public',
				url: 'https://your-domain.daily.co/hello',
				created_at: '2019-01-25T23:49:42.000Z',
				config: {},
			},
		],
	},
	created: {
		id: 'd61cd7b2-a273-42b4-89bd-be763fd562c1',
		name: 'w2pp2cf4kltgFACPKXmX',
		api_created: true,
		privacy: 'public',
		url: 'https://api-demo.daily.co/w2pp2cf4kltgFACPKXmX',
		created_at: '2019-01-26T09:01:22.000Z',
		config: {
			start_video_off: true,
		},
	},
	deleted: {
		deleted: true,
		name: 'my-room',
	},
};

const context = {
	key: 'fixture-api-key',
	options: { key: 'unused-key' },
	$getAccountId: async () => 'fixture',
} as DailyContext;
function reply(status: number, body: unknown) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}
function expectCall(
	fetch: jest.SpyInstance,
	index: number,
	method: string,
	url: string,
	body?: unknown,
) {
	const call = fetch.mock.calls[index];
	expect(String(call?.[0])).toBe(url);
	expect(call?.[1]?.method).toBe(method);
	expect(new Headers(call?.[1]?.headers).get('authorization')).toBe(
		'Bearer fixture-api-key',
	);
	if (body === undefined) expect(call?.[1]?.body).toBeUndefined();
	else expect(JSON.parse(String(call?.[1]?.body))).toEqual(body);
}
afterEach(() => jest.restoreAllMocks());

it('follows the last room ID as the Daily starting_after cursor', async () => {
	const room = documented.rooms.data[0];
	const first = { total_count: 2, data: [room] };
	const last = { total_count: 2, data: [documented.rooms.data[1]] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, first))
		.mockResolvedValueOnce(reply(200, last));
	const list = createDailyOperation('rooms.list');
	const page = await list(context, { limit: 1 });
	expect(page).toEqual(first);
	if (!page.data?.[0]?.id) throw new Error('Expected room ID');
	await expect(
		list(context, { limit: 1, starting_after: page.data[0].id }),
	).resolves.toEqual(last);
	expectCall(fetch, 0, 'GET', 'https://api.daily.co/v1/rooms?limit=1');
	expectCall(
		fetch,
		1,
		'GET',
		'https://api.daily.co/v1/rooms?limit=1&starting_after=5e3cf703-5547-47d6-a371-37b1f0b4427f',
	);
});

it('authenticates a documented room list with the bound domain key', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, documented.rooms));
	await expect(
		createDailyOperation('rooms.list')(context, {}),
	).resolves.toEqual(documented.rooms);
	expectCall(fetch, 0, 'GET', 'https://api.daily.co/v1/rooms');
});

it('maps the Daily error envelope and preserves its info', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply(400, {
			error: 'invalid-request-error',
			info: 'room name is already in use',
		}),
	);
	const error = await createDailyOperation('rooms.create')(context, {
		name: 'my-room',
	}).catch((err: unknown) => err);
	expect(error).toBeInstanceOf(ApiError);
	if (!(error instanceof ApiError)) throw error;
	expect(error).toMatchObject({
		status: 400,
		message: 'Daily 400: room name is already in use',
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(error)).toBe(true);
	expectCall(fetch, 0, 'POST', 'https://api.daily.co/v1/rooms', {
		name: 'my-room',
	});
});

it('sends a room creation payload and preserves its returned configuration', async () => {
	const body = { name: 'w2pp2cf4kltgFACPKXmX', privacy: 'public' as const };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, documented.created));
	await expect(
		createDailyOperation('rooms.create')(context, body),
	).resolves.toEqual(documented.created);
	expectCall(fetch, 0, 'POST', 'https://api.daily.co/v1/rooms', body);
});

it('uses the documented room delete route and acknowledgement', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, documented.deleted));
	await expect(
		createDailyOperation('rooms.delete')(context, { room_name: 'my-room' }),
	).resolves.toEqual({ deleted: true, name: 'my-room' });
	expectCall(fetch, 0, 'DELETE', 'https://api.daily.co/v1/rooms/my-room');
});

it('keeps a safe status reason when a gateway returns HTML', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('<html>upstream</html>', { status: 502 }),
		);
	await expect(
		createDailyOperation('rooms.list')(context, {}),
	).rejects.toMatchObject({ status: 502, message: 'Daily 502: Bad Gateway' });
});

it('redacts a quoted email address in the provider error body and message', async () => {
	const detail = 'No access for "alice smith"@northwind.test';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(reply(403, { detail }));
	await expect(
		createDailyOperation('rooms.get')(context, { room_name: 'northwind' }),
	).rejects.toMatchObject({
		message: 'Daily 403: No access for [REDACTED]',
		body: { detail: 'No access for [REDACTED]' },
	});
});

it('rejects a plain text gateway page on a JSON route', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('upstream unavailable'));
	await expect(
		createDailyOperation('sessions.getData')(context, { room_name: 'hello' }),
	).rejects.toThrow(/not JSON/);
});

it('requires a nonempty session filter before listing logs', () => {
	const schema = getDailyInputSchema('logs.list');
	expect(schema.safeParse({ userSessionId: '' }).success).toBe(false);
	expect(
		schema.safeParse({ mtgSessionId: 'f2aa1ade-ff80-464c-b46e-50ffa577d48d' })
			.success,
	).toBe(true);
});

it.each(['rooms.create', 'rooms.update'])(
	'validates full-stream HLS variants in %s',
	(id) => {
		const schema = getDailyInputSchema(id);
		const base = id === 'rooms.update' ? { room_name: 'northwind' } : {};
		const valid = (variant: Record<string, number | boolean>) =>
			schema.safeParse({
				...base,
				properties: {
					streaming_endpoints: [
						{ type: 'hls', hls_config: { variants: [variant] } },
					],
				},
			}).success;
		expect(valid({ width: 31 })).toBe(false);
		expect(valid({ height: 1921 })).toBe(false);
		expect(valid({ bitrate: 99 })).toBe(false);
		expect(valid({ fps: 31 })).toBe(false);
		expect(valid({ fps: 31, iframe_only: true })).toBe(true);
		expect(valid({ width: 32, height: 32, bitrate: 100, fps: 30 })).toBe(true);
	},
);
