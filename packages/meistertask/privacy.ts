const REDACTED = '[REDACTED]';
const ALPHANUMERIC = /[\p{L}\p{N}]/u;
const CONTACT_FIELD =
	/^(?:email|email_address|person_email|phone|phone_number|avatar|avatar_url)$/i;
const CREDENTIAL_FIELD =
	/(?:^|_)(?:authorization|cookie|password|passphrase|secret|token|api_key|access_key|private_key|credential|signature|pin|otp)$/i;
const SECRET_QUERY =
	/[?&](?:access[_-]?(?:key|token)|api[_-]?key|key|token|signature|sig|secret|code|x-amz-[a-z-]+)=/i;
const URL_TEXT = /(?:https?:\/\/|(?<![\w/])\/)[^\s<>"']+/gi;
const VENDOR_HOST =
	/(?<![\w.@-])(?:(?:developers|support|www)\.)?(?:meistertask|mindmeister)\.com(?![\w.-])/gi;
const EMAIL = /[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi;
const PHONE =
	/\+\d(?:[ .()-]?\d){7,14}\b|\b(?:\(\d{3}\)|\d{3})[ .-]\d{3}[ .-]\d{4}\b/g;
const MAX_DEPTH = 64;

function fieldName(field: string): string {
	return field
		.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
		.replaceAll('-', '_')
		.toLowerCase();
}

export function credentialField(field: string): boolean {
	return (
		CREDENTIAL_FIELD.test(fieldName(field)) ||
		CONTACT_FIELD.test(fieldName(field))
	);
}

function withoutSignedLinks(text: string): string {
	return text.replace(URL_TEXT, (url) =>
		SECRET_QUERY.test(url) ? REDACTED : url,
	);
}

function replaceExact(text: string, value: string, wholeWord: boolean): string {
	if (!ALPHANUMERIC.test(value)) return text;
	const pattern = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	return wholeWord
		? text.replace(
				new RegExp(`(?<![\\p{L}\\p{N}_])${pattern}(?![\\p{L}\\p{N}_])`, 'gu'),
				REDACTED,
			)
		: text.replaceAll(value, REDACTED);
}

export function safeOutput(value: unknown, key: string, depth = 0): unknown {
	if (depth > MAX_DEPTH) return REDACTED;
	if (typeof value === 'string') {
		if (/^\s*[{[]/.test(value)) {
			try {
				return JSON.stringify(safeOutput(JSON.parse(value), key, depth + 1));
			} catch {
				// Non-JSON text still passes through the URL and key filters.
			}
		}
		return withoutSignedLinks(key ? value.replaceAll(key, REDACTED) : value);
	}
	if (Array.isArray(value))
		return value.map((item) => safeOutput(item, key, depth + 1));
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([field]) => !credentialField(field))
			.map(([field, item]) => [field, safeOutput(item, key, depth + 1)]),
	);
}

export type Echo = { text: string; wholeWord: boolean };

export function echoValue(value: string | number, sensitive: boolean): Echo[] {
	const text = String(value);
	return ALPHANUMERIC.test(text) && (sensitive || text.length >= 3)
		? [{ text, wholeWord: text.length < 6 }]
		: [];
}

function diagnostic(
	text: string,
	key: string,
	echoes: readonly Echo[],
): string {
	// Protect only exact vendor spans. Clear caller text on either side of those spans.
	const protectedSpans = [...text.matchAll(VENDOR_HOST)];
	const mask = new Uint8Array(text.length);
	for (const item of [...echoes, { text: key, wholeWord: false }]) {
		if (!ALPHANUMERIC.test(item.text)) continue;
		for (
			let at = text.indexOf(item.text);
			at !== -1;
			at = text.indexOf(item.text, at + item.text.length)
		) {
			const end = at + item.text.length;
			if (
				item.wholeWord &&
				/[\p{L}\p{N}_]/u.test((text[at - 1] ?? '') + (text[end] ?? ''))
			)
				continue;
			mask.fill(1, at, end);
		}
	}
	for (const span of protectedSpans) {
		if (span.index !== undefined)
			mask.fill(0, span.index, span.index + span[0].length);
	}
	let masked = '';
	let inRedaction = false;
	for (let index = 0; index < text.length; index++) {
		if (mask[index]) {
			if (!inRedaction) masked += REDACTED;
			inRedaction = true;
		} else {
			masked += text[index];
			inRedaction = false;
		}
	}
	return withoutSignedLinks(replaceExact(masked, key, false))
		.replace(EMAIL, (address) =>
			/^(?:support|help|contact)@(?:meistertask|mindmeister)\.com$/i.test(
				address,
			)
				? address
				: REDACTED,
		)
		.replace(PHONE, REDACTED);
}

function cleanError(
	value: unknown,
	key: string,
	echoes: readonly Echo[],
	depth = 0,
): unknown {
	if (depth > MAX_DEPTH) return REDACTED;
	if (typeof value === 'string') return diagnostic(value, key, echoes);
	if (Array.isArray(value))
		return value.map((item) => cleanError(item, key, echoes, depth + 1));
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([field]) =>
					!credentialField(field) &&
					!['input', 'value', 'values', 'received', 'ctx'].includes(field),
			)
			.map(([field, item]) => [
				diagnostic(field, key, echoes),
				field === 'loc' && Array.isArray(item)
					? item.map((part) =>
							typeof part === 'number'
								? part
								: diagnostic(String(part), key, []),
						)
					: cleanError(item, key, echoes, depth + 1),
			]),
	);
}

function record(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function describe(value: unknown): string | undefined {
	if (typeof value === 'string')
		return value.trim() && !value.trimStart().startsWith('<')
			? value.trim()
			: undefined;
	if (Array.isArray(value))
		return (
			value.slice(0, 5).map(describe).filter(Boolean).join('; ') || undefined
		);
	if (!value || typeof value !== 'object') return undefined;
	const fields = record(value);
	const reason = describe(
		fields.error_description ??
			fields.message ??
			fields.msg ??
			fields.description ??
			fields.detail ??
			fields.errors ??
			fields.nested_errors ??
			fields.error,
	);
	const type =
		fields.type ??
		fields.code ??
		fields.error_code ??
		(fields.error_description ? fields.error : undefined);
	const loc = Array.isArray(fields.loc) ? fields.loc.join('.') : undefined;
	return (
		[
			loc && `${loc}:`,
			reason,
			(typeof type === 'string' || typeof type === 'number') && `(${type})`,
		]
			.filter(Boolean)
			.join(' ') || undefined
	);
}

export function vendorError(
	status: number,
	phrase: string,
	body: unknown,
	key: string,
	echoes: readonly Echo[],
) {
	const detail = cleanError(safeOutput(body, ''), key, echoes);
	const statusText = diagnostic(phrase, key, echoes);
	const message = (describe(detail) ?? (statusText || 'Request failed')).slice(
		0,
		480,
	);
	return { detail, statusText, message: `MeisterTask ${status}: ${message}` };
}
