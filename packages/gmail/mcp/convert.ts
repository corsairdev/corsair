import type { Draft, Label, Message, MessagePart, Thread } from '../types';

/** A message as Google's Gmail MCP server returns it. Which fields are there depends on the format asked for. */
export type ToolMessage = {
	id?: string;
	threadId?: string;
	labelIds?: string[];
	snippet?: string;
	historyId?: string;
	internalDate?: string;
	sizeEstimate?: number;
	date?: string;
	subject?: string;
	sender?: string;
	toRecipients?: string[];
	ccRecipients?: string[];
	bccRecipients?: string[];
	addressDisplayNames?: { displayName?: string; emailAddress?: string }[];
	plaintextBody?: string;
	htmlBody?: string;
	attachments?: {
		id?: string;
		filename?: string;
		mimeType?: string;
		partId?: string;
	}[];
	raw?: string;
};
export type ToolDraft = ToolMessage & { messageId?: string };
export type ToolThread = { id?: string; messages?: ToolMessage[] };
export type ToolLabel = {
	labelId?: string;
	name?: string;
	labelType?: string;
	labelListVisibility?: string;
	messageListVisibility?: string;
	messagesTotal?: number;
	messagesUnread?: number;
	threadsTotal?: number;
	threadsUnread?: number;
	color?: { textColor?: string; backgroundColor?: string };
};

/** The headers Google's tools give outside a raw message, in the order an email has them. */
export const KNOWN_HEADERS = ['From', 'To', 'Cc', 'Bcc', 'Subject', 'Date'];

const encode = (text: string) => {
	const bytes = Buffer.from(text);
	return { size: bytes.length, data: bytes.toString('base64url') };
};

/** `undefined` fields left out, so an answer never says a field is there and empty. */
function present<T extends object>(value: T): T {
	return Object.fromEntries(
		Object.entries(value).filter(([, v]) => v !== undefined),
	) as T;
}

const escaped = (name: string) => name.replace(/["\\]/g, '\\$&');

function headersOf(m: ToolMessage) {
	const names = new Map(
		(m.addressDisplayNames ?? []).map((n) => [
			n.emailAddress?.toLowerCase(),
			n.displayName,
		]),
	);
	const address = (email: string) => {
		const name = names.get(email.toLowerCase());
		return name ? `"${escaped(name)}" <${email}>` : email;
	};
	const values: Record<string, string | undefined> = {
		From: m.sender && address(m.sender),
		To: m.toRecipients?.map(address).join(', '),
		Cc: m.ccRecipients?.map(address).join(', '),
		Bcc: m.bccRecipients?.map(address).join(', '),
		Subject: m.subject,
		Date: m.date && new Date(m.date).toUTCString(),
	};
	return KNOWN_HEADERS.flatMap((name) =>
		values[name] ? [{ name, value: values[name] }] : [],
	);
}

/** The fields every format of the normal API's message has. */
function envelope(m: ToolMessage): Message {
	const time = m.date ? Date.parse(m.date) : Number.NaN;
	return present({
		id: m.id,
		threadId: m.threadId,
		labelIds: m.labelIds,
		snippet: m.snippet,
		historyId: m.historyId,
		internalDate:
			m.internalDate ?? (Number.isNaN(time) ? undefined : String(time)),
		sizeEstimate: m.sizeEstimate,
	});
}

function textParts(m: ToolMessage): MessagePart[] {
	return [
		...(m.plaintextBody !== undefined
			? [
					{
						mimeType: 'text/plain',
						filename: '',
						body: encode(m.plaintextBody),
					},
				]
			: []),
		...(m.htmlBody
			? [{ mimeType: 'text/html', filename: '', body: encode(m.htmlBody) }]
			: []),
	];
}

/** The parts of an email, rebuilt from the fields Google gives in place of them. */
function payloadOf(m: ToolMessage): MessagePart {
	const headers = headersOf(m);
	const texts = textParts(m);
	const [first] = texts;
	const files = m.attachments ?? [];
	if (files.length === 0 && texts.length < 2) {
		return {
			partId: '',
			mimeType: 'text/plain',
			filename: '',
			...first,
			headers,
		};
	}
	const numbered = (parts: MessagePart[], under = '') =>
		parts.map((part, i) => ({ partId: `${under}${i}`, ...part }));
	if (files.length === 0) {
		return {
			partId: '',
			mimeType: 'multipart/alternative',
			filename: '',
			headers,
			body: { size: 0 },
			parts: numbered(texts),
		};
	}
	// The text comes first in an email with files, as part 0, unless Google says a file has that place.
	const taken = files.some(
		(f) => f.partId === '0' || f.partId?.startsWith('0.'),
	);
	const text: MessagePart =
		texts.length === 1 && first
			? first
			: {
					mimeType: 'multipart/alternative',
					filename: '',
					body: { size: 0 },
					parts: taken ? texts : numbered(texts, '0.'),
				};
	return {
		partId: '',
		mimeType: 'multipart/mixed',
		filename: '',
		headers,
		body: { size: 0 },
		parts: [
			...(texts.length > 0 ? [taken ? text : { partId: '0', ...text }] : []),
			...files.map((f) =>
				present({
					partId: f.partId,
					mimeType: f.mimeType,
					filename: f.filename ?? '',
					body: present({ attachmentId: f.id }),
				}),
			),
		],
	};
}

export const toMessage = (m: ToolMessage): Message => ({
	...envelope(m),
	payload: payloadOf(m),
});

export const toMinimalMessage = envelope;

/** Headers only, and of those only the ones asked for. */
export function toMetadataMessage(m: ToolMessage, only?: string[]): Message {
	const wanted = only && new Set(only.map((h) => h.toLowerCase()));
	return {
		...envelope(m),
		payload: {
			partId: '',
			filename: '',
			headers: headersOf(m).filter(
				(h) => !wanted || wanted.has(h.name.toLowerCase()),
			),
		},
	};
}

/** Google doesn't say whether `raw` is the email itself or its base64; only the email has line breaks or spaces. */
export function rawBytes(raw: string): Buffer {
	return /[\s:]/.test(raw.slice(0, 200))
		? Buffer.from(raw, 'utf8')
		: Buffer.from(raw, 'base64url');
}

export function toRawMessage(m: ToolMessage): Message {
	return {
		...envelope(m),
		raw: rawBytes(m.raw ?? '').toString('base64url'),
	};
}

export const toParsedRawMessage = (m: ToolMessage): Message => ({
	...envelope(m),
	payload: parseEmail(rawBytes(m.raw ?? '').toString('latin1')),
});

const splitHead = (text: string): [string, string] => {
	const end = /\r?\n\r?\n/.exec(text);
	return end
		? [text.slice(0, end.index), text.slice(end.index + end[0].length)]
		: [text, ''];
};

/**
 * One MIME part and those inside it, as the normal API returns them: headers and
 * bodies decoded. `text` holds one byte per character.
 */
function parseEmail(text: string, partId = '', depth = 0): MessagePart {
	const [head, body] = splitHead(text);
	const headers = head
		.replace(/\r?\n[ \t]+/g, ' ')
		.split(/\r?\n/)
		.flatMap((line) => {
			const colon = line.indexOf(':');
			return colon > 0
				? [
						{
							name: line.slice(0, colon),
							value: decodeWords(
								utf8(line.slice(colon + 1).trim()),
								ADDRESSED.test(line.slice(0, colon)),
							),
						},
					]
				: [];
		});
	const header = (name: string) =>
		headers.find((h) => h.name.toLowerCase() === name)?.value ?? '';
	const type = header('content-type');
	const mimeType = type.split(';')[0]?.trim().toLowerCase() || 'text/plain';
	const boundary = /boundary="?([^";]+)"?/i.exec(type)?.[1];
	const part = { partId, mimeType, filename: '', headers };
	if (mimeType.startsWith('multipart/') && boundary && depth < 10) {
		const pieces = body.split(`--${boundary}`).slice(1);
		return {
			...part,
			body: { size: 0 },
			parts: pieces
				.filter((piece) => !piece.startsWith('--'))
				.map((piece, i) =>
					parseEmail(
						piece.replace(/^[ \t]*\r?\n/, '').replace(/\r?\n$/, ''),
						partId ? `${partId}.${i}` : `${i}`,
						depth + 1,
					),
				),
		};
	}
	const bytes = decodeBody(body, header('content-transfer-encoding'));
	const charset = /charset="?([^";\s]+)"?/i.exec(type)?.[1];
	return { ...part, body: encode(decodeText(bytes, charset)) };
}

const ADDRESSED = /^(from|sender|reply-to|to|cc|bcc|resent-.*)$/i;

/**
 * `=?UTF-8?Q?Caf=C3=A9?=` in a header, as the text it stands for (RFC 2047). A
 * name of an address keeps apart from the addresses: `Doe, Jane <j@x.com>`
 * without its quotes would read as two people.
 */
const decodeWords = (value: string, addresses: boolean) =>
	value
		// The space between two encoded words is not part of the text.
		.replace(/(\?=)\s+(?==\?)/g, '$1')
		// Words are joined before they are read: a letter can be cut between two.
		.replace(
			/(?:=\?([^?\s*]+)(?:\*[^?]*)?\?([bq])\?([^?\s]*)\?=)(?:=\?\1(?:\*[^?]*)?\?\2\?[^?\s]*\?=)*/gi,
			(words, charset: string, kind: string, _first, at: number) => {
				const texts = Array.from(
					words.matchAll(/=\?[^?]+\?[bq]\?([^?]*)\?=/gi),
					(m) => m[1] ?? '',
				);
				const bytes = Buffer.concat(
					texts.map((text) =>
						kind.toLowerCase() === 'b'
							? decodeBody(text, 'base64')
							: decodeBody(text.replace(/_/g, ' '), 'quoted-printable'),
					),
				);
				const text = decodeText(bytes, charset).replace(/[\r\n]+/g, ' ');
				if (!addresses || !/[",;:<>@()[\]\\]/.test(text)) return text;
				// Some senders put the encoded name in quotes already.
				const inQuotes = value.slice(0, at).split('"').length % 2 === 0;
				return inQuotes ? escaped(text) : `"${escaped(text)}"`;
			},
		);

const utf8 = (latin1: string) => Buffer.from(latin1, 'latin1').toString('utf8');

function decodeBody(body: string, encoding: string): Buffer {
	switch (encoding.trim().toLowerCase()) {
		case 'base64':
			return Buffer.from(body, 'base64');
		case 'quoted-printable':
			return Buffer.from(
				body
					.replace(/=[ \t]*\r?\n/g, '')
					.replace(/=([0-9A-F]{2})/gi, (_, hex) =>
						String.fromCharCode(Number.parseInt(hex, 16)),
					),
				'latin1',
			);
		default:
			return Buffer.from(body, 'latin1');
	}
}

function decodeText(bytes: Buffer, charset = 'utf-8'): string {
	try {
		return new TextDecoder(charset).decode(bytes);
	} catch {
		return bytes.toString('utf8');
	}
}

export const toThread = (
	t: ToolThread,
	convert: (m: ToolMessage) => Message,
): Thread =>
	present({
		id: t.id,
		historyId: t.messages?.at(-1)?.historyId,
		messages: (t.messages ?? []).map((m) => convert({ threadId: t.id, ...m })),
	});

export const toDraft = (d: ToolDraft, message: Message): Draft =>
	present({
		id: d.id,
		message: present({ ...message, id: d.messageId, threadId: d.threadId }),
	});

const LIST_VISIBILITY = {
	LABEL_SHOW: 'labelShow',
	LABEL_SHOW_IF_UNREAD: 'labelShowIfUnread',
	LABEL_HIDE: 'labelHide',
} as const;
const MESSAGE_VISIBILITY = { SHOW: 'show', HIDE: 'hide' } as const;
const LABEL_TYPE = { SYSTEM: 'system', USER: 'user' } as const;

const read = <T extends Record<string, string>>(
	map: T,
	value: string | undefined,
): T[keyof T] | undefined => map[value as keyof T];
const write = (map: Record<string, string>, value: string | undefined) =>
	Object.keys(map).find((key) => map[key] === value);

export const toLabel = (l: ToolLabel): Label =>
	present({
		id: l.labelId,
		name: l.name,
		type: read(LABEL_TYPE, l.labelType),
		labelListVisibility: read(LIST_VISIBILITY, l.labelListVisibility),
		messageListVisibility: read(MESSAGE_VISIBILITY, l.messageListVisibility),
		messagesTotal: l.messagesTotal,
		messagesUnread: l.messagesUnread,
		threadsTotal: l.threadsTotal,
		threadsUnread: l.threadsUnread,
		color: l.color,
	});

export const fromLabel = (label: Label) =>
	present({
		displayName: label.name,
		color: label.color,
		labelListVisibility: write(LIST_VISIBILITY, label.labelListVisibility),
		messageListVisibility: write(
			MESSAGE_VISIBILITY,
			label.messageListVisibility,
		),
	});
