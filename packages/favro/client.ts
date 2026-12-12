import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

const ORIGIN = 'https://favro.com';

const MAX_RATE_LIMIT_WAIT_MS = 60_000;
const MAX_RESPONSE_BYTES = 25 * 1024 * 1024;
const MAX_ERROR_TEXT = 16 * 1024;
const REDACTED = '[REDACTED]';
const SECRET_FIELD =
	/^(?:authorization|(?:x[-_])?api[-_]?key|access[-_]?token|refresh[-_]?token|x[-_]?auth[-_]?token|password|secret|credentials?|signature|api[-_]?secret|secret[-_]?key|access[-_]?key|private[-_]?key|token|pin|webhook[-_]?url|otp|recovery[-_]?code|passwords)$/i;
const EMAIL_LOCAL = /[A-Za-z0-9._%+-]/;
const EMAIL_DOMAIN = /^[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/;
const PHONE =
	/(?<![\w-])(?:\+?\d[ .()-]?){9,15}\d(?![\w-])|(?<!\w)(?:\+\d{1,3}[ .-]?)?\(\d{2,5}\)[ .-]?\d{2,5}[ .-]\d{3,5}(?!\w)/g;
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
	/(?<![\w.@-])(?:support@favro\.com|(?:[\w-]+\.)*favro\.com)(?![\w.-])/gi;
const CONTROL_VALUES = new Set(['type', 'sort', 'include']);

export function canUseDefaults(ctx: { tenantId?: string }) {
	if ((ctx.tenantId ?? 'default') !== 'default') return false;
	if ('hasExplicitAccount' in ctx) return ctx.hasExplicitAccount === false;
	// Older SDKs cannot tell an unscoped database call from an explicit
	// selection by row ID. Only standalone clients can use defaults there.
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
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	query?: Query;
	body?: Record<string, unknown>;
	organization?: boolean;
	paginated?: boolean;
	backend?: string;
};
type Connection = { key: string; email: string; organizationId?: string };
type Echo = { value: string; secret: boolean };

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
				throw new Error('Favro response exceeds the 25 MiB limit');
			}
			parts.push(value);
		}
	} finally {
		reader.releaseLock();
	}
}

function errorFields(value: unknown): Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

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
	const { key, email, organizationId } = connection;
	if (!key || !email || /[^!-~]/.test(key) || /[^!-~]|:/.test(email))
		throw new AuthMissingError('favro', 'api_key');
	const url = new URL(args.path, ORIGIN);
	const authorization = Buffer.from(`${email}:${key}`).toString('base64');
	for (const [name, value] of Object.entries(args.query ?? {})) {
		if (value !== undefined) url.searchParams.set(name, String(value));
	}
	const headers = new Headers({
		Accept: 'application/json',
		Authorization: `Basic ${authorization}`,
	});
	if (
		args.organization &&
		(!organizationId || !/^[A-Za-z0-9_-]+$/.test(organizationId))
	)
		throw new Error('Configure a Favro organization ID for this account.');
	if (
		args.organization &&
		args.path.startsWith('/api/v1/organizations/') &&
		args.path.split('/').at(-1) !== organizationId
	)
		throw new Error(
			'The requested organization ID must match the connected Favro organization.',
		);
	if (organizationId && args.organization)
		headers.set('organizationId', organizationId);
	if (args.backend) headers.set('X-Favro-Backend-Identifier', args.backend);
	const body = args.body === undefined ? undefined : JSON.stringify(args.body);
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	const echoes: Echo[] = [
		key,
		email,
		authorization,
		organizationId ?? '',
		args.backend ?? '',
	].map((value) => ({ value, secret: true }));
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
				signal: AbortSignal.timeout(30_000),
				redirect: 'error',
				credentials: 'omit',
			});
		} catch {
			throw new Error('Could not reach Favro or the request timed out');
		}
		if (response.ok) return response;
		const wait = retryAfter(response);
		const delay = wait ?? 1000 * 2 ** attempt;
		if (
			response.status === 429 &&
			args.method === 'GET' &&
			attempt < 3 &&
			waited + delay <= MAX_RATE_LIMIT_WAIT_MS
		) {
			await response.body?.cancel().catch(() => undefined);
			waited += delay;
			await new Promise((resolve) => setTimeout(resolve, delay));
			continue;
		}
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
			.map(
				({ title, detail, code, message, Message, ErrorCode, error, errors }) =>
					[title, detail, message, Message, code, ErrorCode, error, errors]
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
			`Favro ${args.method} ${path} failed (${response.status})${safe ? `: ${safe}` : ''}`,
			{ retryAfter: wait },
		);
	}
}
