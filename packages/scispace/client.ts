import { ApiError } from 'corsair/http';
import { meta } from './endpoints/meta';

export type OperationId = keyof typeof meta;

/** Something that has passed no schema yet, so no narrower type would be true. It is checked where it is used. */
export type Raw = unknown;

const BASE = 'https://api.scispace.com/v1';
/** The version these schemas are written for. SciSpace keeps serving it as it is when a newer one comes. */
export const API_VERSION = '2026-10-19';
const MB = 1024 * 1024;

export type Call = {
	id: OperationId;
	key: string;
	method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
	/** Below /v1. IDs in it have passed a schema that leaves only letters, digits, - and _. */
	path: string;
	query?: Record<string, string | number | boolean | undefined>;
	body?: object;
	headers?: Record<string, string>;
	timeout?: number;
};

const LOGS = 'Logs at platform.scispace.com';
/** How to find out what happened to a change that got no clear answer. SciSpace has no list of tasks to look in. */
const LOOK: Partial<Record<OperationId, string>> = {
	'tasks.create': `The task may be running and cost money: look under ${LOGS} before you send it again.`,
	'tasks.followUp':
		'The run may have started: look with tasks.get before you send it again.',
	'tasks.stop': 'Look with tasks.get before you send it again.',
	'files.upload': 'Look with files.get before you send it again.',
	'files.replace': 'Look with files.list before you send it again.',
	'files.move': 'Look with files.get before you send it again.',
	'files.delete': 'Look with files.get before you send it again.',
};

/** What SciSpace's error codes mean for the person or agent that made the call. */
const CODES: Record<string, string> = {
	invalid_parameter:
		'a value was not accepted, or the sources hold more files than one run can take',
	unauthorized: 'SciSpace did not accept the API key. It may have expired',
	insufficient_balance:
		'the SciSpace API balance is used up. Add credits under Billing at platform.scispace.com',
	spend_limit_exceeded:
		'the monthly spend limit in SciSpace is reached. Raise it on the Limits page, or wait for the next month',
	rate_limit_exceeded: 'too many requests at once. Wait before the next one',
	resource_not_found:
		'there is no such file, folder or task. The files of a task can expire 30 days after its last run',
	name_conflict: 'that path already belongs to a file or a folder',
	invalid_state:
		'the task still has a run that is waiting or running. Wait for it to end, or stop it with tasks.stop',
	events_expired:
		'the events of this run are gone, 30 minutes after it ended. Read it with tasks.get',
};
const STATUSES: Record<number, string> = {
	400: CODES.invalid_parameter!,
	401: CODES.unauthorized!,
	402: CODES.insufficient_balance!,
	403: 'this API key may not do that',
	404: CODES.resource_not_found!,
	409: 'it conflicts with what is there now',
	413: 'it is too large. A file can have 100 MB',
	429: CODES.rate_limit_exceeded!,
};

/**
 * A refusal in our own words. They are in the body as well, because an API error is often shown by its body alone.
 * A status from 400 to 499 says that nothing was done, so an approval for it can be used again.
 */
export function refusal(
	id: OperationId,
	status: number,
	words: string,
	{ code, wait }: { code?: string; wait?: number } = {},
) {
	return new ApiError(
		// The error handlers know a request by its operation. The real address is not needed there.
		{ method: 'POST', url: id },
		{
			url: id,
			ok: false,
			status,
			statusText: 'Request failed',
			body: { message: words, ...(code && { code }) },
		},
		`SciSpace ${id} failed (${status}${code ? ` ${code}` : ''}): ${words}`,
		{ retryAfter: wait },
	);
}

/** A change went out, and it is not clear how it ended. There is no status, since one could say that nothing was done. */
export class SciSpaceUnclearError extends Error {
	readonly body: { message: string };
	constructor(id: OperationId, words: string) {
		const message = `${words} ${LOOK[id] ?? 'Look before you send it again.'}`;
		super(`SciSpace ${id}: ${message}`);
		this.name = 'SciSpaceUnclearError';
		this.body = { message };
	}
}

/** For a read it is only a failed read. For a change it is an open question. */
export const unclear = (id: OperationId, status: number, words: string) =>
	meta[id].riskLevel === 'read'
		? refusal(id, status, words)
		: new SciSpaceUnclearError(id, words);

/** JSON, or undefined when it is something else. */
export function parse(text: string): Raw {
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}

function waitOf(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

/** The body, up to a limit. */
async function read(response: Response, limit: number) {
	const parts: Uint8Array[] = [];
	let size = 0;
	// Leaving the loop closes the connection.
	for await (const part of response.body ?? []) {
		size += part.length;
		if (size > limit) return undefined;
		parts.push(part);
	}
	return Buffer.concat(parts);
}

/** Sends one request and gives the answer when it is a good one. */
export async function send(call: Call): Promise<Response> {
	const { id, key, method, body } = call;
	const url = new URL(BASE + call.path);
	for (const [name, value] of Object.entries(call.query ?? {}))
		if (value !== undefined) url.searchParams.set(name, String(value));
	const form = body instanceof FormData;
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers: {
				Accept: 'application/json',
				...(body && !form && { 'Content-Type': 'application/json' }),
				...call.headers,
				'api-key': key,
				'SciSpace-Version': API_VERSION,
			},
			...(body && { body: form ? body : JSON.stringify(body) }),
			redirect: 'error',
			signal: AbortSignal.timeout(call.timeout ?? 60_000),
		});
	} catch {
		// The cause can hold the address and the headers, so it is not passed on.
		throw unclear(id, 504, 'SciSpace did not answer.');
	}
	if (response.ok) return response;

	const { status } = response;
	const failed = await read(response, MB).catch(() => undefined);
	// SciSpace's own sentence can repeat a path or a value, so only its code and the name of the field go on.
	const { code, param } = Object(
		Object(parse(failed?.toString('utf8') ?? '')).error,
	);
	const known = typeof code === 'string' && /^[a-z_]{1,40}$/.test(code);
	// 500 and up can come after the request got through.
	if (status >= 500)
		throw unclear(id, status, `SciSpace had a fault (${status}).`);
	const field =
		typeof param === 'string' && /^[\w.[\]-]{1,120}$/.test(param)
			? ` Check ${param}.`
			: '';
	const said =
		(known && Object.hasOwn(CODES, code) && CODES[code]) ||
		STATUSES[status] ||
		'the request was not accepted';
	throw refusal(id, status, `${said}.${field}`, {
		...(known && { code }),
		wait: waitOf(response),
	});
}

/** The bytes of a good answer. */
export async function readBytes(id: OperationId, response: Response) {
	let bytes: Buffer | undefined;
	try {
		bytes = await read(response, 100 * MB);
	} catch {
		throw unclear(id, 502, 'the answer broke off.');
	}
	if (!bytes) throw unclear(id, 413, 'the answer is over 100 MB.');
	return bytes;
}

/** Sends one request whose answer is JSON, and gives the status with it. */
export async function exchange(
	call: Call,
): Promise<{ status: number; data: Raw }> {
	const response = await send(call);
	const bytes = await readBytes(call.id, response);
	const data = parse(bytes.toString('utf8'));
	if (data === undefined)
		throw unclear(call.id, 502, 'the answer could not be read.');
	return { status: response.status, data };
}

/** The same for the calls whose status says nothing more. */
export const json = async (call: Call) => (await exchange(call)).data;
