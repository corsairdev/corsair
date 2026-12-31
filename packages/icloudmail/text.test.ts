import type { MessageStructureObject } from 'imapflow';
import { withoutHeaders } from './compose';
import { imapFailure, mailAddress, packLogin, readLogin } from './connection';
import { byMailbox, messageId, parseMessageId } from './ids';
import { attachmentName, contents, isInline } from './read';
import {
	decodeCharset,
	decodeTransfer,
	htmlToText,
	oneLine,
	unwrap,
} from './text';

const bytes = (text: string) => Buffer.from(text, 'latin1');

describe('decoding', () => {
	it('reads base64 and quoted-printable, also when the end was cut off', () => {
		const words = Buffer.from('Hej då, världen').toString('base64');
		expect(decodeTransfer(bytes(words), 'BASE64').toString()).toBe(
			'Hej då, världen',
		);
		expect(
			decodeTransfer(bytes(words.slice(0, 10)), 'base64', true).toString(),
		).toBe('Hej d\ufffd'.slice(0, 5) + '\ufffd');
		expect(
			decodeTransfer(
				bytes('caf=C3=A9 =\r\nnice  \r\nend'),
				'quoted-printable',
			).toString(),
		).toBe('café nice\r\nend');
		expect(
			decodeTransfer(bytes('caf=C3=A'), 'quoted-printable', true).toString(
				'latin1',
			),
		).toBe('caf\u00c3');
	});

	it('keeps the end of a short part that came whole', () => {
		for (const word of ['Hello', 'Hi', 'H', 'Hej då', '日本語'])
			expect(
				decodeTransfer(
					bytes(Buffer.from(word).toString('base64')),
					'base64',
					true,
				).toString(),
			).toBe(word);
		expect(
			decodeTransfer(bytes('caf=C3=A9'), 'quoted-printable', true).toString(),
		).toBe('café');
	});

	it('reads old charsets, and one nobody knows as UTF-8', () => {
		expect(decodeCharset(bytes('caf\u00e9'), 'ISO-8859-1')).toBe('café');
		expect(
			decodeCharset(Buffer.from([0x93, 0xfa, 0x96, 0x7b]), 'shift_jis'),
		).toBe('日本');
		expect(decodeCharset(Buffer.from('café'), 'x-nobody')).toBe('café');
	});
});

describe('htmlToText', () => {
	it('keeps the words, lines and links', () => {
		expect(
			htmlToText(`<html><head><title>No</title><style>p{color:red}</style></head>
<body><h1>Hi&nbsp;&amp; bye</h1><p>One<br>Two</p><ul><li>a</li><li>b</li></ul>
<script>alert(1)</script><!-- no --><a href="https://x.example/p">Read more</a>
<a href="https://x.example">https://x.example</a> &#8364;5 &#x1F600; &unknown;</body></html>`),
		).toBe(
			'Hi & bye\nOne\nTwo\n\n- a\n- b\nRead more (https://x.example/p) https://x.example €5 😀 &unknown;',
		);
	});

	it.each([
		['<', '<'.repeat(400_000)],
		['<a ', '<a '.repeat(150_000)],
		['<a href=', '<a href='.repeat(60_000)],
		['one link tag full of links', `<a ${'href=http:x'.repeat(40_000)}`],
		['the same, closed', `<a ${' href=http:x'.repeat(40_000)}>x</a>`],
		['<style>', '<style>'.repeat(60_000)],
		['<!--', '<!--'.repeat(100_000)],
		['spaces', ' '.repeat(400_000)],
	])('stays quick on a page of %s', (_name, html) => {
		const started = Date.now();
		htmlToText(html);
		decodeTransfer(bytes(html), 'quoted-printable');
		expect(Date.now() - started).toBeLessThan(1_500);
	});

	it('keeps its place in Turkish text, and reads on after an unclosed head', () => {
		expect(
			htmlToText(
				`${'İ'.repeat(30)}<style>p{color:red}</style><p>Merhaba dünya</p>`,
			),
		).toBe(`${'İ'.repeat(30)}Merhaba dünya`);
		expect(
			htmlToText('<html><head><meta x><body><p>Hello</p></body></html>'),
		).toBe('Hello');
	});

	it('joins the lines of a flowed message', () => {
		expect(
			unwrap(
				'> a long \r\n> line\r\nhttps://x.example/ \r\nabc\r\n-- \r\nBo',
				true,
			),
		).toBe('> a longline\nhttps://x.example/abc\n-- \nBo');
		expect(unwrap('one \ntwo\n three', false)).toBe('one two\nthree');
	});

	it('cuts a preview at the length asked for', () => {
		expect(oneLine('a\n b   c', 10)).toBe('a b c');
		expect(oneLine('abcdefghij', 5)).toBe('abcd…');
	});
});

describe('contents', () => {
	const leaf = (
		type: string,
		part: string,
		more: Partial<MessageStructureObject> = {},
	): MessageStructureObject => ({ type, part, ...more });
	const multi = (
		type: string,
		...childNodes: MessageStructureObject[]
	): MessageStructureObject => ({ type: `multipart/${type}`, childNodes });

	it('reads text on both sides of a picture, as Apple Mail sends it', () => {
		const found = contents(
			multi(
				'mixed',
				leaf('text/plain', '1'),
				leaf('image/jpeg', '2', { disposition: 'inline' }),
				leaf('text/plain', '3'),
			),
		);
		expect(found.segments.map((s) => s.plain[0]?.part)).toEqual(['1', '3']);
		expect(found.attachments.map((a) => a.part)).toEqual(['2']);
	});

	it('keeps an attached text file or message apart from the words', () => {
		const found = contents(
			multi(
				'mixed',
				multi(
					'alternative',
					leaf('text/plain', '1.1'),
					leaf('text/html', '1.2'),
				),
				leaf('text/plain', '2', {
					dispositionParameters: { filename: 'a.txt' },
				}),
				leaf('message/rfc822', '3', { envelope: { subject: 'Old mail' } }),
			),
		);
		expect(found.segments).toHaveLength(1);
		expect(found.segments[0]).toMatchObject({
			plain: [{ part: '1.1' }],
			html: [{ part: '1.2' }],
		});
		expect(found.attachments.map(attachmentName)).toEqual([
			'a.txt',
			'Old mail.eml',
		]);
	});

	it('keeps every HTML part around a file, as Apple Mail splits them', () => {
		const found = contents(
			multi(
				'alternative',
				leaf('text/plain', '1'),
				multi(
					'mixed',
					leaf('text/html', '2.1'),
					leaf('application/pdf', '2.2', { disposition: 'inline' }),
					leaf('text/html', '2.3'),
				),
			),
		);
		expect(found.segments).toMatchObject([
			{ plain: [{ part: '1' }], html: [{ part: '2.1' }, { part: '2.3' }] },
		]);
		expect(found.attachments.map((a) => a.part)).toEqual(['2.2']);
	});

	it('takes only a picture of the message itself for inline', () => {
		const part = (type: string, more: Partial<MessageStructureObject>) =>
			isInline({ type, part: '2', ...more });
		expect(part('image/png', { id: '<a>', disposition: 'inline' })).toBe(true);
		expect(part('application/pdf', { id: '<f_1>' })).toBe(false);
		expect(part('image/png', { id: '<f_1>', disposition: 'attachment' })).toBe(
			false,
		);
		expect(part('image/jpeg', { disposition: 'inline' })).toBe(false);
	});

	it('numbers a message of one part 1, and stops in a bottomless one', () => {
		expect(contents({ type: 'text/html' }).segments[0]?.html[0]?.part).toBe(
			'1',
		);
		let deep: MessageStructureObject = leaf('text/plain', '1');
		for (let i = 0; i < 5_000; i++) deep = multi('mixed', deep);
		expect(contents(deep).segments).toEqual([]);
		expect(contents(undefined)).toEqual({ segments: [], attachments: [] });
	});
});

describe('ids and login', () => {
	it('carries the mailbox, its numbering and the message', () => {
		const ref = {
			mailbox: 'Räksmörgås/2027',
			uidValidity: '18446744073709',
			uid: 7,
		};
		expect(parseMessageId(messageId(ref))).toEqual(ref);
		const other = { ...ref, mailbox: 'INBOX' };
		const ids = [ref, other, ref].map(messageId);
		expect([...byMailbox(ids).values()]).toEqual([[ref], [other]]);
		for (const bad of ['', 'a.b.c', 'a.1.0', '../x.1.2', 'a.1.2.3'])
			expect(() => parseMessageId(bad)).toThrow('not a message id');
	});

	it('takes an address or the name before it', () => {
		expect(mailAddress(' Ana@Me.com ')).toBe('ana@me.com');
		expect(mailAddress('ana')).toBe('ana@icloud.com');
		for (const bad of [
			'',
			'  ',
			null,
			undefined,
			'a b',
			'a@b@c',
			'x'.repeat(400),
		])
			expect(mailAddress(bad)).toBeNull();
		const login = { email: EMAIL_WITH_PLUS, password: 'a:b-c' };
		expect(readLogin(packLogin(login))).toEqual(login);
	});
	const EMAIL_WITH_PLUS = 'ana+x@icloud.com';
});

describe('withoutHeaders', () => {
	const raw = bytes(
		'To: a@b.c\r\nBcc: x@y.z,\r\n w@y.z\r\nSubject: Hi\r\n\r\nBcc: body\r\n',
	);

	it('takes a header with all its lines, and leaves the body', () => {
		expect(withoutHeaders(raw, ['bcc'], { Date: 'now' }).toString()).toBe(
			'Date: now\r\nTo: a@b.c\r\nSubject: Hi\r\n\r\nBcc: body\r\n',
		);
	});
});

describe('withoutHeaders on odd drafts', () => {
	it.each([
		['bare line feeds', 'To: a@b.c\nBcc: x@y.z\n\nHi'],
		['a space before the colon', 'To: a@b.c\r\nBcc : x@y.z\r\n\r\nHi'],
	])('takes Bcc off a draft with %s', (_name, draft) => {
		expect(withoutHeaders(bytes(draft), ['bcc']).toString()).toBe(
			'To: a@b.c\r\n\r\nHi',
		);
	});

	it('refuses to go on when a Bcc line would stay', () => {
		expect(() =>
			withoutHeaders(bytes('To: a@b.c\rBcc: x@y.z\r\n\r\nHi'), ['bcc']),
		).toThrow('not sent');
	});
});

describe('imapFailure', () => {
	it('never repeats what the server said about a mailbox', () => {
		const error = imapFailure(
			'messages.move',
			Object.assign(new Error('Command failed'), {
				responseStatus: 'NO',
				responseText: 'Secret project is locked',
			}),
			true,
		) as Error;
		expect(error).toMatchObject({ status: 502 });
		expect(JSON.stringify(error) + error.message).not.toContain('Secret');
	});

	it('warns after a write that the change may be in', () => {
		const lost = Object.assign(new Error('x'), { code: 'NoConnection' });
		expect((imapFailure('a', lost, true) as Error).message).toContain(
			'may have gone through',
		);
		expect((imapFailure('a', lost, false) as Error).message).toContain(
			'Try again',
		);
	});
});
