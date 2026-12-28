import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { FetchMessageObject, ImapFlow } from 'imapflow';
import { ICloudMailError } from './connection';
import type { Address } from './read';
import { addresses, mendHeaders, references } from './read';
import { escapeHtml, htmlToText } from './text';

/** iCloud takes 28,319,744 bytes as sent, and a file grows by 37% on the way. */
const MAX_SENT_BYTES = 28_000_000;
export const MAX_ATTACHED_BYTES = 19 * 1024 * 1024;

export type Attachment = {
	filename: string;
	contentType: string;
	content: Buffer;
	cid?: string;
	/** A picture inside a stored message, which only its HTML shows. */
	shown?: boolean;
};

/** A message to write, whoever asked for it: a new one, a reply, a forward or a draft. */
export type Letter = {
	from: { name?: string; address: string };
	to: Address[];
	cc: Address[];
	bcc: Address[];
	replyTo?: Address[];
	subject: string;
	text?: string;
	html?: string;
	attachments: Attachment[];
	inReplyTo?: string;
	references?: string[];
};

/** "Ana Silva <ana@example.com>" or a bare address, one or several to a string. */
export async function parseAddresses(
	input: string | string[] | undefined,
	field: string,
): Promise<Address[]> {
	const { addressParser } = await import('postal-mime');
	return [input ?? []].flat().flatMap((typed) => {
		const found = addressParser(typed, { flatten: true });
		const ok = found.length > 0 && !/[\r\n]/.test(typed);
		return found.map(({ name, address }) => {
			// "john smith@x.com" would read as smith@x.com, somebody else.
			const bare = name && !typed.includes(`<${address}>`);
			if (!ok || bare || !address || !/^[^\s@<>,;]+@[^\s@<>,;]+$/.test(address))
				throw new ICloudMailError(
					`${field} has something that is not an email address. Write ana@example.com or Ana Silva <ana@example.com>.`,
					'invalid',
				);
			return { ...(name ? { name } : {}), email: address };
		});
	});
}

export async function resolveAttachments(
	files: FileInput[] | undefined,
): Promise<Attachment[]> {
	const attachments: Attachment[] = [];
	let left = MAX_ATTACHED_BYTES;
	for (const input of files ?? []) {
		if (left <= 0) throw tooBig();
		const file = await resolveFileInput(input, { maxBytes: left });
		left -= file.bytes.byteLength;
		attachments.push({
			filename: file.filename,
			contentType: file.contentType,
			content: Buffer.from(file.bytes),
		});
	}
	return attachments;
}

export const tooBig = () =>
	new ICloudMailError(
		'The message is over 19 MB with its attachments, more than iCloud Mail sends. Share a link to the file instead.',
		'too_large',
	);

const mailbox = ({ name, email }: Address) => ({
	name: name ?? '',
	address: email,
});

export type Written = {
	/** The message as delivered. */
	raw: Buffer;
	/** The same with its Bcc line, for the owner's own Sent and Drafts. */
	own: Buffer;
	envelope: { from: string; to: string[] };
	messageId: string;
};

/** Builds the message itself, headers, parts and all. */
export async function write(letter: Letter): Promise<Written> {
	const { default: MailComposer } = await import(
		'nodemailer/lib/mail-composer'
	);
	const { html, attachments } = letter;
	const text = letter.text ?? (html ? htmlToText(html) : '');
	const total = attachments.reduce((sum, a) => sum + a.content.byteLength, 0);
	if (total > MAX_ATTACHED_BYTES) throw tooBig();
	const node = new MailComposer({
		from: { name: letter.from.name ?? '', address: letter.from.address },
		to: letter.to.map(mailbox),
		cc: letter.cc.map(mailbox),
		bcc: letter.bcc.map(mailbox),
		...(letter.replyTo?.length ? { replyTo: letter.replyTo.map(mailbox) } : {}),
		subject: letter.subject,
		text,
		...(html ? { html } : {}),
		attachments,
		...(letter.inReplyTo ? { inReplyTo: letter.inReplyTo } : {}),
		...(letter.references?.length ? { references: letter.references } : {}),
		// Everything is already in memory: a path or link in the message must never be read.
		disableFileAccess: true,
		disableUrlAccess: true,
	}).compile();
	const messageId = node.messageId();
	node.keepBcc = true;
	const own = await node.build();
	if (own.byteLength > MAX_SENT_BYTES) throw tooBig();
	const { from, to } = node.getEnvelope();
	return {
		own,
		raw: withoutHeaders(own, ['bcc']),
		envelope: { from: from || letter.from.address, to },
		messageId,
	};
}

/** Takes headers off a finished message and adds others on top. Nothing else changes. */
export function withoutHeaders(
	raw: Buffer,
	names: string[],
	add: Record<string, string> = {},
): Buffer {
	// latin1 keeps every byte as it is. Another mail app may have ended lines with a bare line feed.
	const text = raw.toString('latin1');
	const end = /\r?\n\r?\n/.exec(text);
	const head = end ? text.slice(0, end.index) : text;
	const kept: string[] = [];
	let skipping = false;
	for (const line of head.split(/\r?\n/)) {
		// A line that starts with a space belongs to the header above it.
		if (!/^[ \t]/.test(line))
			skipping = names.includes(
				line.split(':', 1)[0]?.trim().toLowerCase() ?? '',
			);
		if (!skipping) kept.push(line);
	}
	const added = Object.entries(add).map(([name, value]) => `${name}: ${value}`);
	const headers = [...added, ...kept].join('\r\n');
	// The last guard before a hidden recipient would be shown to everyone.
	if (names.includes('bcc') && /(?:^|[\r\n])bcc[ \t]*:/i.test(headers))
		throw new ICloudMailError(
			'The Bcc line of this message can not be taken off safely, so it was not sent.',
			'unsafe',
		);
	return Buffer.concat([
		Buffer.from(`${headers}\r\n\r\n`, 'latin1'),
		end ? raw.subarray(end.index + end[0].length) : Buffer.alloc(0),
	]);
}

// ── Replies and forwards ────────────────────────────────────────────────────

const show = ({ name, email }: Address) =>
	name ? `${name} <${email}>` : email;

const DATE = new Intl.DateTimeFormat('en-GB', {
	dateStyle: 'medium',
	timeStyle: 'short',
	timeZone: 'UTC',
});
const when = (message: FetchMessageObject) => {
	const date = new Date(
		message.envelope?.date ?? message.internalDate ?? Number.NaN,
	);
	return Number.isNaN(date.getTime()) ? '' : `${DATE.format(date)} UTC`;
};

const prefixed = (prefix: 'Re' | 'Fwd', subject: string) =>
	(prefix === 'Re' ? /^\s*re\s*:/i : /^\s*(?:fwd?|fw)\s*:/i).test(subject)
		? subject
		: `${prefix}: ${subject}`.trim();

type Words = { text?: string; html?: string };

/** The answer's place in the conversation, who it goes to and what it quotes. */
export function replyTo(
	original: FetchMessageObject,
	words: Words,
	quoted: { text: string; html?: string } | null,
	{ own, all }: { own: string[]; all: boolean },
) {
	const { envelope } = original;
	const isOwn = ({ email }: Address) => own.includes(email.toLowerCase());
	const from = addresses(envelope?.from);
	const sender = envelope?.replyTo?.length ? addresses(envelope.replyTo) : from;
	const to = addresses(envelope?.to);
	// An answer to one's own message goes to the people it was for.
	const mine = from.length > 0 && from.every(isOwn);
	const seen = new Set<string>();
	const others = (list: Address[]) =>
		list.filter((address) => {
			const key = address.email.toLowerCase();
			if (isOwn(address) || seen.has(key)) return false;
			seen.add(key);
			return true;
		});
	const toList = others(mine ? to : sender);
	const ccList: Address[] = all
		? others([...(mine ? [] : to), ...addresses(envelope?.cc)])
		: [];
	const parent = envelope?.messageId;
	const intro = `On ${when(original)}, ${from.map(show).join(', ')} wrote:`;
	return {
		// Someone writing to themselves still gets their answer.
		to: toList.length > 0 ? toList : mine ? to : sender,
		cc: ccList,
		subject: prefixed('Re', envelope?.subject ?? ''),
		/** The owner's address this mail came to, so that an alias answers as itself. */
		from: [...(mine ? from : []), ...to, ...addresses(envelope?.cc)].find(isOwn)
			?.email,
		...(parent
			? {
					inReplyTo: parent,
					references: [...references(original), parent],
				}
			: {}),
		...quote(words, quoted, intro),
	};
}

export function forward(
	original: FetchMessageObject,
	words: Words,
	quoted: { text: string; html?: string },
) {
	const { envelope } = original;
	const line = (name: string, list: Address[]) =>
		list.length > 0 ? [`${name}: ${list.map(show).join(', ')}`] : [];
	const intro = [
		'---------- Forwarded message ----------',
		...line('From', addresses(envelope?.from)),
		`Date: ${when(original)}`,
		`Subject: ${envelope?.subject ?? ''}`,
		...line('To', addresses(envelope?.to)),
		...line('Cc', addresses(envelope?.cc)),
	].join('\n');
	return {
		subject: prefixed('Fwd', envelope?.subject ?? ''),
		...quote(words, quoted, intro, false),
	};
}

function quote(
	{ text, html }: Words,
	quoted: { text: string; html?: string } | null,
	intro: string,
	marks = true,
): Words {
	if (!quoted) return { ...(text ? { text } : {}), ...(html ? { html } : {}) };
	const before = text ?? (html ? htmlToText(html) : '');
	const old = marks
		? quoted.text.replace(/^/gm, '> ').replace(/^> (?=>)/gm, '>')
		: `\n${quoted.text}`;
	const words: Words = { text: `${before}\n\n${intro}\n${old}`.trimStart() };
	// Rich text in either half is kept; plain text answered in plain text stays plain.
	if (html || quoted.html) {
		const above =
			html ?? `<div>${escapeHtml(before).replaceAll('\n', '<br>')}</div>`;
		const below =
			quoted.html ??
			`<div>${escapeHtml(quoted.text).replaceAll('\n', '<br>')}</div>`;
		const label = `<div>${escapeHtml(intro).replaceAll('\n', '<br>')}</div>`;
		words.html = marks
			? `${above}<br>${label}<blockquote type="cite">${below}</blockquote>`
			: `${above}<br>${label}<br>${below}`;
	}
	return words;
}

/** Who the owner has been in the mail they sent lately: each address, and the name on it. */
export type Identity = Map<string, string | undefined>;

export async function identity(
	client: ImapFlow,
	sentPath: string | undefined,
): Promise<Identity> {
	const known: Identity = new Map();
	if (!sentPath) return known;
	const box = await client.mailboxOpen(sentPath, { readOnly: true });
	if (box.exists === 0) return known;
	const recent = await client.fetchAll(`${Math.max(1, box.exists - 49)}:*`, {
		uid: true,
		envelope: true,
	});
	await mendHeaders(client, recent);
	for (const message of recent.reverse())
		for (const { name, email } of addresses(message.envelope?.from)) {
			const address = email.toLowerCase();
			// The latest name counts; an older one fills in where there was none.
			if (!known.get(address)) known.set(address, name);
		}
	return known;
}
