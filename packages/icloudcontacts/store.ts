// Reading and saving cards in the account's address book.
import type { DavItem, DavRequest } from './dav';
import {
	account,
	child,
	childText,
	dav,
	escapeXml,
	ICloudContactsError,
	mayHaveLanded,
	multistatus,
	segment,
} from './dav';
import type { Card } from './vcard';
import { isGroup, readCard, sameCard, writeCard } from './vcard';

const NS = 'xmlns:d="DAV:" xmlns:c="urn:ietf:params:xml:ns:carddav"';
const PROPS = '<d:prop><d:getetag/><c:address-data/></d:prop>';
/** iCloud takes far more, but a smaller reply is quicker to start using. */
const PER_REQUEST = 200;

export type Stored = { id: string; etag: string | null; card: Card };

const cardUrl = async (key: string, id: string) =>
	(await account(key)).book + segment(id);

/**
 * The cards in a reply. One that iCloud names but doesn't send, or that can't be
 * read, must not hide everyone else, nor go missing unsaid: its id goes to
 * `unreadable`. A card that is simply gone (404) is neither.
 */
function readItems(items: DavItem[], unreadable: string[] = []): Stored[] {
	return items.flatMap((item) => {
		if (item.status === 404) return [];
		const text = childText(item.props, 'address-data');
		try {
			if (!text) throw new Error('No card in the reply.');
			return [
				{
					id: item.id,
					etag: childText(item.props, 'getetag') ?? null,
					card: readCard(text),
				},
			];
		} catch {
			unreadable.push(item.id);
			return [];
		}
	});
}

async function report(key: string, op: string, body: string) {
	const { book } = await account(key);
	const request: DavRequest = {
		op,
		method: 'REPORT',
		url: book,
		headers: { Depth: '1' },
		body,
	};
	return multistatus(request, await dav(key, request));
}

/** The ids of everything in the address book, people and groups, in a steady order. */
export async function listIds(key: string, op: string): Promise<string[]> {
	const { book } = await account(key);
	const request: DavRequest = {
		op,
		method: 'PROPFIND',
		url: book,
		headers: { Depth: '1' },
		body: '<d:propfind xmlns:d="DAV:"><d:prop><d:getetag/><d:resourcetype/></d:prop></d:propfind>',
	};
	return multistatus(request, await dav(key, request))
		.filter((item) => !child(child(item.props, 'resourcetype'), 'collection'))
		.map((item) => item.id)
		.sort();
}

/** These cards, in this order. The ones that are gone are left out. */
export async function readMany(
	key: string,
	op: string,
	ids: string[],
	unreadable?: string[],
): Promise<Stored[]> {
	const { book } = await account(key);
	const { pathname } = new URL(book);
	const found = new Map<string, Stored>();
	for (let i = 0; i < ids.length; i += PER_REQUEST) {
		const hrefs = ids
			.slice(i, i + PER_REQUEST)
			.map((id) => `<d:href>${escapeXml(pathname + segment(id))}</d:href>`)
			.join('');
		const items = await report(
			key,
			op,
			`<c:addressbook-multiget ${NS}>${PROPS}${hrefs}</c:addressbook-multiget>`,
		);
		for (const stored of readItems(items, unreadable))
			found.set(stored.id, stored);
	}
	return ids.flatMap((id) => found.get(id) ?? []);
}

/** The cards a filter leaves, in one request. When iCloud says it left some out, every card in several. */
async function query(
	key: string,
	op: string,
	filter: string,
	unreadable?: string[],
): Promise<Stored[]> {
	const items = await report(
		key,
		op,
		`<c:addressbook-query ${NS}>${PROPS}${filter}</c:addressbook-query>`,
	);
	if (items.some(({ status }) => status === 507))
		return readMany(key, op, await listIds(key, op), unreadable);
	return readItems(items, unreadable);
}

export const readAll = (key: string, op: string, unreadable?: string[]) =>
	query(key, op, '<c:filter/>', unreadable);

/** The cards that are groups, mostly without reading the people. */
export const readGroups = async (
	key: string,
	op: string,
	unreadable: string[],
) =>
	(
		await query(
			key,
			op,
			'<c:filter><c:prop-filter name="X-ADDRESSBOOKSERVER-KIND"><c:text-match match-type="equals">group</c:text-match></c:prop-filter></c:filter>',
			unreadable,
		)
	).filter(({ card }) => isGroup(card));

export async function readOne(
	key: string,
	op: string,
	id: string,
): Promise<Stored> {
	const reply = await dav(key, {
		op,
		method: 'GET',
		url: await cardUrl(key, id),
		headers: { Accept: 'text/vcard' },
	});
	return { id, etag: reply.etag, card: readCard(reply.text) };
}

/** `max-resource-size` of an iCloud address book. Over it, iCloud refuses the card. */
const MAX_CARD_BYTES = 563_200;

/** Saves a card and returns its new etag. `etag` null means it must not exist yet. */
export async function save(
	key: string,
	op: string,
	id: string,
	card: Card,
	etag: string | null,
): Promise<string | null> {
	const body = writeCard(card);
	if (Buffer.byteLength(body) > MAX_CARD_BYTES)
		throw new ICloudContactsError(
			'iCloud takes 550 KB for one contact, photo included. Use a photo under about 400 KB.',
			'too_large',
		);
	try {
		const reply = await dav(key, {
			op,
			method: 'PUT',
			url: await cardUrl(key, id),
			write: true,
			headers: {
				'Content-Type': 'text/vcard; charset=utf-8',
				...(etag === null ? { 'If-None-Match': '*' } : { 'If-Match': etag }),
			},
			body,
		});
		return reply.etag;
	} catch (error) {
		// Without an answer to a new card, look whether it is there before anyone tries
		// again and makes a second one. Another card can be under the same uid, so it
		// counts only when it says all that this one does.
		if (etag === null && mayHaveLanded(error)) {
			const there = await readOne(key, op, id).catch(() => null);
			try {
				// Read back from text, as the other one was.
				if (there && sameCard(there.card, readCard(body))) return there.etag;
			} catch {
				// Too long to read back, so it stays unknown whether it is there.
			}
		}
		throw error;
	}
}

/** Reads a card, changes it and saves it, refusing when someone else changed it in between. */
export async function edit(
	key: string,
	op: string,
	id: string,
	etag: string | undefined,
	change: (card: Card) => Card,
): Promise<Stored> {
	const current = await readOne(key, op, id);
	if (!current.etag)
		throw new ICloudContactsError(
			'iCloud gave no version for this contact, so it was left alone.',
			'no_etag',
		);
	if (etag && etag !== current.etag)
		throw new ICloudContactsError(
			'The contact changed since you read it, so nothing was saved. Read it again and repeat the change.',
			'changed',
		);
	const card = change(current.card);
	return { id, card, etag: await save(key, op, id, card, current.etag) };
}

export async function remove(
	key: string,
	op: string,
	id: string,
	etag?: string,
) {
	await dav(key, {
		op,
		method: 'DELETE',
		url: await cardUrl(key, id),
		write: true,
		headers: etag ? { 'If-Match': etag } : {},
	});
}
