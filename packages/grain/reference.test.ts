import { ApiError } from 'corsair/http';
import { createGrainOperation, getGrainInputSchema } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { GrainContext } from './index';

const documented = {
	'list-recordings': {
		cursor:
			'ApJNWoNoBHcCdjJ3DWNocm9ub2xvZ2ljYWx3BGRlc2NoAm4HAO5FaSm2QgZuBwAVPC0qtkIG',
		recordings: [
			{
				id: 'pppp6666-qq77-rr88-ss99-tttt00000000',
				title: 'All Hands',
				source: 'zoom',
				share_state: 'public',
				url: 'https://grain.com/share/recording/pppp6666-qq77-rr88-ss99-tttt00000000',
				media_type: 'video',
				sensitivity: 'not_classified',
				sensitivity_source: null,
				tags: [],
				start_datetime: '2026-01-01T09:30:00Z',
				teams: [
					{
						id: 'aaaa1111-bb22-cc33-dd44-eeee55555555',
						name: 'My Team',
					},
				],
				workspace_shared: false,
				recorders: [
					{
						id: 'kkkk1111-ll22-mm33-nn44-oooo55555555',
						name: 'Luke Skywalker',
						email: 'luke@example.com',
						participant_id: 'eeee1111-ff22-gg33-hh44-iiii55555555',
					},
				],
				participants: [
					{
						id: 'eeee1111-ff22-gg33-hh44-iiii55555555',
						name: 'Luke Skywalker',
						scope: 'internal',
						email: 'luke@example.com',
						confirmed_attendee: true,
					},
					{
						id: 'jjjj6666-kk77-ll88-mm99-nnnn00000000',
						name: 'Han Solo',
						scope: 'internal',
						email: 'solo@example.com',
						confirmed_attendee: false,
					},
				],
				end_datetime: '2026-01-01T10:00:00Z',
				duration_ms: 1800000,
				thumbnail_url:
					'https://media.grain.com/public_thumbnails/recordings/pppp6666',
				meeting_type: {
					id: 'ffff6666-gg77-hh88-ii99-jjjj00000000',
					name: 'Project & Team Coordination',
					scope: 'internal',
				},
			},
		],
	},
	'create-clip': {
		id: 'Xk3vQ9pL2mN8rT5wY7zB4cD6fG1hJ0kL3nP5qR8s',
		recording_id: 'pppp6666-qq77-rr88-ss99-tttt00000000',
		text: 'Pricing objection',
		timestamp: 61200,
		duration: 18400,
		tags: [],
		url: 'https://grain.com/share/highlight/Xk3vQ9pL2mN8rT5wY7zB4cD6fG1hJ0kL3nP5qR8s',
		thumbnail_url: null,
		created_datetime: '2026-01-01T09:30:00Z',
	},
	'delete-clip': {
		success: true,
	},
	'token-info': {
		type: 'personal_access_token',
		scope: 'personal',
		user_id: '7890-abcd-ef01-2222-3456-7890ffff',
		name: 'Luke Skywalker',
		expires_at: null,
	},
};

const context = {
	key: 'fixture-bound-token',
	options: { key: 'wrong-key' },
	$getAccountId: async () => 'fixture',
} as GrainContext;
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
	const headers = new Headers(call?.[1]?.headers);
	expect(headers.get('authorization')).toBe('Bearer fixture-bound-token');
	expect(headers.get('public-api-version')).toBe('2026-10-01');
	if (body === undefined) expect(call?.[1]?.body).toBeUndefined();
	else expect(JSON.parse(String(call?.[1]?.body))).toEqual(body);
}
afterEach(() => jest.restoreAllMocks());

it('continues the recordings list using the returned opaque cursor', async () => {
	const first = {
		...documented['list-recordings'],
		cursor: 'next-page-fixture',
	};
	const last = { recordings: [], cursor: null };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, first))
		.mockResolvedValueOnce(reply(200, last));
	const input = {
		filter: { title_search: 'hands' },
		include: { participants: true },
	};
	const list = createGrainOperation('recordings.list');
	const page = await list(context, input);
	expect(page).toEqual(first);
	if (typeof page.cursor !== 'string')
		throw new Error('Expected a cursor string');
	const cursorInput = { ...input, cursor: page.cursor };
	await expect(list(context, cursorInput)).resolves.toEqual(last);
	expectCall(
		fetch,
		0,
		'POST',
		'https://api.grain.com/_/public-api/v2/recordings',
		input,
	);
	expectCall(
		fetch,
		1,
		'POST',
		'https://api.grain.com/_/public-api/v2/recordings',
		cursorInput,
	);
});

it('sends the documented clip payload', async () => {
	const input = {
		recording_id: 'pppp6666-qq77-rr88-ss99-tttt00000000',
		timestamp: 62000,
		duration: 15000,
		text: 'Pricing objection',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, documented['create-clip']));
	await expect(
		createGrainOperation('clips.create')(context, input),
	).resolves.toEqual(documented['create-clip']);
	expectCall(
		fetch,
		0,
		'POST',
		'https://api.grain.com/_/public-api/v2/clips/create',
		input,
	);
});

it('deletes a clip with the documented success response', async () => {
	const clip_id = 'xxxx5555-yy66-zz77-aa88-bbbb99999999';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, documented['delete-clip']));
	await expect(
		createGrainOperation('clips.delete')(context, { clip_id }),
	).resolves.toEqual({ success: true });
	expectCall(
		fetch,
		0,
		'DELETE',
		'https://api.grain.com/_/public-api/v2/clips/xxxx5555-yy66-zz77-aa88-bbbb99999999',
	);
});

it('uses the bound bearer token and required API version', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, documented['token-info']));
	await expect(
		createGrainOperation('token.getInfo')(context, {}),
	).resolves.toEqual(documented['token-info']);
	expectCall(
		fetch,
		0,
		'GET',
		'https://api.grain.com/_/public-api/v2/token-info',
	);
});

it('maps the provider’s unauthorized status to an auth error', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(401, { error: 'Unauthorized' }));
	const error = await createGrainOperation('token.getInfo')(context, {}).catch(
		(err: unknown) => err,
	);
	expect(error).toBeInstanceOf(ApiError);
	if (!(error instanceof ApiError)) throw error;
	expect(error).toMatchObject({
		status: 401,
		message: 'Grain 401: Unauthorized',
	});
	expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
	expectCall(
		fetch,
		0,
		'GET',
		'https://api.grain.com/_/public-api/v2/token-info',
	);
});

it('checks media types and rejects an empty recording', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { headers: { 'content-type': 'video/mp4' } }),
		)
		.mockResolvedValueOnce(
			new Response('{"error":"missing"}', {
				headers: { 'content-type': 'application/octet-stream' },
			}),
		);
	const download = createGrainOperation('recordings.download');
	const input = { recording_id: 'pppp6666-qq77-rr88-ss99-tttt00000000' };
	await expect(download(context, input)).rejects.toThrow();
	await expect(download(context, input)).rejects.toThrow();
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('checks each transcript segment on an upload', () => {
	const schema = getGrainInputSchema('uploads.create');
	expect(
		schema.safeParse({
			media_type: 'transcript',
			attributes: { transcript: { segments: [null] } },
		}).success,
	).toBe(false);
	expect(
		schema.safeParse({
			media_type: 'transcript',
			attributes: {
				transcript: {
					language: 'en',
					segments: [
						{ speaker_key: 's1', start: 0, end: 1500, text: 'Hello there.' },
					],
				},
			},
		}).success,
	).toBe(true);
});
