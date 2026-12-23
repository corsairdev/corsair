import { ApiError } from 'corsair/http';
import {
	BREACHHOUSE_API_BASE,
	HAVEIBEENRANSOM_API_BASE,
	makeDarkEyeRequest,
	segment,
	tryGetStoredKey,
} from './client';
import { breachhouseMissingQuery, hibrMetadataPage } from './test-fixtures';
import {
	BREACHHOUSE_KEY,
	expectSentBearer,
	HAVEIBEENRANSOM_KEY,
	installFetchMock,
	lastRequest,
	respond,
} from './test-support';

// A promise can reject with any value, so the catch handler takes unknown;
// each test checks the value with toBeInstanceOf before reading its fields.
const rejection = (thrown: unknown) => thrown;

describe('makeDarkEyeRequest', () => {
	const fetchMock = installFetchMock();

	it('sends the HaveIBeenRansom key as a bearer token to its own host', async () => {
		respond(fetchMock, hibrMetadataPage);

		await makeDarkEyeRequest(HAVEIBEENRANSOM_KEY, {
			base: HAVEIBEENRANSOM_API_BASE,
			method: 'GET',
			path: '/api/metadata/domain/example.com/1',
			query: { dataset: 'breach' },
		});

		const sent = expectSentBearer(fetchMock, HAVEIBEENRANSOM_KEY);
		expect(sent.origin).toBe('https://haveibeenransom.com');
		expect(sent.path).toBe('/api/metadata/domain/example.com/1');
		expect(sent.query.dataset).toBe('breach');
		// The key goes in the header, never the query string where it is logged.
		expect(sent.query.authorization).toBeUndefined();
		expect(sent.path).not.toContain(HAVEIBEENRANSOM_KEY);
	});

	it('sends the Breach House key as a bearer token to its own host', async () => {
		respond(fetchMock, { ransomware: { total: 0, results: [] } });

		await makeDarkEyeRequest(BREACHHOUSE_KEY, {
			base: BREACHHOUSE_API_BASE,
			method: 'GET',
			path: '/search',
			query: { q: 'example.com', limit: 5 },
		});

		const sent = expectSentBearer(fetchMock, BREACHHOUSE_KEY);
		expect(sent.origin).toBe('https://breach.house');
		expect(sent.path).toBe('/api/v1/search');
		expect(sent.query.q).toBe('example.com');
		expect(sent.query.limit).toBe('5');
		expect(sent.path).not.toContain(BREACHHOUSE_KEY);
	});

	it('keeps a path segment encoded, since a domain is a path value', () => {
		expect(segment('a/b')).toBe('a%2Fb');
		expect(segment('example.com')).toBe('example.com');
	});

	it('lets core ApiError through unchanged, status and body intact', async () => {
		respond(fetchMock, breachhouseMissingQuery, 400);

		const error = (await makeDarkEyeRequest(BREACHHOUSE_KEY, {
			base: BREACHHOUSE_API_BASE,
			method: 'GET',
			path: '/search',
		}).catch(rejection)) as ApiError;

		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(400);
		expect(error.body).toEqual(breachhouseMissingQuery);
	});

	it('preserves Retry-After on a 429 instead of hiding it in a wrapper', async () => {
		respond(fetchMock, { error: 'rate_limited' }, 429, {
			'Retry-After': '120',
		});

		const error = (await makeDarkEyeRequest(HAVEIBEENRANSOM_KEY, {
			base: HAVEIBEENRANSOM_API_BASE,
			method: 'GET',
			path: '/api/metadata/domain/example.com/1',
		}).catch(rejection)) as ApiError;

		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(120_000);

		// The rebuilt Breach House error keeps Retry-After too, while the
		// search text is stripped.
		respond(fetchMock, { error: 'rate_limited' }, 429, {
			'Retry-After': '120',
		});
		const searchError = (await makeDarkEyeRequest(BREACHHOUSE_KEY, {
			base: BREACHHOUSE_API_BASE,
			method: 'GET',
			path: '/search',
			query: { q: 'person@example.com' },
		}).catch(rejection)) as ApiError;

		expect(searchError.status).toBe(429);
		expect(searchError.retryAfter).toBe(120_000);
		expect(searchError.request.query?.q).toBe('[REDACTED]');
		expect(searchError.url).not.toContain('person@example.com');
	});

	it('does not retry a 429 itself: both tokens are daily-quota metered', async () => {
		respond(fetchMock, { error: 'rate_limited' }, 429);

		await expect(
			makeDarkEyeRequest(HAVEIBEENRANSOM_KEY, {
				base: HAVEIBEENRANSOM_API_BASE,
				method: 'GET',
				path: '/api/metadata/domain/example.com/1',
			}),
		).rejects.toBeInstanceOf(ApiError);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('surfaces a 401 without exposing the key or the search text', async () => {
		// Even when the provider echoes the search term back in its message.
		respond(
			fetchMock,
			{
				error: 'invalid_token',
				message: 'Token unknown for person@example.com',
			},
			401,
		);

		const error = (await makeDarkEyeRequest(BREACHHOUSE_KEY, {
			base: BREACHHOUSE_API_BASE,
			method: 'GET',
			path: '/search',
			query: { q: 'person@example.com' },
		}).catch(rejection)) as ApiError;

		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(401);
		expect(error.message).not.toContain(BREACHHOUSE_KEY);
		expect(error.message).not.toContain('person@example.com');
		expect(error.request.query?.q).toBe('[REDACTED]');
		expect(error.url).not.toContain('person@example.com');
		expect(error.url).not.toContain(encodeURIComponent('person@example.com'));
		expect(error.body).toBeUndefined();
	});

	it.each(['Q', 'Li', 'Jane  Doe'])(
		'omits provider echoes for %s',
		async (q) => {
			respond(
				fetchMock,
				{
					message: `Unknown query ${q}`,
					details: [q.trim().replace(/\s+/g, ' ')],
				},
				400,
			);
			const error = await makeDarkEyeRequest(BREACHHOUSE_KEY, {
				base: BREACHHOUSE_API_BASE,
				method: 'GET',
				path: '/search',
				query: { q, limit: 5 },
			}).catch(rejection);
			if (!(error instanceof ApiError)) throw new Error('Expected ApiError');
			expect(error.message).toBe('DarkEye search failed (HTTP 400)');
			expect(error.body).toBeUndefined();
			expect(error.url).toBe('/search');
			expect(error.request.query).toEqual({ q: '[REDACTED]', limit: 5 });
		},
	);

	it('wraps a transport failure without the URL or key', async () => {
		fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));

		const error = (await makeDarkEyeRequest(BREACHHOUSE_KEY, {
			base: BREACHHOUSE_API_BASE,
			method: 'GET',
			path: '/search',
			query: { q: 'example.com' },
		}).catch(rejection)) as Error;

		expect(error).toBeInstanceOf(Error);
		expect(error.message).toBe('DarkEye request failed');
		expect(error.message).not.toContain(BREACHHOUSE_KEY);
		expect(lastRequest(fetchMock).headers['authorization']).toBe(
			`Bearer ${BREACHHOUSE_KEY}`,
		);
	});
});

describe('tryGetStoredKey', () => {
	it('returns the stored key', async () => {
		await expect(tryGetStoredKey(async () => 'stored-key')).resolves.toBe(
			'stored-key',
		);
	});

	it('resolves a missing key to undefined', async () => {
		await expect(tryGetStoredKey(async () => null)).resolves.toBeUndefined();
		await expect(
			tryGetStoredKey(async () => undefined),
		).resolves.toBeUndefined();
	});

	it('resolves a no-DEK account to undefined instead of aborting', async () => {
		await expect(
			tryGetStoredKey(async () => {
				throw new Error(
					'No DEK found for account (tenant: "default", integration: "darkeye")',
				);
			}),
		).resolves.toBeUndefined();
	});

	it('propagates any other failure', async () => {
		await expect(
			tryGetStoredKey(async () => {
				throw new Error('decryption failed');
			}),
		).rejects.toThrow('decryption failed');
	});
});

describe('the exported constants', () => {
	it('names one base per product', () => {
		expect(HAVEIBEENRANSOM_API_BASE).toBe('https://haveibeenransom.com');
		expect(BREACHHOUSE_API_BASE).toBe('https://breach.house/api/v1');
	});
});
