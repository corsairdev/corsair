// Answers RingCentral can give besides the documented one (review 6 of #3282): a write's
// answer of another shape keeps none of the fields reads leave out (Y110), an empty 2xx is
// a success on reads and writes (Y105), a body is decoded once, and the error scrub keeps
// RingCentral's reason whole (Y106) and exempts a documented value only under its own field.
// Every call goes through the real operation, client and core transport; only fetch is fake.
import type { ApiError } from 'corsair/http';
import { createRingCentralOperation } from './endpoints';
import type { RingCentralContext } from './index';

const KEY = 'rc_test_access_token_7Hq2';
let sent: Array<{ url: string; method: string }> = [];

/** Answers every call with `body` as is (`null` for no body), under `contentType`. */
function answer(
	status: number,
	body: string | null,
	contentType: string | undefined = 'application/json',
) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({ url: String(input), method: String(init?.method ?? 'GET') });
		return new Response(body, {
			status,
			headers: contentType ? { 'content-type': contentType } : {},
		});
	});
}

function context(): RingCentralContext {
	return {
		key: KEY,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as RingCentralContext;
}

// `unknown` because each case passes its own operation's arguments.
const run = (id: string, args: Record<string, unknown>) =>
	createRingCentralOperation(id as never)(context(), args as never);

const note = (id: string, why: string) =>
	`RingCentral answered ${id} with a 2xx, so the change took effect, but ${why}. Don't send it again; read the record to see its state.`;

beforeEach(() => {
	sent = [];
});
afterEach(() => {
	jest.restoreAllMocks();
});

describe("a write's unexpected answer loses the fields reads leave out (Y110)", () => {
	const BRIDGE_ARGS = {
		accountId: '~',
		extensionId: '~',
		name: 'Weekly Meeting with Joseph',
		security: { passwordProtected: true, password: 'Wq123ygs15' },
	};

	it('videoBridges.create with a numeric id: no password, join link or host PIN', async () => {
		// `id` is a number where the spec says string, so the answer doesn't parse.
		answer(
			200,
			JSON.stringify({
				id: 123,
				name: 'Weekly Meeting with Joseph',
				security: { passwordProtected: true, password: 'SECRET-PW-123' },
				discovery: { web: 'https://v.ringcentral.com/join/123?pw=abc' },
				pins: { pstn: { host: '9998887', participant: '013409241367' } },
			}),
		);
		const result = await run('videoBridges.create', BRIDGE_ARGS);
		expect(result).toEqual({
			landed: true,
			note: note(
				'videoBridges.create',
				'its answer did not match the documented response',
			),
			answer: {
				id: 123,
				name: 'Weekly Meeting with Joseph',
				security: { passwordProtected: true },
				pins: { pstn: { participant: '013409241367' } },
			},
		});
		const text = JSON.stringify(result);
		expect(text).not.toContain('SECRET-PW-123');
		expect(text).not.toContain('pw=abc');
		expect(text).not.toContain('9998887');
	});

	it('the same answer with a string id parses, and loses the same fields', async () => {
		answer(
			200,
			JSON.stringify({
				id: '123',
				name: 'Weekly Meeting with Joseph',
				security: { passwordProtected: true, password: 'SECRET-PW-123' },
				discovery: { web: 'https://v.ringcentral.com/join/123?pw=abc' },
				pins: { pstn: { host: '9998887', participant: '013409241367' } },
			}),
		);
		const text = JSON.stringify(await run('videoBridges.create', BRIDGE_ARGS));
		expect(text).not.toContain('landed');
		expect(text).not.toContain('SECRET-PW-123');
		expect(text).not.toContain('pw=abc');
		expect(text).not.toContain('9998887');
	});

	it('subscriptions.create with a numeric id: no PubNub keys or verification token', async () => {
		answer(
			200,
			JSON.stringify({
				id: 7,
				status: 'Active',
				eventFilters: ['/restapi/v1.0/account/~/extension/~/presence'],
				deliveryMode: {
					transportType: 'PubNub',
					encryption: true,
					address: '1234567890123456_abcdef12',
					subscriberKey: 'sub-c-7f3a9c2e-5b1d-4086',
					secretKey: 'sec-c-2b9d4e1f-8a6c-4f3d',
					encryptionKey: 'ZW5jcnlwdGlvbi1rZXktZm9yLXRlc3Q=',
					encryptionAlgorithm: 'AES',
					verificationToken: 'rc-verify-7f3a9c2e5b1d4086',
				},
			}),
		);
		const result = await run('subscriptions.create', {
			eventFilters: ['/restapi/v1.0/account/~/extension/~/presence'],
			deliveryMode: { transportType: 'PubNub', encryption: true },
		});
		expect(result).toEqual({
			landed: true,
			note: note(
				'subscriptions.create',
				'its answer did not match the documented response',
			),
			answer: {
				id: 7,
				status: 'Active',
				eventFilters: ['/restapi/v1.0/account/~/extension/~/presence'],
				deliveryMode: {
					transportType: 'PubNub',
					encryption: true,
					address: '1234567890123456_abcdef12',
					encryptionAlgorithm: 'AES',
				},
			},
		});
	});

	it('an answer that is JSON but broken comes back as text, said to have landed (sms.send)', async () => {
		answer(200, '{"id": 1724099032020, "messageStatus": "Queued"');
		await expect(
			run('sms.send', {
				accountId: '~',
				extensionId: '~',
				from: { phoneNumber: '+16505550100' },
				to: [{ phoneNumber: '+14155550123' }],
				text: 'Your appointment is confirmed for 3 PM.',
			}),
		).resolves.toEqual({
			landed: true,
			note: note('sms.send', 'its answer was not JSON'),
			answer: '{"id": 1724099032020, "messageStatus": "Queued"',
		});
	});
});

describe('an empty 2xx is a success on any route (Y105)', () => {
	it('a read answering 204, or 200 with no body', async () => {
		answer(204, null, undefined);
		await expect(run('account.get', { accountId: '~' })).resolves.toEqual({
			success: true,
		});
		answer(200, '', 'application/json');
		await expect(run('account.get', { accountId: '~' })).resolves.toEqual({
			success: true,
		});
	});

	it('a write answering 204, or 201 with no body', async () => {
		const sms = {
			accountId: '~',
			extensionId: '~',
			from: { phoneNumber: '+16505550100' },
			to: [{ phoneNumber: '+14155550123' }],
			text: 'Your appointment is confirmed for 3 PM.',
		};
		answer(204, null, undefined);
		await expect(run('sms.send', sms)).resolves.toEqual({ success: true });
		answer(201, '', 'application/json');
		await expect(run('sms.send', sms)).resolves.toEqual({ success: true });
	});
});

describe('a body is decoded once', () => {
	it('a JSON string holding an object is a string, not the object (account.get)', async () => {
		answer(200, JSON.stringify('{"id":"1"}'));
		await expect(run('account.get', { accountId: '~' })).rejects.toThrow(
			/account\.get response did not match its documented schema/,
		);
	});

	it('a read whose body is broken JSON is an error, not a success', async () => {
		answer(200, '{"id": "1", ');
		await expect(run('account.get', { accountId: '~' })).rejects.toThrow(
			'RingCentral account.get answered with a body that is not JSON',
		);
	});
});

describe('error scrub', () => {
	it('keeps the reason whole when an id and a name are a space or a dash (Y106)', async () => {
		answer(
			400,
			JSON.stringify({
				errorCode: 'CMN-101',
				message:
					'Parameter [inReplyToContentId] value " " is invalid - the content - and its thread - were not found',
			}),
		);
		const error = (await run('socialContents.create', {
			body: 'Thanks, we will call you back.',
			inReplyToContentId: ' ',
			authorIdentityId: '-',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			'RingCentral 400: CMN-101 Parameter [inReplyToContentId] value " " is invalid - the content - and its thread - were not found',
		);

		answer(
			400,
			JSON.stringify({
				errorCode: 'CMN-101',
				message:
					'Parameter [firstName] value " " is invalid - a contact needs a name - not a blank',
			}),
		);
		const named = (await run('contacts.create', {
			accountId: '~',
			extensionId: '~',
			firstName: ' ',
			lastName: '-',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(named.message).toBe(
			'RingCentral 400: CMN-101 Parameter [firstName] value " " is invalid - a contact needs a name - not a blank',
		);
	});

	it('exempts a documented value only under its own field: `now` stays as creationTimeTo, not as pageToken (Y81)', async () => {
		const refusal = (field: string) =>
			JSON.stringify({
				errorCode: 'CMN-101',
				message: `Parameter [${field}] value 'now' is invalid`,
			});
		answer(400, refusal('pageToken'));
		const cursor = (await run('tasks.list', {
			chatId: '1586847746',
			pageToken: 'now',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(cursor.message).toBe(
			"RingCentral 400: CMN-101 Parameter [pageToken] value '[REDACTED]' is invalid",
		);

		answer(400, refusal('creationTimeTo'));
		const time = (await run('tasks.list', {
			chatId: '1586847746',
			creationTimeTo: 'now',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(time.message).toBe(
			"RingCentral 400: CMN-101 Parameter [creationTimeTo] value 'now' is invalid",
		);
	});
});

describe("request fields keep the spec's format (Y103)", () => {
	it('refuses a date-time that is not one before sending, and takes one with or without an offset', async () => {
		answer(
			200,
			JSON.stringify({ uri: 'x', records: [], paging: {}, navigation: {} }),
		);
		await expect(
			run('callLog.list', {
				accountId: '~',
				extensionId: '~',
				dateFrom: 'yesterday',
			}),
		).rejects.toThrow(
			'Invalid input for ringcentral callLog.list: dateFrom: Invalid date-time: expected ISO 8601, e.g. 2026-04-09T10:00:00Z',
		);
		expect(sent).toHaveLength(0);
		for (const dateFrom of [
			'2026-04-09T10:00:00Z',
			'2026-04-09T10:00:00.534+02:00',
			'2016-02-23T00:00:00',
		]) {
			await run('callLog.list', { accountId: '~', extensionId: '~', dateFrom });
		}
		expect(sent).toHaveLength(3);
	});

	it('refuses an email or a web page that is not one (contacts.create)', async () => {
		answer(200, '{}');
		await expect(
			run('contacts.create', {
				accountId: '~',
				extensionId: '~',
				email: 'dana at acme',
			}),
		).rejects.toThrow(
			'Invalid input for ringcentral contacts.create: email: Invalid email address',
		);
		await expect(
			run('contacts.create', {
				accountId: '~',
				extensionId: '~',
				webPage: 'acme',
			}),
		).rejects.toThrow(
			'Invalid input for ringcentral contacts.create: webPage: Invalid URL: expected an absolute URL',
		);
		expect(sent).toHaveLength(0);
	});
});
