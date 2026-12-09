import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createClearoutOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { ClearoutContext } from './index';
import { clearout } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const key = 'mock-clearout-key';
const { api } = createCorsair({ plugins: [clearout({ key })] }).clearout;

afterEach(() => jest.restoreAllMocks());

function wire(
	method: string,
	url: string,
	data: unknown,
	body?: unknown,
	init?: ResponseInit,
) {
	return async (input: string | URL | Request, options?: RequestInit) => {
		expect(String(input)).toBe(url);
		expect(options?.method).toBe(method);
		expect(new Headers(options?.headers).get('Authorization')).toBe(
			`Bearer ${key}`,
		);
		if (body !== undefined)
			expect(JSON.parse(String(options?.body))).toEqual(body);
		else expect(options?.body).toBeUndefined();
		return Response.json(data, init);
	};
}

it('checks account credits with the developer API token', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
		wire('GET', 'https://api.clearout.io/v2/account/credits', {
			status: 'success',
			data: { total_remaining_credits: 100 },
		}),
	);
	await expect(api.account.getCredits({})).resolves.toMatchObject({
		data: { total_remaining_credits: 100 },
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

it('follows the list cursor using a second POST', async () => {
	const list = 'https://api.clearout.io/v2/email_finder/list';
	const cursor = '610097bf5c6d3469958acd29';
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			wire(
				'POST',
				list,
				{
					data: [{ list_id: cursor }],
					page_info: { last_cursor: cursor },
				},
				{ limit: 1 },
			),
		)
		.mockImplementationOnce(
			wire(
				'POST',
				list,
				{
					data: [],
					page_info: { last_cursor: null },
				},
				{ limit: 1, start_after: cursor },
			),
		);
	const first = await api.finderLists.list({ limit: 1 });
	expect(first.page_info?.last_cursor).toBe(cursor);
	await expect(
		api.finderLists.list({
			limit: 1,
			start_after: first.page_info?.last_cursor,
		}),
	).resolves.toMatchObject({ data: [] });
	expect(mock).toHaveBeenCalledTimes(2);
});

it('posts the documented removal body', async () => {
	const id = '5d076c8e3b53f9b0f3cf6abb';
	const result = {
		status: 'success',
		data: {
			name: 'email_verify.xlsx',
			source: 'upload',
			created_on: '2022-05-16 10:41:30.427Z',
		},
	};
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			wire(
				'POST',
				'https://api.clearout.io/v2/email_finder/list/remove',
				result,
				{ list_id: id, ignore_result: true },
			),
		);
	await expect(
		api.finderLists.delete({ list_id: id, ignore_result: true }),
	).resolves.toEqual(result);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('refuses an upload over 100 data rows before sending it', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	const csv = [
		'Email',
		...Array.from({ length: 101 }, (_, row) => `contact+${row}@clearout.io`),
	].join('\n');
	await expect(api.verificationLists.start({ csv })).rejects.toThrow(
		'100 data rows',
	);
	expect(mock).not.toHaveBeenCalled();
});

it('keeps the error code and honors the documented reset header', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
		wire(
			'POST',
			'https://api.clearout.io/v2/email_verify/instant',
			{
				status: 'error',
				error: { code: 1030, message: 'Too many requests' },
			},
			{ email: 'test@clearout.io' },
			{ status: 429, headers: { 'x-ratelimit-reset': '91' } },
		),
	);
	const err = await api.emailVerifier
		.verify({ email: 'test@clearout.io' })
		.catch((error: unknown) => error);
	expect(err).toBeInstanceOf(ApiError);
	expect(err).toMatchObject({
		status: 429,
		retryAfter: 91000,
		body: { code: 1030, message: 'Too many requests' },
	});
	expect(errorHandlers.RATE_LIMIT_ERROR.match(err as Error)).toBe(true);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('uses the named account’s reserved API origin ahead of the default tenant option', async () => {
	const ctx = {
		key,
		tenantId: 'europe',
		keys: { get_api_base: async () => 'https://api.eu.clearout.io/v2' },
		options: { baseUrl: 'https://api.clearout.io' },
	} as unknown as ClearoutContext;
	const mock = jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
		wire('GET', 'https://api.eu.clearout.io/v2/account/credits', {
			status: 'success',
			data: { total_remaining_credits: 100 },
		}),
	);
	await expect(
		createClearoutOperation('account.getCredits')(ctx, {}),
	).resolves.toMatchObject({ status: 'success' });
	expect(mock).toHaveBeenCalledTimes(1);
});
