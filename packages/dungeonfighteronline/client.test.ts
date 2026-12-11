import { AuthMissingError } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import {
	DUNGEON_FIGHTER_ONLINE_API_BASE,
	makeDungeonFighterOnlineRequest,
	NEOPLE_MULTI_SKILL_API_BASE,
} from './client';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockedRequest = jest.mocked(request);
const realTransport =
	jest.requireActual<typeof import('corsair/http')>('corsair/http').request;

function apiError(
	status: number,
	message: string,
	retryAfter?: number,
): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/df/servers' },
		{
			url: `${DUNGEON_FIGHTER_ONLINE_API_BASE}/df/servers`,
			ok: false,
			status,
			statusText: message,
			body: { error: { code: 'API999', message } },
		},
		message,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

beforeEach(() => {
	mockedRequest.mockReset();
});

describe('makeDungeonFighterOnlineRequest', () => {
	it('uses GET and sends the Neople key in the documented apikey header', async () => {
		mockedRequest.mockResolvedValue({ rows: [] });
		await makeDungeonFighterOnlineRequest('/df/items', 'test-neople-key', {
			query: { itemName: 'Blue Beryl Armor' },
		});

		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toMatchObject({
			BASE: DUNGEON_FIGHTER_ONLINE_API_BASE,
			WITH_CREDENTIALS: false,
			HEADERS: { apikey: 'test-neople-key' },
		});
		expect(mockedRequest.mock.calls[0]?.[0]).not.toHaveProperty('TOKEN');
		expect(mockedRequest.mock.calls[0]?.[1]).toEqual(
			expect.objectContaining({
				method: 'GET',
				url: '/df/items',
				query: { itemName: 'Blue Beryl Armor' },
			}),
		);
		expect(JSON.stringify(mockedRequest.mock.calls[0])).not.toContain(
			'apikey=test-neople-key',
		);
	});

	it('uses the specific documented Neople host for multiple-skill search', async () => {
		mockedRequest.mockResolvedValue({ rows: [] });
		await makeDungeonFighterOnlineRequest('/df/multi/skills/job-id', 'key', {
			baseUrl: NEOPLE_MULTI_SKILL_API_BASE,
			query: { skillIds: 'skill-a,skill-b' },
		});

		expect(mockedRequest.mock.calls[0]?.[0]?.BASE).toBe(
			NEOPLE_MULTI_SKILL_API_BASE,
		);
	});

	it('throws Corsair AuthMissingError for an explicitly empty key before transport', async () => {
		await expect(
			makeDungeonFighterOnlineRequest('/df/servers', ''),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(mockedRequest).not.toHaveBeenCalled();
	});

	it('passes provider errors through unchanged so status and Retry-After remain available', async () => {
		const providerError = apiError(429, 'Too Many Requests', 4000);
		mockedRequest.mockRejectedValue(providerError);

		await expect(
			makeDungeonFighterOnlineRequest('/df/servers', 'key'),
		).rejects.toBe(providerError);
		expect(providerError.retryAfter).toBe(4000);
		expect(providerError.message).not.toContain('key');
	});

	it('URL-encodes search values without placing the application key in the URL', async () => {
		mockedRequest.mockImplementation(realTransport);
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(JSON.stringify({ rows: [] }), {
				status: 200,
				headers: { 'content-type': 'application/json' },
			}),
		);

		await makeDungeonFighterOnlineRequest<{ rows: string[] }>(
			'/df/items',
			'private-key',
			{
				query: { itemName: 'Blue Beryl Armor', itemIds: 'first,second' },
			},
		);

		const requestedUrl = String(fetchMock.mock.calls[0]?.[0]);
		expect(requestedUrl).toContain('itemName=Blue%20Beryl%20Armor');
		expect(requestedUrl).toContain('itemIds=first%2Csecond');
		expect(requestedUrl).not.toContain('private-key');
		expect(fetchMock).toHaveBeenCalledTimes(1);
		fetchMock.mockRestore();
	});

	it('extracts Retry-After once in the real shared transport for handler-owned retries', async () => {
		mockedRequest.mockImplementation(realTransport);
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({ error: { code: 'API002', message: 'Rate limited' } }),
				{
					status: 429,
					statusText: 'Too Many Requests',
					headers: { 'content-type': 'application/json', 'retry-after': '4' },
				},
			),
		);

		// `unknown` because a rejected promise may carry any value; ApiError narrows it below.
		const result = await makeDungeonFighterOnlineRequest(
			'/df/servers',
			'key',
		).then(
			() => undefined,
			(caught: unknown) => caught,
		);

		expect(result).toBeInstanceOf(ApiError);
		if (result instanceof ApiError) {
			expect(result.retryAfter).toBe(4000);
			expect(result.status).toBe(429);
			expect(result.url).not.toContain('key');
		}
		expect(fetchMock).toHaveBeenCalledTimes(1);
		fetchMock.mockRestore();
	});
});
