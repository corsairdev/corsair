import { handleCorsairError } from '../core/errors/handler';
import {
	errorMessageForLog,
	summarizeForLog,
} from '../core/errors/log-summary';

// The default error handler logs where a call failed and a summary of its
// input. The input's free text (an issue body, an email) is the customer's and
// must not reach the log; ids and flags that identify the call are kept.

afterEach(() => {
	jest.restoreAllMocks();
});

describe('summarizeForLog: one-word text and links', () => {
	it('summarises one-word free text, keeps ids and choices', () => {
		expect(
			summarizeForLog({
				title: 'Confidential',
				body: 'HIV-positive',
				name: 'Jane',
				status: 'open',
				type: 'basketball_game',
				owner: 'corsairdev',
				order_id: 'o-123',
				ticker: 'KXNBAGAME-26DEC06LACMIN-MIN',
				tag: 'bug',
				word: 'Pending',
			}),
		).toEqual({
			title: '<text, 12 chars>',
			body: '<text, 12 chars>',
			name: '<text, 4 chars>',
			status: 'open',
			type: 'basketball_game',
			owner: 'corsairdev',
			order_id: 'o-123',
			ticker: 'KXNBAGAME-26DEC06LACMIN-MIN',
			tag: 'bug',
			word: '<text, 7 chars>',
		});
	});

	it("redacts a short signed link's query", () => {
		expect(
			summarizeForLog({ url: 'https://cdn.example/a?sig=short-secret' }),
		).toEqual({ url: 'https://cdn.example/a?[redacted]' });
	});
});

describe('summarizeForLog', () => {
	it('keeps owner/repo and numbers of an issue create, hides title and body', () => {
		const summary = summarizeForLog({
			owner: 'corsairdev',
			repo: 'corsair',
			title: 'Checkout fails for jane.doe@example.com',
			body: 'Steps:\n1. log in\n2. pay',
			labels: ['bug', 'p1'],
			assignees: ['octocat'],
			milestone: 3,
			draft: false,
			parent: null,
		});

		expect(summary).toEqual({
			owner: 'corsairdev',
			repo: 'corsair',
			title: '<text, 39 chars>',
			body: '<text, 23 chars>',
			labels: ['bug', 'p1'],
			assignees: ['octocat'],
			milestone: 3,
			draft: false,
			parent: null,
		});
	});

	it('hides addresses, credentials and key-shaped values', () => {
		expect(
			summarizeForLog({
				to: 'jane.doe@example.com',
				apiKey: 'short',
				access_token: 'abc',
				headers: { Authorization: 'Bearer x', cookie: 'a=b' },
				clientSecret: 42,
				id: 'cus_123',
				opaque: 'AbCdEf0123456789AbCdEf0123456789AbCd',
				'jane@example.com': 'value',
			}),
		).toEqual({
			to: '<email>',
			apiKey: '<redacted>',
			access_token: '<redacted>',
			headers: { Authorization: '<redacted>', cookie: '<redacted>' },
			clientSecret: '<redacted>',
			id: 'cus_123',
			opaque: '<redacted>',
			'<email>': '<text, 5 chars>',
		});
	});

	it('summarises bytes, long arrays, deep nesting and cycles', () => {
		const cyclic: Record<string, unknown> = { id: 'a' };
		cyclic.self = cyclic;

		expect(
			summarizeForLog({
				file: new Uint8Array(1024),
				buffer: Buffer.from('hello'),
				ids: Array.from({ length: 13 }, (_, i) => i),
				a: { b: { c: { d: { e: 'deep' } } } },
				when: new Date('2026-12-04T00:00:00Z'),
				cyclic,
			}),
		).toEqual({
			file: '<binary, 1024 bytes>',
			buffer: '<binary, 5 bytes>',
			ids: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, '<+3 more>'],
			a: { b: { c: { d: '<object, 1 keys>' } } },
			when: '2026-12-04T00:00:00.000Z',
			cyclic: { id: 'a', self: '<circular>' },
		});
	});
});

describe('errorMessageForLog', () => {
	it('redacts and keeps one line', () => {
		expect(
			errorMessageForLog(
				'Not Found: no user jane.doe@example.com\nwith token=abc123',
			),
		).toBe('Not Found: no user [email] with token [redacted]');
	});
});

describe('default error handler', () => {
	it('logs a summary of the input, not the input', async () => {
		const log = jest.spyOn(console, 'error').mockImplementation(() => {});

		const strategy = await handleCorsairError(
			new Error('Forbidden: Resource not accessible by integration'),
			'github',
			'issues.create',
			{
				owner: 'corsairdev',
				repo: 'corsair',
				title: 'Refund for jane.doe@example.com',
				body: 'Card ending 4242, order 991 was charged twice.',
			},
			{},
		);

		expect(strategy).toEqual({ maxRetries: 0 });
		expect(log).toHaveBeenCalledTimes(1);
		const [prefix, payload] = log.mock.calls[0] ?? [];
		expect(prefix).toBe('[corsair:github:issues.create]');
		expect(payload).toEqual({
			error: 'Forbidden: Resource not accessible by integration',
			input: {
				owner: 'corsairdev',
				repo: 'corsair',
				title: '<text, 31 chars>',
				body: '<text, 46 chars>',
			},
		});
		const logged = JSON.stringify(log.mock.calls);
		expect(logged).not.toContain('jane.doe');
		expect(logged).not.toContain('charged twice');
	});
});
