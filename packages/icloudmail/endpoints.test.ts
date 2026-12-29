import { execFileSync } from 'node:child_process';
import type { AddressInfo, Socket } from 'node:net';
import { connect, createServer } from 'node:net';
import { createSecureContext, TLSSocket } from 'node:tls';
import { createCorsair } from 'corsair/core';
import type { OpenConnection } from './connection';
import { packLogin, sendMailThrough, sendRaw, servers } from './connection';
import { EMAIL, FakeICloud, PASSWORD } from './fake-icloud';
import { icloudmail } from './index';

// Every call goes through the plugin, its schemas and the real mail libraries;
// only the server at the other end is ours.

let cloud: FakeICloud;
const real = structuredClone(servers);

beforeEach(async () => {
	cloud = new FakeICloud();
	const ports = await cloud.start();
	Object.assign(servers.imap, {
		host: '127.0.0.1',
		port: ports.imap,
		secure: false,
	});
	Object.assign(servers.smtp, {
		host: '127.0.0.1',
		port: ports.smtp,
		requireTLS: false,
	});
});
afterEach(async () => {
	await cloud.stop();
	Object.assign(servers.imap, real.imap);
	Object.assign(servers.smtp, real.smtp);
});

const api = (login: { email?: string; key?: string } = {}) =>
	createCorsair({
		plugins: [icloudmail({ email: EMAIL, key: PASSWORD, ...login })],
	}).icloudmail.api;

const mail = ({
	from = 'Bo Lund <bo@example.com>',
	to = EMAIL,
	subject = 'Lunch',
	text = 'Are you free on Friday?',
	extra = '',
	id = subject.toLowerCase().replaceAll(' ', '-'),
} = {}) =>
	`From: ${from}\nTo: ${to}\nSubject: ${subject}\nDate: Thu, 24 Dec 2026 10:00:00 +0000\nMessage-ID: <${id}@example.com>\n${extra}Content-Type: text/plain; charset=utf-8\n\n${text}\n`;

const RICH = `From: Bo Lund <bo@example.com>
To: ${EMAIL}, "Silva, Cy" <cy@example.com>
Cc: Di <di@example.com>
Subject: =?utf-8?Q?Caf=C3=A9_plans?=
Date: Thu, 24 Dec 2026 10:00:00 +0000
Message-ID: <rich@example.com>
Content-Type: multipart/mixed; boundary="mix"

--mix
Content-Type: multipart/related; boundary="rel"

--rel
Content-Type: multipart/alternative; boundary="alt"

--alt
Content-Type: text/plain; charset=utf-8
Content-Transfer-Encoding: quoted-printable

See you at the caf=C3=A9, it is =
nice.
--alt
Content-Type: text/html; charset=utf-8

<p>See you at the <b>café</b>, it is nice.</p><img src="cid:map1">
--alt--
--rel
Content-Type: image/png; name="map.png"
Content-Transfer-Encoding: base64
Content-ID: <map1>
Content-Disposition: inline; filename="map.png"

iVBORw0KGgo=
--rel--
--mix
Content-Type: application/pdf; name="menu.pdf"
Content-Transfer-Encoding: base64
Content-Disposition: attachment; filename="menu.pdf"

JVBERi0xLjQK
--mix--
`;

const day = (n: number) => new Date(Date.UTC(2026, 11, n, 10));

describe('account and mailboxes', () => {
	it('says whose account it is', async () => {
		cloud.add('INBOX', mail());
		cloud.add('INBOX', mail({ subject: 'Read' }), { flags: ['\\Seen'] });
		cloud.add('Sent Messages', mail({ from: `Ana Silva <${EMAIL}>` }));
		await expect(api().account.get({})).resolves.toEqual({
			email: EMAIL,
			name: 'Ana Silva',
			messages: 2,
			unread: 1,
		});
	});

	it('lists mailboxes with what they are for', async () => {
		cloud.add('INBOX', mail());
		cloud.addBox('Projects/Räksmörgås');
		const { mailboxes } = await api().mailboxes.list({});
		expect(mailboxes).toContainEqual({
			path: 'INBOX',
			name: 'INBOX',
			role: 'inbox',
			messages: 1,
			unread: 1,
		});
		expect(
			mailboxes
				.map((b) => b.role)
				.filter(Boolean)
				.sort(),
		).toEqual(['archive', 'drafts', 'inbox', 'junk', 'sent', 'trash']);
	});

	it('makes, renames and deletes a mailbox', async () => {
		await expect(
			api().mailboxes.create({ path: 'Trips/2027' }),
		).resolves.toEqual({ path: 'Trips/2027' });
		await expect(
			api().mailboxes.create({ path: 'Trips/2027' }),
		).rejects.toThrow('already');
		await api().mailboxes.rename({ mailbox: 'Trips/2027', newPath: 'Travel' });
		expect([...cloud.boxes.keys()]).toContain('Travel');
		await api().mailboxes.delete({ mailbox: 'Travel' });
		expect([...cloud.boxes.keys()]).not.toContain('Travel');
	});

	it('knows the built-in ones by name when the server does not say', async () => {
		cloud.saysRoles = [];
		cloud.addBox('Sent');
		cloud.addBox('Bin');
		const { mailboxes } = await api().mailboxes.list({});
		const role = (path: string) => mailboxes.find((b) => b.path === path)?.role;
		expect(role('Sent Messages')).toBe('sent');
		expect(role('Deleted Messages')).toBe('trash');
		expect(role('Sent')).toBeUndefined();
		expect(role('Bin')).toBeUndefined();
	});

	it('takes the stray spaces iCloud refuses out of a name', async () => {
		await expect(
			api().mailboxes.create({ path: ' Trips  abroad / 2027 ' }),
		).resolves.toEqual({ path: 'Trips abroad/2027' });
		await expect(
			api().mailboxes.rename({
				mailbox: 'Trips abroad/2027',
				newPath: 'Trips abroad/ 2028',
			}),
		).resolves.toEqual({ path: 'Trips abroad/2028' });
	});

	it('never deletes or renames a built-in one', async () => {
		await expect(api().mailboxes.delete({ mailbox: 'trash' })).rejects.toThrow(
			'every iCloud account has',
		);
		await expect(
			api().mailboxes.rename({ mailbox: 'INBOX', newPath: 'Old' }),
		).rejects.toThrow('every iCloud account has');
	});
});

describe('messages.list', () => {
	it('shows the newest first, with a preview, and leaves them unread', async () => {
		cloud.add('INBOX', mail());
		cloud.add('INBOX', RICH, { flags: ['\\Flagged'] });
		const { messages, nextCursor } = await api().messages.list({});
		expect(nextCursor).toBeUndefined();
		expect(messages).toMatchObject([
			{
				subject: 'Café plans',
				from: { name: 'Bo Lund', email: 'bo@example.com' },
				to: [{ email: EMAIL }, { name: 'Silva, Cy', email: 'cy@example.com' }],
				cc: [{ name: 'Di', email: 'di@example.com' }],
				flagged: true,
				unread: true,
				attachments: 1,
				preview: 'See you at the café, it is nice.',
				date: '2026-12-24T10:00:00.000Z',
			},
			{ subject: 'Lunch', preview: 'Are you free on Friday?', attachments: 0 },
		]);
		expect(cloud.box('INBOX').messages[0]?.flags.has('\\Seen')).toBe(false);
	});

	it('pages back to the first message', async () => {
		for (let i = 1; i <= 5; i++) cloud.add('INBOX', mail({ subject: `M${i}` }));
		const seen: string[] = [];
		let cursor: string | undefined;
		do {
			const page = await api().messages.list({ limit: 2, cursor });
			seen.push(...page.messages.map((m) => m.subject));
			cursor = page.nextCursor;
		} while (cursor);
		expect(seen).toEqual(['M5', 'M4', 'M3', 'M2', 'M1']);
	});

	it('filters unread and flagged', async () => {
		cloud.add('INBOX', mail({ subject: 'Old' }), { flags: ['\\Seen'] });
		cloud.add('INBOX', mail({ subject: 'New' }));
		cloud.add('INBOX', mail({ subject: 'Star' }), {
			flags: ['\\Seen', '\\Flagged'],
		});
		const subjects = async (input: object) =>
			(await api().messages.list(input)).messages.map((m) => m.subject);
		expect(await subjects({ unread: true })).toEqual(['New']);
		expect(await subjects({ unread: false })).toEqual(['Star', 'Old']);
		expect(await subjects({ flagged: true })).toEqual(['Star']);
	});

	it('reads any mailbox by role or path, and an empty one', async () => {
		cloud.add('Deleted Messages', mail({ subject: 'Gone' }));
		await expect(
			api().messages.list({ mailbox: 'trash' }),
		).resolves.toMatchObject({ messages: [{ subject: 'Gone' }] });
		await expect(api().messages.list({ mailbox: 'Junk' })).resolves.toEqual({
			messages: [],
		});
		await expect(api().messages.list({ mailbox: 'Nope' })).rejects.toThrow(
			'no mailbox by that name',
		);
	});

	it('refuses a cursor from another mailbox', async () => {
		await expect(api().messages.list({ cursor: '5.7' })).rejects.toThrow(
			'cursor',
		);
	});
});

describe('messages.search', () => {
	beforeEach(() => {
		cloud.add('INBOX', mail({ subject: 'Invoice 1', text: 'Due in May' }), {
			date: day(1),
		});
		cloud.add(
			'Archive',
			mail({ subject: 'Invoice 2', from: 'cy@example.com' }),
			{
				date: day(3),
				flags: ['\\Seen'],
			},
		);
		cloud.add('INBOX', mail({ subject: 'Invoice 3' }), { date: day(2) });
		cloud.add('Junk', mail({ subject: 'Invoice 4' }), { date: day(4) });
	});
	const subjects = async (input: object) =>
		(await api().messages.search(input)).messages.map((m) => m.subject);

	it('looks everywhere but trash and junk, newest first', async () => {
		const found = await api().messages.search({ subject: 'invoice', limit: 2 });
		expect(found.messages.map((m) => m.subject)).toEqual([
			'Invoice 2',
			'Invoice 3',
		]);
		expect(found.total).toBe(3);
		expect(found.messages[0]).toMatchObject({ mailbox: 'Archive' });
	});

	it('searches one mailbox, by words, people, date and state', async () => {
		expect(await subjects({ subject: 'invoice', mailbox: 'junk' })).toEqual([
			'Invoice 4',
		]);
		expect(await subjects({ text: 'due may' })).toEqual(['Invoice 1']);
		expect(await subjects({ from: 'cy@' })).toEqual(['Invoice 2']);
		expect(
			await subjects({ since: '2026-12-02', before: '2026-12-03' }),
		).toEqual(['Invoice 3']);
		expect(await subjects({ subject: 'invoice', unread: true })).toEqual([
			'Invoice 3',
			'Invoice 1',
		]);
		expect(await subjects({ text: 'nowhere' })).toEqual([]);
	});

	it('finds words with accents', async () => {
		cloud.add('INBOX', mail({ subject: 'X', text: 'Smörgåsbord' }));
		expect(await subjects({ text: 'smörgåsbord' })).toEqual(['X']);
	});

	it('finds the newest among thousands of older ones filed later', async () => {
		cloud.add('Archive', mail({ subject: 'Bill new' }), { date: new Date() });
		for (let n = 0; n < 1_100; n++)
			cloud.add('Archive', mail({ subject: `Bill ${n}` }), {
				date: new Date('2020-01-05T10:00:00Z'),
			});
		const search = (input: object) =>
			api().messages.search({ subject: 'bill', limit: 1, ...input });
		const found = await search({ mailbox: 'archive' });
		expect(found.messages[0]?.subject).toBe('Bill new');
		expect(found.total).toBe(1_101);
		const older = await search({ mailbox: 'archive', before: '2020-06-01' });
		expect(older).toMatchObject({ total: 1_100, messages: [{}] });
	});

	it('goes by the date mail came, not by when it was filed', async () => {
		for (const n of [5, 6, 7])
			cloud.add('Archive', mail({ subject: `Old ${n}` }), {
				date: new Date(`2020-01-0${n}T10:00:00Z`),
			});
		expect(
			await subjects({ from: 'example.com', mailbox: 'archive', limit: 1 }),
		).toEqual(['Invoice 2']);
	});

	it('refuses to search for nothing', async () => {
		await expect(api().messages.search({})).rejects.toThrow(
			'Say what to search for',
		);
	});
});

describe('reading', () => {
	const only = async (mailbox = 'inbox') =>
		(await api().messages.list({ mailbox })).messages[0]?.id as string;

	it('gives the whole message and its files', async () => {
		cloud.add('INBOX', RICH);
		const messageId = await only();
		const read = await api().messages.get({ messageId, html: true });
		expect(read).toMatchObject({
			id: messageId,
			subject: 'Café plans',
			text: 'See you at the café, it is nice.',
			internetMessageId: '<rich@example.com>',
			attachments: [
				{ filename: 'map.png', contentType: 'image/png', inline: true },
				{ filename: 'menu.pdf', contentType: 'application/pdf' },
			],
		});
		expect(read.html).toContain('<b>café</b>');
		expect((await api().messages.get({ messageId })).html).toBeUndefined();
		const { file } = await api().messages.getAttachment({
			messageId,
			attachmentId: read.attachments[1]?.attachmentId as string,
		});
		expect(file).toMatchObject({
			filename: 'menu.pdf',
			contentType: 'application/pdf',
		});
		expect(Buffer.from(file.contentBase64 as string, 'base64').toString()).toBe(
			'%PDF-1.4\n',
		);
		expect(cloud.box('INBOX').messages[0]?.flags.has('\\Seen')).toBe(false);
	});

	it('makes text of an HTML-only message', async () => {
		cloud.add(
			'INBOX',
			mail({
				text: '<p>Hi<br>there</p><a href="https://x.example/a">Go</a>',
			}).replace('text/plain', 'text/html'),
		);
		const read = await api().messages.get({ messageId: await only() });
		expect(read.text).toBe('Hi\nthere\nGo (https://x.example/a)');
	});

	it('reads names and a subject that were sent as bare UTF-8', async () => {
		cloud.add(
			'INBOX',
			`From: Åsa <asa@example.com>
To: ${EMAIL}
Cc: "Bö, C" <c@example.com>, d@example.com
Subject: Räkning 🌞
Content-Type: multipart/mixed; boundary="mix"

--mix
Content-Type: text/plain

x
--mix
Content-Type: application/pdf; name="räkning.pdf"
Content-Disposition: attachment; filename="räkning.pdf"
Content-Transfer-Encoding: base64

JVBERi0xLjQK
--mix--
`,
		);
		const { messages } = await api().messages.list({});
		expect(messages[0]).toMatchObject({
			subject: 'Räkning 🌞',
			from: { name: 'Åsa', email: 'asa@example.com' },
			cc: [
				{ name: 'Bö, C', email: 'c@example.com' },
				{ email: 'd@example.com' },
			],
		});
		const read = await api().messages.get({
			messageId: messages[0]?.id as string,
		});
		expect(read).toMatchObject({
			subject: 'Räkning 🌞',
			attachments: [{ filename: 'räkning.pdf' }],
		});
		await api().messages.reply({ messageId: read.id, text: 'Tack' });
		expect(cloud.delivered[0]?.raw).toContain(
			'Subject: =?UTF-8?Q?Re=3A_R=C3=A4kning_=F0=9F=8C=9E?=',
		);
	});

	it('leaves a star that belongs to the subject', async () => {
		cloud.add('INBOX', mail({ subject: '*** Sale ***' }));
		const { messages } = await api().messages.list({});
		expect(messages[0]?.subject).toBe('*** Sale ***');
	});

	it('exports a message as it is', async () => {
		cloud.add('INBOX', mail({ subject: 'a/b' }));
		const { file } = await api().messages.export({ messageId: await only() });
		expect(file).toMatchObject({
			filename: 'a-b.eml',
			contentType: 'message/rfc822',
			byteLength: cloud.box('INBOX').messages[0]?.raw.length,
		});
	});

	it('collects a conversation across mailboxes, oldest first', async () => {
		cloud.add('Archive', mail({ id: 'a', subject: 'Plan' }), { date: day(1) });
		cloud.add(
			'Sent Messages',
			mail({
				id: 'b',
				subject: 'Re: Plan',
				from: EMAIL,
				extra: 'In-Reply-To: <a@example.com>\nReferences: <a@example.com>\n',
			}),
			{ date: day(2) },
		);
		cloud.add('INBOX', mail({ id: 'z', subject: 'Other' }));
		cloud.add(
			'INBOX',
			mail({
				id: 'c',
				subject: 'Re: Plan',
				extra:
					'In-Reply-To: <b@example.com>\nReferences: <a@example.com> <b@example.com>\n',
			}),
			{ date: day(3) },
		);
		const { messages } = await api().messages.getThread({
			messageId: await only(),
		});
		expect(messages.map((m) => m.mailbox)).toEqual([
			'Archive',
			'Sent Messages',
			'INBOX',
		]);
	});

	it('follows mail that names only the message it answers', async () => {
		const chain = ['a', 'b', 'c', 'd', 'e'];
		for (const [i, id] of chain.entries())
			cloud.add(
				i % 2 ? 'Sent Messages' : 'INBOX',
				mail({
					id,
					subject: `Step ${id}`,
					extra: i ? `In-Reply-To: <${chain[i - 1]}@example.com>\n` : '',
				}),
				{ date: day(i + 1) },
			);
		const { messages } = await api().messages.search({ subject: 'step c' });
		const thread = await api().messages.getThread({
			messageId: messages[0]?.id as string,
		});
		expect(thread.messages.map((m) => m.subject)).toEqual(
			chain.map((id) => `Step ${id}`),
		);
	});

	it('says when it left out the end of a message', async () => {
		const parts = Array.from(
			{ length: 101 },
			(_, i) => `--many\nContent-Type: text/plain\n\nPart ${i}\n`,
		).join('');
		cloud.add(
			'INBOX',
			`From: bo@example.com\nTo: ${EMAIL}\nSubject: Many\nContent-Type: multipart/mixed; boundary="many"\n\n${parts}--many--\n`,
		);
		const messageId = await only();
		const read = await api().messages.get({ messageId });
		expect(read.textCut).toBe(true);
		expect(read.text).not.toContain('Part 100');
		await expect(
			api().messages.forward({ messageId, to: 'cy@example.com' }),
		).rejects.toThrow('too long to forward whole');
		expect(cloud.delivered).toHaveLength(0);
	});

	it('says when a message is gone, or its id is from before', async () => {
		cloud.add('INBOX', mail());
		const messageId = await only();
		cloud.box('INBOX').messages.length = 0;
		await expect(api().messages.get({ messageId })).rejects.toMatchObject({
			status: 404,
		});
		cloud.box('INBOX').uidValidity++;
		await expect(api().messages.get({ messageId })).rejects.toMatchObject({
			status: 404,
			body: {
				error: {
					message: expect.stringContaining('numbered that mailbox again'),
				},
			},
		});
		await expect(api().messages.get({ messageId: '42' })).rejects.toThrow(
			'not a message id',
		);
	});
});

describe('sending', () => {
	const PDF = {
		base64: Buffer.from('%PDF').toString('base64'),
		filename: 'plan.pdf',
		contentType: 'application/pdf',
	};
	const first = async (mailbox = 'inbox') =>
		(await api().messages.list({ mailbox })).messages[0]?.id as string;
	const read = async (messageId: string) =>
		api().messages.get({ messageId, html: true });

	it('sends, and files a copy in Sent', async () => {
		cloud.add('Sent Messages', mail({ from: `Ana Silva <${EMAIL}>` }));
		const sent = await api().messages.send({
			to: ['Bo Lund <bo@example.com>', 'cy@example.com'],
			cc: 'di@example.com',
			bcc: 'eve@example.com',
			subject: 'Café',
			text: 'Hej då',
			attachments: [PDF],
		});
		const everyone = [
			'bo@example.com',
			'cy@example.com',
			'di@example.com',
			'eve@example.com',
		];
		expect(sent).toMatchObject({ savedToSent: true, to: everyone });
		const [out] = cloud.delivered;
		expect(out).toMatchObject({ from: EMAIL, to: everyone });
		expect(out?.raw).toContain(`From: Ana Silva <${EMAIL}>`);
		expect(out?.raw).not.toMatch(/eve@example\.com|^bcc:/im);
		const copy = await read(sent.messageId as string);
		expect(copy).toMatchObject({
			mailbox: 'Sent Messages',
			unread: false,
			subject: 'Café',
			text: 'Hej då',
			bcc: [{ email: 'eve@example.com' }],
			internetMessageId: sent.internetMessageId,
			attachments: [{ filename: 'plan.pdf', contentType: 'application/pdf' }],
		});
	});

	it('signs with the name on earlier mail, also one sent as bare UTF-8', async () => {
		cloud.add('Sent Messages', mail({ from: `Åsa Öberg <${EMAIL}>` }));
		await expect(api().account.get({})).resolves.toMatchObject({
			name: 'Åsa Öberg',
		});
	});

	it('makes plain text of HTML, and uses another sender when asked', async () => {
		await api().messages.send({
			to: 'bo@example.com',
			subject: 'Hi',
			html: '<h1>Hi</h1><p>there</p>',
			from: 'hello@silva.example',
			fromName: 'Silva & Co',
		});
		expect(cloud.delivered[0]?.from).toBe('hello@silva.example');
		const copy = await read(await first('sent'));
		expect(copy).toMatchObject({
			from: { name: 'Silva & Co', email: 'hello@silva.example' },
			text: 'Hi\nthere',
		});
		expect(copy.html).toContain('<h1>Hi</h1>');
	});

	it('says who was refused when the others got it', async () => {
		cloud.refuse.add('no@example.com');
		await expect(
			api().messages.send({
				to: ['bo@example.com', 'no@example.com'],
				subject: 'Hi',
				text: 'x',
			}),
		).resolves.toMatchObject({
			to: ['bo@example.com'],
			rejected: ['no@example.com'],
		});
	});

	it('reports a refusal without the addresses in it', async () => {
		cloud.refuse.add('no@example.com');
		const error = await api()
			.messages.send({ to: 'no@example.com', subject: 'Hi', text: 'x' })
			.catch((e: Error) => e);
		expect(error).toMatchObject({
			status: 400,
			message: expect.stringContaining('user does not exist'),
		});
		expect((error as Error).message).not.toContain('no@example.com');
		expect(cloud.box('Sent Messages').messages).toHaveLength(0);
	});

	it('warns that a message may be out when the line drops at the end', async () => {
		cloud.hangUpAt = 'end';
		await expect(
			api().messages.send({ to: 'bo@example.com', subject: 'Hi', text: 'x' }),
		).rejects.toThrow(
			'may be on its way, and the Sent mailbox will not show it',
		);
	});

	it('says nothing was sent when the line drops before that', async () => {
		cloud.hangUpAt = 'RCPT';
		await expect(
			api().messages.send({ to: 'bo@example.com', subject: 'Hi', text: 'x' }),
		).rejects.toThrow('Nothing was sent');
	});

	it('does not fail a sent message when the copy can not be saved', async () => {
		cloud.answers.APPEND = 'NO [OVERQUOTA] full';
		await expect(
			api().messages.send({ to: 'bo@example.com', subject: 'Hi', text: 'x' }),
		).resolves.toMatchObject({ savedToSent: false });
		expect(cloud.delivered).toHaveLength(1);
	});

	it('refuses what is not an address, and a header smuggled in', async () => {
		for (const to of [
			'Bo',
			'bo@example.com\r\nBcc: x@y.z',
			'@',
			// Not a message to smith@example.com.
			'john smith@example.com',
		])
			await expect(
				api().messages.send({ to, subject: 'Hi', text: 'x' }),
			).rejects.toThrow('not an email address');
		await api().messages.send({
			to: 'bo@example.com',
			subject: 'Hi\r\nBcc: eve@example.com',
			text: 'x',
		});
		expect(cloud.delivered[0]?.raw).not.toMatch(/^Bcc:/im);
		await expect(
			api().messages.send({ to: 'bo@example.com', subject: 'Hi' }),
		).rejects.toThrow('Give text or html');
	});

	it('answers in the conversation and marks the message answered', async () => {
		cloud.add('INBOX', mail({ extra: 'References: <first@example.com>\n' }));
		await api().messages.reply({ messageId: await first(), text: 'Yes!' });
		const [out] = cloud.delivered;
		expect(out?.to).toEqual(['bo@example.com']);
		expect(out?.raw).toContain('Subject: Re: Lunch');
		expect(out?.raw).toContain('In-Reply-To: <lunch@example.com>');
		expect(out?.raw).toMatch(
			/References: <first@example\.com>\s+<lunch@example\.com>/,
		);
		const copy = await read(await first('sent'));
		expect(copy.text).toMatch(
			/^Yes!\n\nOn 24 Dec 2026, 10:00 UTC, Bo Lund <bo@example\.com> wrote:\n> Are you free on Friday\?$/,
		);
		expect(cloud.box('INBOX').messages[0]?.flags.has('\\Answered')).toBe(true);
	});

	it('marks no other message when the mailbox was numbered again', async () => {
		cloud.add('INBOX', mail());
		const { messages } = await api().messages.list({});
		const push = cloud.delivered.push.bind(cloud.delivered);
		cloud.delivered.push = (sent) => {
			cloud.box('INBOX').uidValidity++;
			return push(sent);
		};
		await api().messages.reply({
			messageId: messages[0]?.id as string,
			text: 'Yes',
		});
		expect(cloud.delivered).toHaveLength(1);
		expect([...(cloud.box('INBOX').messages[0]?.flags ?? [])]).toEqual([]);
	});

	it('answers everyone but the owner', async () => {
		cloud.add('INBOX', RICH);
		await api().messages.reply({
			messageId: await first(),
			text: 'Fine',
			replyAll: true,
			quote: false,
		});
		expect(cloud.delivered[0]?.to).toEqual([
			'bo@example.com',
			'cy@example.com',
			'di@example.com',
		]);
		expect((await read(await first('sent'))).text).toBe('Fine');
	});

	it('answers from the alias a message came to, and leaves it out of Cc', async () => {
		cloud.add('Sent Messages', mail({ from: 'Shop <shop@icloud.com>' }));
		cloud.add(
			'INBOX',
			mail({ to: 'shop@icloud.com, cy@example.com', subject: 'Order' }),
		);
		const messageId = await first();
		await api().messages.reply({ messageId, text: 'Sent', replyAll: true });
		expect(cloud.delivered[0]).toMatchObject({
			from: 'shop@icloud.com',
			to: ['bo@example.com', 'cy@example.com'],
		});
		await api().drafts.create({ replyToMessageId: messageId, text: 'x' });
		expect((await read(await first('drafts'))).from).toEqual({
			name: 'Shop',
			email: 'shop@icloud.com',
		});
	});

	it('forwards files Gmail and calendars label oddly, as they were', async () => {
		cloud.add(
			'INBOX',
			`From: bo@example.com
To: ${EMAIL}
Subject: Files
Message-ID: <files@example.com>
Content-Type: multipart/mixed; boundary="b"

--b
Content-Type: text/plain

See both.
--b
Content-Type: application/pdf; name="a.pdf"
Content-Disposition: inline; filename="a.pdf"
Content-ID: <f_1>

%PDF
--b
Content-Type: text/calendar; charset=utf-8; method=REQUEST

BEGIN:VCALENDAR
--b--
`,
		);
		const messageId = await first();
		expect((await api().messages.list({})).messages[0]?.attachments).toBe(2);
		const sent = await api().messages.forward({
			messageId,
			to: 'fay@example.com',
		});
		const copy = await read(sent.messageId as string);
		expect(copy.attachments.map((a) => [a.filename, a.inline])).toEqual([
			['a.pdf', undefined],
			['attachment-3.ics', undefined],
		]);
		expect(cloud.delivered[0]?.raw).toMatch(
			/text\/calendar;[^:]*method=REQUEST/,
		);
	});

	describe('through a connection of the host', () => {
		afterEach(() => sendMailThrough(null));
		const send = () =>
			api().messages.send({ to: 'bo@example.com', subject: 'Hi', text: 'x' });

		it('sends through it, and never around it', async () => {
			const { port } = servers.smtp;
			const asked: Parameters<OpenConnection>[0][] = [];
			// Nothing listens there, so only the host's connection can work.
			servers.smtp.port = 1;
			sendMailThrough(async (server) => {
				asked.push(server);
				return connect(port, '127.0.0.1');
			});
			await expect(send()).resolves.toMatchObject({ savedToSent: true });
			expect(asked).toEqual([{ host: '127.0.0.1', port: 1 }]);
			expect(cloud.delivered).toHaveLength(1);
		});

		it('says that nothing was sent when it does not open', async () => {
			sendMailThrough(() => Promise.reject(new Error('proxy secret-token')));
			const error = await send().catch((e: Error) => e);
			expect(error).toMatchObject({
				status: 429,
				message: expect.stringContaining('Nothing was sent'),
			});
			expect(JSON.stringify(error)).not.toContain('secret-token');
			expect(cloud.delivered).toHaveLength(0);
		});

		it('leaves a draft free to send again when it throws outright', async () => {
			const { messageId } = await api().drafts.create({
				to: 'bo@example.com',
				text: 'Once',
			});
			sendMailThrough(() => {
				throw new Error('no proxy');
			});
			await expect(api().drafts.send({ messageId })).rejects.toMatchObject({
				status: 429,
			});
			sendMailThrough(null);
			await api().drafts.send({ messageId });
			expect(cloud.delivered).toHaveLength(1);
		});

		it('waits for it no longer than the call has time', async () => {
			let asked = 0;
			sendMailThrough(() => {
				asked++;
				return new Promise(() => {});
			});
			const within = (left: number) =>
				sendRaw(
					packLogin({ email: EMAIL, password: PASSWORD }),
					'messages.send',
					{ from: EMAIL, to: ['bo@example.com'] },
					Buffer.from('Subject: Hi\r\n\r\nx'),
					left,
				);
			const start = Date.now();
			await expect(within(10_200)).rejects.toThrow('Nothing was sent');
			expect(Date.now() - start).toBeLessThan(2_000);
			expect(asked).toBe(1);
			await expect(within(1_000)).rejects.toThrow('too slow');
			expect(asked).toBe(1);
		});

		it.each([
			['shows a certificate nobody vouches for', true, 429],
			['offers no encryption', false, 400],
		])('gives the login to no server that %s', async (_, encrypts, status) => {
			const heard: string[] = [];
			let named: string | undefined;
			// Made here and gone after: a key in the repository would look like a leak.
			const pem = execFileSync(
				'openssl',
				[
					...['req', '-x509', '-nodes', '-newkey', 'rsa:2048', '-days', '1'],
					...['-subj', '/CN=smtp.mail.me.com', '-keyout', '-', '-out', '-'],
				],
				{ encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
			);
			const open: Socket[] = [];
			const secureContext = createSecureContext({ key: pem, cert: pem });
			const server = createServer((socket) => {
				open.push(socket);
				socket.on('error', () => {});
				socket.write('220 hello\r\n');
				const talk = (to: Socket, offer: string) => (line: Buffer) => {
					heard.push(String(line).trim());
					if (/^STARTTLS/.test(String(line))) {
						if (!encrypts) return void to.write('502 not here\r\n');
						socket.removeAllListeners('data');
						socket.write('220 go on\r\n');
						const safe = new TLSSocket(socket, {
							isServer: true,
							secureContext,
							SNICallback: (name, done) => {
								named = name;
								done(null, secureContext);
							},
						});
						safe.on('error', () => {});
						safe.on('data', talk(safe, ''));
					} else if (/^EHLO/.test(String(line)))
						to.write(`250-hello\r\n${offer}250 AUTH PLAIN\r\n`);
					else to.write('235 2.7.0 welcome\r\n');
				};
				socket.on('data', talk(socket, encrypts ? '250-STARTTLS\r\n' : ''));
			}).listen(0, '127.0.0.1');
			await new Promise((ready) => server.once('listening', ready));
			Object.assign(servers.smtp, { host: real.smtp.host, requireTLS: true });
			sendMailThrough(async () =>
				connect((server.address() as AddressInfo).port, '127.0.0.1'),
			);
			const error = await send().catch((e: Error) => e);
			for (const socket of open) socket.destroy();
			server.close();
			// Both below 500: nothing went out, and an approval is given back.
			expect(error).toMatchObject({ status });
			expect(heard.join('\n')).toMatch(/^EHLO/);
			expect(heard.join('\n')).not.toMatch(/AUTH|MAIL FROM/);
			if (encrypts) {
				expect(heard).toContain('STARTTLS');
				expect(named).toBe('smtp.mail.me.com');
			}
		});

		it('connects directly again when it is taken away', async () => {
			sendMailThrough(() => Promise.reject(new Error('gone')));
			sendMailThrough(null);
			await send();
			expect(cloud.delivered).toHaveLength(1);
		});
	});

	it('does not call a busy server a wrong password', async () => {
		cloud.authAnswer = '454 4.7.0 Temporary authentication failure';
		await expect(
			api().messages.send({ to: 'bo@example.com', subject: 'Hi', text: 'x' }),
		).rejects.toMatchObject({
			status: 429,
			message: expect.stringContaining('Nothing was sent'),
		});
	});

	it('does not warn of a message in the wild when it never got that far', async () => {
		cloud.dropAt = 'EXAMINE';
		const error = await api()
			.messages.send({ to: 'bo@example.com', subject: 'Hi', text: 'x' })
			.catch((e: Error) => e);
		expect((error as Error).message).toMatch(/Lost the connection.*Try again/);
		expect(cloud.delivered).toHaveLength(0);
	});

	it('answers soon after a send when the server goes quiet', async () => {
		cloud.quietAt = 'LOGOUT';
		const started = Date.now();
		await api().messages.send({
			to: 'bo@example.com',
			subject: 'Hi',
			text: 'x',
		});
		expect(Date.now() - started).toBeLessThan(2_500);
	});

	it('answers an own message to the people it was for', async () => {
		cloud.add(
			'Sent Messages',
			mail({ from: 'ana@me.com', to: 'cy@example.com' }),
		);
		await api().messages.reply({
			messageId: await first('sent'),
			text: 'One more thing',
		});
		expect(cloud.delivered[0]?.to).toEqual(['cy@example.com']);
	});

	it("keeps code in a stranger's text as text when the answer is HTML", async () => {
		cloud.add('INBOX', mail({ text: '<script>alert(1)</script>' }));
		const { messages } = await api().messages.list({});
		const messageId = messages[0]?.id as string;
		await api().messages.reply({ messageId, html: '<b>No</b>' });
		await api().messages.forward({
			messageId,
			to: 'cy@example.com',
			html: '<b>Look</b>',
		});
		for (const { raw } of cloud.delivered) {
			const html = raw.slice(raw.indexOf('Content-Type: text/html'));
			expect(html).toContain('&lt;script&gt;alert(1)');
			expect(html).not.toContain('<script');
		}
		expect(cloud.delivered).toHaveLength(2);
	});

	it('sends the pictures of a quoted message along, and not its files', async () => {
		cloud.add('INBOX', RICH);
		const [mailed] = (await api().messages.list({})).messages;
		const messageId = mailed?.id as string;
		await api().messages.reply({ messageId, text: 'Yes' });
		expect(cloud.delivered[0]?.raw).toMatch(/Content-I[dD]: <map1>/);
		expect(cloud.delivered[0]?.raw).not.toContain('menu.pdf');
		await api().messages.reply({ messageId, text: 'Yes', quote: false });
		expect(cloud.delivered[1]?.raw).not.toContain('map1');
	});

	it('does not take a picture for another whose id starts the same', async () => {
		cloud.add('INBOX', RICH.replace('cid:map1', 'cid:map1-large'));
		const [mailed] = (await api().messages.list({})).messages;
		await api().messages.reply({
			messageId: mailed?.id as string,
			text: 'Yes',
		});
		expect(cloud.delivered[0]?.raw).not.toContain('map.png');
	});

	it('knows a picture however its link is written', async () => {
		const id = "map'1&2@example.com";
		for (const link of [
			`"cid:${id}"`,
			`"CID:map'1&amp;2@example.com"`,
			`'cid:map&#39;1&amp;2@example.com'`,
			'"cid:map%271%262%40example.com"',
		]) {
			cloud.box('INBOX').messages.length = 0;
			cloud.delivered.length = 0;
			cloud.add(
				'INBOX',
				RICH.replace('<map1>', `<${id}>`).replace('"cid:map1"', link),
			);
			const [mailed] = (await api().messages.list({})).messages;
			const messageId = mailed?.id as string;
			await api().messages.reply({ messageId, text: 'Yes' });
			expect(cloud.delivered[0]?.raw).toMatch(/filename="?map\.png/);
			expect(cloud.delivered[0]?.raw.toLowerCase()).toContain(
				`content-id: <${id}>`,
			);
		}
	});

	it('forwards with the files, or without', async () => {
		cloud.add('INBOX', RICH);
		const messageId = await first();
		const sent = await api().messages.forward({
			messageId,
			to: 'fay@example.com',
			text: 'FYI',
		});
		const copy = await read(sent.messageId as string);
		expect(copy.subject).toBe('Fwd: Café plans');
		expect(copy.text).toContain('FYI\n\n---------- Forwarded message');
		expect(copy.html).toContain('cid:map1');
		expect(copy.attachments.map((a) => a.filename).sort()).toEqual([
			'map.png',
			'menu.pdf',
		]);
		const bare = await api().messages.forward({
			messageId,
			to: 'fay@example.com',
			withAttachments: false,
		});
		// The picture inside the message stays, or it would show as broken.
		expect(
			(await read(bare.messageId as string)).attachments.map((a) => a.filename),
		).toEqual(['map.png']);
	});
});

describe('filing', () => {
	const ids = async (mailbox = 'inbox') =>
		(await api().messages.list({ mailbox })).messages.map((m) => m.id);

	it('marks read and flagged, and says which are gone', async () => {
		cloud.add('INBOX', mail());
		cloud.add('INBOX', mail({ subject: 'Two' }));
		const messageIds = await ids();
		cloud.box('INBOX').messages.shift();
		await expect(
			api().messages.update({ messageIds, unread: false, flagged: true }),
		).resolves.toEqual({ done: 1, missing: [messageIds[1]] });
		expect([...(cloud.box('INBOX').messages[0]?.flags ?? [])].sort()).toEqual([
			'\\Flagged',
			'\\Seen',
		]);
		await expect(api().messages.update({ messageIds })).rejects.toThrow(
			'Give unread or flagged',
		);
	});

	it('counts messages of a mailbox that is gone as missing, and does the rest', async () => {
		cloud.add('INBOX', mail());
		cloud.add('Archive', mail());
		cloud.addBox('Old');
		cloud.add('Old', mail());
		const [inbox, archive, old] = [
			...(await ids()),
			...(await ids('archive')),
			...(await ids('Old')),
		] as [string, string, string];
		cloud.box('Archive').uidValidity++;
		cloud.boxes.delete('Old');
		await expect(
			api().messages.delete({ messageIds: [inbox, archive, old] }),
		).resolves.toEqual({ done: 1, missing: [archive, old] });
	});

	it('never says that nothing changed once something did', async () => {
		cloud.add('INBOX', mail());
		cloud.add('Archive', mail());
		const messageIds = [...(await ids()), ...(await ids('archive'))];
		const box = cloud.box('INBOX');
		const splice = box.messages.splice.bind(box.messages);
		box.messages.splice = (...args: Parameters<typeof splice>) => {
			cloud.answers.SELECT = 'NO [LIMIT] slow down';
			return splice(...args);
		};
		await expect(api().messages.delete({ messageIds })).rejects.toMatchObject({
			status: 502,
			message: expect.stringContaining('may have changed some'),
		});
	});

	it('moves messages and gives their new ids', async () => {
		cloud.add('INBOX', mail());
		cloud.add('Archive', mail({ subject: 'There' }));
		const messageIds = await ids();
		const done = await api().messages.move({ messageIds, mailbox: 'archive' });
		expect(done).toMatchObject({ done: 1, mailbox: 'Archive' });
		await expect(
			api().messages.get({ messageId: done.moved[0]?.newMessageId as string }),
		).resolves.toMatchObject({ subject: 'Lunch', mailbox: 'Archive' });
		expect(cloud.box('INBOX').messages).toHaveLength(0);
		await expect(
			api().messages.move({
				messageIds: await ids('archive'),
				mailbox: 'archive',
			}),
		).rejects.toThrow('already');
	});

	it('trashes, and deletes for good only what it was given', async () => {
		cloud.add('INBOX', mail());
		cloud.add('INBOX', mail({ subject: 'Marked elsewhere' }), {
			flags: ['\\Deleted'],
		});
		const [lunch] = await ids();
		await api().messages.trash({ messageIds: [lunch as string] });
		expect(cloud.box('Deleted Messages').messages).toHaveLength(1);
		await expect(
			api().messages.delete({ messageIds: await ids('trash') }),
		).resolves.toEqual({ done: 1 });
		expect(cloud.box('Deleted Messages').messages).toHaveLength(0);
		expect(cloud.box('INBOX').messages).toHaveLength(1);
	});

	it('says a change may be in when the line drops during it', async () => {
		cloud.add('INBOX', mail());
		const messageIds = await ids();
		cloud.dropAt = 'COPY';
		await expect(api().messages.trash({ messageIds })).rejects.toThrow(
			'It may have gone through',
		);
	});

	it('never takes a search the server refused for missing messages', async () => {
		cloud.add('INBOX', mail());
		const messageIds = await ids();
		cloud.answers.SEARCH = 'NO [UNAVAILABLE] later';
		await expect(api().messages.delete({ messageIds })).rejects.toThrow(
			'did not carry out',
		);
	});

	it('will not delete on a server that could take others along', async () => {
		cloud.add('INBOX', mail());
		const messageIds = await ids();
		cloud.capabilities = 'IMAP4rev1 AUTH=PLAIN SASL-IR';
		await expect(api().messages.delete({ messageIds })).rejects.toThrow(
			'did not carry out',
		);
		expect(cloud.box('INBOX').messages).toHaveLength(1);
	});
});

describe('drafts', () => {
	it('saves, changes and sends one', async () => {
		const made = await api().drafts.create({
			to: 'bo@example.com',
			bcc: 'eve@example.com',
			subject: 'Plan',
			html: '<p>First</p>',
			attachments: [
				{
					base64: 'JVBERg==',
					filename: 'a.pdf',
					contentType: 'application/pdf',
				},
			],
		});
		expect([...(cloud.box('Drafts').messages[0]?.flags ?? [])]).toContain(
			'\\Draft',
		);
		const changed = await api().drafts.update({
			messageId: made.messageId,
			text: 'Second',
		});
		expect(cloud.box('Drafts').messages).toHaveLength(1);
		await expect(
			api().messages.get({ messageId: changed.messageId, html: true }),
		).resolves.toMatchObject({
			to: [{ email: 'bo@example.com' }],
			bcc: [{ email: 'eve@example.com' }],
			subject: 'Plan',
			text: 'Second',
			attachments: [{ filename: 'a.pdf' }],
		});
		const [draft] = cloud.box('Drafts').messages;
		expect(draft?.raw.toString()).not.toContain('text/html');
		const sent = await api().drafts.send({ messageId: changed.messageId });
		expect(sent).toMatchObject({
			to: ['bo@example.com', 'eve@example.com'],
			savedToSent: true,
		});
		expect(cloud.delivered[0]?.raw).not.toMatch(/eve@|^bcc/im);
		expect(cloud.delivered[0]?.raw.match(/^Date:/gm)).toHaveLength(1);
		expect(cloud.box('Drafts').messages).toHaveLength(0);
		expect(cloud.box('Sent Messages').messages).toHaveLength(1);
	});

	it('drafts an answer', async () => {
		cloud.add('INBOX', mail());
		const [message] = (await api().messages.list({})).messages;
		const { messageId } = await api().drafts.create({
			replyToMessageId: message?.id,
			text: 'Sure',
		});
		const draft = await api().messages.get({ messageId });
		expect(draft).toMatchObject({
			to: [{ email: 'bo@example.com' }],
			subject: 'Re: Lunch',
		});
		expect(draft.text).toMatch(/^Sure\n\nOn .*\n> Are you free/);
		expect(cloud.delivered).toHaveLength(0);
	});

	it('leaves out the versions of a draft that icloud.com marks for removal', async () => {
		const old = cloud.add('Drafts', mail({ subject: 'Plan, half' }), {
			flags: ['\\Draft', '\\Seen'],
		});
		const drafts = () => api().messages.list({ mailbox: 'drafts' });
		const [half] = (await drafts()).messages;
		old.flags.add('\\Deleted');
		cloud.add('Drafts', mail({ subject: 'Plan, whole' }), {
			flags: ['\\Draft', '\\Seen'],
		});
		const subjects = async (
			found: Promise<{ messages: { subject: string }[] }>,
		) => (await found).messages.map((m) => m.subject);
		expect(await subjects(drafts())).toEqual(['Plan, whole']);
		expect(
			await subjects(
				api().messages.search({ subject: 'Plan', mailbox: 'drafts' }),
			),
		).toEqual(['Plan, whole']);
		// An id from before must not send the half-written one.
		await expect(
			api().drafts.send({ messageId: half?.id ?? '' }),
		).rejects.toMatchObject({ status: 404 });
		expect(cloud.delivered).toEqual([]);
	});

	it('never calls a saved draft refused when its id cannot be looked up', async () => {
		cloud.saysNewUid = false;
		cloud.before = (command) => {
			if (command === 'APPEND') cloud.answers.EXAMINE = 'NO [LIMIT] slow down';
		};
		await expect(api().drafts.create({ text: 'Later' })).rejects.toMatchObject({
			status: 502,
			message: expect.stringMatching(/Look in the Drafts mailbox/),
		});
		expect(cloud.box('Drafts').messages).toHaveLength(1);
	});

	it('leaves out a version that is marked while the list is read', async () => {
		const old = cloud.add('Drafts', mail({ subject: 'Plan, half' }));
		cloud.add('Drafts', mail({ subject: 'Plan, whole' }));
		let fetches = 0;
		cloud.before = (command) => {
			if (command === 'FETCH' && ++fetches === 2) old.flags.add('\\Deleted');
		};
		const { messages } = await api().messages.list({ mailbox: 'drafts' });
		expect(messages.map((m) => m.subject)).toEqual(['Plan, whole']);
	});

	it('keeps a draft with nobody to send it to', async () => {
		const { messageId } = await api().drafts.create({ text: 'Later' });
		await expect(api().drafts.send({ messageId })).rejects.toThrow(
			'nobody to go to',
		);
		expect(cloud.box('Drafts').messages).toHaveLength(1);
		await api().drafts.delete({ messageId });
		expect(cloud.box('Drafts').messages).toHaveLength(0);
		expect(cloud.box('Deleted Messages').messages).toHaveLength(1);
	});

	it('keeps an attached email whole when the draft changes', async () => {
		const { messageId } = await api().drafts.create({
			to: 'bo@example.com',
			subject: 'Look',
			text: 'Attached.',
			attachments: [
				{
					base64: Buffer.from('Subject: Old\r\n\r\nOld words').toString(
						'base64',
					),
					filename: 'old.eml',
					contentType: 'message/rfc822',
				},
			],
		});
		const changed = await api().drafts.update({ messageId, subject: 'See' });
		const read = await api().messages.get({ messageId: changed.messageId });
		expect(read).toMatchObject({
			subject: 'See',
			text: 'Attached.',
			attachments: [{ contentType: 'message/rfc822' }],
		});
	});

	it('sends a draft to everyone in a group', async () => {
		cloud.add(
			'Drafts',
			mail({
				from: EMAIL,
				to: 'Team: a@x.com, b@y.com;',
				extra: 'Cc: c@z.com\n',
			}),
			{ flags: ['\\Draft'] },
		);
		const [draft] = (await api().messages.list({ mailbox: 'drafts' })).messages;
		await api().drafts.send({ messageId: draft?.id as string });
		expect(cloud.delivered[0]?.to).toEqual(['a@x.com', 'b@y.com', 'c@z.com']);
	});

	it('sends a draft once when asked twice at the same time', async () => {
		const { messageId } = await api().drafts.create({
			to: 'bo@example.com',
			text: 'Once',
		});
		const results = await Promise.allSettled([
			api().drafts.send({ messageId }),
			api().drafts.send({ messageId }),
		]);
		expect(results.map((r) => r.status).sort()).toEqual([
			'fulfilled',
			'rejected',
		]);
		expect(cloud.delivered).toHaveLength(1);
	});

	it('never sends a draft again when the first try may have gone out', async () => {
		const { messageId } = await api().drafts.create({
			to: 'bo@example.com',
			text: 'Once',
		});
		cloud.hangUpAt = 'end';
		await expect(api().drafts.send({ messageId })).rejects.toMatchObject({
			status: 504,
		});
		cloud.hangUpAt = null;
		await expect(api().drafts.send({ messageId })).rejects.toMatchObject({
			status: 409,
			message: expect.stringContaining('may have sent that draft'),
		});
		expect(cloud.delivered).toHaveLength(0);
		const again = await api().drafts.update({ messageId });
		await api().drafts.send({ messageId: again.messageId });
		expect(cloud.delivered).toHaveLength(1);
	});

	it('sends a draft after a try that never got out', async () => {
		const { messageId } = await api().drafts.create({
			to: 'bo@example.com',
			text: 'Once',
		});
		cloud.hangUpAt = 'RCPT';
		await expect(api().drafts.send({ messageId })).rejects.toMatchObject({
			status: 429,
			message: expect.stringContaining('Nothing was sent'),
		});
		cloud.hangUpAt = null;
		await api().drafts.send({ messageId });
		expect(cloud.delivered).toHaveLength(1);
		expect(cloud.box('Drafts').messages).toHaveLength(0);
	});

	it('keeps the draft when there is no copy in Sent, and sends it once', async () => {
		const { messageId } = await api().drafts.create({
			to: ['bo@example.com', 'gone@example.com'],
			text: 'Once',
		});
		cloud.refuse.add('gone@example.com');
		cloud.answers.APPEND = 'NO [OVERQUOTA] full';
		await expect(api().drafts.send({ messageId })).resolves.toMatchObject({
			savedToSent: false,
			draftKept: true,
			rejected: ['gone@example.com'],
		});
		await expect(api().drafts.send({ messageId })).rejects.toThrow(
			'was sent before',
		);
		expect(cloud.delivered).toHaveLength(1);
		expect(cloud.box('Drafts').messages).toHaveLength(1);
	});

	it('does not call a draft kept that went away while it was sent', async () => {
		const { messageId } = await api().drafts.create({
			to: 'bo@example.com',
			text: 'Once',
		});
		cloud.before = (command) => {
			if (command !== 'APPEND') return;
			cloud.answers.APPEND = 'NO [OVERQUOTA] full';
			cloud.box('Drafts').messages.length = 0;
		};
		const sent = await api().drafts.send({ messageId });
		expect(sent.savedToSent).toBe(false);
		expect(sent.draftKept).toBeUndefined();
	});

	it('does not change a draft while it is being sent', async () => {
		const { messageId } = await api().drafts.create({
			to: 'bo@example.com',
			text: 'Once',
		});
		const [sent, changed] = await Promise.allSettled([
			api().drafts.send({ messageId }),
			api().drafts.update({ messageId, text: 'Twice' }),
		]);
		expect(sent.status).toBe('fulfilled');
		expect(changed).toMatchObject({
			status: 'rejected',
			reason: { status: 429 },
		});
		expect(cloud.box('Drafts').messages).toHaveLength(0);
	});

	it('says so when a sent draft could not be taken away', async () => {
		cloud.capabilities = 'IMAP4rev1 AUTH=PLAIN SASL-IR CONDSTORE ENABLE';
		const { messageId } = await api().drafts.create({
			to: 'bo@example.com',
			text: 'Hi',
		});
		await expect(api().drafts.send({ messageId })).resolves.toMatchObject({
			draftKept: true,
		});
	});

	it('sends a draft once when two machines try at the same moment', async () => {
		const { messageId } = await api().drafts.create({
			to: 'bo@example.com',
			text: 'Once',
		});
		// Modules of its own, so this one knows nothing of the other's calls.
		const machine = async () => {
			let send = (): Promise<object> => Promise.reject(new Error('not loaded'));
			await jest.isolateModulesAsync(async () => {
				const own = await import('./connection');
				Object.assign(own.servers.imap, servers.imap);
				Object.assign(own.servers.smtp, servers.smtp);
				const { createCorsair: create } = await import('corsair/core');
				const { icloudmail: plugin } = await import('./index');
				const { drafts } = create({
					plugins: [plugin({ email: EMAIL, key: PASSWORD })],
				}).icloudmail.api;
				send = () => drafts.send({ messageId });
			});
			return send;
		};
		const sends = [await machine(), await machine(), await machine()];
		const results = await Promise.allSettled(sends.map((send) => send()));
		expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
		expect(cloud.delivered).toHaveLength(1);
	});

	it('sends no draft that another machine sent since it was read', async () => {
		const { messageId } = await api().drafts.create({
			to: 'bo@example.com',
			text: 'Once',
		});
		cloud.before = (command) => {
			if (command === 'STORE') cloud.box('Drafts').messages.length = 0;
		};
		await expect(api().drafts.send({ messageId })).rejects.toMatchObject({
			status: 404,
		});
		expect(cloud.delivered).toHaveLength(0);
	});

	it('sends no draft on a server where two could go out', async () => {
		const { messageId } = await api().drafts.create({
			to: 'bo@example.com',
			text: 'Once',
		});
		cloud.capabilities = 'IMAP4rev1 AUTH=PLAIN SASL-IR UIDPLUS';
		await expect(api().drafts.send({ messageId })).rejects.toThrow(
			'nothing was sent',
		);
		expect(cloud.delivered).toHaveLength(0);
	});

	it('does not say that nobody sent a draft it could not mark', async () => {
		const { messageId } = await api().drafts.create({
			to: 'bo@example.com',
			text: 'Once',
		});
		cloud.answers.STORE = 'NO [UNAVAILABLE] later';
		await expect(api().drafts.send({ messageId })).rejects.toMatchObject({
			status: 409,
			message: expect.stringContaining('could not tell whether another one'),
		});
		expect(cloud.delivered).toHaveLength(0);
	});

	it('says how to go on when the mark of an unsent draft stays', async () => {
		const { messageId } = await api().drafts.create({
			to: 'gone@example.com',
			text: 'Once',
		});
		cloud.refuse.has = () => {
			cloud.answers.STORE = 'NO [UNAVAILABLE] later';
			return true;
		};
		await expect(api().drafts.send({ messageId })).rejects.toMatchObject({
			status: 409,
			message: expect.stringContaining('Save it again with drafts.update'),
		});
		expect(cloud.delivered).toHaveLength(0);
	});

	it('shows the pictures of the mail it answers, until the words are replaced', async () => {
		cloud.add('INBOX', RICH);
		const [mailed] = (await api().messages.list({})).messages;
		const { messageId } = await api().drafts.create({
			replyToMessageId: mailed?.id as string,
			text: 'Yes',
		});
		await expect(
			api().messages.get({ messageId, html: true }),
		).resolves.toMatchObject({
			html: expect.stringContaining('cid:map1'),
			attachments: [{ filename: 'map.png', inline: true }],
		});
		const changed = await api().drafts.update({ messageId, text: 'No' });
		await expect(
			api().messages.get({ messageId: changed.messageId }),
		).resolves.toMatchObject({ text: 'No', attachments: [] });
	});

	it('sends nothing that is not a draft', async () => {
		cloud.add('INBOX', mail());
		const [message] = (await api().messages.list({})).messages;
		await expect(
			api().drafts.send({ messageId: message?.id as string }),
		).rejects.toThrow('not a draft');
		expect(cloud.delivered).toHaveLength(0);
	});
});

describe('signing in', () => {
	it('explains a refused password, for core as a 401', async () => {
		const error = await api({ key: 'wrong-pass' })
			.messages.list({})
			.catch((e: Error) => e);
		expect(error).toMatchObject({
			status: 401,
			message: expect.stringContaining('app-specific password'),
		});
		expect((error as Error).message.length).toBeLessThanOrEqual(200);
		expect(JSON.stringify(error)).not.toMatch(/wrong-pass|ana@/);
	});

	it('takes the name alone, and spaces in the password', async () => {
		await expect(
			api({ email: ' Ana ', key: ' abcd-efgh-ijkl-mnop ' }).account.get({}),
		).resolves.toMatchObject({ email: EMAIL });
	});

	it('asks for whichever field is missing', async () => {
		const missing = (options: { email?: string; key?: string }) =>
			createCorsair({ plugins: [icloudmail(options)] })
				.icloudmail.api.account.get({})
				.catch((e: Error) => e);
		expect(await missing({ key: PASSWORD })).toMatchObject({
			name: 'AuthMissingError',
			authType: 'email',
		});
		expect(await missing({ email: EMAIL })).toMatchObject({
			name: 'AuthMissingError',
			authType: 'api_key',
		});
	});

	it('names a server that can not be reached', async () => {
		servers.imap.port = 1;
		await expect(api().account.get({})).rejects.toThrow(
			'Lost the connection to iCloud Mail',
		);
	});

	it('passes on what the server says it can not do now', async () => {
		cloud.answers.SELECT = 'NO [UNAVAILABLE] try later';
		cloud.answers.EXAMINE = cloud.answers.SELECT;
		await expect(api().messages.list({})).rejects.toMatchObject({
			status: 503,
		});
	});

	it('opens five connections at most and closes each', async () => {
		cloud.add('INBOX', mail());
		await Promise.all(
			Array.from({ length: 12 }, () => api().messages.list({})),
		);
		expect(cloud.mostOpen).toBeLessThanOrEqual(5);
		// The server hears of the last goodbye a moment later.
		for (let i = 0; i < 100 && cloud.open > 0; i++)
			await new Promise((done) => setTimeout(done, 20));
		expect(cloud.open).toBe(0);
	});
});
