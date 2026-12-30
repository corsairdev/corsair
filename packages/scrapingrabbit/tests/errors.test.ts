import { inspect } from 'node:util';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { scrapingrabbit } from '../index';
import * as recordings from './recordings';

const { api } = createCorsair({
	plugins: [scrapingrabbit({ key: 'test-key' })],
}).scrapingrabbit;
const readProfile = () => api.instagram.profile({ username: 'nasa' });

let fetchMock: jest.SpyInstance<
	ReturnType<typeof fetch>,
	Parameters<typeof fetch>
>;
/** How long each retry waited. Waits end at once in these tests. */
let waits: number[];

beforeEach(() => {
	waits = [];
	const realSetTimeout = globalThis.setTimeout;
	jest.spyOn(globalThis, 'setTimeout').mockImplementation(((
		run: () => void,
		ms = 0,
	) => {
		waits.push(ms);
		return realSetTimeout(run, 0);
	}) as typeof setTimeout);
	jest.spyOn(console, 'log').mockImplementation(() => {});
	fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
});

afterEach(() => jest.restoreAllMocks());

/**
 * What the call was rejected with. unknown, because anything can be thrown: each
 * test checks what it got.
 */
const rejection = (call: Promise<unknown>): Promise<unknown> =>
	call.then(
		() => {
			throw new Error('The call did not fail');
		},
		(reason) => reason,
	);

const fail = (status: number, body: object, headers?: Record<string, string>) =>
	fetchMock.mockResolvedValueOnce(Response.json(body, { status, headers }));

it.each([
	['the limit per minute', '60', recordings.rateLimited],
	[
		'the daily credit limit',
		'36000',
		{
			success: false,
			code: 'DAILY_LIMIT_REACHED',
			message: 'Your daily credit limit is reached.',
			dailyLimit: 500,
			usedToday: 500,
		},
	],
])('throws a 429 for %s at once, with the wait', async (_, seconds, body) => {
	fail(429, body, { 'Retry-After': seconds });
	const error = await rejection(readProfile());
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 429,
		retryAfter: Number(seconds) * 1000,
		body,
	});
	expect(fetchMock).toHaveBeenCalledTimes(1);
	expect(waits).toEqual([]);
});

it.each([
	[400, 'INVALID_PARAMETERS', 'username is not valid'],
	[402, 'PAYMENT_REQUIRED', 'Not enough credits for this call.'],
	[403, 'ACCOUNT_SUSPENDED', 'This account is suspended.'],
	[404, 'UPSTREAM_NOT_FOUND', 'No Instagram account with that username'],
])('throws a %i once, with the reason', async (status, code, message) => {
	const body = { success: false, code, message };
	fail(status, body);
	const error = await rejection(readProfile());
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status,
		body,
		message: expect.stringContaining(message),
	});
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('throws a 401 for a wrong key once, without showing the key', async () => {
	fail(401, recordings.invalidKey);
	const error = await rejection(readProfile());
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({ status: 401, body: recordings.invalidKey });
	expect(JSON.stringify(error)).not.toContain('test-key');
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('tries a failed source once more', async () => {
	fail(502, recordings.sourceFailed);
	fetchMock.mockResolvedValueOnce(Response.json(recordings.instagramProfile));
	await expect(readProfile()).resolves.toMatchObject({ username: 'nasa' });
	expect(fetchMock).toHaveBeenCalledTimes(2);
	expect(waits).toEqual([2000]);
});

it.each([502, 503, 504])('gives up after a second %i', async (status) => {
	fail(status, recordings.sourceFailed);
	fail(status, recordings.sourceFailed);
	await expect(readProfile()).rejects.toMatchObject({ status });
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('tries again after a failed connection', async () => {
	fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));
	fetchMock.mockResolvedValueOnce(Response.json(recordings.instagramProfile));
	await expect(readProfile()).resolves.toMatchObject({ username: 'nasa' });
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('does not repeat a call that ran into its own timeout', async () => {
	fetchMock.mockRejectedValueOnce(new DOMException('Timeout', 'TimeoutError'));
	await expect(readProfile()).rejects.toMatchObject({ name: 'TimeoutError' });
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('refuses a success that is not JSON', async () => {
	fetchMock.mockResolvedValueOnce(new Response('<html></html>'));
	await expect(readProfile()).rejects.toThrow('valid JSON');
});

describe('a key that cannot be sent in a header', () => {
	it.each([
		['a newline', '\n'],
		['a carriage return', '\r'],
		['a NUL', '\0'],
		['another control character', '\x07'],
		['a character outside Latin-1', '\u2026'],
	])('with %s is refused once and never shown', async (_, character) => {
		const key = `sr_live_first${character}second`;
		const { api: badKeyApi } = createCorsair({
			plugins: [scrapingrabbit({ key })],
		}).scrapingrabbit;
		const error = await rejection(badKeyApi.account.credits({}));
		// inspect() prints the message, the stack, the cause and every property.
		const printed = inspect(error, { depth: null, showHidden: true });
		expect(printed).not.toContain('sr_live_first');
		expect(printed).not.toContain('second');
		expect(error).toMatchObject({
			message: expect.stringContaining('ScrapingRabbit API key'),
		});
		expect(waits).toEqual([]);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('is sent without the spaces or newline pasted around it', async () => {
		const { api: pastedKeyApi } = createCorsair({
			plugins: [scrapingrabbit({ key: ' sr_live_pasted\n' })],
		}).scrapingrabbit;
		fetchMock.mockResolvedValueOnce(Response.json(recordings.accountCredits));
		await pastedKeyApi.account.credits({});
		const headers = new Headers(fetchMock.mock.calls[0]?.[1]?.headers);
		expect(headers.get('x-api-key')).toBe('sr_live_pasted');
	});
});

describe('which key a call uses', () => {
	// Only the fields keyBuilder reads: the full context needs a database.
	const keyFor = (
		configured: string | undefined,
		stored: string | null,
		{ tenantId = 'default', hasExplicitAccount = false } = {},
	) =>
		scrapingrabbit({ key: configured }).keyBuilder?.(
			{
				authType: 'api_key',
				tenantId,
				hasExplicitAccount,
				keys: { get_api_key: async () => stored },
			} as never,
			'endpoint',
		);
	const scoped = [
		['another tenant', { tenantId: 'acme' }],
		['an account chosen by name', { hasExplicitAccount: true }],
	] as const;

	it('is the configured one for the default tenant', async () => {
		await expect(keyFor('configured', 'stored')).resolves.toBe('configured');
	});

	it('is the stored one when none is configured', async () => {
		await expect(keyFor(undefined, 'stored')).resolves.toBe('stored');
	});

	it.each(scoped)('is the stored one for %s', async (_, selection) => {
		await expect(keyFor('configured', 'stored', selection)).resolves.toBe(
			'stored',
		);
	});

	it.each(scoped)(
		'is never the configured one for %s',
		async (_, selection) => {
			await expect(
				keyFor('configured', null, selection),
			).rejects.toBeInstanceOf(AuthMissingError);
		},
	);

	const keyAfter = (failure: Error) =>
		scrapingrabbit().keyBuilder?.(
			{ keys: { get_api_key: () => Promise.reject(failure) } } as never,
			'endpoint',
		);

	it('is asked for when the tenant never stored anything', async () => {
		await expect(
			keyAfter(new Error('No DEK found for account (tenant: "acme")')),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('is not reported missing when the store itself fails', async () => {
		const failure = new Error('connection lost');
		await expect(keyAfter(failure)).rejects.toBe(failure);
	});

	it('is asked for when there is no database to keep it in', async () => {
		const { api: noKeyApi } = createCorsair({
			plugins: [scrapingrabbit()],
		}).scrapingrabbit;
		await expect(
			rejection(noKeyApi.account.credits({})),
		).resolves.toBeInstanceOf(AuthMissingError);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('is asked for when missing', async () => {
		await expect(keyFor(undefined, null)).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	});
});
