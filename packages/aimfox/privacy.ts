import { STATUS_CODES } from 'node:http';
import type { AimfoxRequest } from './client';
import { aimfoxDefinitions, aimfoxOperations } from './endpoints/manifest';

export function objectOf(value: unknown): Record<string, unknown> | undefined {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

const REDACTED = '[REDACTED]';
const HAS_TEXT = /[\p{L}\p{N}]/u;
const EMAIL = /[\w.+%-]{1,64}@[\w.-]{1,253}\.[a-z]{2,}/gi;
const PHONE =
	/\+\d[\d ().-]{5,18}\d|(?<![\w])\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?![\w])/g;
const VENDOR =
	/(?<![\w.@-])(?:team@aimfox\.com|(?:www\.|api\.|docs\.)?aimfox\.com)(?![\w-]|\.[\w-])/gi;
const SECRET_FIELD =
	/^(?:password|passcode|secret|token|x[-_]aimfox[-_]webhook[-_]secret|default[-_]?session[-_]?id|session[-_]?id|api[-_]?key|access[-_]?token|refresh[-_]?token|client[-_]?secret|authorization|x[-_]api[-_]key|webhook[-_]?url|download[-_]?url|signature|headers)$/i;
const SECRET_LINK =
	/https?:\/\/[^\s"'<>]*(?:hooks\.slack\.com\/services\/|[?&](?:x-goog-signature|x-amz-signature|token|access_key|signature)=)[^\s"'<>]*/gi;

function schemaVariants(value: unknown, depth = 0): Record<string, unknown>[] {
	const schema = objectOf(value);
	if (!schema || depth > 16) return [];
	const ref =
		typeof schema.$ref === 'string'
			? aimfoxDefinitions[schema.$ref]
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

function sentValues(id: string, request: AimfoxRequest) {
	const requestSchema = aimfoxOperations.find(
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
		request.pathParameters,
		request.query,
		request.headers,
		request.body,
	]) {
		visit(fieldsSent, { properties: fields }, false, 0);
	}
	const link = request.query.url;
	if (typeof link === 'string' && id === 'accounts.downloadFile') {
		try {
			const url = new URL(link);
			for (const field of ['t', 'm', 'token', 'signature']) {
				const value = url.searchParams.get(field);
				if (value) secrets.add(value);
			}
		} catch {
			// The request validator handles malformed URLs before transport.
		}
	}
	return { values, secrets };
}

function spellings(value: string): string[] {
	const encoded = new URLSearchParams({ v: value }).toString().slice(2);
	return [...new Set([value, encoded, encoded.replaceAll('+', '%20')])];
}

function diagnosticScrubber(key: string, id: string, request: AimfoxRequest) {
	const { values, secrets } = sentValues(id, request);
	if (key) secrets.add(key);
	const data = [...values].flatMap(spellings);
	const credentials = [...secrets].flatMap(spellings);
	return (text: string) => {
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
				for (
					let at = text.indexOf(value);
					at !== -1;
					at = text.indexOf(value, at + 1)
				) {
					if (
						shortBoundary &&
						value.length < 6 &&
						(/[\w]/.test(text[at - 1] ?? '') ||
							/[\w]/.test(text[at + value.length] ?? ''))
					)
						continue;
					marks.fill(state, at, at + value.length);
				}
			}
		};
		markValues(data, 1, true);
		markPattern(EMAIL, 1);
		markPattern(PHONE, 1);
		markPattern(VENDOR, 0);
		markPattern(SECRET_LINK, 1);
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
	request: AimfoxRequest,
	status?: number,
) {
	const error = objectOf(body);
	const scrub = diagnosticScrubber(key, id, request);
	const text = (value: unknown) =>
		typeof value === 'string' &&
		value.length <= 16_384 &&
		value.trim() &&
		!value.trimStart().startsWith('<')
			? scrub(value).slice(0, 1000)
			: undefined;
	const inner = objectOf(error?.error);
	const code = text(inner?.type) ?? text(inner?.code) ?? text(error?.error);
	const detail = Array.isArray(error?.details)
		? error.details.slice(0, 5).flatMap((entry) => {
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
				return [{ code: text(issue?.code), path: scrub(path), message }];
			})
		: [];
	const summary =
		text(inner?.message) ??
		text(error?.message) ??
		text(body) ??
		(status ? STATUS_CODES[status] : undefined) ??
		'Request failed';
	const hint = text(error?.hint);
	const reason = text(error?.reason);
	return {
		message: [
			summary,
			code && `(${code})`,
			...detail.map((item) => `${item.path}: ${item.message}`),
			hint,
			reason,
		]
			.filter(Boolean)
			.join(' '),
		fields: { error: code, details: detail, hint, reason },
	};
}

/** Remove secret fields and signed links before normal parsing or write fallback. */
export function safeOutput(
	value: unknown,
	key: string,
	otherSecret?: string,
	depth = 0,
): unknown {
	if (depth > 64) return REDACTED;
	if (
		typeof value === 'number' &&
		[key, otherSecret].some(
			(secret) => secret && String(value).includes(secret),
		)
	)
		return REDACTED;
	if (typeof value === 'string') {
		let result = value.replace(SECRET_LINK, REDACTED);
		result = result.replace(
			/https:\/\/(?:[\w-]+\.)*(?:linkedin\.com|licdn\.com)\/[^\s"'<>&]+(?:[?&]t=[^\s"'<>]+|&[^\s"'<>]*[?&]t=[^\s"'<>]+)/gi,
			REDACTED,
		);
		if (key) result = result.replaceAll(key, REDACTED);
		if (otherSecret) result = result.replaceAll(otherSecret, REDACTED);
		return result;
	}
	if (Array.isArray(value))
		return value.map((entry) => safeOutput(entry, key, otherSecret, depth + 1));
	const object = objectOf(value);
	if (!object) return value;
	return Object.fromEntries(
		Object.entries(object)
			.filter(
				([field]) =>
					!SECRET_FIELD.test(field) &&
					(!key || !field.includes(key)) &&
					(!otherSecret || !field.includes(otherSecret)),
			)
			.map(([field, entry]) => [
				field,
				safeOutput(entry, key, otherSecret, depth + 1),
			]),
	);
}
