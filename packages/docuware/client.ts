import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

export function cloudUrl(value: string | undefined, endpoint = false): string {
	if (!value)
		throw new Error('Set the DocuWare Cloud origin for this account.');
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw new Error('Invalid DocuWare Cloud URL');
	}
	const host = /^[a-z0-9-]+\.docuware\.cloud$/i.test(url.hostname);
	if (
		url.protocol !== 'https:' ||
		!host ||
		url.username ||
		url.password ||
		url.search ||
		url.hash ||
		url.port ||
		(!endpoint && url.pathname !== '/')
	)
		throw new Error(
			'Use a DocuWare Cloud HTTPS URL with no credentials, query, or fragment.',
		);
	return endpoint ? url.href : url.origin;
}

const MAX_RATE_LIMIT_WAIT_MS = 60_000;
export const MAX_RESPONSE_BYTES = 25 * 1024 * 1024;
const MAX_ERROR_TEXT = 16 * 1024;
const REDACTED = '[REDACTED]';
const SECRET_FIELD =
	/^(?:authorization|(?:x[-_])?api[-_]?key|access[-_]?token|refresh[-_]?token|x[-_]?auth[-_]?token|password|secret|credentials?|signature|api[-_]?secret|secret[-_]?key|access[-_]?key|private[-_]?key|token|pin|webhook[-_]?url|otp|recovery[-_]?code|passwords)$/i;
const EMAIL_LOCAL = /[A-Za-z0-9._%+-]/;
const EMAIL_DOMAIN = /^[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/;
const PHONE = /(?<![\w-])(?:\+?\d[ .()-]?){9,15}\d(?![\w-])/g;
const CONTACT_FIELD =
	/^(?:contact[-_]emails|contact[-_]phones|(?:primary[-_]?)?email(?:[-_]?address)?|(?:primary[-_]?)?phone|fax)$/i;

/** Look for email candidates only around @ and cap each side to its RFC length. */
function* emailSpans(text: string): Iterable<[number, number]> {
	let end = 0;
	for (let at = text.indexOf('@'); at >= 0; at = text.indexOf('@', at + 1)) {
		let start = at;
		while (
			start > end &&
			at - start < 64 &&
			EMAIL_LOCAL.test(text.charAt(start - 1))
		)
			start--;
		const domain =
			start < at ? EMAIL_DOMAIN.exec(text.slice(at + 1, at + 256)) : null;
		if (!domain) continue;
		end = at + 1 + domain[0].length;
		yield [start, end - start];
	}
}

function redactContacts(text: string): string {
	let result = '';
	let previous = 0;
	for (const [start, length] of emailSpans(text)) {
		result += text.slice(previous, start) + REDACTED;
		previous = start + length;
	}
	return (result + text.slice(previous)).replace(PHONE, REDACTED);
}
const SIGNED_PARAM =
	/([?&](?:token|key|api_key|access_key|signature|x-amz-[\w-]+)=)[^&#\s"'<>]+/gi;
const SIGNED_RESULT_PARAM =
	/([?&](?:token|api_key|access_key|signature|x-amz-[\w-]+)=)[^&#\s"'<>]+/gi;
const SUPPORT =
	/(?<![\w.@-])(?:support@docuware\.com|(?:[\w-]+\.)*docuware\.com)(?![\w.-])/gi;
const CONTROL_VALUES = new Set(['type', 'sort', 'include']);

export function canUseDefaults(ctx: { tenantId?: string }) {
	if ((ctx.tenantId ?? 'default') !== 'default') return false;
	if ('hasExplicitAccount' in ctx) return ctx.hasExplicitAccount === false;
	// Older SDKs cannot distinguish an explicit account from an unscoped
	// database call. Only standalone clients can safely use defaults there.
	return !('keys' in ctx && ctx.keys) && !('database' in ctx && ctx.database);
}

export async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

type Query = Record<string, string | number | boolean | undefined>;
type Request = {
	path: string;
	errorPath?: string;
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	query?: Query;
	// Each operation builds a different validated JSON request body.
	body?: Record<string, unknown>;
	file?: boolean;
};
type Connection = { key: string; origin: string };
type Echo = { value: string; secret: boolean };

// Nested request values can be heterogeneous arrays, objects or scalars.
function echoValues(
	value: unknown,
	result: Echo[],
	field = '',
	secret = false,
): void {
	if (
		typeof value === 'number' &&
		(secret || /(?:^|[\[_-])id\]?$/.test(field))
	) {
		result.push({ value: String(value), secret });
		return;
	}
	if (typeof value === 'string') {
		if (
			secret
				? value.length > 0
				: !CONTROL_VALUES.has(field) &&
					!/integration_type|\[(?:archived|important)\]/.test(field) &&
					value.length >= 3 &&
					/[\p{L}\p{N}]/u.test(value)
		) {
			result.push({ value, secret });
		}
	} else if (Array.isArray(value)) {
		for (const entry of value) echoValues(entry, result, field, secret);
	} else if (value && typeof value === 'object') {
		for (const [name, entry] of Object.entries(value)) {
			echoValues(
				entry,
				result,
				name,
				secret || SECRET_FIELD.test(name) || CONTACT_FIELD.test(name),
			);
		}
	}
}

export function scrubErrorText(text: string, values: readonly Echo[]): string {
	if (text.length > MAX_ERROR_TEXT) return REDACTED;
	const marks = new Uint8Array(text.length);
	function mark(index: number, length: number, value: number) {
		marks.fill(value, index, index + length);
	}
	for (const [start, length] of emailSpans(text)) mark(start, length, 1);
	for (const match of text.matchAll(PHONE))
		mark(match.index, match[0].length, 1);
	for (const match of text.matchAll(SUPPORT))
		mark(match.index, match[0].length, 0);
	for (const { value, secret } of values) {
		if (secret || !value || !/[\p{L}\p{N}]/u.test(value)) continue;
		for (
			let index = text.indexOf(value);
			index >= 0;
			index = text.indexOf(value, index + value.length)
		) {
			if (
				value.length < 6 &&
				(/[\w-]/.test(text[index - 1] ?? '') ||
					/[\w-]/.test(text[index + value.length] ?? ''))
			)
				continue;
			mark(index, value.length, 1);
		}
	}

	for (const { value, secret } of values) {
		if (!secret || !value) continue;
		for (
			let index = text.indexOf(value);
			index >= 0;
			index = text.indexOf(value, index + value.length)
		)
			mark(index, value.length, 1);
	}
	let safe = '';
	for (let index = 0; index < text.length; index++) {
		if (marks[index] === 0) safe += text[index];
		else if (index === 0 || marks[index - 1] === 0) safe += REDACTED;
	}
	return safe.replace(SIGNED_PARAM, `$1${REDACTED}`);
}

// Traverse arbitrary provider JSON before schema validation. Redaction can remove
// fields or replace values, so the output cannot claim the input type.
export function scrubOutput(
	value: unknown,
	keys: readonly string[],
	unverified = false,
	depth = 0,
): unknown {
	if (typeof value === 'string') {
		let clean = value;
		for (const key of keys) {
			if (key && (value === key || key.length >= 6))
				clean = clean.replaceAll(key, REDACTED);
		}
		clean = clean.replace(
			unverified ? SIGNED_PARAM : SIGNED_RESULT_PARAM,
			`$1${REDACTED}`,
		);
		return unverified
			? clean.length > MAX_ERROR_TEXT
				? REDACTED
				: redactContacts(clean)
			: clean;
	}
	if (depth > 48) return REDACTED;
	if (Array.isArray(value))
		return value.map((entry) =>
			scrubOutput(entry, keys, unverified, depth + 1),
		);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) =>
					!SECRET_FIELD.test(name) && !(unverified && CONTACT_FIELD.test(name)),
			)
			.map(([name, entry]) => [
				name,
				scrubOutput(entry, keys, unverified, depth + 1),
			]),
	);
}

export async function responseBytes(response: Response): Promise<Uint8Array> {
	if (!response.body) return new Uint8Array();
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const { value, done } = await reader.read();
			if (done) return Buffer.concat(parts, size);
			size += value.byteLength;
			if (size > MAX_RESPONSE_BYTES) {
				await reader.cancel().catch(() => undefined);
				throw new Error('DocuWare response exceeds the 25 MiB limit');
			}
			parts.push(value);
		}
	} finally {
		reader.releaseLock();
	}
}

// Only the object shape is known. Each error property is checked at the point of use.
function errorFields(value: unknown): Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

// Error bodies can decode to any JSON value, including scalars.
function parseJson(text: string): unknown {
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}

function retryAfter(response: Response): number | undefined {
	const value = response.headers.get('Retry-After');
	if (!value) return undefined;
	const seconds = Number(value);
	const ms = Number.isFinite(seconds)
		? seconds * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

export async function send(
	connection: Connection,
	args: Request,
): Promise<Response> {
	const { key, origin } = connection;
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('docuware', 'oauth_2');
	const url = new URL(args.path, origin);
	for (const [name, value] of Object.entries(args.query ?? {})) {
		if (value !== undefined) url.searchParams.set(name, String(value));
	}
	const headers = new Headers({
		Accept: args.file ? 'application/octet-stream' : 'application/json',
		Authorization: `Bearer ${key}`,
	});
	const body = args.body === undefined ? undefined : JSON.stringify(args.body);
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	const echoes: Echo[] = [{ value: key, secret: true }];
	echoValues(args.body, echoes);
	echoValues(args.query, echoes);
	const lastSegment = args.path.split('/').at(-1);
	if (args.errorPath && lastSegment)
		echoes.push({ value: lastSegment, secret: false });
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url.toString(), {
				method: args.method,
				headers,
				body,
				signal: AbortSignal.timeout(args.file ? 120_000 : 30_000),
				redirect: 'error',
				credentials: 'omit',
			});
		} catch {
			throw new Error('Could not reach DocuWare or the request timed out');
		}
		if (response.ok) return response;
		const wait = retryAfter(response);
		const delay = wait ?? 1000 * 2 ** attempt;
		if (
			response.status === 429 &&
			attempt < 3 &&
			waited + delay <= MAX_RATE_LIMIT_WAIT_MS
		) {
			await response.body?.cancel().catch(() => undefined);
			waited += delay;
			await new Promise((resolve) => setTimeout(resolve, delay));
			continue;
		}
		// A non-JSON error response may also leave the envelope absent.
		let parsed: unknown;
		try {
			parsed = parseJson(
				Buffer.from(await responseBytes(response)).toString('utf8'),
			);
		} catch {
			parsed = undefined;
		}
		const envelope = errorFields(parsed);
		const entries = Array.isArray(envelope.errors)
			? envelope.errors.slice(0, 5).map(errorFields)
			: [envelope];
		const reason = entries
			.map(({ title, detail, code, message, Message, ErrorCode }) =>
				[title, detail, message, Message, code, ErrorCode]
					.filter((value): value is string => typeof value === 'string')
					.join(' '),
			)
			.filter(Boolean)
			.join(' | ');
		const safe = scrubErrorText(reason || response.statusText, echoes);
		const path = args.errorPath ?? args.path;
		throw new ApiError(
			{ url: path, method: args.method },
			{
				url: path,
				status: response.status,
				statusText: safe,
				body: { error: safe },
				ok: false,
			},
			`DocuWare ${args.method} ${path} failed (${response.status})${safe ? `: ${safe}` : ''}`,
			{ retryAfter: wait },
		);
	}
}
