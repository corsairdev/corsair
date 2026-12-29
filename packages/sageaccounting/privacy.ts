const REDACTED = '[REDACTED]';
const HAS_TEXT = /[\p{L}\p{N}]/u;
const SECRET_FIELD =
	/^(?:password|pin|otp|authorization|headers|integration_accounts|payment_method|payment_method_details|card_number|cvc|cvv|routing_number|account_number|iban|aba|bsb|sort_code|swift_bic|bic_swift|bank_account_number|tax_id|national_id|tax_number|vat_number|registration_number|identity_number|bankAccountNumber|routingNumber|identification_value|passport_number|registration_number|tax_number|dob|ssn|http_response|upload_url|download_url|x-security-token)$|(?:^|_)(?:secret|token|password|api_key|private_key)(?:_|$)|(?:Secret|Token|Password|ApiKey|PrivateKey)$/i;
const PAYMENT_SECRET =
	/\b(?:pi|seti)_[A-Za-z0-9]+_secret_[A-Za-z0-9]+\b|\b(?:sk|rk)_(?:live|test)_[A-Za-z0-9]+\b/g;
const SIGNED_QUERY =
	/[?&](?:sig(?:nature)?|token|secret|code|key|api[_-]?key|access[_-]?token|x-amz-[^=]+)=/i;
const EMAIL = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,253}\.[A-Za-z]{2,}/g;
const PHONE =
	/\+\d[\d ().-]{5,18}\d|(?<![\w])\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?![\w])/g;
const VENDOR =
	/(?<![\w.@-])(?:sbc-accounting-api-developers@sage\.com|api\.accounting\.sage\.com|developer\.sage\.com|sage\.com)(?![\w.-])/gi;

type Span = [start: number, end: number];

function matches(text: string, pattern: RegExp): Span[] {
	return [...text.matchAll(pattern)].map((match) => [
		match.index,
		match.index + match[0].length,
	]);
}

function markValue(
	text: string,
	value: string,
	spans: Span[],
	wholeWord = false,
) {
	if (!value) return;
	for (
		let at = text.indexOf(value);
		at !== -1;
		at = text.indexOf(value, at + 1)
	) {
		const end = at + value.length;
		if (
			wholeWord &&
			(HAS_TEXT.test(text[at - 1] ?? '') || HAS_TEXT.test(text[end] ?? ''))
		)
			continue;
		spans.push([at, end]);
	}
}

function mask(text: string, spans: Span[]) {
	let result = '';
	let end = 0;
	for (const [start, stop] of spans.sort(([a], [b]) => a - b)) {
		if (start >= end) result += text.slice(end, start) + REDACTED;
		end = Math.max(end, stop);
	}
	return result + text.slice(end);
}

function wireVariants(value: string): string[] {
	return [...new Set([value, encodeURIComponent(value.toWellFormed())])];
}

function redactReason(
	text: string,
	sent: ReadonlySet<string>,
	secrets: string[],
	accountId: string | undefined,
) {
	text = text.slice(0, 16_384);
	const vendor = matches(text, VENDOR);
	const data = [...matches(text, EMAIL), ...matches(text, PHONE)];
	for (const value of accountId ? [...sent, accountId] : sent) {
		if (value.length < 3 || !HAS_TEXT.test(value)) continue;
		for (const variant of wireVariants(value))
			markValue(text, variant, data, variant.length < 6);
	}
	const spans = data.flatMap(([start, end]) => {
		const pieces: Span[] = [];
		let cursor = start;
		for (const [left, right] of vendor) {
			if (right <= cursor || left >= end) continue;
			if (cursor < left) pieces.push([cursor, left]);
			cursor = Math.min(end, right);
		}
		if (cursor < end) pieces.push([cursor, end]);
		return pieces;
	});
	// Apply credential matches against the original text, including protected domains.
	spans.push(...matches(text, PAYMENT_SECRET));
	for (const value of secrets) {
		for (const variant of wireVariants(value)) markValue(text, variant, spans);
	}
	return mask(text, spans).slice(0, 480);
}

export function cleanSageAccountingError(
	body: unknown,
	statusText: string,
	sent: ReadonlySet<string>,
	secrets: string[],
	accountId: string | undefined,
) {
	const fields =
		body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
	const raw = Array.isArray(body) ? body[0] : body;
	const issue =
		raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : fields;
	const errorFields =
		issue.error && typeof issue.error === 'object'
			? (issue.error as Record<string, unknown>)
			: {};
	const rawMessage =
		[
			issue.$message,
			issue.message,
			fields.status_text,
			fields.error,
			errorFields.message,
			errorFields.description,
			statusText,
		].find(
			(value): value is string =>
				typeof value === 'string' && Boolean(value.trim()),
		) ?? 'Request failed';
	const clean = (value: unknown) =>
		typeof value === 'string'
			? redactReason(value, sent, secrets, accountId)
			: undefined;
	return {
		message: redactReason(rawMessage, sent, secrets, accountId),
		code: clean(issue.$errorCode ?? issue.code ?? errorFields.code),
		type: clean(fields.type),
		request_id: clean(fields.request_id),
	};
}

export function collectSageAccountingInput(
	field: string,
	value: unknown,
	sent: Set<string>,
	secrets: Set<string>,
) {
	if (typeof value === 'number' && SECRET_FIELD.test(field)) {
		secrets.add(String(value));
		return;
	}
	if (typeof value === 'string') {
		if (SECRET_FIELD.test(field)) {
			if (value) secrets.add(value);
		} else if (value.length >= 3 && HAS_TEXT.test(value)) {
			sent.add(value);
		}
		if (field.endsWith('_url')) {
			for (const [key, part] of URL.parse(value)?.searchParams ?? []) {
				if (part && SIGNED_QUERY.test(`?${key}=`)) secrets.add(part);
			}
		}
	} else if (Array.isArray(value)) {
		for (const item of value)
			collectSageAccountingInput(field, item, sent, secrets);
	} else if (value && typeof value === 'object') {
		for (const [key, item] of Object.entries(value)) {
			collectSageAccountingInput(
				SECRET_FIELD.test(field) ? field : key,
				item,
				sent,
				secrets,
			);
		}
	}
}

export function protectSageAccountingOutput(
	value: unknown,
	secrets: string[],
): unknown {
	if (typeof value === 'string') {
		const spans = matches(value, PAYMENT_SECRET);
		for (const secret of secrets) {
			if (secret.length >= 6 || value === secret)
				markValue(value, secret, spans);
		}
		const url = URL.parse(value);
		return url &&
			['https:', 'http:'].includes(url.protocol) &&
			SIGNED_QUERY.test(value)
			? REDACTED
			: mask(value, spans);
	}
	if (Array.isArray(value))
		return value.map((item) => protectSageAccountingOutput(item, secrets));
	if (value && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value)
				.filter(
					([key]) =>
						(!SECRET_FIELD.test(key) || key === 'payment_method') &&
						!secrets.some((secret) =>
							secret.length >= 6 ? key.includes(secret) : key === secret,
						),
				)
				.map(([key, child]) => [
					key,
					protectSageAccountingOutput(child, secrets),
				]),
		);
	}
	return value;
}
