import { reapiDefinitions } from './endpoints/manifest';

const REDACTED = '[REDACTED]';
const HAS_TEXT = /[\p{L}\p{N}]/u;
const CREDENTIAL =
	/^(?:authorization|fallbackcredittoken|continuationtoken|xgoogapikey|xapikey|cookie|setcookie|clientsecret|secret|password|pin|signature|(?:access|refresh|auth|bearer)?token|(?:api|access|private|encryption|signing)key)$/i;
const FINANCIAL_ID =
	/^(?:(?:employee|employer|federal|national|bank|primary|secondary)*)(?:ssn|socialsecurity(?:number)?|(?:federal)?(?:employer)?identificationnumber|(?:bank)?(?:account|routing|routingtransit)(?:number|no)|aba(?:number)?|iban|(?:ein|tin|taxid)(?:number)?|passport(?:id|number)?|nationalid(?:number)?|driverslicense(?:number)?|accountnumberunmasked|corporatecardmember)$/i;
const CONTACT_VALUE =
	/\b[A-Z0-9._%+-]{1,64}@[A-Z0-9.-]{1,253}\.[A-Z]{2,}\b|(?<![\d-])(?:\+1[ .-]?)?(?:\(\d{3}\)[ .-]?|\d{3}[ .-]?)\d{3}[ .-]?\d{4}(?![\d-])|\b\d{3}-\d{2}-\d{4}\b/gi;
const SIGNED_LINK =
	/https?:\/\/[^\s"'<>]+[?&](?:x-amz-[\w-]+|sig(?:nature)?|(?:access_)?token|access_key|secret|password|key)=[^\s"'<>]*/gi;

function normalized(field: string) {
	return field.replace(/[_-]/g, '');
}

export function isCredentialField(field: string) {
	return (
		CREDENTIAL.test(normalized(field)) || FINANCIAL_ID.test(normalized(field))
	);
}

export function asRecord(value: unknown): Record<string, unknown> {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

/** Preserve documented continuation fields and tool arguments in model responses. */
export function maskOutput(
	value: unknown,
	operation: string,
	path: readonly string[] = [],
): unknown {
	if (Array.isArray(value))
		return value.map((item) => maskOutput(item, operation, [...path, '[]']));
	if (typeof value === 'string') return value.replace(SIGNED_LINK, REDACTED);
	if (value === null || typeof value !== 'object') return value;
	const item = asRecord(value);
	const location = path.join('.');
	const claudeBlock =
		(operation === 'messages.create' && location === 'content.[]') ||
		(operation === 'chat.complete' &&
			location === 'choices.[].message.content.[]');
	const chatFunction =
		operation === 'chat.complete' &&
		location === 'choices.[].message.tool_calls.[].function';
	const geminiFunction =
		operation === 'gemini.generateContent' &&
		location === 'candidates.[].content.parts.[].functionCall';
	return Object.fromEntries(
		Object.entries(item)
			.filter(([key]) => {
				if (
					operation === 'gemini.generateContent' &&
					key === 'continuationToken' &&
					location === 'candidates.[]'
				)
					return true;
				if (claudeBlock && key === 'signature' && item.type === 'thinking')
					return true;
				return !isCredentialField(key);
			})
			.map(([key, child]) => {
				const toolArguments =
					(claudeBlock && item.type === 'tool_use' && key === 'input') ||
					(chatFunction && key === 'arguments') ||
					(geminiFunction && key === 'args');
				return [
					key,
					toolArguments ? child : maskOutput(child, operation, [...path, key]),
				];
			}),
	);
}

export type Echo = { text: string; exact: boolean };
const STRUCTURAL_SUFFIX =
	/^(?:dettypes|codeResource|category)$|(?:Code|reason|status|gender|relationship|filingStatus|ratePer)$/i;
const PERSON_NAME = /^(?:first|last|middle|preferred|priorlast)name$/i;

export function collectEcho(
	value: unknown,
	schema: Record<string, unknown>,
	name: string,
	echoes: Echo[],
	secret = isCredentialField(name),
	depth = 0,
) {
	if (echoes.length > 100) return;
	if (depth > 32) {
		echoes.push({ text: ' '.repeat(4_097), exact: true });
		return;
	}
	if (typeof schema.$ref === 'string') {
		schema = asRecord(reapiDefinitions[schema.$ref]);
	}
	if (Array.isArray(value)) {
		for (const item of value)
			collectEcho(
				item,
				asRecord(schema.items),
				name,
				echoes,
				secret,
				depth + 1,
			);
	} else if (value !== null && typeof value === 'object') {
		for (const [field, item] of Object.entries(value)) {
			collectEcho(
				item,
				asRecord(asRecord(schema.properties)[field]),
				field,
				echoes,
				secret || isCredentialField(field),
				depth + 1,
			);
		}
	} else if (
		typeof value === 'string' ||
		(typeof value === 'number' && (secret || /id$/i.test(name)))
	) {
		if (
			!secret &&
			(schema.const === value ||
				(Array.isArray(schema.enum) && schema.enum.includes(value)) ||
				STRUCTURAL_SUFFIX.test(name))
		)
			return;
		const text = secret ? String(value) : String(value).trim();
		const hasText = HAS_TEXT.test(text);
		if (!text || (!secret && !hasText)) return;
		if (
			secret ||
			text.length >= 3 ||
			PERSON_NAME.test(normalized(name)) ||
			(name === 'search' && text.length >= 2) ||
			/ids?$/i.test(name)
		) {
			echoes.push({ text, exact: !secret });
			if (text.length >= 3 && PERSON_NAME.test(normalized(name))) {
				for (const part of text.split(/\s+/)) {
					if (part !== text && part.length >= 3 && HAS_TEXT.test(part))
						echoes.push({ text: part, exact: true });
				}
			}
		}
	}
}

const VENDOR =
	/(?<![\w.@-])(?:support@|(?:www|api|docs)\.)?reapi\.ai(?![\w.-])/gi;

function escapeRegex(text: string) {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function scrubText(message: string, echoes: readonly Echo[]) {
	if (message.length > 16_384) return REDACTED;
	if (echoes.length > 100 || echoes.some(({ text }) => text.length > 4_096))
		return REDACTED;
	const protectedSpans = Array.from(
		message.matchAll(VENDOR),
		(match) => [match.index, match.index + match[0].length] as const,
	);
	const marks = new Uint8Array(message.length);
	for (const match of message.matchAll(CONTACT_VALUE))
		marks.fill(1, match.index, match.index + match[0].length);
	// Protect vendor spans after marking request and contact values.
	for (const { text, exact } of echoes.filter((echo) => echo.exact)) {
		if (!text || (exact && !HAS_TEXT.test(text))) continue;
		const spellings = new Set([
			text,
			encodeURIComponent(text.toWellFormed()),
			new URLSearchParams({ v: text })
				.toString()
				.slice(2)
				.replaceAll('+', '%20'),
			new URLSearchParams({ v: text }).toString().slice(2),
		]);
		for (const spelling of spellings) {
			const match = escapeRegex(spelling);
			const pattern = new RegExp(
				exact ? `(?<![\\p{L}\\p{N}_])${match}(?![\\p{L}\\p{N}_])` : match,
				'gu',
			);
			for (const hit of message.matchAll(pattern))
				marks.fill(1, hit.index, hit.index + hit[0].length);
		}
	}
	for (const [start, end] of protectedSpans) marks.fill(0, start, end);
	for (const match of message.matchAll(SIGNED_LINK))
		marks.fill(1, match.index, match.index + match[0].length);
	// Credential redaction takes precedence over the vendor exemption.
	for (const { text, exact } of echoes) {
		if (exact || !text) continue;
		for (const spelling of new Set([
			text,
			encodeURIComponent(text.toWellFormed()),
			new URLSearchParams({ v: text })
				.toString()
				.slice(2)
				.replaceAll('+', '%20'),
			new URLSearchParams({ v: text }).toString().slice(2),
		])) {
			for (
				let at = message.indexOf(spelling);
				at !== -1;
				at = message.indexOf(spelling, at + 1)
			) {
				marks.fill(1, at, at + spelling.length);
			}
		}
	}
	let output = '';
	for (let index = 0; index < message.length; index++) {
		if (!marks[index]) output += message[index];
		else if (index === 0 || !marks[index - 1]) output += REDACTED;
	}
	return output;
}
