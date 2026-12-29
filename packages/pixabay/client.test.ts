import { inspect } from 'node:util';
import { ApiError } from 'corsair/http';
import { describePixabayError, makePixabayRequest } from './client';
import { errors, imagePage } from './test-fixtures';

const API_KEY = '12345678-abcdef0123456789abcdef012';

let fetchMock: jest.SpyInstance;

function respond(
	body: string,
	status: number,
	headers: Record<string, string> = {},
) {
	fetchMock.mockResolvedValueOnce(
		new Response(body, {
			status,
			headers: { 'Content-Type': 'text/html; charset=utf-8', ...headers },
		}),
	);
}

const send = (query = {}, key = API_KEY) =>
	makePixabayRequest(key, { path: '/api/', query });

// unknown: a rejection can be any value; each test narrows it.
async function failure(promise: Promise<unknown>): Promise<unknown> {
	return promise.then(
		() => {
			throw new Error('expected a rejection');
		},
		(caught: unknown) => caught,
	);
}

async function apiFailure(promise: Promise<unknown>): Promise<ApiError> {
	const error = await failure(promise);
	if (!(error instanceof ApiError)) throw error;
	return error;
}

/** All a logger could print of an error, hidden fields and causes included. */
const printed = (error: unknown) =>
	`${inspect(error, { depth: 10, showHidden: true })}\n${JSON.stringify(error)}\n${String((error as Error).stack)}`;

beforeEach(() => {
	// Any call a test did not queue a response for throws, so no test can
	// reach the real API.
	fetchMock = jest.spyOn(globalThis, 'fetch').mockImplementation(() => {
		throw new Error('unmocked fetch in a unit test');
	});
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('makePixabayRequest', () => {
	it('sends the key as a query parameter to the documented address', async () => {
		respond(JSON.stringify(imagePage), 200, {
			'Content-Type': 'application/json',
		});
		await expect(send({ q: 'yellow flowers' })).resolves.toEqual(imagePage);

		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(
			`https://pixabay.com/api/?q=yellow%20flowers&key=${API_KEY}`,
		);
		expect(init.method).toBe('GET');
		expect(new Headers(init.headers).get('authorization')).toBeNull();
	});

	it('gives the reason of a refused key, with its status', async () => {
		respond(errors.badKey, 400);
		const error = await apiFailure(send());
		expect(error.status).toBe(400);
		expect(error.message).toBe(
			'Pixabay 400: Invalid API key. Note: This value is case-sensitive.',
		);
		// R8: core's own ApiError, so management maps it to its real status.
		expect(error.constructor).toBe(ApiError);
	});

	it.each([
		[errors.noImage, 400, 'Pixabay 400: Image #999999999 does not exist.'],
		[errors.noVideo, 404, 'Pixabay 404: Video #1 does not exist.'],
	])('names what a lookup did not find: %s', async (body, status, message) => {
		respond(body, status);
		expect(await apiFailure(send({ id: 1 }))).toMatchObject({
			status,
			message,
		});
	});

	it('says how long to wait after a 429, and does not retry it', async () => {
		respond(errors.rateLimit, 429, {
			'X-RateLimit-Limit': '100',
			'X-RateLimit-Remaining': '0',
			'X-RateLimit-Reset': '42',
		});
		const error = await apiFailure(send());
		expect(error.message).toBe(
			'Pixabay 429: API rate limit exceeded. Try again in 42 seconds.',
		);
		// X-RateLimit-Reset is seconds left; retryAfter is milliseconds.
		expect(error.retryAfter).toBe(42_000);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('leaves the wait out when a 429 gives none', async () => {
		respond(errors.rateLimit, 429);
		expect((await apiFailure(send())).message).toBe(
			'Pixabay 429: API rate limit exceeded',
		);
	});

	it('refuses a page of HTML served as a success', async () => {
		respond('<!DOCTYPE html><title>Just a moment...</title>', 200);
		await expect(send()).rejects.toThrow('Expected a valid JSON response');
	});

	it('passes a network failure on as it is', async () => {
		fetchMock.mockRejectedValueOnce(new Error('connection reset'));
		await expect(send()).rejects.toThrow('connection reset');
	});
});

describe('the key never leaves in an error', () => {
	it.each([
		['a refused key', errors.badKey, 400],
		['a body that quotes the key', `Key ${API_KEY} is blocked`, 403],
		['a page of HTML', `<html>/api/?key=${API_KEY}</html>`, 503],
		['a 429', errors.rateLimit, 429],
	])('%s', async (_, body, status) => {
		respond(body, status);
		const error = await apiFailure(send({ q: 'private search probe' }));
		expect(error.status).toBe(status);
		expect(printed(error)).not.toContain(API_KEY);
		expect(printed(error)).not.toContain('private search probe');
	});

	it('a long body that quotes the key where the text is cut', async () => {
		for (let before = 260; before <= 300; before++) {
			respond(`${'x'.repeat(before)}${API_KEY} is blocked`, 403);
			const error = await apiFailure(send());
			expect(printed(error)).not.toContain(API_KEY.slice(0, 4));
		}
	});

	it('a key that is written differently in a URL', async () => {
		const odd = 'my key+with/signs';
		respond(`bad ${encodeURIComponent(odd)} and ${odd}`, 400);
		const error = await apiFailure(send({}, odd));
		expect(error.message).toBe('Pixabay 400: bad [redacted] and [redacted]');
	});

	it('a network failure that quotes the address, or whose cause does', async () => {
		const url = `https://pixabay.com/api/?key=${API_KEY}`;
		for (const thrown of [
			new TypeError(`Failed to fetch ${url}`),
			new TypeError('fetch failed', { cause: new Error(`GET ${url}`) }),
		]) {
			fetchMock.mockRejectedValueOnce(thrown);
			const error = await failure(send());
			expect(printed(error)).not.toContain(API_KEY);
			expect((error as Error).message).toMatch(/^Pixabay: the request failed/);
		}
	});

	it('nor in a console line', async () => {
		const lines = (['log', 'warn', 'error'] as const).map((level) =>
			jest.spyOn(console, level).mockImplementation(() => undefined),
		);
		respond('{ not json', 400, { 'Content-Type': 'application/json' });
		await apiFailure(send());
		const written = inspect(
			lines.map((spy) => spy.mock.calls),
			{ depth: 10 },
		);
		expect(written).not.toContain(API_KEY);
	});
});

describe('describePixabayError', () => {
	it('drops the status prefix and keeps the reason', () => {
		expect(describePixabayError(errors.badPage, 'x')).toBe(
			'"page" is out of valid range.',
		);
	});

	it('falls back on HTML, nothing, and anything that is not text', () => {
		for (const body of ['<!DOCTYPE html>', '', '[ERROR 500] ', null, {}])
			expect(describePixabayError(body, 'Bad Gateway')).toBe('Bad Gateway');
	});
});
