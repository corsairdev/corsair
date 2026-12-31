import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { draftReply, mailedReply, quoteReply } from './fixtures';
import type { MailmanApiEndpointInputs } from './index';
import { mailmanApiEndpointSchemas, mailmanapi } from './index';

const docs: {
	apiExamples: {
		'mail.create': { args: MailmanApiEndpointInputs['mailCreate'] };
		'mail.get': {
			args: Required<MailmanApiEndpointInputs['mailGet']>;
		};
		'quotes.create': { args: MailmanApiEndpointInputs['quotesCreate'] };
	};
} = require('./plugin-docs.yaml');
const letter = docs.apiExamples['mail.create'].args;
const withToken = docs.apiExamples['mail.get'].args;
const { id, token } = withToken;
const price = docs.apiExamples['quotes.create'].args;
const testKey = 'mm_test_fixture';

const sdk = (key?: string) =>
	createCorsair({
		plugins: [mailmanapi({ key, permissions: { mode: 'open' } })],
	}).mailmanapi.api;

function answer(...replies: [body: object, init?: ResponseInit][]) {
	const last = replies.at(-1);
	return jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		const [body, init] = replies.shift() ?? last ?? [{}];
		return Response.json(body, init);
	});
}
function sent(spy: jest.SpyInstance, call = 0) {
	const [url, init] = spy.mock.calls[call] ?? [];
	return {
		url: new URL(String(url)),
		method: init?.method,
		headers: new Headers(init?.headers),
		body: init?.body ? JSON.parse(String(init.body)) : undefined,
	};
}
const refusal = (code: string, more: object = {}) => ({
	error: { code, message: 'It was refused.', fix: 'Change it.', ...more },
});
// unknown: any operation's promise. Only the error it ends with is looked at.
const caught = (call: Promise<unknown>) =>
	call.then(
		() => undefined,
		(error: Error) => error,
	);

afterEach(() => jest.restoreAllMocks());

describe('mail.create', () => {
	it('sends the letter with its key and Idempotency-Key', async () => {
		const spy = answer([draftReply, { status: 201 }]);
		await sdk(testKey).mail.create(letter);
		const { url, method, headers, body } = sent(spy);
		expect(method).toBe('POST');
		expect(url.origin + url.pathname).toBe('https://mailmanapi.com/v1/mail');
		expect(headers.get('authorization')).toBe(`Bearer ${testKey}`);
		expect(headers.get('idempotency-key')).toBe(letter.idempotency_key);
		const { idempotency_key: _key, ...rest } = letter;
		expect(body).toEqual(rest);
	});

	it('returns approval_url exactly as the API sent it', async () => {
		answer([draftReply, { status: 201 }]);
		const piece = await sdk(testKey).mail.create(letter);
		expect(piece.approval_url).toBe(draftReply.approval_url);
		expect(piece.total_cents).toBe(draftReply.total_cents);
		expect(piece.state).toBe('draft');
	});

	it('leaves out what is only for approving over the API', async () => {
		answer([draftReply, { status: 201 }]);
		const piece = await sdk(testKey).mail.create(letter);
		expect(draftReply).toHaveProperty('approval_hash');
		expect(piece).not.toHaveProperty('approval_hash');
		expect(piece).not.toHaveProperty('next_step');
	});

	it.each([{ send: true }, { send: false }, { max_total_cents: 2000 }])(
		'refuses %j, so no piece can go out without a person',
		async (extra) => {
			const spy = answer([draftReply, { status: 201 }]);
			const error = await caught(
				sdk(testKey).mail.create({ ...letter, ...extra }),
			);
			expect(error).toBeInstanceOf(Error);
			expect(spy).not.toHaveBeenCalled();
		},
	);

	it('needs an idempotency_key', async () => {
		const spy = answer([draftReply]);
		const { idempotency_key: _key, ...rest } = letter;
		const error = await caught(sdk(testKey).mail.create(rest as typeof letter));
		expect(error).toBeInstanceOf(Error);
		expect(spy).not.toHaveBeenCalled();
	});
});

describe('mail.get', () => {
	it('reads a piece with the key that made it', async () => {
		const spy = answer([mailedReply]);
		const piece = await sdk(testKey).mail.get({ id });
		const { url, method, headers } = sent(spy);
		expect(method).toBe('GET');
		expect(url.href).toBe(`https://mailmanapi.com/v1/mail/${id}`);
		expect(headers.get('authorization')).toBe(`Bearer ${testKey}`);
		expect(piece.state).toBe('in_transit');
		expect(piece.approval_url).toBeNull();
		expect(piece.tracking_number).toBe(mailedReply.tracking_number);
	});

	it('reads a piece made without a key by the token in its mail_url', async () => {
		const spy = answer([mailedReply]);
		await sdk().mail.get({ id, token });
		const { url, headers } = sent(spy);
		expect(url.searchParams.get('t')).toBe(token);
		expect(headers.has('authorization')).toBe(false);
	});

	it('asks for a key when there is neither', async () => {
		const spy = answer([mailedReply]);
		const error = await caught(sdk().mail.get({ id }));
		expect(error?.name).toBe('AuthMissingError');
		expect(spy).not.toHaveBeenCalled();
	});

	it('takes only an id of a mailpiece, not a path', async () => {
		const spy = answer([mailedReply]);
		const error = await caught(sdk(testKey).mail.get({ id: '../balance' }));
		expect(error).toBeInstanceOf(Error);
		expect(spy).not.toHaveBeenCalled();
	});
});

describe('quotes.create', () => {
	it('prices a letter without a key', async () => {
		const spy = answer([quoteReply]);
		const quote = await sdk().quotes.create(price);
		const { url, method, headers, body } = sent(spy);
		expect(method).toBe('POST');
		expect(url.href).toBe('https://mailmanapi.com/v1/quotes');
		expect(headers.has('authorization')).toBe(false);
		expect(body).toEqual(price);
		expect(quote.total_cents).toBe(
			quote.line_items.reduce((sum, item) => sum + item.amount_cents, 0),
		);
	});
});

describe('errors', () => {
	it('says what to change, and repeats neither the letter nor an address', async () => {
		answer([
			refusal('address_undeliverable', { request_id: 'req_1' }),
			{ status: 422 },
		]);
		const error = await caught(sdk(testKey).mail.create(letter));
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			status: 422,
			message:
				'MailmanAPI answered 422 address_undeliverable. It was refused. Change it.',
			body: { error: { request_id: 'req_1' } },
		});
		const everything = JSON.stringify(error) + String(error);
		for (const secret of ['Okafor', '700 Poplar', 'lease', testKey])
			expect(everything).not.toContain(secret);
	});

	it.each([
		[
			'Part of the page would be missing: this HTML has src="https://files.test/okafor.png?sig=abc" on <img>.',
			'Part of the page would be missing: this HTML has src="…" on <img>.',
		],
		[
			'Part of the page would be missing: this HTML has url(https://files.test/okafor.png?sig=abc) in <style>.',
			'Part of the page would be missing: this HTML has url(…) in <style>.',
		],
		[
			'Remove these characters or send a PDF: 张 三 ， 您 好 🎉',
			'Remove these characters or send a PDF.',
		],
		[
			'Letters over 47 pages don’t fit – send a PDF: two files work.',
			'Letters over 47 pages don’t fit – send a PDF: two files work.',
		],
	])(
		'takes what the API quotes from the letter out of %j',
		async (fix, kept) => {
			answer([refusal('html_invalid', { fix }), { status: 422 }]);
			const error = await caught(sdk(testKey).mail.create(letter));
			expect(error).toMatchObject({
				message: `MailmanAPI answered 422 html_invalid. It was refused. ${kept}`,
				body: { error: { fix: kept } },
			});
		},
	);

	it('keeps the 401 of a wrong key', async () => {
		answer([refusal('invalid_api_key'), { status: 401 }]);
		const error = await caught(sdk(testKey).quotes.create(price));
		expect(error).toMatchObject({ status: 401 });
	});

	it('refuses something that is no MailmanAPI key without sending it', async () => {
		const spy = answer([quoteReply]);
		const error = await caught(sdk('sk_other').quotes.create(price));
		expect(error?.name).toBe('AuthMissingError');
		expect(String(error)).not.toContain('sk_other');
		expect(spy).not.toHaveBeenCalled();
	});

	it('waits out a short 429 and sends the same letter again', async () => {
		const spy = answer(
			[
				refusal('rate_limited', { retry_after: 1 }),
				{ status: 429, headers: { 'Retry-After': '1' } },
			],
			[draftReply, { status: 201 }],
		);
		await sdk(testKey).mail.create(letter);
		expect(spy).toHaveBeenCalledTimes(2);
		expect(sent(spy, 1).headers.get('idempotency-key')).toBe(
			sent(spy, 0).headers.get('idempotency-key'),
		);
	});

	it('does not sit out an hour, and passes the wait on', async () => {
		const spy = answer([
			refusal('rate_limited', { retry_after: 3600 }),
			{ status: 429, headers: { 'Retry-After': '3600' } },
		]);
		const error = await caught(sdk().quotes.create(price));
		expect(error).toMatchObject({ status: 429, retryAfter: 3_600_000 });
		expect(spy).toHaveBeenCalledTimes(1);
	});

	it('tries once more after a 5xx or a lost connection, never after a refusal', async () => {
		const answered = (status: number) =>
			new ApiError(
				{ method: 'POST', url: '' },
				{ url: '', ok: false, status, statusText: '', body: {} },
				'',
			);
		const retries = async (error: Error) =>
			(
				await Object.values(errorHandlers)
					.find(({ match }) => match(error))
					?.handler(error)
			)?.maxRetries;
		expect(await retries(answered(503))).toBe(1);
		for (const status of [400, 401, 403, 404, 409, 422, 429, 501])
			expect(await retries(answered(status))).toBe(0);

		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockRejectedValue(new TypeError('fetch failed'));
		const lost = await caught(sdk(testKey).mail.create(letter));
		expect(lost).toBeInstanceOf(Error);
		expect(spy).toHaveBeenCalledTimes(2);
	});
});

describe('docs', () => {
	it.each(Object.entries(docs.apiExamples))(
		'the example of %s is valid input',
		(name, { args }) => {
			const schemas = Object.entries(mailmanApiEndpointSchemas);
			const input = schemas.find(([id]) => id === name)?.[1].input;
			expect(input?.safeParse(args).success).toBe(true);
		},
	);
});
