import { logEventFromContext } from 'corsair/core';
import { ATTACHMENTS_MAX_BYTES, composeEmail } from './compose';
import { create, send as sendDraft, update } from './drafts';
import { send } from './messages';
import { GmailEndpointInputSchemas } from './types';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

// Not valid UTF-8, so a text round trip would lose them.
const PDF = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0xff, 0xfe, 0x00, 0x80]);
const pdf = {
	base64: Buffer.from(PDF).toString('base64'),
	filename: 'offer letter.pdf',
	contentType: 'application/pdf',
};

type Sent = { url: URL; method: string; type: string; body: string };
const sent: Sent[] = [];
const originalFetch = global.fetch;

beforeEach(() => {
	sent.length = 0;
	jest.mocked(logEventFromContext).mockClear();
	global.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
		const request = new Request(input, init);
		sent.push({
			url: new URL(request.url),
			method: request.method,
			type: request.headers.get('content-type') ?? '',
			body: Buffer.from(await request.arrayBuffer()).toString('latin1'),
		});
		return Response.json({ id: 'm1', threadId: 't1' });
	}) as typeof fetch;
});
afterEach(() => {
	global.fetch = originalFetch;
});

const ctx = {
	key: 'token',
	db: {},
	endpoints: {
		messages: { get: jest.fn() },
		drafts: { get: jest.fn() },
	},
	// any: a stand-in for the bound plugin context, with only what these calls read
} as any;

const decode = (raw: string) => Buffer.from(raw, 'base64url').toString('utf8');
const posted = () => JSON.parse(sent[0]?.body ?? '{}');
/** An email's headers, unfolded, and the rest. */
function split(email: string) {
	const at = email.indexOf('\r\n\r\n');
	return {
		headers: email.slice(0, at).replace(/\r\n /g, ' ').split('\r\n'),
		body: email.slice(at + 4),
	};
}

describe('messages.send with fields', () => {
	it('sends to, subject and text as an email, in the JSON body as before', async () => {
		await send(ctx, {
			to: ['ada@example.com', 'Bob <bob@example.com>'],
			cc: 'team@example.com',
			subject: 'Q3 numbers',
			text: 'Hi Ada,\nHere they are.',
			threadId: 't1',
		});
		expect(sent[0]?.url.href).toBe(
			'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
		);
		expect(posted().threadId).toBe('t1');
		const { headers, body } = split(decode(posted().raw));
		expect(headers).toEqual([
			'To: ada@example.com, Bob <bob@example.com>',
			'Cc: team@example.com',
			'Subject: Q3 numbers',
			'MIME-Version: 1.0',
			'Content-Type: text/plain; charset=utf-8',
			'Content-Transfer-Encoding: base64',
		]);
		expect(Buffer.from(body, 'base64').toString()).toBe(
			'Hi Ada,\nHere they are.',
		);
	});

	it('sends an email with files as bytes to the upload address, the thread beside it, and logs no file content', async () => {
		await send(ctx, {
			to: 'ada@example.com',
			subject: 'Offer',
			html: '<p>Attached.</p>',
			attachments: [pdf],
			threadId: 't1',
		});
		const [call] = sent;
		expect(call?.url.href).toBe(
			'https://gmail.googleapis.com/upload/gmail/v1/users/me/messages/send?uploadType=multipart',
		);
		const boundary = /^multipart\/related; boundary=(\S+)$/.exec(
			call?.type ?? '',
		)?.[1];
		expect(boundary).toBeTruthy();
		const [, json, email, end] = (call?.body ?? '').split(`--${boundary}`);
		expect(json).toBe(
			'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n{"threadId":"t1"}\r\n',
		);
		expect(email).toMatch(
			/^\r\nContent-Type: message\/rfc822\r\n\r\nTo: ada@example\.com\r\n/,
		);
		expect(email).toContain(Buffer.from(PDF).toString('base64'));
		expect(end).toBe('--\r\n');
		const logged = JSON.stringify(
			jest.mocked(logEventFromContext).mock.calls[0]?.[2],
		);
		expect(JSON.parse(logged)).toEqual({
			threadId: 't1',
			recipients: 1,
			attachments: 1,
		});
		expect(logged).not.toContain(pdf.base64);
	});

	it('still sends a raw message exactly as given', async () => {
		await send(ctx, { raw: 'VG86IGFAYi5j', threadId: 't9' });
		expect(posted()).toEqual({ raw: 'VG86IGFAYi5j', threadId: 't9' });
	});

	it('refuses raw together with fields, and an email to nobody, before anything is sent', async () => {
		await expect(
			send(ctx, { raw: 'VG86IGFAYi5j', attachments: [pdf] }),
		).rejects.toThrow(/raw is a whole email already.*attachments/);
		await expect(send(ctx, { subject: 'x', text: 'y' })).rejects.toThrow(
			/to, cc or bcc/,
		);
		await expect(send(ctx, { to: [], text: 'y' })).rejects.toThrow(
			/to, cc or bcc/,
		);
		expect(sent).toEqual([]);
	});
});

describe('drafts', () => {
	it('creates and replaces a draft from the same fields, with and without files', async () => {
		await create(ctx, {
			draft: { message: { to: 'a@example.com', subject: 'Hi', text: 'x' } },
		});
		expect(decode(posted().message.raw)).toContain('Subject: Hi\r\n');
		await update(ctx, {
			id: 'd1',
			draft: { message: { to: 'a@example.com', attachments: [pdf] } },
		});
		expect(sent[1]?.method).toBe('PUT');
		expect(sent[1]?.url.href).toBe(
			'https://gmail.googleapis.com/upload/gmail/v1/users/me/drafts/d1?uploadType=multipart',
		);
		expect(sent[1]?.body).toContain('\r\n\r\n{"message":{}}\r\n');
	});

	it('saves a draft with no recipient yet, and sends raw drafts and drafts by id as before', async () => {
		await create(ctx, { draft: { message: { text: 'later' } } });
		expect(decode(posted().message.raw)).toMatch(/^Subject: \r\n/);
		sent.length = 0;
		await create(ctx, { draft: { message: { raw: 'abc', threadId: 't' } } });
		expect(posted()).toEqual({ message: { raw: 'abc', threadId: 't' } });
		sent.length = 0;
		await sendDraft(ctx, { id: 'd1' });
		expect(posted()).toEqual({ id: 'd1' });
	});
});

describe('composeEmail', () => {
	it('keeps text and HTML as two versions of one body, beside the files', async () => {
		const email = await composeEmail({
			to: 'a@example.com',
			text: 'plain',
			html: '<b>rich</b>',
			attachments: [pdf, { ...pdf, filename: 'b.pdf' }],
		});
		const kinds = [...email.matchAll(/^Content-Type: ([^;\r]+)/gm)].map(
			(m) => m[1],
		);
		expect(kinds).toEqual([
			'multipart/mixed',
			'multipart/alternative',
			'text/plain',
			'text/html',
			'application/pdf',
			'application/pdf',
		]);
	});

	it('names files and people in any language, and keeps lines within what mail servers take', async () => {
		const email = await composeEmail({
			to: 'José Núñez <jose@example.com>',
			subject: `Résumé ${'日本語'.repeat(30)}`,
			text: 'é'.repeat(500),
			attachments: [{ ...pdf, filename: '履歴書 "final".pdf' }],
		});
		expect(email).toMatch(/To: =\?UTF-8\?B\?[^?]+\?= <jose@example\.com>/);
		expect(email).toContain(
			"attachment;\r\n filename*=UTF-8''%E5%B1%A5%E6%AD%B4%E6%9B%B8%20%22final%22.pdf\r\n",
		);
		expect(email).not.toContain('filename="');
		for (const line of email.split('\r\n')) {
			expect(line.length).toBeLessThanOrEqual(200);
			expect(line).toMatch(/^[\x20-\x7e]*$/);
		}
	});

	it('reads a quoted name, and an address of any length in no time', async () => {
		const { headers } = split(
			await composeEmail({ to: ['"Zoë, Ops" <zoe@example.com>'] }),
		);
		expect(headers[0]).toBe(
			`To: =?UTF-8?B?${Buffer.from('Zoë, Ops').toString('base64')}?= <zoe@example.com>`,
		);
		const started = Date.now();
		await expect(
			composeEmail({ to: `é${' '.repeat(200_000)}x` }),
		).rejects.toThrow(/address too long/);
		expect(Date.now() - started).toBeLessThan(1_000);
	});

	it('keeps every line under the 998 characters mail allows, however long a value is', async () => {
		const email = await composeEmail({
			to: `${'Ada '.repeat(400)}<ada@example.com>`,
			subject: 'x'.repeat(3_000),
			attachments: [
				{ ...pdf, filename: `${'履'.repeat(250)}.pdf` },
				{ ...pdf, filename: `${'a'.repeat(1_200)}.pdf` },
			],
		});
		for (const line of email.split('\r\n')) {
			expect(line.length).toBeLessThanOrEqual(998);
		}
		const edge = await composeEmail({
			to: `${'A'.repeat(599)} <${'a'.repeat(300)}@example.com>`,
		});
		for (const line of edge.split('\r\n')) {
			expect(line.length).toBeLessThanOrEqual(998);
		}
		const { headers } = split(email);
		const subject = headers.find((h) => h.startsWith('Subject: ')) ?? '';
		const decoded = [...subject.matchAll(/=\?UTF-8\?B\?([^?]+)\?=/g)]
			.map((m) => Buffer.from(m[1] ?? '', 'base64').toString())
			.join('');
		expect(decoded).toBe('x'.repeat(3_000));
		const pieces = [
			...email.matchAll(/filename\*\d+\*=(?:UTF-8\'\')?([^;\r]+)/g),
		];
		expect(decodeURIComponent(pieces.map((m) => m[1]).join(''))).toBe(
			`${'履'.repeat(250)}.pdf${'a'.repeat(1_200)}.pdf`,
		);
	});

	it('takes several people in one string, and a comma inside a name stays in the name', async () => {
		const to = async (value: string | string[]) =>
			split(await composeEmail({ to: value })).headers[0];
		expect(await to('ada@example.com, Bob <bob@example.com>,')).toBe(
			'To: ada@example.com, Bob <bob@example.com>',
		);
		expect(await to('"Lovelace, Ada" <ada@example.com>')).toBe(
			'To: "Lovelace, Ada" <ada@example.com>',
		);
		const many = Array.from({ length: 60 }, (_, i) => `p${i}@example.com`);
		expect(await to(many.join(','))).toBe(`To: ${many.join(', ')}`);
		// Too long to go out as it came, so its quotes go: the comma must not split it.
		const long = `Lovelace, ${'Ada '.repeat(150)}`.trim();
		const header = await to(`"${long}" <ada@example.com>`);
		expect(header).toMatch(/^To: (=\?UTF-8\?B\?[^?]+\?= )+<ada@example\.com>$/);
		const nick = await to(`"Zoë \\"Z\\" Ops" <zoe@example.com>`);
		expect(nick).toBe(
			`To: =?UTF-8?B?${Buffer.from('Zoë "Z" Ops').toString('base64')}?= <zoe@example.com>`,
		);
	});

	it('lets no field add a header of its own', async () => {
		for (const fields of [
			{ to: 'a@example.com\r\nBcc: spy@example.com' },
			{ to: 'a@example.com\n' },
			{ to: ['a@example.com'], cc: ['b@example.com\r\n'] },
			{ to: 'a@example.com', subject: 'Hi\nBcc: spy@example.com' },
			{ to: 'a@example.com', inReplyTo: '<x>\r\nBcc: spy@example.com' },
		]) {
			await expect(composeEmail(fields)).rejects.toThrow(/single line/);
		}
		const email = await composeEmail({
			to: 'a@example.com',
			attachments: [
				{
					...pdf,
					filename: 'a.pdf"\r\nBcc: spy@example.com',
					contentType: 'text/html\r\nBcc: spy@example.com',
				},
			],
		});
		expect(email).not.toMatch(/^Bcc:/m);
		expect(email).toContain('Content-Type: application/octet-stream');
	});

	it('threads a reply for every mail app, not only Gmail', async () => {
		const { headers } = split(
			await composeEmail({
				to: 'a@example.com',
				inReplyTo: '<abc@mail.example.com>',
			}),
		);
		expect(headers).toEqual(
			expect.arrayContaining([
				'In-Reply-To: <abc@mail.example.com>',
				'References: <abc@mail.example.com>',
			]),
		);
	});

	it('refuses more than 25 MB of files together, and says what to do', async () => {
		const half = {
			base64: Buffer.alloc(ATTACHMENTS_MAX_BYTES / 2 + 1).toString('base64'),
		};
		await expect(
			composeEmail({ to: 'a@example.com', attachments: [half, half] }),
		).rejects.toThrow(/over 25 MB together.*link/);
	});
});

describe('the input schemas', () => {
	it('take a link, the form an attachment from a chat arrives in, and a message with raw alone', () => {
		const parse = (input: unknown) =>
			GmailEndpointInputSchemas.messagesSend.safeParse(input).success;
		expect(
			parse({ to: 'a@example.com', attachments: ['https://x.test/a.pdf'] }),
		).toBe(true);
		expect(parse({ raw: 'abc' })).toBe(true);
		expect(parse({ to: 'a@example.com', attachments: [{ name: 'a' }] })).toBe(
			false,
		);
	});
});
