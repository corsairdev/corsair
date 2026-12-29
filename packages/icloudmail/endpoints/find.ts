import type { ImapFlow, SearchObject } from 'imapflow';
import type { z } from 'zod';
import { ICloudMailError, timeLeft, withImap } from '../connection';
import { parseMessageId } from '../ids';
import type { Summary } from '../read';
import {
	fetchMessage,
	find,
	isDeleted,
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

		const filtered =
			before || input.unread !== undefined || input.flagged !== undefined;
		// The newest page of a mailbox with 100,000 messages needs no search.
		const last = filtered
			? []
			: await client.fetchAll(`${Math.max(1, exists - limit + 1)}:*`, {
					uid: true,
					flags: true,
				});
		let uids: number[];
		let more: boolean;
		if (filtered || last.some(isDeleted)) {
			const all = await find(client, 'messages.list', {
				...(before ? { uid: `1:${before - 1}` } : { all: true }),
				...(input.unread !== undefined ? { seen: !input.unread } : {}),
				...(input.flagged !== undefined ? { flagged: input.flagged } : {}),
			});
			uids = all.slice(-limit);
			more = all.length > limit;
		} else {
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
/** Ids one search asks for, and how often it goes on with the ids it came upon. */
const MAX_ASKED = 15;
const MAX_ROUNDS = 6;
/** Time a round and the summaries after it may need. */
const ROUND_MS = 10_000;

export const thread = (key: string, input: Input<'messagesGetThread'>) =>
	withImap(key, 'messages.getThread', async (client) => {
		const op = 'messages.getThread';
		const ref = parseMessageId(input.messageId);
		const message = await fetchMessage(client, op, ref);
		const box = { path: ref.mailbox, uidValidity: ref.uidValidity };
		const own = message.envelope?.messageId;
		const known = [...references(message), ...(own ? [own] : [])];
		const [root] = known;
		if (!root) return { messages: await summaries(client, [ref.uid], box) };

		const boxes = await mailboxes(client);
		const special = (name: keyof typeof SPECIAL) =>
			boxes.find((b) => b.specialUse === SPECIAL[name])?.path;
		const paths = new Set(
			[ref.mailbox, 'INBOX', special('sent'), special('archive')].filter(
				(path) => path !== undefined,
			),
		);
		const validity = new Map([[ref.mailbox, ref.uidValidity]]);
		const found = new Map([[ref.mailbox, new Set([ref.uid])]]);
		const asked = new Set<string>();
		// Most mail names the whole conversation, and the first round finds it. Some
		// names only the message it answers, so each round follows what the last one found.
		let ask = [...new Set([root, ...known.slice(-MAX_ASKED)])];
		for (
			let round = 0;
			ask.length > 0 && round < MAX_ROUNDS && timeLeft(client) > ROUND_MS;
			round++
		) {
			for (const id of ask) asked.add(id);
			const query: SearchObject = {
				or: ask.flatMap((id): SearchObject[] => [
					{ header: { 'message-id': id } },
					{ header: { 'in-reply-to': id } },
					...(id === root ? [{ header: { references: id } }] : []),
				]),
			};
			const named = new Set<string>();
			for (const path of paths) {
				const { uidValidity, exists } = await open(client, path, {
					uidValidity: validity.get(path),
				});
				validity.set(path, uidValidity);
				if (exists === 0) continue;
				const here = found.get(path) ?? new Set<number>();
				found.set(path, here);
				const fresh = (await find(client, op, query)).filter(
					(uid) => !here.has(uid),
				);
				if (fresh.length === 0) continue;
				const messages = await client.fetchAll(
					fresh.slice(-MAX_THREAD),
					{ uid: true, envelope: true, headers: ['references'] },
					{ uid: true },
				);
				for (const one of messages) {
					here.add(one.uid);
					for (const id of references(one)) named.add(id);
					if (one.envelope?.messageId) named.add(one.envelope.messageId);
				}
			}
			ask = [...named].filter((id) => !asked.has(id)).slice(-MAX_ASKED);
		}
		const messages = new Map<string, Summary>();
		for (const [path, uids] of found) {
			if (uids.size === 0) continue;
			const { uidValidity } = await open(client, path, {
				uidValidity: validity.get(path),
			});
			const newest = [...uids].sort((a, b) => a - b).slice(-MAX_THREAD);
			const page = await summaries(client, newest, { path, uidValidity });
			for (const one of page) messages.set(one.id, one);
		}
		return {
			messages: [...messages.values()]
				.sort((a, b) => (a.date ?? '').localeCompare(b.date ?? ''))
				.slice(-MAX_THREAD),
		};
	});
