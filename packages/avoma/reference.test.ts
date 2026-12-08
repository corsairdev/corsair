import { ApiError } from 'corsair/http';
import { createAvomaOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { AvomaContext } from './index';

const uuid = '8a0f3a52-4b8e-4c8e-9a53-1f7c2a3b4c5d';
const ctx = {
	key: 'fixture-client:fixture-secret',
	options: { key: 'wrong-key' },
	$getAccountId: async () => 'fixture',
} as AvomaContext;

function reply(status: number, body?: unknown) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers:
			body === undefined ? undefined : { 'content-type': 'application/json' },
	});
}

function expectRequest(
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
		'Bearer fixture-client:fixture-secret',
	);
	expect(call?.[1]?.body).toBe(
		body === undefined ? undefined : JSON.stringify(body),
	);
}

afterEach(() => jest.restoreAllMocks());

it('follows the documented page number in Avoma’s next meeting link', async () => {
	const next = 'https://api.avoma.com/v1/meetings/?page=2';
	const first = {
		count: 2,
		next,
		previous: null,
		results: [{ uuid, subject: 'Customer kickoff' }],
	};
	const last = {
		count: 2,
		next: null,
		previous: 'https://api.avoma.com/v1/meetings/?page=1',
		results: [],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, first))
		.mockResolvedValueOnce(reply(200, last));
	const list = createAvomaOperation('meetings.list');
	const input = {
		page_size: 1,
		from_date: '2026-12-01T00:00:00Z',
		to_date: '2026-12-02T00:00:00Z',
	};
	const found = await list(ctx, input);
	expect(found).toEqual(first);
	const page = Number(new URL(found.next ?? '').searchParams.get('page'));
	await expect(list(ctx, { ...input, page })).resolves.toEqual(last);
	expectRequest(
		fetch,
		0,
		'GET',
		'https://api.avoma.com/v1/meetings/?page_size=1&from_date=2026-12-01T00%3A00%3A00Z&to_date=2026-12-02T00%3A00%3A00Z',
	);
	expectRequest(
		fetch,
		1,
		'GET',
		'https://api.avoma.com/v1/meetings/?page_size=1&from_date=2026-12-01T00%3A00%3A00Z&to_date=2026-12-02T00%3A00%3A00Z&page=2',
	);
});

it('uses the resolved scoped key as a Bearer credential', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, []));
	await expect(
		createAvomaOperation('meetingTypes.list')(ctx, {}),
	).resolves.toEqual([]);
	expectRequest(fetch, 0, 'GET', 'https://api.avoma.com/v1/meeting_type/');
});

it('maps Avoma’s documented not-found error', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(404, { detail: 'Not Found' }));
	const error = await createAvomaOperation('meetingTypes.get')(ctx, {
		uuid,
	}).catch((error: unknown) => error);
	expect(error).toBeInstanceOf(ApiError);
	if (!(error instanceof ApiError)) throw error;
	expect(error).toMatchObject({ status: 404, message: 'Avoma 404: Not Found' });
	expect(errorHandlers.NOT_FOUND_ERROR.match(error)).toBe(true);
	expectRequest(
		fetch,
		0,
		'GET',
		'https://api.avoma.com/v1/meeting_type/8a0f3a52-4b8e-4c8e-9a53-1f7c2a3b4c5d/',
	);
});

it('creates a meeting type with the documented request body', async () => {
	const body = {
		label: 'Customer kickoff',
		description: 'Planning calls with customers',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(201, { ...body, uuid }));
	await expect(
		createAvomaOperation('meetingTypes.create')(ctx, body),
	).resolves.toEqual({ ...body, uuid });
	expectRequest(
		fetch,
		0,
		'POST',
		'https://api.avoma.com/v1/meeting_type/',
		body,
	);
});

it('deletes a meeting type and accepts the documented 204 response', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(204));
	await expect(
		createAvomaOperation('meetingTypes.delete')(ctx, { uuid }),
	).resolves.toEqual({ success: true });
	expectRequest(
		fetch,
		0,
		'DELETE',
		'https://api.avoma.com/v1/meeting_type/8a0f3a52-4b8e-4c8e-9a53-1f7c2a3b4c5d/',
	);
});
