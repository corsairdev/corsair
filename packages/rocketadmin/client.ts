import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

export const DEFAULT_DASHBOARD = 'https://app.rocketadmin.com';
const MAX_RATE_LIMIT_WAIT_MS = 60_000;
const MAX_RESPONSE_BYTES = 25 * 1024 * 1024;
const MAX_ERROR_TEXT = 16 * 1024;
const REDACTED = '[REDACTED]';
const SECRET_FIELD =
	/^(?:authorization|(?:x[-_])?api[-_]?key|access[-_]?token|refresh[-_]?token|token|password|secret|credentials?|signature|signing[-_]?key|masterpwd|master[-_]?password|private[-_]?key|ssh[-_]?key|cert)$/i;
const PRIVATE_TEXT =
	/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|(?<![\w-])(?:\+?\d[ .()-]?){9,15}\d(?![\w-])/g;
const SIGNED_PARAM =
	/([?&](?:token|key|api_key|access_key|signature|x-amz-[\w-]+)=)[^&#\s"'<>]+/gi;
const SUPPORT =
	/(?<![\w.@-])(?:support@rocketadmin\.com|(?:[\w-]+\.)*rocketadmin\.com)(?![\w.-])/gi;
const CONTROL_VALUES = new Set(['order', 'ordering']);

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

type Query = Record<string, string | number | string[] | null | undefined>;
type Request = {
	path: string;
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	query?: Query;
	body?:
		| Record<string, unknown>
		| readonly Record<string, unknown>[]
		| FormData;
	masterPassword?: string;
	filename?: string;
	timeoutMs?: number;
};
type Connection = { key: string; baseUrl: string };
type Echo = { value: string; secret: boolean };

function echoValues(
	value: unknown,
	result: Echo[],
	field = '',
	secret = false,
): void {
	if (typeof value === 'number' && secret) {
		result.push({ value: String(value), secret: true });
		return;
	}
	if (typeof value === 'string') {
		if (
			secret
				? value.length > 0
				: !CONTROL_VALUES.has(field) &&
					value.length >= 3 &&
					/[\p{L}\p{N}]/u.test(value)
		) {
			result.push({ value, secret });
		}
	} else if (Array.isArray(value)) {
		for (const entry of value) echoValues(entry, result, field, secret);
	} else if (value && typeof value === 'object') {
		for (const [name, entry] of Object.entries(value)) {
			echoValues(entry, result, name, secret || SECRET_FIELD.test(name));
		}
	}
}

export function scrubErrorText(text: string, values: readonly Echo[]): string {
	if (text.length > MAX_ERROR_TEXT) return REDACTED;
	const marks = new Uint8Array(text.length);
	function mark(index: number, length: number, value: number) {
		marks.fill(value, index, index + length);
	}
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
	for (const match of text.matchAll(PRIVATE_TEXT))
		mark(match.index, match[0].length, 1);
	for (const match of text.matchAll(SUPPORT))
		mark(match.index, match[0].length, 0);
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
	secrets: readonly (string | undefined)[],
	unverified = false,
	depth = 0,
): unknown {
	if (typeof value === 'number' && secrets.includes(String(value)))
		return REDACTED;
	if (typeof value === 'string') {
		let clean = value;
		for (const secret of secrets) {
			if (secret && (secret.length >= 6 || clean === secret))
				clean = clean.replaceAll(secret, REDACTED);
		}
		clean = clean.replace(SIGNED_PARAM, `$1${REDACTED}`);
		if (!unverified) return clean;
		return clean.length > MAX_ERROR_TEXT
			? REDACTED
			: clean.replace(PRIVATE_TEXT, REDACTED);
	}
	if (depth > 48) return REDACTED;
	if (Array.isArray(value))
		return value.map((entry) =>
			scrubOutput(entry, secrets, unverified, depth + 1),
		);
	if (!value || typeof value !== 'object') return value;
	const thinkingBlock =
		'type' in value && value.type === 'thinking' && !unverified;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !SECRET_FIELD.test(name))
			.map(([name, entry]) => [
				name,
				scrubOutput(entry, secrets, unverified, depth + 1),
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
				throw new Error('Rocketadmin response exceeds the 25 MiB limit');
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
	const { key, baseUrl } = connection;
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('rocketadmin', 'api_key');
	const base = new URL(baseUrl);
	if (
		base.protocol !== 'https:' ||
		base.username ||
		base.password ||
		base.search ||
		base.hash
	) {
		throw new Error(
			'Rocketadmin requires an HTTPS dashboard URL without credentials, query, or fragment',
		);
	}
	const url = new URL(base.href.replace(/\/$/, '') + '/api' + args.path);
	for (const [name, value] of Object.entries(args.query ?? {})) {
		if (value == null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const headers = new Headers({
		Accept: 'application/json',
		'x-api-key': key,
	});
	if (args.masterPassword) headers.set('masterpwd', args.masterPassword);
	const form = args.body instanceof FormData;
	if (args.body && !form) headers.set('Content-Type', 'application/json');
	const body = form
		? (args.body as FormData)
		: args.body && JSON.stringify(args.body);
	let totalWait = 0;
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			method: args.method,
			headers,
			body,
			credentials: 'omit',
			redirect: 'error',
			signal: AbortSignal.timeout(args.timeoutMs ?? 60_000),
		}).catch(() => {
			throw new Error(
				'Rocketadmin API request failed before response headers were received',
			);
		});
		if (response.ok) return response;
		const retry = retryAfter(response);
		const wait = retry ?? 1000 * 2 ** attempt;
		if (
			attempt < 3 &&
			response.status === 429 &&
			totalWait + wait <= MAX_RATE_LIMIT_WAIT_MS
		) {
			totalWait += wait;
			await response.body?.cancel().catch(() => undefined);
			await new Promise((resolve) => setTimeout(resolve, wait));
			continue;
		}
		const echoed: Echo[] = [{ value: key, secret: true }];
		echoValues(args.query, echoed);
		echoValues(form ? args.filename : args.body, echoed);
		if (args.masterPassword)
			echoed.push({ value: args.masterPassword, secret: true });
		for (const segment of args.path
			.split('/')
			.filter((part) => /[-_]/.test(part)))
			echoValues(segment, echoed);
		const raw = await responseBytes(response)
			.then((bytes) => Buffer.from(bytes).toString('utf8'))
			.catch(() => '');
		const outer = errorFields(parseJson(raw));
		const reason = scrubErrorText(
			typeof outer.message === 'string'
				? outer.message
				: Array.isArray(outer.message)
					? outer.message
							.filter((entry) => typeof entry === 'string')
							.join(', ')
					: response.statusText || 'request failed',
			echoed,
		);
		const route = args.path.replace(
			/(\/(?:tables\/v2|structure(?:\/no-cache)?|row|rows\/(?:find|update|delete)|csv\/import))\/[a-z0-9_-]+$/i,
			'$1/:id',
		);
		throw new ApiError(
			{ method: args.method, url: route },
			{
				url: base.origin + '/api' + route,
				status: response.status,
				statusText: reason,
				ok: false,
				body: { message: reason },
			},
			`Rocketadmin API ${response.status}: ${reason}`,
			{ retryAfter: retry },
		);
	}
}
