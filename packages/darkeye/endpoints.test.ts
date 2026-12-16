import { logEventFromContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { Breachhouse, HaveIBeenRansom } from './endpoints';
import {
	breachhouseInvalidToken,
	breachhouseSearch,
	hibrDatasetInvalid,
	hibrMetadataPage,
} from './test-fixtures';
import {
	BREACHHOUSE_KEY,
	expectSentBearer,
	HAVEIBEENRANSOM_KEY,
	installFetchMock,
	invoke,
	lastRequest,
	respond,
} from './test-support';

// A promise can reject with any value, so the catch handler takes unknown;
// each test checks the value with toBeInstanceOf before reading its fields.
const rejection = (thrown: unknown) => thrown;

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const mockLog = jest.mocked(logEventFromContext);
const fetchMock = installFetchMock();

beforeEach(() => {
	mockLog.mockClear();
});

describe('haveibeenransom.domainLookup', () => {
	it('reads one page of metadata for a domain, on the HaveIBeenRansom host', async () => {
		respond(fetchMock, hibrMetadataPage);

		const result = await invoke(
			HaveIBeenRansom.domainLookup,
			HAVEIBEENRANSOM_KEY,
			{ domain: 'example.com' },
		);

		expect(result).toEqual(hibrMetadataPage);
		const sent = expectSentBearer(fetchMock, HAVEIBEENRANSOM_KEY);
		expect(sent.origin).toBe('https://haveibeenransom.com');
		expect(sent.method).toBe('GET');
		// The page rides in the path and defaults to 1.
		expect(sent.path).toBe('/api/metadata/domain/example.com/1');
		expect(sent.query.dataset).toBeUndefined();
	});

	it('carries the page in the path and the dataset in the query', async () => {
		respond(fetchMock, hibrMetadataPage);

		await invoke(HaveIBeenRansom.domainLookup, HAVEIBEENRANSOM_KEY, {
			domain: 'example.com',
			page: 2,
			dataset: 'ransomware',
		});

		const sent = lastRequest(fetchMock);
		expect(sent.path).toBe('/api/metadata/domain/example.com/2');
		expect(sent.query.dataset).toBe('ransomware');
	});

	it('normalises the domain before it reaches the path', async () => {
		respond(fetchMock, hibrMetadataPage);

		await invoke(HaveIBeenRansom.domainLookup, HAVEIBEENRANSOM_KEY, {
			domain: '  EXAMPLE.com ',
		});

		expect(lastRequest(fetchMock).path).toBe(
			'/api/metadata/domain/example.com/1',
		);
	});

	it('keeps a locked Telegram post_url null, with its flag', async () => {
		respond(fetchMock, hibrMetadataPage);

		const result = (await invoke(
			HaveIBeenRansom.domainLookup,
			HAVEIBEENRANSOM_KEY,
			{ domain: 'example.com' },
		)) as typeof hibrMetadataPage;

		expect(result.results?.[1]?.post_url).toBeNull();
		expect(result.results?.[1]?.post_url_locked).toBe(true);
		expect(result.results?.[0]?.['Identities Found']).toBe(1872);
	});

	it('logs the domain, page and source totals — never the key', async () => {
		respond(fetchMock, hibrMetadataPage);

		await invoke(HaveIBeenRansom.domainLookup, HAVEIBEENRANSOM_KEY, {
			domain: 'example.com',
			dataset: 'ransomware',
		});

		expect(mockLog).toHaveBeenCalledWith(
			expect.anything(),
			'darkeye.haveibeenransom.domainLookup',
			{
				domain: 'example.com',
				page: 1,
				dataset: 'ransomware',
				sources: 45,
				results: 2,
			},
			'completed',
		);
		// The logged fields (third argument) carry no key.
		expect(
			JSON.stringify(mockLog.mock.calls.map((call) => call[2])),
		).not.toContain(HAVEIBEENRANSOM_KEY);
	});

	it.each([
		['a URL instead of a domain', { domain: 'https://example.com/login' }],
		['a bare label with no TLD', { domain: 'example' }],
		['an empty domain', { domain: '' }],
		['a path traversal', { domain: '../example.com' }],
		['page zero', { domain: 'example.com', page: 0 }],
		['an unknown dataset', { domain: 'example.com', dataset: 'all' }],
	])('rejects %s before any request', async (_label, input) => {
		await expect(
			invoke(HaveIBeenRansom.domainLookup, HAVEIBEENRANSOM_KEY, input),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('surfaces a bad dataset as a 400 ApiError', async () => {
		respond(fetchMock, hibrDatasetInvalid, 400);

		const error = (await invoke(
			HaveIBeenRansom.domainLookup,
			HAVEIBEENRANSOM_KEY,
			{ domain: 'example.com' },
		).catch(rejection)) as ApiError;

		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(400);
	});
});

describe('breachhouse.search', () => {
	it('searches all four sources on the Breach House host', async () => {
		respond(fetchMock, breachhouseSearch);

		const result = await invoke(Breachhouse.search, BREACHHOUSE_KEY, {
			query: 'example.com',
		});

		expect(result).toEqual(breachhouseSearch);
		const sent = expectSentBearer(fetchMock, BREACHHOUSE_KEY);
		expect(sent.origin).toBe('https://breach.house');
		expect(sent.method).toBe('GET');
		expect(sent.path).toBe('/api/v1/search');
		expect(sent.query.q).toBe('example.com');
		expect(sent.query.limit).toBeUndefined();
	});

	it('sends the per-source limit when given', async () => {
		respond(fetchMock, breachhouseSearch);

		await invoke(Breachhouse.search, BREACHHOUSE_KEY, {
			query: 'example.com',
			limit: 10,
		});

		expect(lastRequest(fetchMock).query.limit).toBe('10');
	});

	it('keeps each record in its source section, with its total', async () => {
		respond(fetchMock, breachhouseSearch);

		const result = (await invoke(Breachhouse.search, BREACHHOUSE_KEY, {
			query: 'example.com',
		})) as typeof breachhouseSearch;

		expect(result.ransomware?.results?.[0]?.leak_status).toBe('leaked');
		expect(result.ransomware?.results?.[0]?.victim_id).toBe('fThjSoJ6g4oJ');
		expect(result.breaches?.results?.[0]?.post_url).toBeNull();
		expect(result.breaches?.results?.[0]?.post_url_locked).toBe(true);
		// A checked-and-clear section still answers, with its zero.
		expect(result.leads).toEqual({ total: 0, results: [] });
	});

	it('logs only the per-source totals, never the search text', async () => {
		respond(fetchMock, breachhouseSearch);

		await invoke(Breachhouse.search, BREACHHOUSE_KEY, {
			query: 'secret-target.example.com',
		});

		expect(mockLog).toHaveBeenCalledWith(
			expect.anything(),
			'darkeye.breachhouse.search',
			{ ransomware: 1, breaches: 1, leads: 0, stealers: 2 },
			'completed',
		);
		// The logged fields (third argument) carry neither the query nor the key.
		const loggedFields = JSON.stringify(
			mockLog.mock.calls.map((call) => call[2]),
		);
		expect(loggedFields).not.toContain('secret-target.example.com');
		expect(loggedFields).not.toContain(BREACHHOUSE_KEY);
	});

	it.each([
		['an empty query', { query: '' }],
		['a blank query', { query: '   ' }],
		['limit zero', { query: 'example.com', limit: 0 }],
		['limit over the 200 cap', { query: 'example.com', limit: 201 }],
	])('rejects %s before any request', async (_label, input) => {
		await expect(
			invoke(Breachhouse.search, BREACHHOUSE_KEY, input),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('surfaces a bad token as a 401 ApiError', async () => {
		respond(fetchMock, breachhouseInvalidToken, 401);

		const error = (await invoke(Breachhouse.search, BREACHHOUSE_KEY, {
			query: 'example.com',
		}).catch(rejection)) as ApiError;

		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(401);
	});
});
