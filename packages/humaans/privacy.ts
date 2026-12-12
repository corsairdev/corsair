import { STATUS_CODES } from 'node:http';
import type { HumaansRequest } from './client';
import { humaansDefinitions, humaansOperations } from './endpoints/manifest';

export function objectOf(value: unknown): Record<string, unknown> | undefined {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

const MIN_CLIPPED_ECHO_LENGTH = 16;
const REDACTED = '[REDACTED]';
const HAS_TEXT = /[\p{L}\p{N}]/u;
const EMAIL = /[\w.+%-]{1,64}@[\w.-]{1,253}\.[a-z]{2,}/gi;
const PHONE =
	/\+\d[\d ().-]{5,18}\d|(?<![\w])\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?![\w])/g;
const VENDOR =
	/(?<![\w.@-])(?:support@humaans\.io|(?:app\.|docs\.|www\.)?humaans\.io)(?![\w-]|\.[\w-])/gi;
const SECRET_FIELD =
	/^(?:password|passcode|secret|token|api[-_]?key|access[-_]?token|refresh[-_]?token|client[-_]?secret|authorization|x[-_]api[-_]key|webhook[-_]?url|signature|calendar[-_]?feed[-_]?token|tax[-_]?code|iban|bic|swift[-_]?code|sort[-_]?code|national[-_]?id|prod[-_]?endpoint[-_]?signature|test[-_]?endpoint[-_]?signature|private[-_]?key|ssn|social[-_]?security[-_]?number|tax[-_]?id|ein|account[-_]?number|routing[-_]?number|bank[-_]?account[-_]?number|passport[-_]?number|national[-_]?id|driver[-_]?license[-_]?number)$/i;
const SECRET_LINK = /https?:\/\/[^\s"'<>]+/gi;

function schemaVariants(value: unknown, depth = 0): Record<string, unknown>[] {
	const schema = objectOf(value);
	if (!schema || depth > 16) return [];
	const ref =
		typeof schema.$ref === 'string'
			? humaansDefinitions[schema.$ref]
			: undefined;
	return [
		schema,
		...schemaVariants(ref, depth + 1),
		...[schema.allOf, schema.anyOf, schema.oneOf].flatMap((members) =>
			Array.isArray(members)
				? members.flatMap((entry) => schemaVariants(entry, depth + 1))
				: [],
		),
	];
}

function sentValues(id: string, request: HumaansRequest) {
	const requestSchema = humaansOperations.find(
		(operation) => operation.id === id,
	)?.input;
	const fields = Object.fromEntries(
		Object.entries(objectOf(requestSchema?.properties) ?? {}).map(
			([field, schema]) => [
				objectOf(schema)?.['x-corsair-header'] ?? field,
				schema,
			],
		),
	);
	const values = new Set<string>();
	const secrets = new Set<string>();
	function visit(
		value: unknown,
		schema: unknown,
		credential: boolean,
		depth: number,
	) {
		if (depth > 24) return;
		if (typeof value === 'number' && credential) {
			secrets.add(String(value));
			return;
		}
		const variants = schemaVariants(schema);
		if (typeof value === 'string') {
			if (!value) return;
			if (credential) secrets.add(value);
			else if (
				value.length >= 3 &&
				HAS_TEXT.test(value) &&
				!variants.some(
					(item) =>
						item.const === value ||
						(Array.isArray(item.enum) && item.enum.includes(value)),
				)
			) {
				values.add(value);
			}
			return;
		}
		if (Array.isArray(value)) {
			const items = {
				anyOf: variants.flatMap((item) => (item.items ? [item.items] : [])),
			};
			for (const item of value) visit(item, items, credential, depth + 1);
			return;
		}
		for (const [key, child] of Object.entries(objectOf(value) ?? {})) {
			const matching = variants.flatMap((item) => {
				const field = objectOf(item.properties)?.[key];
				return field ? [field] : [];
			});
			visit(
				child,
				{ anyOf: matching },
				credential || SECRET_FIELD.test(key),
				depth + 1,
			);
		}
	}
	for (const fieldsSent of [
		request.body,
		request.query,
		request.pathParameters,
	]) {
		visit(fieldsSent, { properties: fields }, false, 0);
	}
	return { values, secrets };
}

function spellings(value: string): string[] {
	const encoded = new URLSearchParams({ v: value }).toString().slice(2);
	return [...new Set([value, encoded, encoded.replaceAll('+', '%20')])];
}

function diagnosticScrubber(key: string, id: string, request: HumaansRequest) {
	const { values, secrets } = sentValues(id, request);
	if (key) secrets.add(key);
	const data = [...values].flatMap(spellings);
	const credentials = [...secrets].flatMap(spellings);
	return (text: string) => {
		const truncated = text.length > 16_384;
		text = text.slice(0, 16_384);
		const marks = new Uint8Array(text.length);
		const markPattern = (pattern: RegExp, state: number) => {
			for (const match of text.matchAll(pattern))
				marks.fill(state, match.index, match.index + match[0].length);
		};
		const markValues = (
			values: string[],
			state: number,
			shortBoundary: boolean,
		) => {
			for (const value of values) {
				if (!value) continue;
				const needle = value.slice(0, text.length);
				const fallback = new Uint16Array(needle.length);
				for (let i = 1, matched = 0; i < needle.length; i++) {
					while (matched && needle[i] !== needle[matched])
						matched = fallback[matched - 1] ?? 0;
					if (needle[i] === needle[matched]) matched++;
					fallback[i] = matched;
				}

				let markedUntil = 0;
				let matched = 0;
				const mark = (start: number, end: number) => {
					const touchesWord =
						/[\w]/.test(text[start - 1] ?? '') || /[\w]/.test(text[end] ?? '');
					if (shortBoundary && value.length < 6 && touchesWord) return;
					marks.fill(state, Math.max(start, markedUntil), end);
					markedUntil = Math.max(markedUntil, end);
				};
				for (let i = 0; i < text.length; i++) {
					while (matched && text[i] !== needle[matched])
						matched = fallback[matched - 1] ?? 0;
					if (text[i] === needle[matched]) matched++;
					if (matched === value.length) {
						mark(i - matched + 1, i + 1);
						matched = fallback[matched - 1] ?? 0;
					}
				}
				// The provider or the local diagnostic limit can clip an echo.
				if (matched >= MIN_CLIPPED_ECHO_LENGTH || (truncated && matched > 0))
					mark(text.length - matched, text.length);
			}
		};
		markValues(data, 1, true);
		if (text.includes('@')) markPattern(EMAIL, 1);
		if (/\d/.test(text)) markPattern(PHONE, 1);
		markPattern(VENDOR, 0);
		for (const match of text.matchAll(SECRET_LINK)) {
			if (secretLink(match[0]))
				marks.fill(1, match.index, match.index + match[0].length);
		}
		markValues(credentials, 1, false);
		let result = '';
		for (let i = 0; i < text.length; i++) {
			if (!marks[i]) result += text[i];
			else if (!marks[i - 1]) result += REDACTED;
		}
		return result;
	};
}

export function vendorError(
	body: unknown,
	key: string,
	id: string,
	request: HumaansRequest,
	status?: number,
) {
	const error = objectOf(body);
	const scrub = diagnosticScrubber(key, id, request);
	const text = (value: unknown) =>
		typeof value === 'string' &&
		value.trim() &&
		!value.trimStart().startsWith('<')
			? scrub(value).slice(0, 1000)
			: undefined;
	const code =
		text(error?.name) ??
		text(error?.error_code) ??
		text(error?.code) ??
		(text(error?.message) ? text(error?.error) : undefined);
	const issueItems = error?.issues ?? error?.details;
	const issues = Array.isArray(issueItems)
		? issueItems.slice(0, 5).flatMap((entry) => {
				const issue = objectOf(entry);
				const message = text(issue?.message);
				if (!message) return [];
				const path = Array.isArray(issue?.path)
					? issue.path
							.filter(
								(value) =>
									typeof value === 'string' || typeof value === 'number',
							)
							.join('.')
					: '';
				return [
					{
						code: text(issue?.code),
						path: scrub(path),
						message,
						field: text(issue?.name),
					},
				];
			})
		: [];
	const fieldErrors = Object.entries(objectOf(error?.errors) ?? {})
		.slice(0, 5)
		.flatMap(([field, value]) => {
			const message = text(Array.isArray(value) ? value[0] : value);
			return message ? [{ path: scrub(field), message }] : [];
		});
	const detail = [...issues, ...fieldErrors];
	const summary =
		text(error?.message) ??
		text(error?.error_description) ??
		text(error?.error) ??
		text(error?.detail) ??
		text(error?.title) ??
		text(body) ??
		(status ? STATUS_CODES[status] : undefined) ??
		'Request failed';
	const hint = text(error?.hint);
	const reason = text(error?.reason);
	return {
		message: [
			summary,
			code && `(${code})`,
			...detail.map(
				(item) =>
					`${item.path || ('field' in item ? item.field : '') || 'input'}: ${item.message}`,
			),
			hint,
			reason,
		]
			.filter(Boolean)
			.join(' '),
		fields: { error_code: code, details: detail, hint, reason },
	};
}

function secretLink(url: string) {
	return (
		/\/file\//i.test(url) ||
		/[?&](?:apikey|api_key|token|access_token|signature|x-amz-signature|x-goog-signature)=/i.test(
			url,
		)
	);
}

export function safeOutput(
	value: unknown,
	apiKey?: string,
	depth = 0,
): unknown {
	if (depth > 64) return REDACTED;
	if (typeof value === 'string') {
		if (/^\/data-exports\//.test(value)) return REDACTED;
		return (apiKey ? value.replaceAll(apiKey, REDACTED) : value).replace(
			SECRET_LINK,
			(url) => (secretLink(url) ? REDACTED : url),
		);
	}
	if (Array.isArray(value))
		return value.map((entry) => safeOutput(entry, apiKey, depth + 1));
	const object = objectOf(value);
	if (!object) return value;
	return Object.fromEntries(
		Object.entries(object)
			.filter(([field]) => !SECRET_FIELD.test(field))
			.map(([field, entry]) => [field, safeOutput(entry, apiKey, depth + 1)]),
	);
}

export function safeWebhookPayload(value: unknown): unknown {
	const payload = safeOutput(value);
	const scrub = (data: unknown): unknown => {
		if (typeof data === 'string') {
			const clean = data.includes('@') ? data.replace(EMAIL, REDACTED) : data;
			return clean.replace(PHONE, REDACTED);
		}
		if (Array.isArray(data)) return data.map(scrub);
		const object = objectOf(data);
		if (!object) return data;
		return Object.fromEntries(
			Object.entries(object)
				.filter(
					([field]) =>
						!/^(?:contact)?(?:email|phoneNumber|personalEmail|personalPhoneNumber|address)$/i.test(
							field,
						),
				)
				.map(([field, entry]) => [field, scrub(entry)]),
		);
	};
	return scrub(payload);
}
