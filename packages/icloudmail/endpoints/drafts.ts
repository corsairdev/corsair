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

/** Drafts being sent right now, so that two calls at once don't both send one. */
const sending = new Set<string>();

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
			return withImap(key, 'drafts.update', async (client) => {
				const { source } = await openDraft(client, 'drafts.update', ref);
				const { messageId: _old, ...draft } = await parseMessage(source);
				const rewritten = input.text !== undefined || input.html !== undefined;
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
		},
	}),
	send: operation({
		...schemas.draftsSend,
		riskLevel: 'destructive',
		description: 'Send a draft as it is and take it out of Drafts',
		run: async (key, input) => {
			const claim = `${key} ${input.messageId}`;
			if (sending.has(claim))
				throw new ICloudMailError(
					'That draft is being sent by another call right now.',
					'busy',
				);
			sending.add(claim);
			return withImap(key, 'drafts.send', async (client) => {
				const op = 'drafts.send';
				const ref = parseMessageId(input.messageId);
				const { source } = await openDraft(client, op, ref);
				const written = await fromDraft(source);
				if (!written.envelope.from)
					throw new ICloudMailError(
						'The draft has no sender. Give it one with drafts.update.',
						'invalid',
					);
				const boxes = await mailboxes(client);
				const sent = await deliver(client, key, op, boxes, written);
				const draftRemoved = await removeDraft(client, ref);
				return { ...sent, ...(draftRemoved ? {} : { draftKept: true }) };
			}).finally(() => sending.delete(claim));
		},
	}),
	delete: operation({
		...schemas.draftsDelete,
		riskLevel: 'write',
		description: 'Throw a draft away. It goes to the trash',
		run: (key, input) =>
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
	}),
};
