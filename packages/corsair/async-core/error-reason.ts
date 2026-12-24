import { redactText } from './redact';

/** Longest provider reason kept in an error message, after redaction. */
export const MAX_REASON_LENGTH = 300;

type Fields = Record<string, unknown>;

const isFields = (value: unknown): value is Fields =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

// A provider's machine-readable code: `insufficient_balance`, `card_declined`,
// `invalid_grant`. A numeric code only repeats the HTTP status, so it is left
// out; so is anything with spaces, which is a sentence, not a code.
const CODE_SHAPE = /^[A-Za-z][A-Za-z0-9_.:-]{1,63}$/;

const asText = (value: unknown): string | undefined => {
	if (typeof value === 'string') {
		const trimmed = value.trim();
		return trimmed || undefined;
	}
	// NestJS and some validators send `message: ["name is required", …]`.
	if (Array.isArray(value)) {
		const parts = value.filter(
			(part): part is string => typeof part === 'string' && !!part.trim(),
		);
		return parts.length > 0
			? parts.map((part) => part.trim()).join('; ')
			: undefined;
	}
	return undefined;
};

const asCode = (value: unknown): string | undefined =>
	typeof value === 'string' && CODE_SHAPE.test(value.trim())
		? value.trim()
		: undefined;

/**
 * One line, cut to `max` characters, with the call's own credentials, email
 * addresses and key-shaped values replaced.
 */
// The pattern scans run on at most this much text: far more than a reason
// keeps, so the cut never reaches what is shown, and a huge error body can't
// stall them. The call's own credentials are cut from the whole text first
// (plain string matches), so one that crosses the cut can't leave a piece.
const MAX_SCANNED = 4000;

// Shorter credentials are cut only where they stand alone, so a three-letter
// password doesn't punch holes in the words around it.
const SHORT_SECRET = 6;
const escapeRegExp = (text: string) =>
	text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function cleanReason(
	text: string,
	max = MAX_REASON_LENGTH,
	knownSecrets: readonly string[] = [],
): string {
	let line = text;
	for (const secret of knownSecrets) {
		if (!secret) continue;
		line =
			secret.length >= SHORT_SECRET
				? line.split(secret).join('[redacted]')
				: line.replace(
						new RegExp(
							`(?<![A-Za-z0-9])${escapeRegExp(secret)}(?![A-Za-z0-9])`,
							'g',
						),
						'[redacted]',
					);
	}
	line = redactText(line.slice(0, MAX_SCANNED)).replace(/\s+/g, ' ').trim();
	return line.length > max ? `${line.slice(0, max - 1)}…` : line;
}

// Rails-style field errors: `{"errors": {"title": ["is too long"]}}` reads
// "title is too long". A plain list of strings is joined. At most five fields.
const fieldErrors = (errors: unknown): string | undefined => {
	if (Array.isArray(errors)) return asText(errors);
	if (!isFields(errors)) return undefined;
	const parts: string[] = [];
	for (const [field, value] of Object.entries(errors).slice(0, 5)) {
		const text = asText(value);
		if (text) parts.push(`${field} ${text.replace(/; /g, ', ')}`);
	}
	return parts.length > 0 ? parts.join('; ') : undefined;
};

// One entry of the list next to a message: a sentence, or an object with its
// own message, or a field with a code ("title missing_field", GitHub). Unknown
// because it comes straight from a provider's error body.
const entryText = (entry: unknown): string | undefined => {
	if (typeof entry === 'string') return asText(entry);
	if (!isFields(entry)) return undefined;
	const message = asText(entry.message);
	const field = asText(entry.field);
	const code = asCode(entry.code);
	return message ?? (field && code ? `${field} ${code}` : undefined);
};

// A message often names only the kind of problem ("Arguments Caused Error",
// "Validation Failed"); what is wrong is in the list next to it. An entry is
// added only when all of it fits in a reason, so none is ever cut in two: half
// a key no longer looks like one, and redaction would miss it.
const withDetails = (message: string, errors: unknown): string => {
	if (!Array.isArray(errors)) return message;
	let reason = message;
	const added = new Set([message]);
	for (const entry of errors.slice(0, 20)) {
		// Redaction hides the one word after "token:", so nothing is put there.
		if (/[:=]$/.test(reason)) break;
		const detail = entryText(entry);
		if (!detail || added.has(detail)) continue;
		// Not a colon either, for the same reason.
		const longer = `${reason}; ${detail}`;
		if (longer.length > MAX_REASON_LENGTH) continue;
		reason = longer;
		added.add(detail);
	}
	return reason;
};

/**
 * The provider's own short reason for refusing a call, read from the error
 * body: what a status word can never say ("insufficient balance", "Resource
 * not accessible by integration", "Gmail API has not been used in project …").
 *
 * Reads, in order: `error.message` (Google, Microsoft Graph, Stripe, Kalshi),
 * `message`, `error_description` (OAuth), a string `error`, `error.detail`
 * and `detail` (Brave, RFC 7807), `errors[0].message` (GraphQL, GitHub),
 * `title`, Rails-style `errors` (`{"title": ["is too long"]}` or a list of
 * strings), then a plain-text body. When the object the reason came from also
 * has a string `code`, or an OAuth body has a code-shaped `error` next to its
 * description, the code follows in brackets: `insufficient balance
 * (insufficient_balance)`.
 *
 * With `details`, the entries of an `errors` list next to `error.message`
 * (PagerDuty) or `message` (GitHub) follow the message.
 *
 * The result is one line, at most MAX_REASON_LENGTH characters, with email
 * addresses, key-like values and `knownSecrets` (the call's own key or token,
 * which some providers echo back) replaced. Nothing else from the body is used.
 */
export function providerReason(
	body: unknown,
	knownSecrets: readonly string[] = [],
	details = false,
): string | undefined {
	if (typeof body === 'string') {
		const text = body.trim();
		// An HTML error page is markup, not a reason.
		if (!text || text.startsWith('<')) return undefined;
		return cleanReason(text, MAX_REASON_LENGTH, knownSecrets);
	}
	if (!isFields(body)) return undefined;

	const nested = isFields(body.error) ? body.error : undefined;
	const firstError =
		Array.isArray(body.errors) && isFields(body.errors[0])
			? body.errors[0]
			: undefined;

	// A text, the object it came from, and the list next to it.
	const candidates: Array<[unknown, Fields | undefined, unknown?]> = [
		[nested?.message, nested, nested?.errors],
		[body.message, body, body.errors],
		[body.error_description, body],
		[body.error, body],
		[nested?.detail, nested],
		[body.detail, body],
		[firstError?.message, firstError],
		[body.title, body],
		[fieldErrors(body.errors), undefined],
	];

	for (const [value, holder, errors] of candidates) {
		const message = asText(value);
		if (!message) continue;
		const reason = details ? withDetails(message, errors) : message;

		let code = asCode(holder?.code);
		if (!code && value !== body.error) code = asCode(body.error);
		const named = (text: string) =>
			!!code && text.toLowerCase().includes(code.toLowerCase());
		const shown = cleanReason(reason, MAX_REASON_LENGTH, knownSecrets);
		// Looked for in the message as it came too: a code that redaction hid there
		// must not come back in brackets.
		if (!code || named(message) || (details && named(shown))) return shown;
		// The code is kept whole: a long reason is cut to leave room for it.
		const suffix = ` (${cleanReason(code, 64, knownSecrets)})`;
		return `${cleanReason(reason, MAX_REASON_LENGTH - suffix.length, knownSecrets)}${suffix}`;
	}
	return undefined;
}
