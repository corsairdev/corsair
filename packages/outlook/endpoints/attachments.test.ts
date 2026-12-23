import { ATTACHMENTS_MAX_BYTES } from './attachments';
import { addMailAttachment, createDraft, send } from './messages';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

const MB = 1024 * 1024;
const UPLOAD = 'https://outlook.office.com/api/v2.0/upload?token=abc';
const SMALL = Buffer.from([0x25, 0x50, 0x44, 0x46, 0xff, 0xfe, 0x00]);
const LARGE = Buffer.alloc(8 * MB, 7);
const file = (bytes: Buffer, filename: string) => ({
	base64: bytes.toString('base64'),
	filename,
	contentType: 'application/pdf',
});

type Sent = {
	call: string;
	body: Buffer;
	range: string | null;
	auth: boolean;
};
const sent: Sent[] = [];
let failPiece: number | undefined;
let refuseSession = false;
let busy = 0;
let retryAfter = '0';
let keepDraft = false;
const originalFetch = global.fetch;

beforeEach(() => {
	sent.length = 0;
	failPiece = undefined;
	refuseSession = false;
	busy = 0;
	retryAfter = '0';
	keepDraft = false;
	global.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
		const request = new Request(input, init);
		const url = new URL(request.url);
		sent.push({
			call: `${request.method} ${url.pathname}`,
			body: Buffer.from(await request.arrayBuffer()),
			range: request.headers.get('content-range'),
			auth: request.headers.has('authorization'),
		});
		if (request.method === 'DELETE' && keepDraft)
			return Response.json({ error: { message: 'no' } }, { status: 500 });
		if (request.url === UPLOAD) {
			if (busy > 0) {
				busy--;
				return new Response('slow down', {
					status: 429,
					headers: { 'retry-after': retryAfter },
				});
			}
			const pieces = sent.filter((s) => s.range).length;
			if (pieces === failPiece) return new Response('no', { status: 500 });
			const last = request.headers
				.get('content-range')
				?.endsWith(`-${LARGE.length - 1}/${LARGE.length}`);
			return new Response(null, {
				status: last ? 201 : 200,
				headers: last
					? {
							location:
								"https://outlook.office.com/api/v2.0/Users('u')/Messages('d1')/Attachments('att%3D1')",
						}
					: {},
			});
		}
		if (url.pathname.endsWith('/createUploadSession'))
			return refuseSession
				? Response.json({ error: { message: 'too small' } }, { status: 400 })
				: Response.json({ uploadUrl: UPLOAD });
		if (url.pathname.endsWith('/sendMail') || url.pathname.endsWith('/send'))
			return new Response(null, { status: 202 });
		return Response.json({ id: 'd1' }, { status: 201 });
	}) as typeof fetch;
});
afterEach(() => {
	global.fetch = originalFetch;
});

// any: a stand-in for the bound plugin context, with only what these calls read
const ctx = { key: 'token', db: {} } as any;
const calls = () => sent.map((s) => s.call);
const json = (i: number) => JSON.parse(sent[i]?.body.toString() ?? '{}');

describe('messages.send', () => {
	const mail = { to: 'ada@example.com', subject: 'Offer', body: 'Attached.' };

	it('puts small files in the one request, byte for byte', async () => {
		await send(ctx, { ...mail, attachments: [file(SMALL, 'offer.pdf')] });
		expect(calls()).toEqual(['POST /v1.0/me/sendMail']);
		const [attached] = json(0).message.attachments;
		expect(attached).toMatchObject({
			'@odata.type': '#microsoft.graph.fileAttachment',
			name: 'offer.pdf',
			contentType: 'application/pdf',
		});
		expect(Buffer.from(attached.contentBytes, 'base64').equals(SMALL)).toBe(
			true,
		);
	});

	it('sends an email with no files as it did before', async () => {
		await send(ctx, mail);
		expect(json(0).message).not.toHaveProperty('attachments');
		expect(json(0).saveToSentItems).toBe(true);
	});

	it('sends a large file in pieces to a draft, without the account token, then sends the draft', async () => {
		await send(ctx, {
			...mail,
			attachments: [file(SMALL, 'a.pdf'), file(LARGE, 'deck.pdf')],
		});
		expect(calls()).toEqual([
			'POST /v1.0/me/messages',
			'POST /v1.0/me/messages/d1/attachments',
			'POST /v1.0/me/messages/d1/attachments/createUploadSession',
			'PUT /api/v2.0/upload',
			'PUT /api/v2.0/upload',
			'PUT /api/v2.0/upload',
			'POST /v1.0/me/messages/d1/send',
		]);
		const pieces = sent.filter((s) => s.range);
		expect(pieces.map((p) => p.range)).toEqual([
			'bytes 0-3932159/8388608',
			'bytes 3932160-7864319/8388608',
			'bytes 7864320-8388607/8388608',
		]);
		expect(pieces.some((p) => p.auth)).toBe(false);
		expect(Buffer.concat(pieces.map((p) => p.body)).equals(LARGE)).toBe(true);
	});

	it('sends nothing and removes the draft when a piece fails', async () => {
		failPiece = 2;
		await expect(
			send(ctx, { ...mail, attachments: [file(LARGE, 'deck.pdf')] }),
		).rejects.toThrow(
			/^Uploading an attachment failed at byte 3932160 of 8388608: HTTP 500$/,
		);
		expect(calls().at(-1)).toBe('DELETE /v1.0/me/messages/d1');
		expect(calls()).not.toContain('POST /v1.0/me/messages/d1/send');
	});

	it('refuses over 25 MB together before anything is sent', async () => {
		const half = file(Buffer.alloc(ATTACHMENTS_MAX_BYTES / 2 + 1), 'half.bin');
		await expect(
			send(ctx, { ...mail, attachments: [half, half] }),
		).rejects.toThrow(/over 25 MB together/);
		expect(sent).toEqual([]);
	});
});

describe('when Outlook is busy or an upload fails', () => {
	const mail = {
		to: 'ada@example.com',
		subject: 'Offer',
		body: 'Attached.',
		attachments: [file(LARGE, 'deck.pdf')],
	};

	it('sends the refused piece again, not the whole call', async () => {
		busy = 2;
		await send(ctx, mail);
		expect(calls().filter((c) => c === 'POST /v1.0/me/messages')).toHaveLength(
			1,
		);
		expect(sent.filter((s) => s.range).map((s) => s.range)).toEqual([
			'bytes 0-3932159/8388608',
			'bytes 0-3932159/8388608',
			'bytes 0-3932159/8388608',
			'bytes 3932160-7864319/8388608',
			'bytes 7864320-8388607/8388608',
		]);
	});

	it('gives up after four tries with the status the retry rules read, and no upload address', async () => {
		busy = 99;
		const error = await send(ctx, mail).catch((e) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 0 });
		expect(JSON.stringify(error)).not.toContain('token=abc');
		expect(sent.filter((s) => s.range)).toHaveLength(4);
	});

	it('removes a draft it could not finish, and names it when that fails too', async () => {
		const draft = { subject: 'x', body: 'x', attachments: mail.attachments };
		failPiece = 1;
		await expect(createDraft(ctx, draft)).rejects.toThrow(/HTTP 500$/);
		expect(calls().at(-1)).toBe('DELETE /v1.0/me/messages/d1');
		sent.length = 0;
		keepDraft = true;
		await expect(createDraft(ctx, draft)).rejects.toThrow(
			/^An attachment could not be uploaded, .* still in Drafts, id d1$/,
		);
	});

	it('waits until the date Outlook gives, and leaves a long wait to the caller', async () => {
		busy = 1;
		retryAfter = new Date(Date.now() + 60_000).toUTCString();
		const error = await send(ctx, mail).catch((e) => e);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBeGreaterThan(50_000);
		expect(sent.filter((s) => s.range)).toHaveLength(1);
	});

	it('reads a date that names no zone as GMT, wherever it runs', async () => {
		busy = 1;
		// "Fri Dec 18 14:30:00 2026": asctime, which has no zone.
		const [day, date, month, year, time] = new Date(Date.now() + 60_000)
			.toUTCString()
			.replace(',', '')
			.split(' ');
		retryAfter = `${day} ${month} ${date} ${time} ${year}`;
		const error = await send(ctx, mail).catch((e) => e);
		expect(error.retryAfter).toBeGreaterThan(50_000);
		expect(error.retryAfter).toBeLessThanOrEqual(60_000);
	});

	it('says no, before anything is made, to a large send that should leave no copy', async () => {
		await expect(
			send(ctx, { ...mail, save_to_sent_items: false }),
		).rejects.toThrow(/always keeps a copy in Sent Items/);
		expect(sent).toEqual([]);
		await send(ctx, {
			...mail,
			save_to_sent_items: false,
			attachments: [file(SMALL, 'a.pdf')],
		});
		expect(json(0).saveToSentItems).toBe(false);
	});

	it('counts file names and people too', async () => {
		const name = `${'履'.repeat(250)}.docx`;
		await send(ctx, {
			...mail,
			body: 'x'.repeat(690_000),
			cc_emails: Array.from(
				{ length: 499 },
				(_, i) => `person${i}@example.com`,
			),
			attachments: Array.from({ length: 249 }, () =>
				file(Buffer.alloc(9_638), name),
			),
		});
		expect(calls()[0]).toBe('POST /v1.0/me/messages');
	});

	it('counts the text of a long email when it decides what fits in one request', async () => {
		await send(ctx, {
			...mail,
			body: 'x'.repeat(1_000_000),
			attachments: [file(Buffer.alloc(2_400_000), 'a.bin')],
		});
		expect(calls()[0]).toBe('POST /v1.0/me/messages');
	});
});

describe('drafts', () => {
	it('creates a draft with a small file in it, and adds a large one after', async () => {
		const draft = { subject: 'Offer', body: 'x' };
		await createDraft(ctx, { ...draft, attachments: [file(SMALL, 'a.pdf')] });
		expect(calls()).toEqual(['POST /v1.0/me/messages']);
		expect(json(0).attachments).toHaveLength(1);
		sent.length = 0;
		await createDraft(ctx, { ...draft, attachments: [file(LARGE, 'b.pdf')] });
		expect(json(0)).not.toHaveProperty('attachments');
		expect(calls()).toHaveLength(6);
		// Read again, so what comes back and is saved has the file.
		expect(calls().at(-1)).toBe('GET /v1.0/me/messages/d1');
	});

	it('attaches a file to a draft and answers with its id and name', async () => {
		const added = await addMailAttachment(ctx, {
			message_id: 'd1',
			file: file(LARGE, 'x.pdf'),
			name: 'deck.pdf',
		});
		expect(added).toMatchObject({ id: 'att=1', name: 'deck.pdf' });
		expect(json(0).AttachmentItem).toEqual({
			attachmentType: 'file',
			name: 'deck.pdf',
			size: LARGE.length,
			contentType: 'application/pdf',
		});
	});

	it('keeps an image shown in the message inline, small or large', async () => {
		const inline = { message_id: 'd1', isInline: true, contentId: 'logo' };
		await addMailAttachment(ctx, { ...inline, file: file(SMALL, 'a.png') });
		expect(json(0)).toMatchObject({ isInline: true, contentId: 'logo' });
		sent.length = 0;
		await addMailAttachment(ctx, { ...inline, file: file(LARGE, 'b.png') });
		expect(json(0).AttachmentItem).toMatchObject({
			isInline: true,
			contentId: 'logo',
		});
	});

	it('sends in one request only what fits in 4 MB, and falls back when Outlook calls a 3 MB file too small for a session', async () => {
		const just = { message_id: 'd1', file: file(Buffer.alloc(2_999_999), 'a') };
		await addMailAttachment(ctx, just);
		expect(calls()).toEqual(['POST /v1.0/me/messages/d1/attachments']);
		expect(sent[0]?.body.length).toBeLessThan(4 * MB);
		sent.length = 0;
		refuseSession = true;
		await addMailAttachment(ctx, {
			message_id: 'd1',
			file: file(Buffer.alloc(3_100_000), 'b'),
		});
		expect(calls().at(-1)).toBe('POST /v1.0/me/messages/d1/attachments');
		await expect(
			addMailAttachment(ctx, { message_id: 'd1', file: file(LARGE, 'c') }),
		).rejects.toThrow();
	});

	it('still takes contentBytes, and says so when there is nothing to attach', async () => {
		await addMailAttachment(ctx, {
			message_id: 'd1',
			name: 'a.txt',
			contentBytes: 'aGk=',
		});
		expect(json(0)).toMatchObject({ name: 'a.txt', contentBytes: 'aGk=' });
		await expect(
			addMailAttachment(ctx, { message_id: 'd1', name: 'a.txt' }),
		).rejects.toThrow(/pass file, contentBytes or item/);
	});
});
