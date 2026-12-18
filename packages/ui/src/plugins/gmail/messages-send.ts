import {
	actionsHtml,
	buildActionDescriptors,
	escapeHtml,
	formatTimestamp,
	parseArgs,
	statusBannerHtml,
} from '../../shared.js';
import type { PermissionActionCallback, PermissionLike } from '../../types.js';

export type ParsedEmail = {
	to?: string;
	cc?: string;
	bcc?: string;
	from?: string;
	subject?: string;
	body?: string;
	/** One entry per file: the name it was given, and where it comes from. */
	attachments?: string[];
	/** A saved draft sent by id: the call doesn't hold its content. */
	draftId?: string;
};

// Decodes RFC 2047 encoded-words: =?UTF-8?B?...?= or =?UTF-8?Q?...?=
function decodeMimeWord(str: string): string {
	return str.replace(
		/=\?([^?]+)\?([BQbq])\?([^?]*)\?=/g,
		(_full, _charset, encoding: string, text: string) => {
			try {
				if (encoding.toUpperCase() === 'B') {
					return Buffer.from(text, 'base64').toString('utf-8');
				}
				// Quoted-printable encoded word: _ is space, =XX is hex byte
				return text
					.replace(/_/g, ' ')
					.replace(/=([0-9A-Fa-f]{2})/g, (_m, hex: string) =>
						String.fromCharCode(parseInt(hex, 16)),
					);
			} catch {
				return text;
			}
		},
	);
}

function decodeTransferEncoding(body: string, encoding: string): string {
	const enc = encoding.toLowerCase().trim();
	if (enc === 'base64') {
		try {
			return Buffer.from(body.replace(/\s/g, ''), 'base64').toString('utf-8');
		} catch {
			return body;
		}
	}
	if (enc === 'quoted-printable') {
		return body
			.replace(/=\r?\n/g, '') // soft line breaks
			.replace(/=([0-9A-Fa-f]{2})/g, (_m, hex: string) =>
				String.fromCharCode(parseInt(hex, 16)),
			);
	}
	return body;
}

const HREF = /\shref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i;

/**
 * HTML as the text a reader sees, with each link's address after it: the
 * person approving has to see where a link goes, not only what it says.
 */
function readableHtml(html: string): string {
	let out = '';
	let link: { href: string; from: number } | undefined;
	const endLink = () => {
		if (link && out.slice(link.from).trim() !== link.href) {
			out += ` (${link.href})`;
		}
		link = undefined;
	};
	const pieces = html
		.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
		.split(/(<[^<>]*>)/);
	for (const [i, piece] of pieces.entries()) {
		// Split keeps what it split on: every second piece is a tag.
		if (i % 2 === 0) {
			out += piece;
		} else if (/^<(?:a|area)\s/i.test(piece)) {
			endLink();
			const [, double, single, bare] = piece.match(HREF) ?? [];
			const href = (double ?? single ?? bare)?.trim();
			if (href) link = { href, from: out.length };
		} else if (/^<\/a\b/i.test(piece)) {
			endLink();
		} else {
			out += ' ';
		}
	}
	endLink();
	return out
		.replace(/&nbsp;/g, ' ')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&amp;/g, '&')
		.replace(/\s+/g, ' ')
		.trim();
}

function extractFromMultipart(body: string, boundary: string): string {
	const escaped = boundary.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	const parts = body.split(new RegExp(`--${escaped}(?:--)?`));

	// Prefer text/plain; fall back to text/html
	for (const preferred of ['text/plain', 'text/html']) {
		for (const part of parts) {
			const sep = part.search(/\r?\n\r?\n/);
			if (sep === -1) continue;
			const partHeaders = part.slice(0, sep).toLowerCase();
			if (!partHeaders.includes(preferred)) continue;
			const partBody = part.slice(sep).replace(/^\r?\n\r?\n?/, '');
			const encMatch = partHeaders.match(
				/content-transfer-encoding:\s*([^\r\n]+)/,
			);
			const text = decodeTransferEncoding(
				partBody,
				encMatch ? (encMatch?.[1] || '').trim() : '',
			);
			return preferred === 'text/html' ? readableHtml(text) : text;
		}
	}
	return body;
}

export function parseRawEmail(raw: string): ParsedEmail {
	try {
		const decoded = Buffer.from(raw, 'base64url').toString('utf-8');
		const sep = decoded.indexOf('\r\n\r\n') >= 0 ? '\r\n\r\n' : '\n\n';
		const sepIdx = decoded.indexOf(sep);
		const headerSection = sepIdx >= 0 ? decoded.slice(0, sepIdx) : decoded;
		const bodyRaw = sepIdx >= 0 ? decoded.slice(sepIdx + sep.length) : '';

		// Unfold header continuation lines, then parse
		const unfolded = headerSection.replace(/\r?\n[ \t]+/g, ' ');
		const headers: Record<string, string> = {};
		for (const line of unfolded.split(/\r?\n/)) {
			const colon = line.indexOf(':');
			if (colon < 1) continue;
			const key = line.slice(0, colon).trim().toLowerCase();
			if (!headers[key]) {
				headers[key] = decodeMimeWord(line.slice(colon + 1).trim());
			}
		}

		// Decode body based on content-type
		const contentType = headers['content-type'] || '';
		let body: string | undefined;

		if (contentType.startsWith('multipart/')) {
			const bm = contentType.match(/boundary="?([^";]+)"?/i);
			if (bm) body = extractFromMultipart(bodyRaw, (bm?.[1] || '').trim());
		} else {
			const enc = headers['content-transfer-encoding'] || '';
			const text = decodeTransferEncoding(bodyRaw, enc);
			body = contentType.includes('text/html') ? readableHtml(text) : text;
		}

		return {
			to: headers['to'],
			cc: headers['cc'],
			bcc: headers['bcc'],
			from: headers['from'],
			subject: headers['subject'],
			body: body?.trim() || undefined,
		};
	} catch {
		return {};
	}
}

/**
 * `unknown` because an approval's args are stored JSON: they may come from any
 * version of the plugin, so each value is checked before it is shown.
 */
type StoredValue = unknown;
type Fields = Record<string, StoredValue>;

const isFields = (value: StoredValue): value is Fields =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

const textOf = (value: StoredValue): string | undefined =>
	typeof value === 'string' && value.trim() ? value.trim() : undefined;

const listOf = (value: StoredValue): string | undefined =>
	Array.isArray(value)
		? textOf(value.filter((v) => typeof v === 'string').join(', '))
		: textOf(value);

// Only a name the caller gave is sure to be the one sent: without it, the
// server the file comes from can name it, so the page shows its address.
function describeFile(input: StoredValue, index: number): string {
	const file: Fields = isFields(input) ? input : { url: input };
	const name = textOf(file.filename);
	try {
		const { host, pathname } = new URL(String(file.url));
		return name ? `${name} (from ${host})` : `File from ${host}${pathname}`;
	} catch {
		return name ?? `File ${index + 1}`;
	}
}

// Mail apps show one of the two, so a person approving sees both when they say different things.
function bodyOf(text: string | undefined, html: string | undefined) {
	const shown = html && readableHtml(html);
	if (!text || !shown) return text ?? shown;
	const same = text.replace(/\s+/g, ' ') === shown.replace(/\s+/g, ' ');
	return same ? text : `Plain text:\n${text}\n\nHTML:\n${shown}`;
}

/**
 * The email a `messages.send` or `drafts.send` call posts: plain fields, or a
 * whole message in `raw`, which Gmail sends as it came. A draft's message is
 * one level down, and a draft sent by id names no content at all.
 */
export function emailFromArgs(args: Fields): ParsedEmail {
	const message = isFields(args.message) ? args.message : args;
	if (typeof message.raw === 'string') return parseRawEmail(message.raw);
	const files = Array.isArray(message.attachments) ? message.attachments : [];
	return {
		to: listOf(message.to),
		cc: listOf(message.cc),
		bcc: listOf(message.bcc),
		from: textOf(message.from),
		subject: textOf(message.subject),
		body: bodyOf(textOf(message.text), textOf(message.html)),
		...(files.length > 0 ? { attachments: files.map(describeFile) } : {}),
		...(message === args && textOf(args.id)
			? { draftId: textOf(args.id) }
			: {}),
	};
}

function headerRow(label: string, value: string | undefined): string {
	if (!value) return '';
	return `<div style="display:flex;gap:8px;padding:8px 0;border-bottom:1px solid #1e293b">
    <span style="font-size:12px;color:#64748b;width:56px;flex-shrink:0;padding-top:1px">${escapeHtml(label)}</span>
    <span style="font-size:13px;color:#e2e8f0;line-height:1.5">${escapeHtml(value)}</span>
  </div>`;
}

export function renderGmailMessagesSend(
	permission: PermissionLike,
	onApproval: PermissionActionCallback,
	onDenial: PermissionActionCallback,
): string {
	const actions = buildActionDescriptors(permission, onApproval, onDenial);
	const status = permission.status ?? 'pending';
	const ts = formatTimestamp(permission.created_at);

	const email = emailFromArgs(parseArgs(permission));

	return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Approve email</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #020617; color: #e2e8f0; font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; min-height: 100vh; display: flex; justify-content: center; align-items: center; padding: 24px; }
  </style>
</head>
<body>
  <div style="width:100%;max-width:580px">

    <!-- Header -->
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:20px">
      <div style="width:32px;height:32px;border-radius:8px;background:#ea4335;display:flex;align-items:center;justify-content:center;font-size:18px">&#x2709;&#xfe0f;</div>
      <div>
        <div style="font-size:15px;font-weight:700;color:#f9fafb">Approve email</div>
        <div style="font-size:12px;color:#6b7280">Review recipients and content before sending</div>
      </div>
      <div style="margin-left:auto">
        <span style="background:#ea4335;color:#fff;font-size:11px;font-weight:700;padding:3px 10px;border-radius:999px;text-transform:uppercase">Gmail</span>
      </div>
    </div>

    ${statusBannerHtml(status)}

    <!-- Email card -->
    <div style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;overflow:hidden;margin-bottom:20px">

      <!-- Subject -->
      <div style="padding:14px 16px;border-bottom:1px solid #1e293b">
        <div style="font-size:16px;font-weight:700;color:#f9fafb">${escapeHtml(email.draftId ? 'A saved Gmail draft' : (email.subject ?? '(no subject)'))}</div>
      </div>

      <!-- Headers -->
      <div style="padding:4px 16px">
        ${headerRow('From', email.from)}
        ${headerRow('To', email.to)}
        ${headerRow('Cc', email.cc)}
        ${headerRow('Bcc', email.bcc)}
        ${headerRow('Files', email.attachments?.join(', '))}
        ${headerRow('Draft', email.draftId && `${email.draftId}. Open it in Gmail to read it before you approve.`)}
      </div>

      <!-- Body -->
      ${
				email.body
					? `<div style="padding:16px;border-top:1px solid #1e293b">
          <div style="font-size:14px;color:#cbd5e1;line-height:1.7;white-space:pre-wrap;word-break:break-word">${escapeHtml(email.body)}</div>
        </div>`
					: ''
			}
    </div>

    ${ts ? `<p style="font-size:11px;color:#475569;margin-bottom:16px">Requested ${escapeHtml(ts)}</p>` : ''}

    ${actionsHtml(status, actions)}
  </div>
</body>
</html>`;
}
