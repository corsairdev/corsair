import { createCorsair } from 'corsair';
import { heypocket } from './index';

const key = 'test-key';
const { api } = createCorsair({
	encryptDataAtRest: false,
	plugins: [heypocket({ key })],
}).heypocket;

afterEach(() => jest.restoreAllMocks());

it('lists recordings with UTC date filters, tags, and pagination', async () => {
	const response = {
		success: true,
		data: [
			{ id: 'rec_1', title: null, transcript: null, summarizations: null },
		],
		pagination: {
			page: 2,
			limit: 10,
			has_more: true,
			total: 21,
			total_pages: 3,
		},
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	await expect(
		api.recordings.list({
			startDate: '2026-11-01',
			endDate: '2026-11-30',
			tagIds: ['tag_1', 'tag_2'],
			page: 2,
			limit: 10,
		}),
	).resolves.toEqual(response);
	const [requestUrl, init] = fetchMock.mock.calls[0] ?? [];
	const url = new URL(String(requestUrl));
	expect(url.pathname).toBe('/api/v1/public/recordings');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		start_date: '2026-11-01',
		end_date: '2026-11-30',
		tag_ids: 'tag_1,tag_2',
		page: '2',
		limit: '10',
	});
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
});

it('returns the transcript and preserves false on the summary flag', async () => {
	const response = {
		success: true,
		data: {
			id: 'rec_2026:11',
			transcript: { segments: [{ text: 'Hello', start: 0, end: 1 }] },
		},
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	await expect(
		api.recordings.get({
			id: 'rec_2026:11',
			includeTranscript: true,
			includeSummarizations: false,
		}),
	).resolves.toEqual(response);
	const url = new URL(String(fetchMock.mock.calls[0]?.[0]));
	expect(url.pathname).toBe('/api/v1/public/recordings/rec_2026%3A11');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		include_transcript: 'true',
		include_summarizations: 'false',
	});
});

it('preserves the folder tree and both recording counts', async () => {
	const response = {
		success: true,
		data: [
			{
				id: 'space_1',
				name: 'Work',
				kind: 'space',
				recording_count: 0,
				total_recording_count: 2,
				children: [
					{
						id: 'fld_1',
						name: 'Interviews',
						kind: 'folder',
						recording_count: 2,
						total_recording_count: 2,
						children: [],
					},
				],
			},
		],
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	await expect(api.folders.list({})).resolves.toEqual(response);
	expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
		'https://public.heypocketai.com/api/v1/public/folders',
	);
});

it('rejects reversed date ranges before requesting the provider', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.recordings.list({ startDate: '2026-11-30', endDate: '2026-11-01' }),
	).rejects.toThrow('startDate must be on or before endDate.');
	expect(fetchMock).not.toHaveBeenCalled();
});

it('keeps the HTTP status while omitting the recording ID and error body', async () => {
	const id = 'rec_private';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ error: 'Missing ' + id }, { status: 404 }),
		);
	await expect(api.recordings.get({ id })).rejects.toMatchObject({
		status: 404,
		body: undefined,
		message: 'Pocket request failed (HTTP 404)',
		request: { method: 'GET', url: '/public/recordings/{id}' },
	});
});
