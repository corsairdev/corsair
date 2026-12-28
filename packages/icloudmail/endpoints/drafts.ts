import { ApiError } from 'corsair/http';
import type { FetchMessageObject, ImapFlow } from 'imapflow';
import type { Attachment, Letter } from '../compose';
import { replyTo } from '../compose';
import {
	changing,
	ICloudMailError,
	readLogin,
	timeLeft,
	withImap,
	within,
} from '../connection';
import type { MessageRef } from '../ids';
import { parseMessageId } from '../ids';
import {
	body,
	fetchMessage,
	gone,
	mailboxes,
	open,
	specialName,
} from '../read';
import { operation } from './operation';
import {
	deliver,
	fromDraft,
	identity,
	ownOf,
	parseMessage,
	pathFor,
	people,
	pictureFinder,
	picturesIn,
	resolveAttachments,
	save,
	senderOf,
	write,
} from './send';
import { schemas } from './types';

/** The mailbox drafts live in. */
function draftsPath(boxes: Awaited<ReturnType<typeof mailboxes>>): string {
	const path = pathFor(boxes, 'drafts');
	if (!path)
		throw new ICloudMailError(
			'This account has no Drafts mailbox. Open iCloud Mail once and save a draft there.',
			'no_mailbox',
		);
	return path;
}

async function saveDraft(client: ImapFlow, path: string, letter: Letter) {
	const { own, messageId } = await write(letter);
	const id = await save(client, path, own, messageId, ['\\Draft', '\\Seen']);
	if (!id)
		throw new ICloudMailError(
			'iCloud Mail did not confirm the draft. Look in the Drafts mailbox before trying again.',
			'unconfirmed',
		);
	return { messageId: id };
}

/** Fetches a draft whole, and refuses a message that is something else. */
async function openDraft(
	client: ImapFlow,
	op: string,
	ref: MessageRef,
): Promise<{ message: FetchMessageObject; source: Buffer }> {
	const boxes = await mailboxes(client);
	const box = boxes.find((b) => b.path === ref.mailbox);
	const message = await fetchMessage(client, op, ref, { write: true });
	if (!message.flags?.has('\\Draft') && !(box && specialName(box) === 'drafts'))
		throw new ICloudMailError('That message is not a draft.', 'not_a_draft');
	const whole = await client.fetchOne(
		String(ref.uid),
		{ uid: true, source: true },
		{ uid: true },
	);
	if (!whole || !whole.source) throw gone(op);
	return { message, source: whole.source };
}

/**
 * Takes the old draft away, and says whether it did. It is saved or sent by
 * then, so a leftover copy is reported and not thrown.
 */
async function removeDraft(
	client: ImapFlow,
	ref: MessageRef,
): Promise<boolean> {
	const remove = async () => {
		await open(client, ref.mailbox, {
			write: true,
			uidValidity: ref.uidValidity,
		});
		if (client.capabilities.has('UIDPLUS'))
			return client.messageDelete([ref.uid], { uid: true });
		const trash = pathFor(await mailboxes(client), 'trash');
		return trash && client.capabilities.has('MOVE')
			? Boolean(await client.messageMove([ref.uid], trash, { uid: true }))
			: false;
	};
	const done = await within(
		Math.max(2_000, timeLeft(client)),
		remove().catch(() => false),
	);
	return done ?? false;
}

/** Drafts a call is working on, so that none is sent twice at once, or while it changes. */
const busy = new Set<string>();

async function alone<T>(
	key: string,
	draft: string,
	work: () => Promise<T>,
): Promise<T> {
	const claim = `${key} ${draft}`;
	if (busy.has(claim))
		throw new ICloudMailError(
			'Another call is working on that draft right now. Wait for it to end.',
			'busy',
		);
	busy.add(claim);
	try {
		return await work();
	} finally {
		busy.delete(claim);
	}
}

/**
 * RFC 5550's marks on a draft that is being sent, and on one that was. They stay
 * with the message, so they also stop a retry after this process has died.
 */
const SENDING = '$SubmitPending';
const SENT = '$Submitted';

function notSentBefore({ flags }: FetchMessageObject) {
	if (flags?.has(SENT))
		throw new ICloudMailError(
			'That draft was sent before and is only still here, so it was not sent again.',
			'sent_before',
		);
	if (flags?.has(SENDING))
		throw new ICloudMailError(
			'An earlier call may have sent that draft, so it was not sent again. Ask the owner. To send it anyway, save it with drafts.update and send the new one.',
			'sent_before',
		);
}

/**
 * The library's own way to run a command, which its types leave out. Its flag
 * methods answer "done" also when the condition was not met, and only the
 * server's answer tells. The version is pinned, and a test covers this.
 */
type Commands = {
	exec(
		command: string,
		attributes: (Atom | Atom[])[],
	): Promise<{
		response: { attributes?: { section?: { value?: string }[] }[] };
		next(): void;
	}>;
};
type Atom = { type: 'ATOM' | 'SEQUENCE'; value: string };
const atom = (value: string): Atom => ({ type: 'ATOM', value });

const KEPT_MARK =
	'Nothing was sent, but the draft may still be marked as being sent. Save it again with drafts.update and send the new one.';

/**
 * Marks the draft as being sent, on the condition that nobody touched it since
 * it was read (RFC 7162). Of all the calls that try, on any machine, one gets through.
 */
async function claim(
	client: ImapFlow,
	op: string,
	{ uid, modseq }: FetchMessageObject,
) {
	if (!modseq)
		throw new ICloudMailError(
			'iCloud Mail can not keep a draft from going out twice right now, so nothing was sent. messages.send works without a draft.',
			'not_sent',
		);
	const mark = async () => {
		const answer = await (client as ImapFlow & Commands).exec('UID STORE', [
			{ type: 'SEQUENCE', value: String(uid) },
			[atom('UNCHANGEDSINCE'), atom(String(modseq))],
			atom('+FLAGS'),
			[atom(SENDING)],
		]);
		answer.next();
		const changed = answer.response.attributes?.some(({ section }) =>
			section?.some(({ value }) => value === 'MODIFIED'),
		);
		if (changed) return 'changed';
		// iCloud also says OK for a draft that another call has sent and taken away.
		const now = await client.fetchOne(
			String(uid),
			{ uid: true, flags: true },
			{ uid: true },
		);
		if (!now) return 'gone';
		return now.flags?.has(SENDING) ? 'marked' : 'unclear';
	};
	const result = await mark().catch(() => 'unclear' as const);
	if (result === 'gone') throw gone(op);
	if (result === 'changed')
		throw new ICloudMailError(
			'The draft changed, or another call began to send it, at this very moment. This call sent nothing. Look at the draft again.',
			'busy',
		);
	if (result === 'unclear')
		throw new ICloudMailError(
			'This call sent nothing, but it could not tell whether another one did. Ask the owner. To send the draft anyway, save it with drafts.update and send the new one.',
			'marked',
		);
}

/** Takes the mark off a draft that did not go out. */
async function release(client: ImapFlow, { uid }: MessageRef) {
	const done = await within(
		2_000,
		client
			.messageFlagsRemove([uid], [SENDING], { uid: true })
			.catch(() => false),
	);
	if (!done) throw new ICloudMailError(KEPT_MARK, 'marked');
}

export const drafts = {
	create: operation({
		...schemas.draftsCreate,
		riskLevel: 'write',
		description:
			'Save a draft in the Drafts mailbox for the owner to check and send, new or as an answer to a message',
		run: async (key, input) => {
			const who = await people(input);
			const attachments = await resolveAttachments(input.attachments);
			const original = input.replyToMessageId
				? parseMessageId(input.replyToMessageId)
				: undefined;
			return withImap(key, 'drafts.create', async (client) => {
				const boxes = await mailboxes(client);
				const path = draftsPath(boxes);
				const known = await identity(client, pathFor(boxes, 'sent'));
				const words = { text: input.text, html: input.html };
				let answer: Partial<ReturnType<typeof replyTo>> = words;
				let pictures: Attachment[] = [];
				if (original) {
					const message = await fetchMessage(client, 'drafts.create', original);
					answer = replyTo(message, words, await body(client, message), {
						own: ownOf(key, known, who.from),
						all: input.replyAll ?? false,
					});
					pictures = await picturesIn(
						client,
						'drafts.create',
						message,
						answer.html,
						attachments,
					);
				}
				return saveDraft(client, path, {
					...answer,
					...who,
					to: who.to.length > 0 ? who.to : (answer.to ?? []),
					cc: [...(answer.cc ?? []), ...who.cc],
					from: senderOf(key, known, {
						from: who.from,
						fromName: input.fromName,
						address: answer.from,
					}),
					subject: input.subject ?? answer.subject ?? '',
					attachments: [...attachments, ...pictures],
				});
			});
		},
	}),
	update: operation({
		...schemas.draftsUpdate,
		riskLevel: 'write',
		description:
			'Change a draft. Only what you give changes; a new text or html replaces the whole message',
		run: async (key, input) => {
			const who = await people(input);
			const attachments =
				input.attachments && (await resolveAttachments(input.attachments));
			const ref = parseMessageId(input.messageId);
			const change = () =>
				withImap(key, 'drafts.update', async (client) => {
					const { source } = await openDraft(client, 'drafts.update', ref);
					const { messageId: _old, ...draft } = await parseMessage(source);
					const rewritten =
						input.text !== undefined || input.html !== undefined;
					const shows = pictureFinder(input.html);
					const from = {
						address: who.from?.email ?? draft.from.address,
						name: input.fromName ?? who.from?.name ?? draft.from.name,
					};
					const saved = await saveDraft(client, ref.mailbox, {
						...draft,
						from: from.address
							? from
							: { ...from, address: readLogin(key).email },
						...(input.to !== undefined ? { to: who.to } : {}),
						...(input.cc !== undefined ? { cc: who.cc } : {}),
						...(input.bcc !== undefined ? { bcc: who.bcc } : {}),
						...(who.replyTo ? { replyTo: who.replyTo } : {}),
						...(input.subject !== undefined ? { subject: input.subject } : {}),
						...(rewritten
							? {
									text: input.text,
									html: input.html,
									// The pictures of the old words go with them.
									attachments: draft.attachments.filter(
										({ shown, cid }) => !shown || shows(cid),
									),
								}
							: {}),
						...(attachments ? { attachments } : {}),
					});
					const draftRemoved = await removeDraft(client, ref);
					return { ...saved, ...(draftRemoved ? {} : { oldDraftKept: true }) };
				});
			return alone(key, input.messageId, change);
		},
	}),
	send: operation({
		...schemas.draftsSend,
		riskLevel: 'destructive',
		description: 'Send a draft as it is and take it out of Drafts',
		run: (key, input) => {
			const op = 'drafts.send';
			const send = () =>
				withImap(key, op, async (client) => {
					const ref = parseMessageId(input.messageId);
					const { message, source } = await openDraft(client, op, ref);
					notSentBefore(message);
					const written = await fromDraft(source);
					if (!written.envelope.from)
						throw new ICloudMailError(
							'The draft has no sender. Give it one with drafts.update.',
							'invalid',
						);
					const boxes = await mailboxes(client);
					await claim(client, op, message);
					const sent = await deliver(client, key, op, boxes, written).catch(
						async (error) => {
							// Below 500 nothing went out, so the draft may be sent again.
							if (error instanceof ApiError && error.status < 500)
								await release(client, ref);
							throw error;
						},
					);
					// Without a copy in Sent, the draft is the only one the owner has.
					if (sent.savedToSent && (await removeDraft(client, ref))) return sent;
					const mark = async () => {
						await open(client, ref.mailbox, {
							write: true,
							uidValidity: ref.uidValidity,
						});
						await client.messageFlagsAdd([ref.uid], [SENT], { uid: true });
						// The owner's phone may have moved it meanwhile, so look.
						const still = await client.fetchOne(
							String(ref.uid),
							{ uid: true },
							{ uid: true },
						);
						return Boolean(still);
					};
					const kept = await within(
						2_000,
						mark().catch(() => false),
					);
					return { ...sent, ...(kept ? { draftKept: true } : {}) };
				});
			return alone(key, input.messageId, send);
		},
	}),
	delete: operation({
		...schemas.draftsDelete,
		riskLevel: 'write',
		description: 'Throw a draft away. It goes to the trash',
		run: (key, input) =>
			alone(key, input.messageId, () =>
				withImap(key, 'drafts.delete', async (client) => {
					const ref = parseMessageId(input.messageId);
					await openDraft(client, 'drafts.delete', ref);
					const trash = pathFor(await mailboxes(client), 'trash');
					changing(client);
					const moved =
						trash &&
						(client.capabilities.has('MOVE') ||
							client.capabilities.has('UIDPLUS')) &&
						(await client.messageMove([ref.uid], trash, { uid: true }));
					if (!moved)
						throw new ICloudMailError(
							'iCloud Mail did not move the draft to the trash.',
							'refused',
						);
					return { deleted: true as const };
				}),
			),
	}),
};
