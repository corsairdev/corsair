import { ApiError } from 'corsair/http';
import type {
	FetchMessageObject,
	ImapFlow,
	ListOptions,
	ListResponse,
	MessageAddressObject,
	MessageStructureObject,
	SearchObject,
} from 'imapflow';
import { ICloudMailError, unanswered } from './connection';
import type { MessageRef } from './ids';
import { messageId } from './ids';
import {
	decodeCharset,
	decodeTransfer,
	escapeHtml,
	htmlToText,
	oneLine,
	unwrap,
} from './text';

// ── Mailboxes ───────────────────────────────────────────────────────────────

/** The mailboxes every account has, by the name people use. iCloud calls two of them something else. */
export const SPECIAL = {
	inbox: '\\Inbox',
	sent: '\\Sent',
	drafts: '\\Drafts',
	trash: '\\Trash',
	junk: '\\Junk',
	archive: '\\Archive',
} as const;
export type SpecialName = keyof typeof SPECIAL;

const isSpecial = (name: string): name is SpecialName =>
	Object.hasOwn(SPECIAL, name);

/** Apple's names for them, which say more than a guess: iCloud's Sent mailbox is not the one called "Sent". */
const APPLE_NAMES: Record<string, string> = {
	INBOX: SPECIAL.inbox,
	'Sent Messages': SPECIAL.sent,
	Drafts: SPECIAL.drafts,
	'Deleted Messages': SPECIAL.trash,
	Junk: SPECIAL.junk,
	Archive: SPECIAL.archive,
};

export const specialName = (box: ListResponse): SpecialName | undefined =>
	(Object.keys(SPECIAL) as SpecialName[]).find(
		(name) => SPECIAL[name] === box.specialUse,
	);

/** Real mailboxes only: some names in a tree just hold others. */
export async function mailboxes(
	client: ImapFlow,
	options: ListOptions = {},
): Promise<ListResponse[]> {
	const all = (await client.list(options)).filter(
		(box) => !box.flags.has('\\Noselect') && !box.flags.has('\\NonExistent'),
	);
	// When the server doesn't say what a mailbox is for, the library guesses by its name.
	const said = new Set(
		all
			.filter((box) => box.specialUseSource === 'extension')
			.map((box) => box.specialUse),
	);
	const named = new Set(all.map((box) => APPLE_NAMES[box.path]));
	return all.map((box) => {
		if (box.specialUseSource === 'extension') return box;
		const own = APPLE_NAMES[box.path];
		const guess =
			box.specialUse && !named.has(box.specialUse) ? box.specialUse : undefined;
		const role = own ?? guess;
		return { ...box, specialUse: role && !said.has(role) ? role : undefined };
	});
}

/** The path for "inbox", "sent" and the like, or for a path as mailboxes.list gives it. */
export function pathOf(boxes: ListResponse[], name: string): string {
	const wanted = name.trim();
	const exact = boxes.find((box) => box.path === wanted);
	if (exact) return exact.path;
	const special = wanted.toLowerCase();
	const box = isSpecial(special)
		? boxes.find((b) => b.specialUse === SPECIAL[special])
		: undefined;
	if (box) return box.path;
	throw new ICloudMailError(
		'There is no mailbox by that name. mailboxes.list shows the ones this account has.',
		'no_mailbox',
	);
}

export async function mailboxPath(
	client: ImapFlow,
	name: string,
): Promise<string> {
	return name.trim().toLowerCase() === 'inbox'
		? 'INBOX'
		: pathOf(await mailboxes(client), name);
}

/** Opens a mailbox. With `uidValidity`, only if message ids from then still count. */
export async function open(
	client: ImapFlow,
	path: string,
	{
		write = false,
		uidValidity,
	}: { write?: boolean; uidValidity?: string } = {},
): Promise<{ uidValidity: string; exists: number }> {
	const box = await client.mailboxOpen(path, { readOnly: !write });
	const now = String(box.uidValidity);
	if (uidValidity !== undefined && uidValidity !== now)
		throw new ICloudMailError(
			'iCloud Mail numbered that mailbox again, so this message id no longer works. List or search again.',
			'stale',
		);
	return { uidValidity: now, exists: box.exists };
}

// ── Messages ────────────────────────────────────────────────────────────────

export type Address = { name?: string; email: string };

export const addresses = (list: MessageAddressObject[] | undefined) =>
	(list ?? []).flatMap(({ name, address }): Address[] =>
		address ? [{ ...(name ? { name } : {}), email: address }] : [],
	);

export type Part = MessageStructureObject & { part: string };
/** One stretch of the message: its plain text, its HTML, or the same words in both. */
type Segment = { plain: Part[]; html: Part[] };
type Contents = { segments: Segment[]; attachments: Part[] };

/** A file's name. Some senders put UTF-8 there unmarked, and the library reads its bytes one by one. */
function nameOf(node: MessageStructureObject): string | undefined {
	const name = node.dispositionParameters?.filename ?? node.parameters?.name;
	if (!name || !/[\x80-\xff]/.test(name) || /[^\0-\xff]/.test(name))
		return name;
	try {
		return new TextDecoder('utf-8', { fatal: true }).decode(
			Buffer.from(name, 'latin1'),
		);
	} catch {
		return name;
	}
}

/** Sorts a message's parts into what to read and what is attached. */
export function contents(root: MessageStructureObject | undefined): Contents {
	const walk = (node: MessageStructureObject, depth: number): Contents => {
		const type = node.type.toLowerCase();
		if (type.startsWith('multipart/') && depth < 30) {
			const inside = (node.childNodes ?? []).map((n) => walk(n, depth + 1));
			const attachments = inside.flatMap((c) => c.attachments);
			if (type !== 'multipart/alternative')
				return { segments: inside.flatMap((c) => c.segments), attachments };
			// Versions of the same words, the richest last. Apple Mail splits the
			// HTML version around each attachment, so all of a version's parts count.
			const partsOf = (child: Contents | undefined, kind: keyof Segment) =>
				child?.segments.flatMap((s) => s[kind]) ?? [];
			const plain = partsOf(
				inside.find((c) => partsOf(c, 'plain').length > 0),
				'plain',
			);
			const html = partsOf(
				inside.findLast((c) => partsOf(c, 'html').length > 0),
				'html',
			);
			return {
				segments: plain.length + html.length > 0 ? [{ plain, html }] : [],
				attachments,
			};
		}
		// A message that is one single part has no number of its own.
		const leaf: Part = { ...node, part: node.part ?? '1' };
		const readable =
			node.disposition?.toLowerCase() !== 'attachment' && !nameOf(node);
		if (readable && type === 'text/plain')
			return { segments: [{ plain: [leaf], html: [] }], attachments: [] };
		if (readable && type === 'text/html')
			return { segments: [{ plain: [], html: [leaf] }], attachments: [] };
		return { segments: [], attachments: [leaf] };
	};
	return root ? walk(root, 0) : { segments: [], attachments: [] };
}

const EXTENSIONS: Record<string, string> = {
	calendar: 'ics',
	plain: 'txt',
	'pgp-signature': 'asc',
	'pkcs7-signature': 'p7s',
	'x-pkcs7-signature': 'p7s',
	'pkcs7-mime': 'p7m',
};

/** The name an attachment is saved under. */
export function attachmentName(part: Part): string {
	const name = nameOf(part);
	if (name) return name;
	const [kind = '', subtype = ''] = part.type.toLowerCase().split('/');
	if (kind === 'message' && subtype === 'rfc822')
		return `${part.envelope?.subject?.trim() || 'message'}.eml`;
	const extension = EXTENSIONS[subtype] ?? subtype.replace(/^x-|\+.*$/g, '');
	return `attachment-${part.part}${/^[a-z\d]{1,8}$/.test(extension) ? `.${extension}` : ''}`;
}

/** Bytes as they are without their encoding, as far as the size sent tells. */
const realSize = (part: Part) =>
	part.encoding?.toLowerCase() === 'base64'
		? // Lines of 76 characters and a line break.
			Math.floor(((part.size ?? 0) * 76 * 3) / (78 * 4))
		: (part.size ?? 0);

/**
 * A picture that belongs inside the message. A Content-ID alone doesn't say so:
 * Gmail gives every file one, and Apple Mail marks a PDF "inline" too.
 */
export const isInline = (part: Part) =>
	part.type.toLowerCase().startsWith('image/') &&
	part.disposition?.toLowerCase() !== 'attachment' &&
	Boolean(part.id);

export const attachmentView = (part: Part) => ({
	attachmentId: part.part,
	filename: attachmentName(part),
	contentType: part.type.toLowerCase(),
	size: realSize(part),
	...(isInline(part) ? { inline: true } : {}),
});

export const SUMMARY = {
	uid: true,
	envelope: true,
	flags: true,
	internalDate: true,
	size: true,
	bodyStructure: true,
} as const;

const PEOPLE = ['from', 'to', 'cc', 'replyTo'] as const;

/**
 * iCloud's summary of a message has "*" for every byte that a sender put in a
 * header unmarked: "r**ksm**rg**s". The header itself is whole, so read that.
 */
export async function mendHeaders(
	client: ImapFlow,
	messages: FetchMessageObject[],
) {
	const broken = messages.filter(({ envelope }) =>
		[
			envelope?.subject,
			...PEOPLE.flatMap((field) => envelope?.[field]?.map((p) => p.name)),
		].some((value) => value?.includes('*')),
	);
	if (broken.length === 0) return;
	const { default: PostalMime } = await import('postal-mime');
	const fetched = await client.fetchAll(
		broken.map((m) => m.uid),
		{ uid: true, headers: ['subject', 'from', 'to', 'cc', 'reply-to'] },
		{ uid: true },
	);
	for (const { uid, headers } of fetched) {
		const envelope = broken.find((m) => m.uid === uid)?.envelope;
		if (!envelope || !headers) continue;
		const { subject, from, to, cc, replyTo } = await PostalMime.parse(headers);
		if (subject) envelope.subject = subject;
		const names = new Map(
			[from ?? [], to ?? [], cc ?? [], replyTo ?? []]
				.flat()
				.flatMap((one) => one.group ?? one)
				// Mail to oneself has the address twice, and the second time without a name.
				.filter(({ name }) => name)
				.map(({ address, name }) => [address, name]),
		);
		for (const field of PEOPLE)
			for (const person of envelope[field] ?? [])
				if (person.name?.includes('*'))
					person.name = names.get(person.address ?? '') || person.name;
	}
}

const isoDate = (value: Date | string | undefined) => {
	const date = value ? new Date(value) : undefined;
	return date && !Number.isNaN(date.getTime()) ? date.toISOString() : undefined;
};

export function summary(
	message: FetchMessageObject,
	box: { path: string; uidValidity: string },
) {
	const { envelope, flags } = message;
	const date = isoDate(message.internalDate) ?? isoDate(envelope?.date);
	const [from] = addresses(envelope?.from);
	return {
		id: messageId({
			mailbox: box.path,
			uidValidity: box.uidValidity,
			uid: message.uid,
		}),
		mailbox: box.path,
		...(from ? { from } : {}),
		to: addresses(envelope?.to),
		...(envelope?.cc?.length ? { cc: addresses(envelope.cc) } : {}),
		subject: envelope?.subject ?? '',
		...(date ? { date } : {}),
		unread: !flags?.has('\\Seen'),
		flagged: flags?.has('\\Flagged') ?? false,
		answered: flags?.has('\\Answered') ?? false,
		attachments: contents(message.bodyStructure).attachments.filter(
			(part) => !isInline(part),
		).length,
	};
}
export type Summary = ReturnType<typeof summary> & { preview?: string };

/** One part as text. `partial`: only its start was fetched. */
function partText(part: Part, bytes: Buffer, partial: boolean): string {
	const { charset, format, delsp } = part.parameters ?? {};
	const text = decodeCharset(
		decodeTransfer(bytes, part.encoding, partial),
		charset,
	);
	return format?.toLowerCase() === 'flowed'
		? unwrap(text, delsp?.toLowerCase() === 'yes')
		: text;
}

const PREVIEW_BYTES = { plain: 1_500, html: 12_000 };
const PREVIEW_LENGTH = 200;

/** Summaries with the first words of each message, newest first. */
export async function summaries(
	client: ImapFlow,
	uids: number[],
	box: { path: string; uidValidity: string },
): Promise<Summary[]> {
	if (uids.length === 0) return [];
	// One may have been marked since the uids were asked for: a draft is saved again while it is read.
	const messages = (await client.fetchAll(uids, SUMMARY, { uid: true })).filter(
		(message) => !isDeleted(message),
	);
	await mendHeaders(client, messages);
	const previews = new Map<number, string>();
	// The text sits in the same part of most messages, so a few fetches cover a page.
	const groups = new Map<string, { part: Map<number, Part>; html: boolean }>();
	for (const message of messages) {
		const [first] = contents(message.bodyStructure).segments;
		const part = first?.plain[0] ?? first?.html[0];
		if (!part) continue;
		const html = !first?.plain[0];
		const key = `${part.part} ${html}`;
		const group = groups.get(key) ?? { part: new Map(), html };
		group.part.set(message.uid, part);
		groups.set(key, group);
	}
	for (const [key, { part: parts, html }] of groups) {
		const maxLength = html ? PREVIEW_BYTES.html : PREVIEW_BYTES.plain;
		const fetched = await client.fetchAll(
			[...parts.keys()],
			{
				uid: true,
				bodyParts: [{ key: key.split(' ')[0] as string, start: 0, maxLength }],
			},
			{ uid: true },
		);
		for (const { uid, bodyParts } of fetched) {
			const part = parts.get(uid);
			const bytes = bodyParts?.values().next().value;
			if (!part || !bytes) continue;
			const text = partText(part, bytes, true);
			previews.set(
				uid,
				oneLine(html ? htmlToText(text) : text, PREVIEW_LENGTH),
			);
		}
	}
	return messages
		.sort((a, b) => b.uid - a.uid)
		.map((message) => {
			const preview = previews.get(message.uid);
			return { ...summary(message, box), ...(preview ? { preview } : {}) };
		});
}

export const gone = (op: string) =>
	new ApiError(
		{ method: 'GET', url: op },
		{
			url: op,
			ok: false,
			status: 404,
			statusText: 'Not Found',
			body: {
				error: {
					message:
						'iCloud Mail no longer has that message there. It was moved or deleted: list or search again.',
				},
			},
		},
		'iCloud Mail no longer has that message there. It was moved or deleted: list or search again.',
	);

/**
 * Marked for removal: gone for the owner, though the server still has it.
 * icloud.com leaves every autosaved version of a draft behind like that.
 */
export const isDeleted = ({ flags }: Pick<FetchMessageObject, 'flags'>) =>
	flags?.has('\\Deleted') ?? false;

/** Uids that match, lowest first. A search the server didn't answer is never taken for "none". */
export async function find(
	client: ImapFlow,
	op: string,
	query: SearchObject,
): Promise<number[]> {
	const found = await client.search(
		{ ...query, deleted: false },
		{ uid: true },
	);
	if (!found) throw unanswered(client, op);
	return found.sort((a, b) => a - b);
}

/** Opens the message's mailbox and fetches it, or says it is gone. */
export async function fetchMessage(
	client: ImapFlow,
	op: string,
	ref: MessageRef,
	{ write = false } = {},
): Promise<FetchMessageObject> {
	await open(client, ref.mailbox, { write, uidValidity: ref.uidValidity });
	const message = await client.fetchOne(
		String(ref.uid),
		{ ...SUMMARY, headers: ['references'] },
		{ uid: true },
	);
	if (!message || isDeleted(message)) throw gone(op);
	await mendHeaders(client, [message]);
	return message;
}

/** Parts asked for in one command: a message can have hundreds, and each command is a round trip. */
const BATCH = { parts: 40, bytes: 8 * 1024 * 1024 };

/** The bytes of some parts, by part number. `maxLength` cuts each one off there. */
export async function fetchParts(
	client: ImapFlow,
	uid: number,
	parts: Part[],
	maxLength?: number,
): Promise<Map<string, Buffer>> {
	const batches: Part[][] = [];
	let room = 0;
	for (const part of parts) {
		const size = Math.min(part.size ?? 0, maxLength ?? Number.MAX_SAFE_INTEGER);
		const last = batches.at(-1);
		if (last && last.length < BATCH.parts && size <= room) last.push(part);
		else {
			batches.push([part]);
			room = BATCH.bytes;
		}
		room -= size;
	}
	const bytes = new Map<string, Buffer>();
	for (const batch of batches) {
		const message = await client.fetchOne(
			String(uid),
			{
				uid: true,
				bodyParts: batch.map(({ part }) =>
					maxLength ? { key: part, start: 0, maxLength } : part,
				),
			},
			{ uid: true },
		);
		if (!message) continue;
		for (const { part } of batch) {
			const found = message.bodyParts?.get(part);
			if (found) bytes.set(part, found);
		}
	}
	return bytes;
}

/** Most of one text part that is fetched. */
const MAX_TEXT_BYTES = 2 * 1024 * 1024;
/** Text parts that are read. Nobody writes more; someone might send more. */
const MAX_TEXT_PARTS = 100;

/** The message's words, as plain text and, when it has any, as HTML. */
export async function body(
	client: ImapFlow,
	message: FetchMessageObject,
): Promise<{ text: string; html?: string; cut: boolean }> {
	const { segments } = contents(message.bodyStructure);
	const all = segments.flatMap((s) => [...s.plain, ...s.html]);
	const parts = all.slice(0, MAX_TEXT_PARTS);
	const bytes = await fetchParts(client, message.uid, parts, MAX_TEXT_BYTES);
	const read = (list: Part[]) =>
		list
			.map((part) => {
				const found = bytes.get(part.part);
				return found
					? partText(part, found, found.length >= MAX_TEXT_BYTES)
					: '';
			})
			.join('\n');
	const plain: string[] = [];
	const rich: string[] = [];
	for (const segment of segments) {
		const text = read(segment.plain);
		const html = read(segment.html);
		// Some senders leave the plain version empty.
		plain.push(text.trim() ? text : htmlToText(html));
		rich.push(
			html.trim() ? html : text ? `<pre>${escapeHtml(text)}</pre>` : '',
		);
	}
	return {
		cut:
			all.length > parts.length ||
			parts.some((part) => (part.size ?? 0) > MAX_TEXT_BYTES),
		text: plain
			.map((t) => t.replaceAll('\r\n', '\n').trim())
			.filter(Boolean)
			.join('\n\n'),
		...(segments.some((s) => s.html.length > 0)
			? { html: rich.join('\n') }
			: {}),
	};
}

/** The Message-IDs of the conversation so far, oldest first, without this message's own. */
export function references(message: FetchMessageObject): string[] {
	const header = message.headers?.toString('latin1') ?? '';
	const found = header.match(/<[^<>\s]{1,900}>/g) ?? [];
	const parent = message.envelope?.inReplyTo?.match(/<[^<>\s]{1,900}>/)?.[0];
	return [...new Set([...found, ...(parent ? [parent] : [])])];
}
