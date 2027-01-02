import type { ResolvedFile } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import type { z } from 'zod';
import type { GmailRequestOptions } from '../client';
import { GMAIL_API_BASE } from '../client';
import type { GmailMessageFieldsSchema } from './types';

type MessageFields = z.infer<typeof GmailMessageFieldsSchema>;

/** Gmail takes a 35 MB message, which is 25 MB of files once they are base64. */
export const ATTACHMENTS_MAX_BYTES = 25 * 1024 * 1024;

const CRLF = '\r\n';

function badRequest(message: string): ApiError {
	return new ApiError(
		{ method: 'POST', url: `${GMAIL_API_BASE}/users/me/messages/send` },
		{
			url: `${GMAIL_API_BASE}/users/me/messages/send`,
			ok: false,
			status: 400,
			statusText: 'Bad Request',
			body: { error: { message } },
		},
		message,
	);
}

const isAscii = (s: string) => /^[\x20-\x7e]*$/.test(s);

/** A header's value on one line, so nothing a caller passes can add a header of its own. */
function oneLine(name: string, value: string): string {
	if (/[\r\n\0]/.test(value)) {
		throw badRequest(`${name} must be a single line.`);
	}
	return value.trim();
}

/** RFC 2047: a word is at most 75 characters, so a long one goes out as several, split between characters. */
function encodedWords(text: string): string {
	const words: string[] = [];
	let chunk = '';
	for (const char of text) {
		if (Buffer.byteLength(chunk + char) > 45) {
			words.push(chunk);
			chunk = '';
		}
		chunk += char;
	}
	if (chunk) words.push(chunk);
	return words
		.map((w) => `=?UTF-8?B?${Buffer.from(w).toString('base64')}?=`)
		.join(`${CRLF} `);
}

/** A line of an email is at most 998 characters, so a long value goes out as encoded words, which fold. */
const headerText = (text: string) =>
	isAscii(text) && text.length <= 900 ? text : encodedWords(text);

/** `Ada <ada@example.com>` or a bare address; only the name may hold other characters than ASCII. */
function address(name: string, value: string): string {
	const line = oneLine(name, value);
	const open = line.endsWith('>') ? line.lastIndexOf('<') : -1;
	const mailbox = open < 0 ? line : line.slice(open);
	// No real address is near this long, and a header line holds 998 characters.
	if (mailbox.length > 320)
		throw badRequest(`${name} has an address too long.`);
	if (open < 0 || (isAscii(line) && line.length <= 600)) return line;
	let display = line.slice(0, open).trim();
	if (display.length > 1 && display.startsWith('"') && display.endsWith('"')) {
		// Inside quotes a backslash only marks the next character as itself.
		display = display.slice(1, -1).replace(/\\(.)/g, '$1');
	}
	// Without its quotes a name may hold only plain words: a comma in it would start another address.
	const plain = /^[\w !#$%&'*+/=?^`{|}~-]*$/.test(display);
	return `${plain && display.length <= 600 ? display : encodedWords(display)} ${mailbox}`;
}

/** The addresses in one string: split at commas, except inside quotes or angle brackets ("Lovelace, Ada" <ada@…>). */
function splitAddresses(value: string): string[] {
	// Before any trimming: a line break is refused, even at the end.
	oneLine('An address', value);
	const out: string[] = [];
	let from = 0;
	let quoted = false;
	let bracketed = false;
	for (let i = 0; i < value.length; i++) {
		const c = value[i];
		if (c === '\\' && quoted) i++;
		else if (c === '"') quoted = !quoted;
		else if (!quoted && c === '<') bracketed = true;
		else if (!quoted && c === '>') bracketed = false;
		else if (c === ',' && !quoted && !bracketed) {
			out.push(value.slice(from, i));
			from = i + 1;
		}
	}
	out.push(value.slice(from));
	return out.map((v) => v.trim()).filter(Boolean);
}

/** Every address in one field, each as it was written. */
export const list = (value: string | string[] | undefined) =>
	(value === undefined ? [] : Array.isArray(value) ? value : [value]).flatMap(
		splitAddresses,
	);

const base64Lines = (bytes: Uint8Array) =>
	Buffer.from(bytes)
		.toString('base64')
		.replace(/.{76}(?=.)/g, `$&${CRLF}`);

type Part = { headers: string[]; body: string };

function textPart(type: 'plain' | 'html', content: string): Part {
	return {
		headers: [
			`Content-Type: text/${type}; charset=utf-8`,
			'Content-Transfer-Encoding: base64',
		],
		body: base64Lines(Buffer.from(content)),
	};
}

/** RFC 2231: the name percent-encoded, in numbered pieces when it would make too long a line. */
function encodedName(name: string): string {
	const encoded = encodeURIComponent(name).replace(
		/['()*!]/g,
		(c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
	);
	const pieces = encoded.match(/(?:%[0-9A-F]{2}|[^%]){1,60}/g) ?? [];
	if (pieces.length < 2) return `filename*=UTF-8''${encoded}`;
	return pieces
		.map((piece, i) => `filename*${i}*=${i === 0 ? "UTF-8''" : ''}${piece}`)
		.join(`;${CRLF} `);
}

function filePart(file: ResolvedFile): Part {
	const given = file.contentType.split(';')[0]?.trim() ?? '';
	const type = /^[\w.+-]+\/[\w.+-]+$/.test(given)
		? given
		: 'application/octet-stream';
	const name = file.filename.replace(/[\r\n\0]/g, ' ').trim() || 'file';
	// A name outside ASCII goes out in its encoded form alone: beside a plain one, some mail apps show the plain one.
	const named =
		isAscii(name) && name.length <= 200
			? `filename="${name.replace(/["\\]/g, '\\$&')}"`
			: encodedName(name);
	return {
		headers: [
			`Content-Type: ${type}`,
			`Content-Disposition: attachment;${CRLF} ${named}`,
			'Content-Transfer-Encoding: base64',
		],
		body: base64Lines(file.bytes),
	};
}

const render = (part: Part) => [...part.headers, '', part.body].join(CRLF);

function multipart(kind: 'mixed' | 'alternative', parts: Part[]): Part {
	const boundary = `corsair_${kind}_${crypto.randomUUID()}`;
	return {
		headers: [`Content-Type: multipart/${kind}; boundary="${boundary}"`],
		body: [
			...parts.map((p) => `--${boundary}${CRLF}${render(p)}`),
			`--${boundary}--`,
			'',
		].join(CRLF),
	};
}

/** The files, in order, within one size limit for all of them. */
export async function resolveAttachments(
	attachments: NonNullable<MessageFields['attachments']>,
): Promise<ResolvedFile[]> {
	const files: ResolvedFile[] = [];
	let left = ATTACHMENTS_MAX_BYTES;
	for (const [i, input] of attachments.entries()) {
		const file = await resolveFileInput(input, {
			maxBytes: ATTACHMENTS_MAX_BYTES,
			fallbackName: `attachment-${i + 1}`,
		});
		left -= file.bytes.byteLength;
		if (left < 0) {
			throw badRequest(
				'The attachments are over 25 MB together, more than Gmail sends. Share a link to the larger ones instead.',
			);
		}
		files.push(file);
	}
	return files;
}

/** The whole email, as Gmail sends it. Gmail adds From and Date when they are left out. */
export async function composeEmail(fields: MessageFields): Promise<string> {
	const to = list(fields.to);
	const cc = list(fields.cc);
	const bcc = list(fields.bcc);
	const files = await resolveAttachments(fields.attachments ?? []);

	const headers: string[] = [];
	const addresses = (name: string, values: string[]) => {
		if (values.length > 0) {
			headers.push(
				`${name}: ${values.map((v) => address(name, v)).join(`,${CRLF} `)}`,
			);
		}
	};
	if (fields.from) addresses('From', [fields.from]);
	addresses('To', to);
	addresses('Cc', cc);
	addresses('Bcc', bcc);
	headers.push(
		`Subject: ${headerText(oneLine('subject', fields.subject ?? ''))}`,
	);
	if (fields.inReplyTo) {
		const id = oneLine('inReplyTo', fields.inReplyTo);
		headers.push(`In-Reply-To: ${id}`, `References: ${id}`);
	}
	headers.push('MIME-Version: 1.0');

	const bodies = [
		...(fields.text !== undefined || fields.html === undefined
			? [textPart('plain', fields.text ?? '')]
			: []),
		...(fields.html !== undefined ? [textPart('html', fields.html)] : []),
	];
	const [only] = bodies;
	const body =
		bodies.length === 1 && only ? only : multipart('alternative', bodies);
	const whole =
		files.length > 0
			? multipart('mixed', [body, ...files.map(filePart)])
			: body;
	return [...headers, render(whole)].join(CRLF);
}

const FIELDS = [
	'to',
	'cc',
	'bcc',
	'from',
	'subject',
	'text',
	'html',
	'inReplyTo',
	'attachments',
] as const;

/**
 * What a send or draft call posts for its message. `raw` goes out as it came. The fields become an email here: as
 * `raw` too, or, with files, as bytes to Gmail's upload address, which takes more than a JSON body does.
 * `wrap` puts the message where the call wants it (a draft holds it under `message`).
 */
export async function messageRequest(
	message: (MessageFields & { threadId?: string }) | undefined,
	// unknown: each call nests the message in its own JSON body, which the client sends as it is
	wrap: (message: {
		raw?: string;
		threadId?: string;
	}) => Record<string, unknown>,
	{ recipient = false }: { recipient?: boolean } = {},
): Promise<Pick<GmailRequestOptions, 'body' | 'upload'>> {
	const { raw, threadId, ...fields } = message ?? {};
	const given = FIELDS.filter((f) => fields[f] !== undefined);
	if (raw !== undefined) {
		if (given.length > 0) {
			throw badRequest(
				`raw is a whole email already, so it can't be combined with ${given.join(', ')}. Leave raw out and pass to, subject, text or html, and attachments.`,
			);
		}
		return { body: wrap({ raw, threadId }) };
	}
	if (
		recipient &&
		[fields.to, fields.cc, fields.bcc].every((v) => list(v).length === 0)
	) {
		throw badRequest('Say who the email goes to: to, cc or bcc.');
	}
	if (given.length === 0) return { body: wrap({ threadId }) };
	const email = await composeEmail(fields);
	if (fields.attachments?.length) {
		return {
			upload: { metadata: wrap({ threadId }), message: Buffer.from(email) },
		};
	}
	return {
		body: wrap({ raw: Buffer.from(email).toString('base64url'), threadId }),
	};
}

/** A message for the event log: how many people and files, never who, what it says or a file. */
export function loggedMessage(message: MessageFields & { threadId?: string }): {
	threadId?: string;
	recipients?: number;
	attachments?: number;
} {
	const recipients = [message.to, message.cc, message.bcc].flatMap(list).length;
	return {
		...(message.threadId && { threadId: message.threadId }),
		...(recipients && { recipients }),
		...(message.attachments && { attachments: message.attachments.length }),
	};
}
