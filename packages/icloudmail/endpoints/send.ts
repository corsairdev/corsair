import type { FetchMessageObject, ImapFlow, ListResponse } from 'imapflow';
import type { Attachment, Identity, Letter, Written } from '../compose';
import {
	identity,
	MAX_ATTACHED_BYTES,
	parseAddresses,
	resolveAttachments,
	tooBig,
	withoutHeaders,
	write,
} from '../compose';
import {
	changing,
	ICloudMailError,
	readLogin,
	sendRaw,
	timeLeft,
	unanswered,
	within,
} from '../connection';
import { messageId } from '../ids';
import type { Address, Part } from '../read';
import {
	attachmentName,
	attachmentView,
	contents,
	fetchParts,
	find,
	gone,
	isInline,
	SPECIAL,
} from '../read';
import { decodeEntities, decodeTransfer } from '../text';

/** Every address of the account that is known without asking. icloud.com, me.com and mac.com are one mailbox. */
export function ownAddresses(...emails: string[]): string[] {
	return emails.flatMap((email) => {
		const [name = '', domain = ''] = email.toLowerCase().split('@');
		return ['icloud.com', 'me.com', 'mac.com'].includes(domain)
			? ['icloud.com', 'me.com', 'mac.com'].map((d) => `${name}@${d}`)
			: [`${name}@${domain}`];
	});
}

type Given = {
	to?: string | string[];
	cc?: string | string[];
	bcc?: string | string[];
	replyTo?: string | string[];
	attachments?: Parameters<typeof resolveAttachments>[0];
	from?: string;
	fromName?: string;
};

export type People = Pick<Letter, 'to' | 'cc' | 'bcc' | 'replyTo'> & {
	from?: Address;
};

/** Reads the addresses a call gives, before anything is opened or sent. */
export async function people(input: Given): Promise<People> {
	const [from, ...more] = await parseAddresses(input.from, 'from');
	if (more.length > 0)
		throw new ICloudMailError('from takes one address.', 'invalid');
	return {
		to: await parseAddresses(input.to, 'to'),
		cc: await parseAddresses(input.cc, 'cc'),
		bcc: await parseAddresses(input.bcc, 'bcc'),
		...(input.replyTo
			? { replyTo: await parseAddresses(input.replyTo, 'replyTo') }
			: {}),
		...(from ? { from } : {}),
	};
}

export const pathFor = (boxes: ListResponse[], role: keyof typeof SPECIAL) =>
	boxes.find((box) => box.specialUse === SPECIAL[role])?.path;

/** Who a message is from: whoever the call names, else `address`, under the name last used for it. */
export function senderOf(
	key: string,
	known: Identity,
	{
		from,
		fromName,
		address = readLogin(key).email,
	}: { from?: Address; fromName?: string; address?: string },
): Letter['from'] {
	const sender = from?.email ?? address;
	const name =
		fromName ??
		from?.name ??
		known.get(sender.toLowerCase()) ??
		known.get(readLogin(key).email);
	return { address: sender, ...(name ? { name } : {}) };
}

/** Every address that is the owner's, as far as the login and their sent mail tell. */
export const ownOf = (key: string, known: Identity, from?: Address) =>
	ownAddresses(
		readLogin(key).email,
		...known.keys(),
		...(from ? [from.email] : []),
	);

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

export async function filesOf(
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
			...(isInline(part) ? { cid: cidOf(part) } : {}),
		};
	});
}

/**
 * Tells whether HTML shows the picture with a Content-ID. A link can be written
 * with %40 or &#39; in it, so the search is in the HTML as it is and decoded.
 */
export function pictureFinder(html = '') {
	const decoded = decodeEntities(html).replace(
		/(?:%[\da-f]{2})+/gi,
		(escapes) => {
			try {
				return decodeURIComponent(escapes);
			} catch {
				return escapes;
			}
		},
	);
	const all = `${html}\n${decoded}`.replace(/\bcid:/gi, 'cid:');
	return (cid: string | undefined) => {
		if (!cid) return false;
		const link = `cid:${cid}`;
		for (let at = all.indexOf(link); at >= 0; at = all.indexOf(link, at + 1))
			// Not the start of a longer id, such as map1 in map1-large.
			if (!/[\w.@%+$-]/.test(all[at + link.length] ?? '')) return true;
		return false;
	};
}

const cidOf = (part: Part) => part.id?.replace(/^<|>$/g, '');

/**
 * The pictures that a quoted message shows, for the answer's HTML still points to
 * them. They stay behind when the message would be too big with them.
 */
export async function picturesIn(
	client: ImapFlow,
	op: string,
	quoted: FetchMessageObject,
	html: string | undefined,
	given: Attachment[],
): Promise<Attachment[]> {
	const shows = pictureFinder(html);
	const shown = contents(quoted.bodyStructure).attachments.filter(
		(part) => isInline(part) && shows(cidOf(part)),
	);
	const size =
		shown.reduce((sum, part) => sum + attachmentView(part).size, 0) +
		given.reduce((sum, file) => sum + file.content.byteLength, 0);
	if (shown.length === 0 || size > MAX_ATTACHED_BYTES) return [];
	return filesOf(client, op, quoted.uid, shown);
}

/** Saves a message in a mailbox and gives its id there. */
export async function save(
	client: ImapFlow,
	path: string,
	raw: Buffer,
	internetMessageId: string,
	flags: string[],
): Promise<string | undefined> {
	changing(client);
	const saved = await client.append(path, raw, flags);
	if (!saved) return undefined;
	if (saved.uid && saved.uidValidity)
		return messageId({
			mailbox: path,
			uidValidity: String(saved.uidValidity),
			uid: saved.uid,
		});
	try {
		const box = await client.mailboxOpen(path, { readOnly: true });
		const found = await find(client, 'the search for the saved copy', {
			header: { 'message-id': internetMessageId },
		});
		const uid = found.at(-1);
		return uid
			? messageId({
					mailbox: path,
					uidValidity: String(box.uidValidity),
					uid,
				})
			: undefined;
	} catch {
		// It is saved. A refusal of this second look would read as if it were not.
		return undefined;
	}
}

/**
 * Sends a finished message and files the owner's copy in Sent, which iCloud
 * leaves to the mail app. A failed copy is reported, not thrown: the message
 * has gone out by then, and an error would have it sent twice.
 */
export async function deliver(
	client: ImapFlow,
	key: string,
	op: string,
	boxes: ListResponse[],
	{ raw, own, envelope, messageId: internetMessageId }: Written,
) {
	if (envelope.to.length === 0)
		throw new ICloudMailError(
			'The message has nobody to go to. Give at least one address.',
			'invalid',
		);
	const { rejected } = await sendRaw(key, op, envelope, raw, timeLeft(client));
	const sent = pathFor(boxes, 'sent');
	let copy: string | undefined;
	let savedToSent = false;
	if (sent) {
		try {
			copy = await within(
				Math.max(2_000, timeLeft(client)),
				save(client, sent, own, internetMessageId, ['\\Seen']),
			);
			savedToSent = copy !== undefined;
		} catch {
			// Reported as savedToSent: false.
		}
	}
	return {
		...(copy ? { messageId: copy } : {}),
		internetMessageId,
		to: envelope.to.filter((address) => !rejected.includes(address)),
		...(rejected.length > 0 ? { rejected } : {}),
		savedToSent,
	};
}

/** What Apple's own mail apps note on a draft, and what sending it renews or hides. */
const DRAFT_ONLY = [
	'bcc',
	'date',
	'x-apple-auto-saved',
	'x-apple-base-url',
	'x-apple-mail-remote-attachments',
	'x-apple-windows-friendly',
	'x-uniform-type-identifier',
	'x-universally-unique-identifier',
];

/** A stored draft, ready to send as it is: only the headers a draft carries change. */
export async function fromDraft(source: Buffer): Promise<Written> {
	const draft = await parseMessage(source);
	const id = draft.messageId ?? `<${crypto.randomUUID()}@icloud.com>`;
	const add = {
		...(draft.messageId ? {} : { 'Message-ID': id }),
		Date: new Date().toUTCString().replace('GMT', '+0000'),
	};
	const everyone = [...draft.to, ...draft.cc, ...draft.bcc];
	return {
		raw: withoutHeaders(source, DRAFT_ONLY, add),
		own: withoutHeaders(
			source,
			DRAFT_ONLY.filter((name) => name !== 'bcc'),
			add,
		),
		envelope: {
			from: draft.from.address,
			to: [...new Set(everyone.map((a) => a.email))],
		},
		messageId: id,
	};
}

/** A stored message taken apart, so that some of it can change. */
export async function parseMessage(
	source: Buffer,
): Promise<Letter & { messageId?: string }> {
	const { default: PostalMime } = await import('postal-mime');
	const mail = await PostalMime.parse(source, {
		attachmentEncoding: 'arraybuffer',
		// Otherwise the text of an attached email is pasted into this one.
		forceRfc822Attachments: true,
	});
	type Found = { name?: string; address?: string; group?: Found[] };
	const list = (found: Found[] | undefined): Address[] =>
		(found ?? []).flatMap(({ name, address, group }) =>
			group
				? list(group)
				: address
					? [{ ...(name ? { name } : {}), email: address }]
					: [],
		);
	return {
		from: {
			address: mail.from?.address ?? '',
			...(mail.from?.name ? { name: mail.from.name } : {}),
		},
		to: list(mail.to),
		cc: list(mail.cc),
		bcc: list(mail.bcc),
		...(mail.replyTo?.length ? { replyTo: list(mail.replyTo) } : {}),
		subject: mail.subject ?? '',
		...(mail.text ? { text: mail.text } : {}),
		...(mail.html ? { html: mail.html } : {}),
		attachments: mail.attachments.map((file, i) => ({
			filename: file.filename ?? `attachment-${i + 1}`,
			contentType: file.mimeType,
			content: Buffer.from(file.content as ArrayBuffer),
			...(file.contentId ? { cid: file.contentId.replace(/^<|>$/g, '') } : {}),
			...(file.disposition === 'inline' && file.mimeType.startsWith('image/')
				? { shown: true }
				: {}),
		})),
		...(mail.inReplyTo ? { inReplyTo: mail.inReplyTo } : {}),
		...(mail.references
			? { references: mail.references.match(/<[^<>\s]+>/g) ?? [] }
			: {}),
		...(mail.messageId ? { messageId: mail.messageId } : {}),
	};
}

export { identity, resolveAttachments, unanswered, write };
