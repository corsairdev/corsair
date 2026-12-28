import type { ImapFlow, SearchObject } from 'imapflow';
import type { z } from 'zod';
import { ICloudMailError, withImap } from '../connection';
import { parseMessageId } from '../ids';
import type { Summary } from '../read';
import {
	fetchMessage,
	find,
	mailboxes,
	mailboxPath,
	open,
	pathOf,
	references,
	SPECIAL,
	specialName,
	summaries,
} from '../read';
import type { schemas } from './types';

type Input<K extends keyof typeof schemas> = z.output<
	(typeof schemas)[K]['input']
>;

const USUAL = 25;
/** Mailboxes one search opens: each takes a few round trips, and a host stops a call that runs too long. */
const MAX_MAILBOXES = 20;
/**
 * Hits whose dates are asked for in one go. A mailbox is in the order mail was
 * put there, which for an archive says little about when it came.
 */
const MAX_DATED = 1_000;
/** Days back that a search with more hits than that looks, until it has enough. */
const WINDOWS = [1, 7, 30, 180, 730, 3_650];
const DAY_MS = 86_400_000;

/** The hits among which the newest `limit` are, without asking each of 50,000 for its date. */
async function recent(
	client: ImapFlow,
	op: string,
	query: SearchObject & { since?: string; before?: string },
	uids: number[],
	limit: number,
): Promise<number[]> {
	if (uids.length <= MAX_DATED) return uids;
	const end = query.before ? Date.parse(query.before) : Date.now();
	for (const days of WINDOWS) {
		const since = new Date(end - days * DAY_MS).toISOString().slice(0, 10);
		if (query.since && since <= query.since) break;
		const found = await find(client, op, { ...query, since });
		if (found.length >= limit) return found;
	}
	return uids;
}

export const list = (key: string, input: Input<'messagesList'>) =>
	withImap(key, 'messages.list', async (client) => {
		const path = await mailboxPath(client, input.mailbox ?? 'inbox');
		const { uidValidity, exists } = await open(client, path);
		const limit = input.limit ?? USUAL;
		let before: number | undefined;
		if (input.cursor !== undefined) {
			const [, validity, uid] =
				/^(\d{1,20})\.(\d{1,10})$/.exec(input.cursor) ?? [];
			if (validity !== uidValidity || !uid)
				throw new ICloudMailError(
					'That cursor is not from this mailbox, or is too old. Start again without it.',
					'stale',
				);
			before = Number(uid);
		}
		if (exists === 0 || before === 1) return { messages: [] };

		let uids: number[];
		let more: boolean;
		if (before || input.unread !== undefined || input.flagged !== undefined) {
			const all = await find(client, 'messages.list', {
				...(before ? { uid: `1:${before - 1}` } : { all: true }),
				...(input.unread !== undefined ? { seen: !input.unread } : {}),
				...(input.flagged !== undefined ? { flagged: input.flagged } : {}),
			});
			uids = all.slice(-limit);
			more = all.length > limit;
		} else {
			// The newest page of a mailbox with 100,000 messages needs no search.
			const last = await client.fetchAll(
				`${Math.max(1, exists - limit + 1)}:*`,
				{ uid: true },
			);
			uids = last.map((m) => m.uid).sort((a, b) => a - b);
			more = exists > limit;
		}
		return {
			messages: await summaries(client, uids, { path, uidValidity }),
			...(more && uids[0] ? { nextCursor: `${uidValidity}.${uids[0]}` } : {}),
		};
	});

export const search = (key: string, input: Input<'messagesSearch'>) =>
	withImap(key, 'messages.search', async (client) => {
		const query = {
			...(input.text ? { text: input.text } : {}),
			...(input.from ? { from: input.from } : {}),
			...(input.to ? { to: input.to } : {}),
			...(input.subject ? { subject: input.subject } : {}),
			...(input.since ? { since: input.since } : {}),
			...(input.before ? { before: input.before } : {}),
			...(input.unread !== undefined ? { seen: !input.unread } : {}),
			...(input.flagged !== undefined ? { flagged: input.flagged } : {}),
		};
		if (Object.keys(query).length === 0)
			throw new ICloudMailError(
				'Say what to search for. To read a mailbox, use messages.list.',
				'invalid',
			);
		const boxes = await mailboxes(client);
		const wanted = input.mailbox
			? [pathOf(boxes, input.mailbox)]
			: boxes
					.filter((b) => !['trash', 'junk'].includes(specialName(b) ?? ''))
					// The mailboxes every account has first, in case there are too many.
					.sort((a, b) => Number(!specialName(a)) - Number(!specialName(b)))
					.map((b) => b.path);
		const limit = input.limit ?? USUAL;
		const hits: { path: string; uid: number; at: number }[] = [];
		const validity = new Map<string, string>();
		let total = 0;
		for (const path of wanted.slice(0, MAX_MAILBOXES)) {
			const { uidValidity, exists } = await open(client, path);
			if (exists === 0) continue;
			const uids = await find(client, 'messages.search', query);
			if (uids.length === 0) continue;
			validity.set(path, uidValidity);
			total += uids.length;
			const dated = await recent(client, 'messages.search', query, uids, limit);
			for (let i = 0; i < dated.length; i += MAX_DATED) {
				const dates = await client.fetchAll(
					dated.slice(i, i + MAX_DATED),
					{ uid: true, internalDate: true },
					{ uid: true },
				);
				for (const { uid, internalDate } of dates)
					hits.push({ path, uid, at: new Date(internalDate ?? 0).getTime() });
			}
		}
		const newest = hits.sort((a, b) => b.at - a.at).slice(0, limit);
		const found = new Map<string, Summary>();
		for (const [path, uidValidity] of validity) {
			const uids = newest.filter((h) => h.path === path).map((h) => h.uid);
			if (uids.length === 0) continue;
			await open(client, path, { uidValidity });
			const page = await summaries(client, uids, { path, uidValidity });
			for (const message of page)
				found.set(`${parseMessageId(message.id).uid} ${path}`, message);
		}
		const skipped = wanted.slice(MAX_MAILBOXES);
		return {
			messages: newest.flatMap(
				({ path, uid }) => found.get(`${uid} ${path}`) ?? [],
			),
			total,
			...(skipped.length > 0 ? { notSearched: skipped } : {}),
		};
	});

const MAX_THREAD = 100;

export const thread = (key: string, input: Input<'messagesGetThread'>) =>
	withImap(key, 'messages.getThread', async (client) => {
		const op = 'messages.getThread';
		const ref = parseMessageId(input.messageId);
		const message = await fetchMessage(client, op, ref);
		const box = { path: ref.mailbox, uidValidity: ref.uidValidity };
		const own = message.envelope?.messageId;
		const known = [...references(message), ...(own ? [own] : [])];
		const root = known[0];
		if (!root) return { messages: await summaries(client, [ref.uid], box) };

		// Everything that names the first message, and everything this one names.
		const query: SearchObject = {
			or: [
				{ header: { references: root } },
				{ header: { 'in-reply-to': root } },
				...[...new Set([root, ...known.slice(-15)])].map((id) => ({
					header: { 'message-id': id },
				})),
			],
		};
		const boxes = await mailboxes(client);
		const special = (name: keyof typeof SPECIAL) =>
			boxes.find((b) => b.specialUse === SPECIAL[name])?.path;
		const paths = new Set(
			[ref.mailbox, 'INBOX', special('sent'), special('archive')].filter(
				(path) => path !== undefined,
			),
		);
		const messages = new Map<string, Summary>();
		for (const path of paths) {
			// The message itself is added by its number, so that must still be the same one.
			const { uidValidity, exists } = await open(
				client,
				path,
				path === ref.mailbox ? { uidValidity: ref.uidValidity } : {},
			);
			if (exists === 0) continue;
			const uids = await find(client, op, query);
			if (path === ref.mailbox && !uids.includes(ref.uid)) uids.push(ref.uid);
			const page = await summaries(client, uids.slice(-MAX_THREAD), {
				path,
				uidValidity,
			});
			for (const found of page) messages.set(found.id, found);
		}
		return {
			messages: [...messages.values()]
				.sort((a, b) => (a.date ?? '').localeCompare(b.date ?? ''))
				.slice(-MAX_THREAD),
		};
	});
