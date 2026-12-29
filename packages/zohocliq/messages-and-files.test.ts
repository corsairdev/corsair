import {
	zohocliqEndpointsNested as api,
	zohocliqEndpointMeta,
} from './endpoints/catalog';
import { toEpochMillis } from './endpoints/operations';
import type { ZohoCliqContext } from './index';

const ctx = {
	key: 'mock-token',
	$getAccountId: async () => 'mock',
	options: {},
	keys: {},
	db: {},
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as ZohoCliqContext;

afterEach(() => jest.restoreAllMocks());

const START = Date.UTC(2026, 11, 15); // 2026-12-15T00:00:00Z
const END = Date.UTC(2026, 11, 15, 23, 59, 59, 999);

function sentQuery(fetch: jest.SpyInstance, call = 0): URLSearchParams {
	return new URL(String(fetch.mock.calls[call]?.[0])).searchParams;
}

// https://www.zoho.com/cliq/help/restapi/v3/messages/#search-messages
describe('messages.list', () => {
	const page = {
		messages: [
			{
				message_id: '1797310800000',
				time: '2026-12-15T05:00:00.000Z',
				sender: '7116220000',
				chat_id: 'CT_5337332635256352134_581315020',
				chat_title: 'Site progress',
				type: 'file',
				content: {
					file_name: 'IMG_2041.jpg',
					file_type: 'image/jpeg',
					file_size: 3_145_728,
				},
			},
		],
		// What Zoho sends: the cursor as a string, though its spec says int64.
		next_token: '1797310799999',
	};

	it('reads a page whose next_token is a string and sends it back as returned', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(page))
			.mockResolvedValueOnce(Response.json({ messages: [] }));
		const first = await api.messages.list(ctx, {
			chat_ids: 'CT_5337332635256352134_581315020',
		});
		expect(first.next_token).toBe('1797310799999');
		await expect(
			api.messages.list(ctx, {
				chat_ids: 'CT_5337332635256352134_581315020',
				next_token: first.next_token ?? undefined,
			}),
		).resolves.toEqual({ messages: [] });
		expect(sentQuery(fetch, 1).get('next_token')).toBe('1797310799999');
	});

	it('still reads a numeric next_token, as the spec documents it', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ ...page, next_token: 1797310799999 }),
			)
			.mockResolvedValueOnce(Response.json({ messages: [] }));
		const first = await api.messages.list(ctx, {});
		expect(first.next_token).toBe(1797310799999);
		await api.messages.list(ctx, { next_token: 1797310799999 });
		expect(sentQuery(fetch, 1).get('next_token')).toBe('1797310799999');
	});

	it('sends ISO 8601 time filters as epoch milliseconds, with chat_ids', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(page));
		await api.messages.list(ctx, {
			chat_ids: 'CT_5337332635256352134_581315020',
			from_time: '2026-12-15T00:00:00Z',
			to_time: '2026-12-15T23:59:59.999Z',
		});
		const query = sentQuery(fetch);
		expect(query.get('chat_ids')).toBe('CT_5337332635256352134_581315020');
		expect(query.get('from_time')).toBe(String(START));
		expect(query.get('to_time')).toBe(String(END));
	});

	it('sends epoch milliseconds as they are, as a number or a string', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(page));
		await api.messages.list(ctx, { from_time: START, to_time: String(END) });
		expect(sentQuery(fetch).get('from_time')).toBe(String(START));
		expect(sentQuery(fetch).get('to_time')).toBe(String(END));
	});

	it('refuses a time it cannot read and a range that ends first, before sending', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(page));
		await expect(
			api.messages.list(ctx, { from_time: 'today' }),
		).rejects.toThrow(/from_time: expected epoch milliseconds or an ISO 8601/);
		await expect(
			api.messages.list(ctx, { to_time: '2026-02-30T00:00:00Z' }),
		).rejects.toThrow(/to_time/);
		await expect(
			api.messages.list(ctx, {
				from_time: '2026-12-16T00:00:00Z',
				to_time: '2026-12-15T00:00:00Z',
			}),
		).rejects.toThrow(/from_time must be earlier than to_time/);
		expect(fetch).not.toHaveBeenCalled();
	});

	it('tells the agent the time formats and the token rule', () => {
		const { description } = zohocliqEndpointMeta['messages.list'];
		expect(description).toMatch(/ISO 8601/);
		expect(description).toMatch(/next_token/);
	});
});

describe('other time filters read as epoch milliseconds', () => {
	it.each([
		['attachments.list', () => api.attachments.list, { data: [] }],
		['mentions.list', () => api.mentions.list, { data: [] }],
		['stars.listStarredMessages', () => api.stars.listStarredMessages, {}],
	] as const)('%s converts an ISO 8601 date', async (_id, endpoint, body) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(body));
		// unknown: the four endpoints return different shapes; only the request
		// they send is checked here, so the result type doesn't matter.
		await (
			endpoint() as (
				c: ZohoCliqContext,
				input: { from_time: string; to_time: string },
			) => Promise<unknown>
		)(ctx, { from_time: '2026-12-15', to_time: '2026-12-16' });
		expect(sentQuery(fetch).get('from_time')).toBe(String(START));
		expect(sentQuery(fetch).get('to_time')).toBe(
			String(Date.UTC(2026, 11, 16)),
		);
	});
});

describe('toEpochMillis', () => {
	it.each([
		[START, String(START)],
		[String(START), String(START)],
		['2026-12-15', String(START)],
		['2026-12-15T00:00:00Z', String(START)],
		['2026-12-15T00:00:00', String(START)],
		['2026-12-15T00:00', String(START)],
		['2026-12-15 00:00:00z', String(START)],
		['2026-12-15T05:30:00+05:30', String(START)],
		['2026-12-15T05:30:00+0530', String(START)],
		['2026-12-14T19:00:00-05:00', String(START)],
		['2026-12-15T23:59:59.999999Z', String(END)],
	])('reads %p', (input, expected) => {
		expect(toEpochMillis(input)).toBe(expected);
	});

	it.each([
		'today',
		'',
		'2026-13-01',
		'2026-02-29',
		'2026-12-15T25:00:00Z',
		'2026-12-15T24:00:00.0001Z',
		'2026-12-15T24:00:00Z',
		'2026-12-15T10:60:00Z',
		'2026-12-15T10:00:60Z',
		'2026-12-15T10:00:00+24:00',
		'15/12/2026',
		-1,
		1.5,
		null,
	])('refuses %p', (input) => {
		expect(toEpochMillis(input)).toBeNull();
	});
});

// https://www.zoho.com/cliq/help/restapi/v3/attachments/#download-an-attachment-file
describe('attachments.downloadFile', () => {
	it('returns a phone-sized photo without content, with its size and type', async () => {
		const photo = new Uint8Array(2_800_000);
		photo.set([0xff, 0xd8, 0xff, 0xe0]);
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(photo, {
				status: 200,
				headers: { 'content-type': 'image/jpeg' },
			}),
		);
		const file = await api.attachments.downloadFile(ctx, {
			attachment_id: 'a_76375330320155450239021227_2_581315020',
		});
		expect(file).toMatchObject({
			contentType: 'image/jpeg',
			byteLength: 2_800_000,
			contentOmitted: 'over_limit',
		});
		expect(file.contentBase64).toBeUndefined();
	});

	it('returns a small photo inline', async () => {
		const photo = new Uint8Array(320_000);
		photo.set([0xff, 0xd8, 0xff, 0xe0]);
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(photo, {
				status: 200,
				headers: { 'content-type': 'image/jpeg' },
			}),
		);
		const file = await api.attachments.downloadFile(ctx, {
			attachment_id: 'a_76375330320155450239021227_2_581315020',
		});
		expect(file.contentOmitted).toBeUndefined();
		expect(file.contentBase64?.length).toBeGreaterThan(0);
		expect(file.filename).toBe('zohocliq-attachments-download-file.jpg');
	});

	it('tells the agent about the inline limit and that Cliq has no thumbnail API', () => {
		const { description } = zohocliqEndpointMeta['attachments.downloadFile'];
		expect(description).toMatch(/over_limit/);
		expect(description).toMatch(/fileId/);
		expect(description).toMatch(/no API for an attachment's thumbnail/);
	});
});
