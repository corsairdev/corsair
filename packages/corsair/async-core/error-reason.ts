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

// One entry of a provider's error list: its own words, or a field with a code
// the way GitHub sends it, "title missing_field". The entry is unknown because
// it comes straight from a provider's error body, as do the values below.
const entryText = (entry: unknown): string | undefined => {
	if (!isFields(entry)) return asText(entry);
	const own =
		asText(entry.message) ?? asText(entry.detail) ?? asText(entry.title);
	if (own) return own;
	const field = asText(entry.field);
	const code = asCode(entry.code);
	return field && code ? `${field} ${code}` : undefined;
};

// The entries of an `errors` list, or of field errors: Rails'
// `{"title": ["is too long"]}` reads "title is too long". A text that already
// names its field ("The email field is required") is kept as it is.
const errorEntries = (errors: unknown): string[] => {
	if (Array.isArray(errors)) {
		return errors.slice(0, 20).flatMap((entry) => entryText(entry) ?? []);
	}
	if (!isFields(errors)) return [];
	return Object.entries(errors)
		.slice(0, 5)
		.flatMap(([field, value]) => {
			const text = Array.isArray(value)
				? value.flatMap((item) => entryText(item) ?? []).join(', ')
				: entryText(value);
			if (!text) return [];
			// The whole name: "Invalid value" does not name the field `id`.
			const name = escapeRegExp(field.replace(/_/g, ' ').toLowerCase());
			const named = new RegExp(`(?<![a-z0-9])${name}(?![a-z0-9])`);
			return named.test(text.toLowerCase()) ? text : `${field} ${text}`;
		});
};

// What error handlers read, unchanged since before details were added, so a new
// shape can't change what is retried.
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

// A message often names only the kind of problem ("Arguments Caused Error",
// "Validation Failed"); what is wrong is in the list next to it.
const withDetails = (text: string, errors: unknown): string => {
	// Whole entries only, up to what the redaction reads: a key cut in two
	// there would no longer look like one.
	let room = MAX_SCANNED - text.length;
	const details = [...new Set(errorEntries(errors))].filter((entry) => {
		if (entry === text) return false;
		room -= entry.length + 2;
		return room >= 0;
	});
	if (details.length === 0) return text;
	// Not a colon: redaction would read "Invalid API key: token: abc" as a key
	// whose value is "token:", and leave abc.
	return `${text}${/[.!?]$/.test(text) ? ' ' : '; '}${details.join('; ')}`;
};

/**
 * The provider's own short reason for refusing a call, read from the error
 * body: what a status word can never say ("insufficient balance", "Resource
 * not accessible by integration", "Gmail API has not been used in project …").
 *
 * Reads, in order: `error.message` (Google, Microsoft Graph, Stripe, Kalshi,
 * PagerDuty), `message` (GitHub, Laravel), `error_description` (OAuth), a
 * string `error`, `error.detail` and `detail` (Brave, RFC 7807),
 * `errors[0].message` (GraphQL), `title` (ASP.NET), then `errors` alone, as a
 * list or as Rails-style fields (`{"title": ["is too long"]}`), then a
 * plain-text body. The entries of an `errors` next to a message, detail or
 * title follow it, without the ones that repeat it. When the object the reason
 * came from also has a string `code`, or an OAuth body has a code-shaped
 * `error` next to its description, the code follows in brackets: `insufficient
 * balance (insufficient_balance)`.
 *
 * With `details` false, the entries next to a message, detail or title are left
 * out, and so is a list of objects with nothing above it.
 *
 * The result is one line, at most MAX_REASON_LENGTH characters, with email
 * addresses, key-like values and `knownSecrets` (the call's own key or token,
 * which some providers echo back) replaced. Nothing else from the body is used.
 */
export function providerReason(
	body: unknown,
	knownSecrets: readonly string[] = [],
	details = true,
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

	// A message, the object it came from, and the list next to it.
	const candidates: Array<[unknown, Fields | undefined, unknown?]> = [
		[nested?.message, nested, nested?.errors],
		[body.message, body, body.errors],
		[body.error_description, body],
		[body.error, body],
		[nested?.detail, nested],
		[body.detail, body, body.errors],
		[firstError?.message, firstError],
		[body.title, body, body.errors],
		[details ? errorEntries(body.errors) : fieldErrors(body.errors), undefined],
	];

	for (const [value, holder, errors] of candidates) {
		const message = asText(value);
		if (!message) continue;
		const reason = details ? withDetails(message, errors) : message;

		let code = asCode(holder?.code);
		if (!code && value !== body.error) code = asCode(body.error);
		// Looked for in the message as it came, not after redaction: a code that is
		// a secret in the message must not come back in brackets.
		if (!code || message.toLowerCase().includes(code.toLowerCase())) {
			return cleanReason(reason, MAX_REASON_LENGTH, knownSecrets);
		}
		// The code is kept whole: a long reason is cut to leave room for it.
		const suffix = ` (${cleanReason(code, 64, knownSecrets)})`;
		return `${cleanReason(reason, MAX_REASON_LENGTH - suffix.length, knownSecrets)}${suffix}`;
	}
	return undefined;
}
