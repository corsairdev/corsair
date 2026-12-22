import { detrackDefinitions } from './endpoints/manifest';

const REDACTED = '[REDACTED]';
const HAS_TEXT = /[\p{L}\p{N}]/u;
const CREDENTIAL =
	/^(?:authorization|cookie|setcookie|clientsecret|secret|password|pin|signature|(?:access|refresh|auth|bearer)?token|(?:api|access|private|encryption|signing)key)$/i;
const FINANCIAL_ID =
	/^(?:(?:employee|employer|federal|national|bank|primary|secondary)*)(?:ssn|socialsecurity(?:number)?|(?:federal)?(?:employer)?identificationnumber|(?:bank)?(?:account|routing|routingtransit)(?:number|no)|aba(?:number)?|iban|(?:ein|tin|taxid)(?:number)?|passport(?:id|number)?|nationalid(?:number)?|driverslicense(?:number)?|accountnumberunmasked|corporatecardmember)$/i;
const CONTACT_VALUE =
	/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b|(?<![\d-])(?:\+1[ .-]?)?(?:\(\d{3}\)[ .-]?|\d{3}[ .-]?)\d{3}[ .-]?\d{4}(?![\d-])|\b\d{3}-\d{2}-\d{4}\b/gi;
const SIGNED_LINK =
	/https?:\/\/[^\s"'<>]+[?&](?:x-amz-[\w-]+|sig(?:nature)?|(?:access_)?token|access_key|secret|password|key)=\S+/gi;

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

const PRIVATE_FIELD =
	/^(?:photoSignature|signatureImage|signatureData|passportNumber|nationalIdentificationNumber|paymentToken|verificationCode|downloadUrl|attachmentUrl|trackingLink|contactlessSignatureLink|bookingLink|webhookUrl|(?:pickUp)?(?:recipientSenderDevice)?signature(?:File)?Url|(?:pickUp)?photo\d+(?:File)?Url|fileUrl)$/i;

export function maskOutput(value: unknown, token: string): unknown {
	if (typeof value === 'number' && token === String(value)) return REDACTED;
	if (Array.isArray(value))
		return value
			.map((item) => maskOutput(item, token))
			.filter((item) => item !== undefined);
	if (typeof value === 'string') {
		const clean = token ? value.replaceAll(token, REDACTED) : value;
		return clean.replace(SIGNED_LINK, REDACTED);
	}
	if (value === null || typeof value !== 'object') return value;
	const object = asRecord(value);
	if (
		typeof object.name === 'string' &&
		(isCredentialField(object.name) ||
			PRIVATE_FIELD.test(normalized(object.name))) &&
		Object.hasOwn(object, 'value')
	)
		return undefined;
	return Object.fromEntries(
		Object.entries(object)
			.filter(
				([key]) =>
					(!isCredentialField(key) ||
						normalized(key).toLowerCase() === 'accountnumber') &&
					!PRIVATE_FIELD.test(normalized(key)) &&
					!(token && key.includes(token)),
			)
			.map(([key, child]) => [key, maskOutput(child, token)]),
	);
}

export type Echo = { text: string; exact: boolean };
const STRUCTURAL_SUFFIX =
	/^(?:dettypes|codeResource|category)$|(?:Code|reason|status|gender|relationship|filingStatus|ratePer)$/i;
const PERSON_NAME =
	/^(?:(?:first|last|middle|preferred|priorlast|recipient|sender)name|delivertocollectfrom)$/i;

export function collectEcho(
	value: unknown,
	schema: Record<string, unknown>,
	name: string,
	echoes: Echo[],
	secret = isCredentialField(name),
) {
	const coordinate =
		/^(?:(?:address|depot|pickup|delivery)?(?:lat|lng|latitude|longitude))$/i.test(
			normalized(name),
		);
	if (typeof schema.$ref === 'string') {
		schema = asRecord(detrackDefinitions[schema.$ref]);
	}
	if (Array.isArray(value)) {
		for (const item of value)
			collectEcho(item, asRecord(schema.items), name, echoes, secret);
	} else if (value !== null && typeof value === 'object') {
		for (const [field, item] of Object.entries(value)) {
			collectEcho(
				item,
				asRecord(asRecord(schema.properties)[field]),
				field,
				echoes,
				secret ||
					isCredentialField(field) ||
					(field === 'value' &&
						typeof asRecord(value).name === 'string' &&
						isCredentialField(String(asRecord(value).name))),
			);
		}
	} else if (
		typeof value === 'string' ||
		(typeof value === 'number' && (secret || coordinate || /id$/i.test(name)))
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
			coordinate ||
			text.length >= 3 ||
			PERSON_NAME.test(normalized(name)) ||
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

const VENDOR = /(?<![\w.@-])(?:[a-z0-9-]+\.)?app\.detrack\.com(?![\w.-])/gi;

function escapeRegex(text: string) {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function scrubText(message: string, echoes: readonly Echo[]) {
	if (message.length > 16_384) return REDACTED;
	const protectedSpans = Array.from(
		message.matchAll(VENDOR),
		(match) => [match.index, match.index + match[0].length] as const,
	);
	const marks = new Uint8Array(message.length);
	for (const match of message.matchAll(CONTACT_VALUE))
		marks.fill(1, match.index, match.index + match[0].length);
	for (const [start, end] of protectedSpans) marks.fill(0, start, end);
	for (const match of message.matchAll(SIGNED_LINK))
		marks.fill(1, match.index, match.index + match[0].length);
	// Apply explicit echoes after the vendor exemption for contact matches.
	for (const { text, exact } of echoes) {
		if (!text || (exact && !HAS_TEXT.test(text))) continue;
		const spellings = new Set([
			text,
			encodeURIComponent(text.replace(/\p{Surrogate}/gu, '\uFFFD')),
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
	let output = '';
	for (let index = 0; index < message.length; index++) {
		if (!marks[index]) output += message[index];
		else if (index === 0 || !marks[index - 1]) output += REDACTED;
	}
	return output;
}
