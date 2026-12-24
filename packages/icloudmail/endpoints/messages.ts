import { toFileOutput } from 'corsair/http';
import type { ImapFlow } from 'imapflow';
import type { Attachment } from '../compose';
import { forward, MAX_ATTACHED_BYTES, replyTo } from '../compose';
import { ICloudMailError, readLogin, withImap } from '../connection';
import { byMailbox, messageId, parseMessageId } from '../ids';
import type { Part } from '../read';
import {
	addresses,
	attachmentName,
	attachmentView,
	body,
	contents,
	fetchMessage,
	fetchParts,
	gone,
	mailboxes,
	mailboxPath,
	open,
	summary,
} from '../read';
import { decodeTransfer } from '../text';
import { list, search, thread } from './find';
import { operation } from './operation';
import {
	deliver,
	ownAddresses,
	people,
	resolveAttachments,
	senderOf,
	tooBig,
	write,
} from './send';
import { schemas } from './types';

const MAX_TEXT = 200_000;
/** iCloud Mail takes in messages up to 20 MB, or 5 GB through Mail Drop, which is only a link. */
const MAX_FILE_BYTES = 40 * 1024 * 1024;

const safeName = (name: string) =>
	name.replace(/[/\\\p{Cc}]+/gu, '-').slice(0, 200);

/** Runs `change` on the messages that are still there, one mailbox at a time. */
async function onMessages(
	client: ImapFlow,
	ids: string[],
	change: (
		uids: number[],
		box: { mailbox: string; uidValidity: string },
	) => Promise<void>,
) {
	let done = 0;
	const missing: string[] = [];
	for (const refs of byMailbox(ids).values()) {
		const [first] = refs;
		if (!first) continue;
		const { mailbox, uidValidity } = first;
		const { exists } = await open(client, mailbox, {
			write: true,
			uidValidity,
		});
		// iCloud says OK to a change on a message that is gone, so ask first.
		const found = exists
			? await client.search(
					{ uid: refs.map((r) => r.uid).join(',') },
					{ uid: true },
				)
			: [];
		const present = new Set(found || []);
		missing.push(...refs.filter((r) => !present.has(r.uid)).map(messageId));
		const uids = refs.map((r) => r.uid).filter((uid) => present.has(uid));
		if (uids.length === 0) continue;
		await change(uids, { mailbox, uidValidity });
		done += uids.length;
	}
	return { done, ...(missing.length > 0 ? { missing } : {}) };
}

const refused = (op: string) =>
	new ICloudMailError(
		`iCloud Mail did not carry out ${op}. List the messages again to see where they are.`,
		'refused',
	);

/** Without UID EXPUNGE, removing one message would also remove every other one marked for removal. */
function needsUidExpunge(client: ImapFlow, op: string) {
	if (!client.capabilities.has('UIDPLUS')) throw refused(op);
}

async function move(client: ImapFlow, op: string, ids: string[], to: string) {
	const target = await mailboxPath(client, to);
	if ([...byMailbox(ids).values()].some(([r]) => r?.mailbox === target))
		throw new ICloudMailError(
			'Some of these messages are in that mailbox already. Leave them out.',
			'invalid',
		);
	if (!client.capabilities.has('MOVE')) needsUidExpunge(client, op);
	const moved: { messageId: string; newMessageId: string }[] = [];
	const result = await onMessages(client, ids, async (uids, box) => {
		const answer = await client.messageMove(uids, target, { uid: true });
		if (!answer) throw refused(op);
		for (const [from, uid] of answer.uidMap ?? [])
			moved.push({
				messageId: messageId({ ...box, uid: from }),
				newMessageId: messageId({
					mailbox: target,
					uidValidity: String(answer.uidValidity ?? 0),
					uid,
				}),
			});
	});
	return { ...result, mailbox: target, moved };
}

async function filesOf(
	client: ImapFlow,
	uid: number,
	parts: Part[],
	inlineToo: boolean,
): Promise<Attachment[]> {
	const wanted = parts.filter((p) => inlineToo || !attachmentView(p).inline);
	if (
		wanted.reduce((sum, p) => sum + attachmentView(p).size, 0) >
		MAX_ATTACHED_BYTES
	)
		throw tooBig();
	const bytes = await fetchParts(client, uid, wanted);
	return wanted.flatMap((part) => {
		const found = bytes.get(part.part);
		return found
			? [
					{
						filename: attachmentName(part),
						contentType: part.type.toLowerCase(),
						content: decodeTransfer(found, part.encoding),
						...(part.id ? { cid: part.id.replace(/^<|>$/g, '') } : {}),
					},
				]
			: [];
	});
}

export const messages = {
	list: operation({
		...schemas.messagesList,
		riskLevel: 'read',
		description:
			'List the messages of a mailbox, newest first, with sender, subject and first words. Default: the inbox',
		run: list,
	}),
	search: operation({
		...schemas.messagesSearch,
		riskLevel: 'read',
		description:
			'Find messages by words, sender, recipient, subject, date or state, in one mailbox or in all but trash and junk',
		run: search,
	}),
	get: operation({
		...schemas.messagesGet,
		riskLevel: 'read',
		description:
			'Read a message: its full text, people and list of attachments. It stays unread',
		run: (key, input) =>
			withImap(key, 'messages.get', async (client) => {
				const ref = parseMessageId(input.messageId);
				const message = await fetchMessage(client, 'messages.get', ref);
				const { text, html } = await body(client, message);
				const { envelope } = message;
				const { attachments: _count, ...about } = summary(message, {
					path: ref.mailbox,
					uidValidity: ref.uidValidity,
				});
				return {
					...about,
					...(envelope?.bcc?.length ? { bcc: addresses(envelope.bcc) } : {}),
					...(envelope?.replyTo?.length
						? { replyTo: addresses(envelope.replyTo) }
						: {}),
					...(envelope?.messageId
						? { internetMessageId: envelope.messageId }
						: {}),
					text: text.slice(0, MAX_TEXT),
					...(text.length > MAX_TEXT ? { textCut: true } : {}),
					...(input.html && html !== undefined ? { html } : {}),
					attachments: contents(message.bodyStructure).attachments.map(
						attachmentView,
					),
				};
			}),
	}),
	getThread: operation({
		...schemas.messagesGetThread,
		riskLevel: 'read',
		description:
			"List the whole conversation a message belongs to, the owner's own answers included",
		run: thread,
	}),
	getAttachment: operation({
		...schemas.messagesGetAttachment,
		riskLevel: 'read',
		description: 'Get one file attached to a message',
		run: (key, input) =>
			withImap(key, 'messages.getAttachment', async (client) => {
				const op = 'messages.getAttachment';
				const ref = parseMessageId(input.messageId);
				const message = await fetchMessage(client, op, ref);
				const part = contents(message.bodyStructure).attachments.find(
					(p) => p.part === input.attachmentId,
				);
				if (!part)
					throw new ICloudMailError(
						'The message has no attachment with that id. messages.get lists them.',
						'no_attachment',
					);
				if (attachmentView(part).size > MAX_FILE_BYTES)
					throw new ICloudMailError(
						'That file is over 40 MB, more than this plugin returns.',
						'too_large',
					);
				const bytes = await fetchParts(client, ref.uid, [part]);
				const found = bytes.get(part.part);
				if (!found) throw gone(op);
				return {
					file: toFileOutput(
						decodeTransfer(found, part.encoding),
						part.type.toLowerCase(),
						{
							filename: safeName(attachmentName(part)),
							maxBytes: MAX_FILE_BYTES,
						},
					),
				};
			}),
	}),
	export: operation({
		...schemas.messagesExport,
		riskLevel: 'read',
		description:
			'Get a whole message as an .eml file, to keep or hand to another app',
		run: (key, input) =>
			withImap(key, 'messages.export', async (client) => {
				const op = 'messages.export';
				const ref = parseMessageId(input.messageId);
				const message = await fetchMessage(client, op, ref);
				if ((message.size ?? 0) > MAX_FILE_BYTES)
					throw new ICloudMailError(
						'That message is over 40 MB, more than this plugin returns.',
						'too_large',
					);
				const whole = await client.fetchOne(
					String(ref.uid),
					{ uid: true, source: true },
					{ uid: true },
				);
				if (!whole || !whole.source) throw gone(op);
				const name = message.envelope?.subject?.trim() || 'message';
				return {
					file: toFileOutput(whole.source, 'message/rfc822', {
						filename: `${safeName(name).slice(0, 100)}.eml`,
						maxBytes: MAX_FILE_BYTES,
					}),
				};
			}),
	}),
	send: operation({
		...schemas.messagesSend,
		riskLevel: 'destructive',
		description:
			'Send an email from the iCloud Mail address. A copy goes to the Sent mailbox',
		run: async (key, input) => {
			const who = await people(input);
			const attachments = await resolveAttachments(input.attachments);
			return withImap(
				key,
				'messages.send',
				async (client) => {
					const boxes = await mailboxes(client);
					const written = await write({
						...who,
						from: await senderOf(client, key, boxes, {
							from: who.from,
							fromName: input.fromName,
						}),
						subject: input.subject,
						text: input.text,
						html: input.html,
						attachments,
					});
					return deliver(client, key, 'messages.send', boxes, written);
				},
				{ write: true },
			);
		},
	}),
	reply: operation({
		...schemas.messagesReply,
		riskLevel: 'destructive',
		description:
			'Answer a message, or everyone on it, in the same conversation',
		run: async (key, input) => {
			const who = await people(input);
			const attachments = await resolveAttachments(input.attachments);
			const ref = parseMessageId(input.messageId);
			return withImap(
				key,
				'messages.reply',
				async (client) => {
					const op = 'messages.reply';
					const boxes = await mailboxes(client);
					const original = await fetchMessage(client, op, ref);
					const answer = replyTo(
						original,
						{ text: input.text, html: input.html },
						input.quote === false ? null : await body(client, original),
						{
							own: ownAddresses(
								readLogin(key).email,
								...(who.from ? [who.from.email] : []),
							),
							all: input.replyAll ?? false,
						},
					);
					const written = await write({
						...answer,
						cc: [...answer.cc, ...who.cc],
						bcc: who.bcc,
						from: await senderOf(client, key, boxes, {
							from: who.from,
							fromName: input.fromName,
						}),
						attachments,
					});
					const sent = await deliver(client, key, op, boxes, written);
					// The arrow mail apps show. The answer is out, so this may fail quietly.
					try {
						await open(client, ref.mailbox, { write: true });
						await client.messageFlagsAdd([ref.uid], ['\\Answered'], {
							uid: true,
						});
					} catch {}
					return sent;
				},
				{ write: true },
			);
		},
	}),
	forward: operation({
		...schemas.messagesForward,
		riskLevel: 'destructive',
		description: 'Send a message on to someone else, with its attachments',
		run: async (key, input) => {
			const who = await people(input);
			const more = await resolveAttachments(input.attachments);
			const ref = parseMessageId(input.messageId);
			return withImap(
				key,
				'messages.forward',
				async (client) => {
					const op = 'messages.forward';
					const boxes = await mailboxes(client);
					const original = await fetchMessage(client, op, ref);
					const quoted = await body(client, original);
					const { attachments: parts } = contents(original.bodyStructure);
					const own =
						input.withAttachments === false
							? []
							: await filesOf(
									client,
									ref.uid,
									parts,
									quoted.html !== undefined,
								);
					const written = await write({
						...who,
						...forward(
							original,
							{ text: input.text, html: input.html },
							quoted,
						),
						from: await senderOf(client, key, boxes, {
							from: who.from,
							fromName: input.fromName,
						}),
						attachments: [...own, ...more],
					});
					return deliver(client, key, op, boxes, written);
				},
				{ write: true },
			);
		},
	}),
	update: operation({
		...schemas.messagesUpdate,
		riskLevel: 'write',
		description: 'Mark messages as read or unread, or flag and unflag them',
		run: (key, input) =>
			withImap(
				key,
				'messages.update',
				(client) =>
					onMessages(client, input.messageIds, async (uids) => {
						const set = async (flag: string, on: boolean | undefined) => {
							if (on === undefined) return;
							const done = on
								? await client.messageFlagsAdd(uids, [flag], { uid: true })
								: await client.messageFlagsRemove(uids, [flag], { uid: true });
							if (!done) throw refused('messages.update');
						};
						await set(
							'\\Seen',
							input.unread === undefined ? undefined : !input.unread,
						);
						await set('\\Flagged', input.flagged);
					}),
				{ write: true },
			),
	}),
	move: operation({
		...schemas.messagesMove,
		riskLevel: 'write',
		description:
			'Move messages to another mailbox: archive them, file them in a folder, or take them out of junk or trash',
		run: (key, input) =>
			withImap(
				key,
				'messages.move',
				(client) =>
					move(client, 'messages.move', input.messageIds, input.mailbox),
				{ write: true },
			),
	}),
	trash: operation({
		...schemas.messagesTrash,
		riskLevel: 'write',
		description:
			'Move messages to the trash. iCloud empties it after 30 days, and messages.move takes them out again',
		run: (key, input) =>
			withImap(
				key,
				'messages.trash',
				(client) => move(client, 'messages.trash', input.messageIds, 'trash'),
				{ write: true },
			),
	}),
	delete: operation({
		...schemas.messagesDelete,
		riskLevel: 'destructive',
		description:
			"Delete messages for good, on all the owner's devices. messages.trash can be undone; this can not",
		run: (key, input) =>
			withImap(
				key,
				'messages.delete',
				(client) => {
					needsUidExpunge(client, 'messages.delete');
					return onMessages(client, input.messageIds, async (uids) => {
						if (!(await client.messageDelete(uids, { uid: true })))
							throw refused('messages.delete');
					});
				},
				{ write: true },
			),
	}),
};
