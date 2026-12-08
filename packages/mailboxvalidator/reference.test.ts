import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { mailboxvalidator } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = createCorsair({
	plugins: [mailboxvalidator({ key: 'fixture-key' })],
}).mailboxvalidator.api;

afterEach(() => jest.restoreAllMocks());

function expectGet(url: string, body: object, status = 200) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const actual = new URL(String(input));
			const expected = new URL(url);
			actual.searchParams.sort();
			expected.searchParams.sort();
			expect(actual.href).toBe(expected.href);
			expect(init?.method).toBe('GET');
			expect(init?.body).toBeUndefined();
			return Response.json(body, { status });
		});
}

// https://www.mailboxvalidator.com/concept
it('preserves nullable validation flags and the numeric score', async () => {
	const body = {
		email_address: 'johndoe@example.com',
		is_syntax: true,
		is_verified: null,
		mailboxvalidator_score: 0.1,
		status: false,
		credits_available: 999999999,
	};
	expectGet(
		'https://api.mailboxvalidator.com/v2/validation/single?email=johndoe%40example.com&key=fixture-key&format=json',
		body,
	);
	await expect(
		api.emails.validate({ email: 'johndoe@example.com' }),
	).resolves.toEqual(body);
});

it('uses the disposable endpoint with the key in the query', async () => {
	const body = {
		email_address: 'johndoe@example.com',
		is_disposable: false,
		credits_available: 9,
	};
	expectGet(
		'https://api.mailboxvalidator.com/v2/email/disposable?email=johndoe%40example.com&key=fixture-key&format=json',
		body,
	);
	await expect(
		api.emails.checkDisposable({ email: 'johndoe@example.com' }),
	).resolves.toEqual(body);
});

it('returns the free-provider flag as a boolean', async () => {
	const body = {
		email_address: 'johndoe@example.com',
		is_free: false,
		credits_available: 9,
	};
	expectGet(
		'https://api.mailboxvalidator.com/v2/email/free?email=johndoe%40example.com&key=fixture-key&format=json',
		body,
	);
	await expect(
		api.emails.checkFree({ email: 'johndoe@example.com' }),
	).resolves.toEqual(body);
});

// https://www.mailboxvalidator.com/api-single-validation#errorcodes
it('maps the invalid-key error without exposing the submitted address', async () => {
	expectGet(
		'https://api.mailboxvalidator.com/v2/validation/single?email=johndoe%40example.com&key=fixture-key&format=json',
		{ error: { error_code: 10001, error_message: 'API key not found.' } },
		401,
	);
	const result = api.emails.validate({ email: 'johndoe@example.com' });
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({
		status: 401,
		message: expect.stringContaining('API key not found.'),
		url: 'https://api.mailboxvalidator.com/v2/validation/single?[REDACTED]',
	});
	await expect(result.catch(errorHandlers.AUTH_ERROR.match)).resolves.toBe(
		true,
	);
});

it('keeps an exhausted-credit response distinct from invalid authentication', async () => {
	const mock = expectGet(
		'https://api.mailboxvalidator.com/v2/email/free?email=johndoe%40example.com&key=fixture-key&format=json',
		{ error: { error_code: 10004, error_message: 'Insufficient credits.' } },
		401,
	);
	const result = api.emails.checkFree({ email: 'johndoe@example.com' });
	await expect(result.catch(errorHandlers.QUOTA_ERROR.match)).resolves.toBe(
		true,
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('redacts a URL-encoded address while retaining the provider explanation', async () => {
	const email = 'johndoe@example.com';
	expectGet(
		'https://api.mailboxvalidator.com/v2/validation/single?email=johndoe%40example.com&key=fixture-key&format=json',
		{
			error: {
				error_code: 10006,
				error_message: 'Invalid syntax for johndoe%40example.com.',
			},
		},
		400,
	);
	await expect(api.emails.validate({ email })).rejects.toMatchObject({
		status: 400,
		body: { code: 10006 },
		message: 'MailboxValidator HTTP 400: Invalid syntax for [REDACTED].',
	});
});

it('omits a code outside the MailboxValidator error contract', async () => {
	const email = 'johndoe@example.com';
	expectGet(
		'https://api.mailboxvalidator.com/v2/validation/single?email=johndoe%40example.com&key=fixture-key&format=json',
		{ error: { error_code: 123456, error_message: 'Invalid request.' } },
		400,
	);
	await expect(api.emails.validate({ email })).rejects.toMatchObject({
		status: 400,
		body: undefined,
		message: 'MailboxValidator HTTP 400: Invalid request.',
	});
});
