import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

export const API_ORIGIN = 'https://api.flotiq.com';
const MAX_RATE_LIMIT_WAIT_MS = 60_000;
const MAX_RESPONSE_BYTES = 25 * 1024 * 1024;
const MAX_ERROR_TEXT = 16 * 1024;
const REDACTED = '[REDACTED]';
const SECRET_FIELD =
	/^(?:authorization|(?:x[-_])?api[-_]?key|access[-_]?token|refresh[-_]?token|x[-_]?auth[-_]?token|password|secret|credentials?|signature|api[-_]?secret|secret[-_]?key|access[-_]?key|object[-_]?data|private[-_]?key|token|email)$/i;
const PRIVATE_TEXT =
	/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|(?<![\w-])(?:\+?\d[ .()-]?){9,15}\d(?![\w-])/g;
const SIGNED_PARAM =
	/([?&](?:token|key|api_key|access_key|signature|x-amz-[\w-]+)=)[^&#\s"'<>]+/gi;
const SUPPORT =
	/(?<![\w.@-])(?:support@flotiq\.com|(?:[\w-]+\.)*flotiq\.com)(?![\w.-])/gi;
const CONTROL_VALUES = new Set([
	'type',
	'query_mode',
	'order_direction',
	'order_missing',
]);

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

type Query = Record<
	string,
	string | number | boolean | string[] | null | undefined
>;
type Request = {
	path: string;
	errorPath?: string;
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	query?: Query;
	body?: Record<string, unknown> | unknown[] | FormData;
	mode?: string;
	filename?: string;
	accept?: string;
	timeoutMs?: number;
};
type Connection = { key: string };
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
	keys: readonly string[],
	unverified = false,
	depth = 0,
	preserveDefinition = false,
): unknown {
	if (typeof value === 'number' && keys.includes(String(value)))
		return REDACTED;
	if (typeof value === 'string') {
		let clean = value;
		for (const key of keys) {
			if (key && (value === key || key.length >= 6))
				clean = clean.replaceAll(key, REDACTED);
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
			scrubOutput(entry, keys, unverified, depth + 1, preserveDefinition),
		);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) =>
					preserveDefinition ||
					(unverified
						? !SECRET_FIELD.test(name)
						: !/^object[-_]?data$/i.test(name)),
			)
			.map(([name, entry]) => [
				name,
				scrubOutput(entry, keys, unverified, depth + 1, preserveDefinition),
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
				throw new Error('Flotiq response exceeds the 25 MiB limit');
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
	const { key } = connection;
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('flotiq', 'api_key');
	const url = new URL(API_ORIGIN + args.path);
	for (const [name, value] of Object.entries(args.query ?? {})) {
		if (value == null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(
				Array.isArray(value) ? `${name}[]` : name,
				String(item),
			);
	}
	const headers = new Headers({
		Accept: args.accept ?? 'application/json',
		'X-AUTH-TOKEN': key,
	});
	if (args.mode === 'preview') headers.set('X-MODE', args.mode);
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
				'Flotiq API request failed before response headers were received',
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
		const echoed: Echo[] = [key].map((value) => ({
			value,
			secret: true,
		}));
		echoValues(args.query, echoed);
		echoValues(form ? args.filename : args.body, echoed);
		const template = args.errorPath?.split('/');
		for (const [index, segment] of args.path.split('/').entries()) {
			if (!template?.[index]?.startsWith(':')) continue;
			echoValues(segment, echoed);
			echoValues(decodeURIComponent(segment), echoed);
		}
		for (const [name, value] of Object.entries(args.query ?? {})) {
			if (!name.startsWith('geo_filters[') || typeof value !== 'string')
				continue;
			for (const coordinate of value.split(',').slice(2)) {
				if (coordinate) echoed.push({ value: coordinate, secret: true });
			}
		}
		const raw = await responseBytes(response)
			.then((bytes) => Buffer.from(bytes).toString('utf8'))
			.catch(() => '');
		const outer = errorFields(parseJson(raw));
		const rawReason =
			typeof outer.message === 'string'
				? outer.message
				: typeof outer.error === 'string'
					? outer.error
					: raw.match(/^data:\s*({[^\r\n]+})/m)?.[1];
		const reason = scrubErrorText(
			rawReason ?? (response.statusText || 'request failed'),
			echoed,
		);
		const route = args.errorPath ?? args.path;
		throw new ApiError(
			{ method: args.method, url: route },
			{
				url: API_ORIGIN + route,
				status: response.status,
				statusText: reason,
				ok: false,
				body: { message: reason },
			},
			`Flotiq API ${response.status}: ${reason}`,
			{ retryAfter: retry },
		);
	}
}
