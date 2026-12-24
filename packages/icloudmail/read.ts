import { ApiError } from 'corsair/http';
import type {
	FetchMessageObject,
	ImapFlow,
	ListResponse,
	MessageAddressObject,
	MessageStructureObject,
} from 'imapflow';
import { ICloudMailError } from './connection';
import type { MessageRef } from './ids';
import { messageId } from './ids';
import {
	decodeCharset,
	decodeTransfer,
	escapeHtml,
	htmlToText,
	oneLine,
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

export const specialName = (box: ListResponse): SpecialName | undefined =>
	(Object.keys(SPECIAL) as SpecialName[]).find(
		(name) => SPECIAL[name] === box.specialUse,
	);

/** Real mailboxes only: some names in a tree just hold others. */
export async function mailboxes(client: ImapFlow): Promise<ListResponse[]> {
	const all = await client.list();
	return all.filter(
		(box) => !box.flags.has('\\Noselect') && !box.flags.has('\\NonExistent'),
	);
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
type Segment = { plain?: Part; html?: Part };
type Contents = { segments: Segment[]; attachments: Part[] };

const nameOf = (node: MessageStructureObject) =>
	node.dispositionParameters?.filename ?? node.parameters?.name;

/** Sorts a message's parts into what to read and what is attached. */
export function contents(root: MessageStructureObject | undefined): Contents {
	const walk = (node: MessageStructureObject, depth: number): Contents => {
		const type = node.type.toLowerCase();
		if (type.startsWith('multipart/') && depth < 30) {
			const inside = (node.childNodes ?? []).map((n) => walk(n, depth + 1));
			const segments = inside.flatMap((c) => c.segments);
			const attachments = inside.flatMap((c) => c.attachments);
			if (type !== 'multipart/alternative') return { segments, attachments };
			// Versions of the same words, the richest last.
			const plain = segments.find((s) => s.plain)?.plain;
			const html = segments.findLast((s) => s.html)?.html;
			return {
				segments:
					plain || html
						? [{ ...(plain ? { plain } : {}), ...(html ? { html } : {}) }]
						: [],
				attachments,
			};
		}
		// A message that is one single part has no number of its own.
		const leaf: Part = { ...node, part: node.part ?? '1' };
		const readable =
			node.disposition?.toLowerCase() !== 'attachment' && !nameOf(node);
		if (readable && type === 'text/plain')
			return { segments: [{ plain: leaf }], attachments: [] };
		if (readable && type === 'text/html')
			return { segments: [{ html: leaf }], attachments: [] };
		return { segments: [], attachments: [leaf] };
	};
	return root ? walk(root, 0) : { segments: [], attachments: [] };
}

/** The name an attachment is saved under. */
export function attachmentName(part: Part): string {
	const name = nameOf(part);
	if (name) return name;
	const [kind = '', subtype = ''] = part.type.toLowerCase().split('/');
	if (kind === 'message' && subtype === 'rfc822')
		return `${part.envelope?.subject?.trim() || 'message'}.eml`;
	const extension = subtype.replace(/^x-|\+.*$/g, '');
	return `attachment-${part.part}${/^[a-z\d]{1,8}$/.test(extension) ? `.${extension}` : ''}`;
}

/** Bytes as they are without their encoding, as far as the size sent tells. */
const realSize = (part: Part) =>
	part.encoding?.toLowerCase() === 'base64'
		? // Lines of 76 characters and a line break.
			Math.floor(((part.size ?? 0) * 76 * 3) / (78 * 4))
		: (part.size ?? 0);

export const attachmentView = (part: Part) => ({
	attachmentId: part.part,
	filename: attachmentName(part),
	contentType: part.type.toLowerCase(),
	size: realSize(part),
	...(part.disposition?.toLowerCase() === 'inline' || part.id
		? { inline: true }
		: {}),
});

export const SUMMARY = {
	uid: true,
	envelope: true,
	flags: true,
	internalDate: true,
	size: true,
	bodyStructure: true,
} as const;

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
			(part) => !attachmentView(part).inline,
		).length,
	};
}
export type Summary = ReturnType<typeof summary> & { preview?: string };

/** One part as text. `partial`: only its start was fetched. */
const partText = (part: Part, bytes: Buffer, partial: boolean) =>
	decodeCharset(
		decodeTransfer(bytes, part.encoding, partial),
		part.parameters?.charset,
	);

const PREVIEW_BYTES = { plain: 1_500, html: 12_000 };
const PREVIEW_LENGTH = 200;

/** Summaries with the first words of each message, newest first. */
export async function summaries(
	client: ImapFlow,
	uids: number[],
	box: { path: string; uidValidity: string },
): Promise<Summary[]> {
	if (uids.length === 0) return [];
	const messages = await client.fetchAll(uids, SUMMARY, { uid: true });
	const previews = new Map<number, string>();
	// The text sits in the same part of most messages, so a few fetches cover a page.
	const groups = new Map<string, { part: Map<number, Part>; html: boolean }>();
	for (const message of messages) {
		const [first] = contents(message.bodyStructure).segments;
		const part = first?.plain ?? first?.html;
		if (!part) continue;
		const html = !first?.plain;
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
	if (!message) throw gone(op);
	return message;
}

/** The bytes of some parts, by part number. `maxLength` cuts each one off there. */
export async function fetchParts(
	client: ImapFlow,
	uid: number,
	parts: Part[],
	maxLength?: number,
): Promise<Map<string, Buffer>> {
	const bytes = new Map<string, Buffer>();
	// One at a time: a reply holding several big parts could pass the client's limit.
	for (const { part } of parts) {
		const message = await client.fetchOne(
			String(uid),
			{
				uid: true,
				bodyParts: [maxLength ? { key: part, start: 0, maxLength } : part],
			},
			{ uid: true },
		);
		const found = message
			? message.bodyParts?.values().next().value
			: undefined;
		if (found) bytes.set(part, found);
	}
	return bytes;
}

/** Most of one text part that is fetched. */
const MAX_TEXT_BYTES = 2 * 1024 * 1024;

/** The message's words, as plain text and, when it has any, as HTML. */
export async function body(
	client: ImapFlow,
	message: FetchMessageObject,
): Promise<{ text: string; html?: string }> {
	const { segments } = contents(message.bodyStructure);
	const parts = segments.flatMap((s) =>
		[s.plain, s.html].filter((part) => part !== undefined),
	);
	const bytes = await fetchParts(client, message.uid, parts, MAX_TEXT_BYTES);
	const read = (part: Part | undefined) => {
		const found = part && bytes.get(part.part);
		return found
			? partText(part, found, found.length >= MAX_TEXT_BYTES)
			: undefined;
	};
	const plain: string[] = [];
	const rich: string[] = [];
	for (const segment of segments) {
		const text = read(segment.plain);
		const html = read(segment.html);
		// Some senders leave the plain version empty.
		plain.push(text?.trim() ? text : html ? htmlToText(html) : '');
		rich.push(html ?? (text ? `<pre>${escapeHtml(text)}</pre>` : ''));
	}
	return {
		text: plain
			.map((t) => t.replaceAll('\r\n', '\n').trim())
			.filter(Boolean)
			.join('\n\n'),
		...(segments.some((s) => s.html) ? { html: rich.join('\n') } : {}),
	};
}

/** The Message-IDs of the conversation so far, oldest first, without this message's own. */
export function references(message: FetchMessageObject): string[] {
	const header = message.headers?.toString('latin1') ?? '';
	const found = header.match(/<[^<>\s]{1,900}>/g) ?? [];
	const parent = message.envelope?.inReplyTo?.match(/<[^<>\s]{1,900}>/)?.[0];
	return [...new Set([...found, ...(parent ? [parent] : [])])];
}
