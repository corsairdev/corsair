import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

export const API_ORIGIN = 'https://api.anthropic.com';
const API_VERSION = '2026-10-21';
const MAX_RATE_LIMIT_WAIT_MS = 60_000;
export const MAX_RESPONSE_BYTES = 25 * 1024 * 1024;
const MAX_ERROR_TEXT = 16 * 1024;
const REDACTED = '[REDACTED]';
const SECRET_FIELD =
	/^(?:authorization|(?:x[-_])?api[-_]?key|access[-_]?token|refresh[-_]?token|password|secret|credentials?|signature)$/i;
const PRIVATE_TEXT =
	/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|(?<![\w-])(?:\+?\d[ .()-]?){9,15}\d(?![\w-])/g;
const CLAUDE_KEY = /sk-ant-[\w-]+/g;
const SIGNED_PARAM =
	/([?&](?:token|key|api_key|access_key|signature|x-amz-[\w-]+)=)[^&#\s"'<>]+/gi;
const SUPPORT =
	/(?<![\w.@-])(?:support@anthropic\.com|(?:[\w-]+\.)*(?:anthropic\.com|claude\.com))(?![\w.-])/gi;
const CONTROL_VALUES = new Set([
	'type',
	'role',
	'model',
	'media_type',
	'ttl',
	'speed',
	'effort',
	'service_tier',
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

type Query = Record<string, string | number | string[] | null | undefined>;
type Request = {
	path: string;
	method: 'GET' | 'POST' | 'DELETE';
	query?: Query;
	body?: Record<string, unknown> | FormData;
	userProfileId?: string;
	filename?: string;
	accept?: string;
	timeoutMs?: number;
	retrySafe?: boolean;
};
type Connection = { key: string; workspaceId?: string };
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
	for (const match of text.matchAll(CLAUDE_KEY))
		mark(match.index, match[0].length, 1);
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
	key: string,
	unverified = false,
	depth = 0,
	preserveToolFields = false,
): unknown {
	if (typeof value === 'number' && String(value) === key) return REDACTED;
	if (typeof value === 'string') {
		const redacted =
			value === key || key.length >= 6
				? value.replaceAll(key, REDACTED)
				: value;
		const clean = redacted
			.replace(CLAUDE_KEY, REDACTED)
			.replace(SIGNED_PARAM, `$1${REDACTED}`);
		if (!unverified) return clean;
		return clean.length > MAX_ERROR_TEXT
			? REDACTED
			: clean.replace(PRIVATE_TEXT, REDACTED);
	}
	if (depth > 48) return REDACTED;
	if (Array.isArray(value))
		return value.map((entry) =>
			scrubOutput(entry, key, unverified, depth + 1, preserveToolFields),
		);
	if (!value || typeof value !== 'object') return value;
	const toolUse = !unverified && 'type' in value && value.type === 'tool_use';
	const thinkingBlock =
		'type' in value && value.type === 'thinking' && !unverified;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) =>
					preserveToolFields ||
					((!SECRET_FIELD.test(name) ||
						(thinkingBlock && name === 'signature')) &&
						name !== 'results_url'),
			)
			.map(([name, entry]) => [
				name,
				scrubOutput(
					entry,
					key,
					unverified,
					depth + 1,
					preserveToolFields || (toolUse && name === 'input'),
				),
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
				throw new Error('Claude response exceeds the 25 MiB limit');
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
	const { key, workspaceId } = connection;
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('anthropic', 'api_key');
	if (workspaceId && !/^[A-Za-z0-9_-]+$/.test(workspaceId))
		throw new Error('Invalid Claude workspace ID');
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
		'x-api-key': key,
		'anthropic-version': API_VERSION,
	});
	if (workspaceId) headers.set('anthropic-workspace-id', workspaceId);
	if (args.userProfileId)
		headers.set('anthropic-user-profile-id', args.userProfileId);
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
				'Claude API request failed before response headers were received',
			);
		});
		if (response.ok) return response;
		const raw = await responseBytes(response)
			.then((bytes) => Buffer.from(bytes).toString('utf8'))
			.catch(() => '');
		const outer = errorFields(parseJson(raw));
		const error = errorFields(outer.error);
		const details = errorFields(error.details);
		const retry = retryAfter(response);
		const wait = retry ?? 1000 * 2 ** attempt;
		if (
			attempt < 3 &&
			details.error_code !== 'enforced_spend_limit_reached' &&
			(response.status === 429 ||
				(response.status === 529 && args.retrySafe)) &&
			totalWait + wait <= MAX_RATE_LIMIT_WAIT_MS
		) {
			totalWait += wait;
			await new Promise((resolve) => setTimeout(resolve, wait));
			continue;
		}
		const echoed: Echo[] = [{ value: key, secret: true }];
		echoValues(args.query, echoed);
		echoValues(form ? args.filename : args.body, echoed);
		echoValues(workspaceId, echoed);
		echoValues(args.userProfileId, echoed);
		for (const segment of args.path
			.split('/')
			.filter((part) => /[-_]/.test(part)))
			echoValues(segment, echoed);
		const code =
			typeof error.type === 'string'
				? scrubErrorText(error.type, echoed)
				: undefined;
		const detailCode =
			typeof details.error_code === 'string'
				? scrubErrorText(details.error_code, echoed)
				: undefined;
		const reason = scrubErrorText(
			typeof error.message === 'string'
				? error.message
				: response.statusText || 'request failed',
			echoed,
		);
		const label = [code, detailCode].filter(Boolean).join(', ');
		const route = args.path.replace(
			/\/[A-Za-z0-9_-]*[-_][A-Za-z0-9_-]*/g,
			'/:id',
		);
		throw new ApiError(
			{ method: args.method, url: route },
			{
				url: API_ORIGIN + route,
				status: response.status,
				statusText: reason,
				ok: false,
				body: {
					error: {
						type: code,
						message: reason,
						details: { error_code: detailCode },
					},
				},
			},
			`Claude API ${response.status}: ${reason}${label ? ` (${label})` : ''}`,
			{ retryAfter: retry },
		);
	}
}
