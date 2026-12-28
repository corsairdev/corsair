import { toFileOutput } from 'corsair/http';
import type { ImapFlow } from 'imapflow';
import type { Attachment } from '../compose';
import { forward, MAX_ATTACHED_BYTES, replyTo } from '../compose';
import {
	changing,
	ICloudMailError,
	unanswered,
	withImap,
	within,
} from '../connection';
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
	find,
	gone,
	isInline,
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
	identity,
	ownOf,
	pathFor,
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
	op: string,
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
		const present = new Set(
			exists
				? await find(client, op, { uid: refs.map((r) => r.uid).join(',') })
				: [],
		);
		missing.push(...refs.filter((r) => !present.has(r.uid)).map(messageId));
		const uids = refs.map((r) => r.uid).filter((uid) => present.has(uid));
		if (uids.length === 0) continue;
		changing(client);
		await change(uids, { mailbox, uidValidity });
		done += uids.length;
	}
	return { done, ...(missing.length > 0 ? { missing } : {}) };
}

/** Without UID EXPUNGE, removing one message would also remove every other one marked for removal. */
function needsUidExpunge(client: ImapFlow, op: string) {
	if (!client.capabilities.has('UIDPLUS')) throw unanswered(client, op);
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
	const result = await onMessages(client, op, ids, async (uids, box) => {
		const answer = await client.messageMove(uids, target, { uid: true });
		if (!answer) throw unanswered(client, op);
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

/** A part's type with what belongs to it, such as an invitation's method. The name travels apart. */
function fullType(part: Part): string {
	const extra = Object.entries(part.parameters ?? {}).flatMap(([key, value]) =>
		['charset', 'method', 'component', 'protocol', 'micalg'].includes(key) &&
		/^[\w.+/-]{1,64}$/.test(value)
			? [`; ${key}="${value}"`]
			: [],
	);
	return `${part.type.toLowerCase()}${extra.join('')}`;
}

async function filesOf(
	client: ImapFlow,
	op: string,
	uid: number,
	parts: Part[],
): Promise<Attachment[]> {
	if (
		parts.reduce((sum, p) => sum + attachmentView(p).size, 0) >
		MAX_ATTACHED_BYTES
	)
		throw tooBig();
	const bytes = await fetchParts(client, uid, parts);
	return parts.map((part) => {
		const found = bytes.get(part.part);
		// A forward that quietly leaves a file behind is worse than none.
		if (!found) throw gone(op);
		return {
			filename: attachmentName(part),
			contentType: fullType(part),
			content: decodeTransfer(found, part.encoding),
			...(isInline(part) && part.id
				? { cid: part.id.replace(/^<|>$/g, '') }
				: {}),
		};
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
			return withImap(key, 'messages.send', async (client) => {
				const boxes = await mailboxes(client);
				const known = await identity(client, pathFor(boxes, 'sent'));
				const written = await write({
					...who,
					from: senderOf(key, known, {
						from: who.from,
						fromName: input.fromName,
					}),
					subject: input.subject,
					text: input.text,
					html: input.html,
					attachments,
				});
				return deliver(client, key, 'messages.send', boxes, written);
			});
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
			return withImap(key, 'messages.reply', async (client) => {
				const op = 'messages.reply';
				const boxes = await mailboxes(client);
				const known = await identity(client, pathFor(boxes, 'sent'));
				const original = await fetchMessage(client, op, ref);
				const quoted =
					input.quote === false ? null : await body(client, original);
				const answer = replyTo(
					original,
					{ text: input.text, html: input.html },
					quoted,
					{
						own: ownOf(key, known, who.from),
						all: input.replyAll ?? false,
					},
				);
				const written = await write({
					...answer,
					cc: [...answer.cc, ...who.cc],
					bcc: who.bcc,
					from: senderOf(key, known, {
						from: who.from,
						fromName: input.fromName,
						address: answer.from,
					}),
					attachments,
				});
				const sent = await deliver(client, key, op, boxes, written);
				// The arrow mail apps show. The answer is out, so this may fail quietly.
				const mark = async () => {
					await open(client, ref.mailbox, {
						write: true,
						uidValidity: ref.uidValidity,
					});
					await client.messageFlagsAdd([ref.uid], ['\\Answered'], {
						uid: true,
					});
				};
				await within(
					2_000,
					mark().catch(() => {}),
				);
				return sent;
			});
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
			return withImap(key, 'messages.forward', async (client) => {
				const op = 'messages.forward';
				const boxes = await mailboxes(client);
				const known = await identity(client, pathFor(boxes, 'sent'));
				const original = await fetchMessage(client, op, ref);
				const quoted = await body(client, original);
				const { attachments: parts } = contents(original.bodyStructure);
				// Without its files, the message still needs the pictures inside it.
				const own = await filesOf(
					client,
					op,
					ref.uid,
					input.withAttachments === false
						? parts.filter((p) => quoted.html !== undefined && isInline(p))
						: parts,
				);
				const written = await write({
					...who,
					...forward(original, { text: input.text, html: input.html }, quoted),
					from: senderOf(key, known, {
						from: who.from,
						fromName: input.fromName,
					}),
					attachments: [...own, ...more],
				});
				return deliver(client, key, op, boxes, written);
			});
		},
	}),
	update: operation({
		...schemas.messagesUpdate,
		riskLevel: 'write',
		description: 'Mark messages as read or unread, or flag and unflag them',
		run: (key, input) =>
			withImap(key, 'messages.update', (client) =>
				onMessages(
					client,
					'messages.update',
					input.messageIds,
					async (uids) => {
						const set = async (flag: string, on: boolean | undefined) => {
							if (on === undefined) return;
							const done = on
								? await client.messageFlagsAdd(uids, [flag], { uid: true })
								: await client.messageFlagsRemove(uids, [flag], { uid: true });
							if (!done) throw unanswered(client, 'messages.update');
						};
						await set(
							'\\Seen',
							input.unread === undefined ? undefined : !input.unread,
						);
						await set('\\Flagged', input.flagged);
					},
				),
			),
	}),
	move: operation({
		...schemas.messagesMove,
		riskLevel: 'write',
		description:
			'Move messages to another mailbox: archive them, file them in a folder, or take them out of junk or trash',
		run: (key, input) =>
			withImap(key, 'messages.move', (client) =>
				move(client, 'messages.move', input.messageIds, input.mailbox),
			),
	}),
	trash: operation({
		...schemas.messagesTrash,
		riskLevel: 'write',
		description:
			'Move messages to the trash. iCloud empties it after 30 days, and messages.move takes them out again',
		run: (key, input) =>
			withImap(key, 'messages.trash', (client) =>
				move(client, 'messages.trash', input.messageIds, 'trash'),
			),
	}),
	delete: operation({
		...schemas.messagesDelete,
		riskLevel: 'destructive',
		description:
			"Delete messages for good, on all the owner's devices. messages.trash can be undone; this can not",
		run: (key, input) =>
			withImap(key, 'messages.delete', (client) => {
				needsUidExpunge(client, 'messages.delete');
				return onMessages(
					client,
					'messages.delete',
					input.messageIds,
					async (uids) => {
						if (!(await client.messageDelete(uids, { uid: true })))
							throw unanswered(client, 'messages.delete');
					},
				);
			}),
	}),
};
