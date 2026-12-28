import { createCorsair } from 'corsair/core';
import { icloudmail } from './index';

// Runs against a real iCloud mailbox. It writes only to that mailbox and to
// itself, keeps to a folder and subjects of its own, and deletes them at the end.
const email = process.env.ICLOUD_MAIL_ADDRESS?.trim();
const key = process.env.ICLOUD_APP_PASSWORD?.trim();
const live = Boolean(process.env.ICLOUD_LIVE && email && key);
if (!live)
	process.stderr.write(
		'Skipping iCloud Mail live tests. Set ICLOUD_LIVE, ICLOUD_MAIL_ADDRESS and ICLOUD_APP_PASSWORD to enable them.\n',
	);

const tag = `corsair-live-${Date.now()}`;
const folder = `Corsair ${tag}`;
jest.setTimeout(120_000);

(live ? describe : describe.skip)('iCloud Mail live API', () => {
	const api = createCorsair({
		plugins: [icloudmail({ email: email as string, key: key as string })],
	}).icloudmail.api;
	const pause = (ms: number) => new Promise((done) => setTimeout(done, ms));
	/** Mail to oneself takes a moment to come in. */
	const arrives = async (subject: string) => {
		for (let i = 0; i < 20; i++) {
			const { messages } = await api.messages.search({
				subject,
				mailbox: 'inbox',
			});
			if (messages[0]) return messages[0];
			await pause(3_000);
		}
		throw new Error('the message did not arrive');
	};

	afterAll(async () => {
		for (const mailbox of ['inbox', 'sent', 'drafts', 'archive', 'trash'])
			for (;;) {
				const { messages } = await api.messages.search({
					subject: tag,
					mailbox,
					limit: 100,
				});
				if (messages.length === 0) break;
				await api.messages.delete({ messageIds: messages.map((m) => m.id) });
			}
		const { mailboxes } = await api.mailboxes.list({});
		if (mailboxes.some((b) => b.path === folder))
			await api.mailboxes.delete({ mailbox: folder });
	});

	it('knows the account and its mailboxes', async () => {
		const account = await api.account.get({});
		expect(account.email).toBe(email);
		const { mailboxes } = await api.mailboxes.list({});
		const roles = mailboxes.map((b) => b.role);
		for (const role of ['inbox', 'sent', 'drafts', 'trash', 'junk'])
			expect(roles).toContain(role);
	});

	it('sends to itself, with accents, a copy in Sent and a file that survives', async () => {
		const subject = `${tag} café`;
		const sent = await api.messages.send({
			to: email as string,
			subject,
			text: 'Hej då, världen 🌍',
			html: '<p>Hej då, <b>världen</b> 🌍</p>',
			attachments: [
				{
					base64: Buffer.from('%PDF-1.4 corsair').toString('base64'),
					filename: 'räkning.pdf',
					contentType: 'application/pdf',
				},
			],
		});
		expect(sent).toMatchObject({ savedToSent: true, to: [email] });
		const got = await arrives(subject);
		expect(got).toMatchObject({ subject, attachments: 1, unread: true });
		const read = await api.messages.get({ messageId: got.id, html: true });
		expect(read.text).toContain('Hej då, världen 🌍');
		expect(read.html).toContain('<b>världen</b>');
		expect(read.internetMessageId).toBe(sent.internetMessageId);
		const { file } = await api.messages.getAttachment({
			messageId: got.id,
			attachmentId: read.attachments[0]?.attachmentId as string,
		});
		expect(file.filename).toBe('räkning.pdf');
		expect(Buffer.from(file.contentBase64 as string, 'base64').toString()).toBe(
			'%PDF-1.4 corsair',
		);
		const copies = await api.messages.search({ subject, mailbox: 'sent' });
		expect(copies.total).toBe(1);
	});

	it('searches by words, sender, date and state', async () => {
		const today = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
		for (const query of [
			{ text: tag },
			// All the words, in any order: iCloud has no search for a phrase.
			{ text: 'världen hej', from: email as string },
			{ subject: tag, from: email as string },
			{ subject: tag, since: today },
			{ subject: tag, unread: true },
			{ subject: 'café', from: email as string },
		])
			expect(
				(await api.messages.search({ ...query, mailbox: 'inbox' })).total,
			).toBeGreaterThan(0);
	});

	it('answers itself in one conversation', async () => {
		const first = await arrives(`${tag} café`);
		await api.messages.reply({ messageId: first.id, text: 'Tack!' });
		const answer = await arrives(`Re: ${tag} café`);
		const { messages } = await api.messages.getThread({ messageId: answer.id });
		expect(messages.length).toBeGreaterThanOrEqual(3);
		const again = await api.messages.get({ messageId: first.id });
		expect(again.answered).toBe(true);
	});

	it('flags, files, trashes and deletes', async () => {
		const { path } = await api.mailboxes.create({ path: folder });
		const message = await arrives(`Re: ${tag} café`);
		await api.messages.update({
			messageIds: [message.id],
			unread: false,
			flagged: true,
		});
		const moved = await api.messages.move({
			messageIds: [message.id],
			mailbox: path,
		});
		const there = moved.moved[0]?.newMessageId as string;
		expect(await api.messages.get({ messageId: there })).toMatchObject({
			flagged: true,
			unread: false,
			mailbox: path,
		});
		await expect(
			api.messages.get({ messageId: message.id }),
		).rejects.toMatchObject({ status: 404 });
		const trashed = await api.messages.trash({ messageIds: [there] });
		await expect(
			api.messages.delete({
				messageIds: [trashed.moved[0]?.newMessageId as string],
			}),
		).resolves.toMatchObject({ done: 1 });
	});

	it('drafts, changes and sends', async () => {
		const subject = `${tag} draft`;
		const { messageId } = await api.drafts.create({
			to: email as string,
			subject,
			text: 'One',
		});
		const changed = await api.drafts.update({ messageId, text: 'Two' });
		expect(
			(await api.messages.search({ subject, mailbox: 'drafts' })).total,
		).toBe(1);
		await api.drafts.send({ messageId: changed.messageId });
		const got = await arrives(subject);
		expect(got.preview).toBe('Two');
		expect(
			(await api.messages.search({ subject, mailbox: 'drafts' })).total,
		).toBe(0);
	});

	it('explains a wrong password', async () => {
		await expect(
			createCorsair({
				plugins: [
					icloudmail({ email: email as string, key: 'aaaa-bbbb-cccc-dddd' }),
				],
			}).icloudmail.api.account.get({}),
		).rejects.toMatchObject({ status: 401 });
	});
});
