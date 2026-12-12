const REDACTED = '[REDACTED]';
const CREDENTIAL =
	/^(?:authorization|headers|requestheaders|webhook[_ -]?headers|provider|provider_url|password|passcode|pin|otp|secret|auth|token|access[_ -]?token|refresh[_ -]?token|api[_ -]?(?:token|key)|private[_ -]?key|refresh[_ -]?secret|captcha[_ -]?secret|client[_ -]?secret|webhook[_ -]?(?:secret|url)|email_settings|form_pending_submission_key|stripe[_ -]?secret|verification[_ -]?token|file_url|edit_link|edit_url|submission_hash|smtp_password|share[_ -]?(?:id|token)|.*share[_ -]?id)$/i;
const URL_CANDIDATE = /https?(?::|\\u003a)(?:\\?\/|\\u002f){2}[^\s"<>]+/gi;
const JSON_URL_ESCAPE = /\\(?:u([0-9a-f]{4})|([/\\]))/gi;
const PRIVATE_QUERY = /^(?:token|signature|sig|access_key|x-amz-[\w-]+)$/i;
const EMBEDDED_PRIVATE_QUERY =
	/(?:[?&]|%3f|%26)(?:token|signature|sig|access_key|x-amz-[\w-]+)(?:=|%3d)/i;

function isPrivateLink(candidate: string): boolean {
	const address = candidate
		.replace(JSON_URL_ESCAPE, (_, code: string | undefined, escaped: string) =>
			code ? String.fromCharCode(Number.parseInt(code, 16)) : escaped,
		)
		.replaceAll('&amp;', '&');
	if (EMBEDDED_PRIVATE_QUERY.test(address)) return true;
	try {
		const parsed = new URL(address);
		return [...parsed.searchParams.keys()].some((key) =>
			PRIVATE_QUERY.test(key),
		);
	} catch {
		return false;
	}
}

export function maskPrivateLinks(text: string): string {
	return text.replace(URL_CANDIDATE, (candidate) =>
		isPrivateLink(candidate) ? REDACTED : candidate,
	);
}

// A quoted cell may contain commas. Unquoted commas separate cells.
export function maskCsvPrivateLinks(text: string): string {
	const chunks: string[] = [];
	let fieldStart = 0;
	let unchangedStart = 0;
	let quoted = false;
	for (let index = 0; index <= text.length; index++) {
		const character = text[index];
		if (character === '"' && (quoted || index === fieldStart)) {
			if (quoted && text[index + 1] === '"') index++;
			else quoted = !quoted;
			continue;
		}
		if (
			index < text.length &&
			(quoted ||
				(character !== ',' && character !== '\r' && character !== '\n'))
		)
			continue;
		const field = text.slice(fieldStart, index);
		const masked = maskPrivateLinks(field);
		if (masked !== field) {
			chunks.push(text.slice(unchangedStart, fieldStart), masked);
			unchangedStart = index;
		}
		fieldStart = index + 1;
	}
	return chunks.length ? chunks.join('') + text.slice(unchangedStart) : text;
}

const PAT = /\b\d+\|[\w-]{20,}/g;
const PHONE =
	/\+\d[\d ().-]{5,18}\d|(?<![\w])\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?![\w])/gi;
const VENDOR =
	/(?<![\w.-])(?:(?:support|developers)@)?(?:[\w-]+\.)*opnform\.com(?![\w-]|\.[\w-])/gi;
const ECHO_ONLY = new Set([
	'value',
	'values',
	'input',
	'received',
	'params',
	'ctx',
]);

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function redactExact(text: string, secrets: readonly string[]): string {
	if (secrets.length === 0) return text;
	const pattern = secrets
		.filter(Boolean)
		.sort((a, b) => b.length - a.length)
		.map(escapeRegExp);
	if (!pattern.length) return text;
	return text.replace(new RegExp(pattern.join('|'), 'g'), REDACTED);
}

function mapJson(
	value: unknown,
	maskText: (text: string) => string,
	dropField: (key: string) => boolean,
	depth = 0,
	maskNumber?: (number: number) => unknown,
	inspectEncodedError = false,
): unknown {
	if (depth > 64) return REDACTED;
	if (typeof value === 'number') return maskNumber ? maskNumber(value) : value;
	if (typeof value === 'string') {
		if (inspectEncodedError && /^\s*[{[]/.test(value)) {
			try {
				const inner: unknown = JSON.parse(value);
				return JSON.stringify(
					mapJson(
						inner,
						maskText,
						dropField,
						depth + 1,
						maskNumber,
						inspectEncodedError,
					),
				);
			} catch {
				// Free text that starts with a bracket still needs to be masked.
			}
		}
		return maskText(value);
	}
	if (Array.isArray(value))
		return value.map((item) =>
			mapJson(
				item,
				maskText,
				dropField,
				depth + 1,
				maskNumber,
				inspectEncodedError,
			),
		);
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !dropField(key))
			.map(([key, inner]) => [
				maskText(key),
				mapJson(
					inner,
					maskText,
					dropField,
					depth + 1,
					maskNumber,
					inspectEncodedError,
				),
			]),
	);
}

export function maskOpnFormOutput(value: unknown, apiKey: string): unknown {
	return mapJson(
		value,
		(text) =>
			redactExact(maskPrivateLinks(text).replace(PAT, REDACTED), [apiKey]),
		(key) => CREDENTIAL.test(key),
	);
}

function collectEchoes(
	value: unknown,
	values: Set<string>,
	secrets: Set<string>,
	isSecret = false,
): void {
	if (typeof value === 'number' && isSecret) {
		secrets.add(String(value));
		return;
	}
	if (typeof value === 'string') {
		if (!value) return;
		if (isSecret) secrets.add(value);
		else if (value.length >= 3 && /[\p{L}\p{N}]/u.test(value))
			values.add(value);
		return;
	}
	if (Array.isArray(value)) {
		for (const item of value) collectEchoes(item, values, secrets, isSecret);
	} else if (value && typeof value === 'object') {
		for (const [key, item] of Object.entries(value)) {
			collectEchoes(item, values, secrets, isSecret || CREDENTIAL.test(key));
		}
	}
}

export function scrubOpnFormError(
	value: unknown,
	apiKeys: string[],
	echoes: unknown[],
): unknown {
	const sent = new Set<string>();
	const secrets = new Set(apiKeys);
	for (const item of echoes) collectEchoes(item, sent, secrets);
	const sortedEchoes = [...sent].sort((a, b) => b.length - a.length);
	const secretList = [...secrets];

	function clean(text: string): string {
		// Mark only the vendor hostname or support address within an echo.
		const protectedBytes = new Uint8Array(text.length);
		for (const match of text.matchAll(VENDOR)) {
			protectedBytes.fill(1, match.index, match.index + match[0].length);
		}
		const marks = new Uint8Array(text.length);
		for (const item of sortedEchoes) {
			for (
				let at = text.indexOf(item);
				at >= 0;
				at = text.indexOf(item, at + item.length)
			) {
				marks.fill(1, at, at + item.length);
			}
		}
		// Start from each @ so a long string without email addresses is scanned once.
		for (const match of text.matchAll(/@[\w.-]{1,255}\.[a-z]{2,63}/gi)) {
			let start = match.index;
			while (
				start > 0 &&
				match.index - start < 64 &&
				/[\w.%+-]/.test(text.charAt(start - 1))
			)
				start--;
			if (start < match.index)
				marks.fill(1, start, match.index + match[0].length);
		}
		for (const match of text.matchAll(URL_CANDIDATE)) {
			if (isPrivateLink(match[0]))
				marks.fill(1, match.index, match.index + match[0].length);
		}
		for (const pattern of [PHONE, PAT]) {
			for (const match of text.matchAll(pattern)) {
				marks.fill(1, match.index, match.index + match[0].length);
			}
		}
		for (let index = 0; index < marks.length; index++) {
			if (protectedBytes[index]) marks[index] = 0;
		}
		// Credential redaction takes precedence over every other match, including vendor text.
		for (const secret of secretList) {
			if (!secret) continue;
			for (
				let at = text.indexOf(secret);
				at >= 0;
				at = text.indexOf(secret, at + secret.length)
			) {
				marks.fill(1, at, at + secret.length);
			}
		}
		let result = '';
		for (let index = 0; index < text.length; index++) {
			if (!marks[index]) result += text[index];
			else if (!marks[index - 1]) result += REDACTED;
		}
		return result;
	}

	return mapJson(
		value,
		clean,
		(key) => CREDENTIAL.test(key) || ECHO_ONLY.has(key),
		0,
		(number) => (secrets.has(String(number)) ? REDACTED : number),
		true,
	);
}
