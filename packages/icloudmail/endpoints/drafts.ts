import { ApiError } from 'corsair/http';
import type { FetchMessageObject, ImapFlow } from 'imapflow';
import type { Letter } from '../compose';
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
				if (original) {
					const message = await fetchMessage(client, 'drafts.create', original);
					answer = replyTo(message, words, await body(client, message), {
						own: ownOf(key, known, who.from),
						all: input.replyAll ?? false,
					});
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
					attachments,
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
						...(rewritten ? { text: input.text, html: input.html } : {}),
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
					const one = [ref.uid];
					if (!(await client.messageFlagsAdd(one, [SENDING], { uid: true })))
						throw new ICloudMailError(
							'iCloud Mail did not take the mark that keeps a draft from going out twice. Nothing was sent. Try again.',
							'not_sent',
						);
					const sent = await deliver(client, key, op, boxes, written).catch(
						async (error) => {
							// Below 500 nothing went out, so the draft may be sent again.
							if (error instanceof ApiError && error.status < 500)
								await within(
									2_000,
									client
										.messageFlagsRemove(one, [SENDING], { uid: true })
										.catch(() => false),
								);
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
						await client.messageFlagsAdd(one, [SENT], { uid: true });
					};
					await within(
						2_000,
						mark().catch(() => {}),
					);
					return { ...sent, draftKept: true };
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
