import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { uuid } from './endpoints/schemas';

type Route = {
	method: 'GET' | 'POST' | 'DELETE';
	path: string;
	checkRef?: string;
	body?: object;
	query?: URLSearchParams;
	text?: boolean;
};
type Signal = { checkRef: string; suffix: string; rid?: string; body?: string };
export type Request = Route | { signal: Signal };

// A check UUID grants permission to ping. Use a stable, non-bearer reference in approval arguments.
export function healthchecksCheckRef(value: string) {
	return createHash('sha256').update(uuid.parse(value)).digest('hex');
}

const writableProject = z.object({ checks: z.array(z.object({ uuid })) });
async function resolveUuid(key: string, ref: string) {
	const project = writableProject.safeParse(
		await send(key, { method: 'GET', path: 'checks/' }),
	);
	if (project.success) {
		const matches = project.data.checks.filter(
			(check) => healthchecksCheckRef(check.uuid) === ref,
		);
		if (matches.length === 1) return matches[0]!.uuid;
	}
	throw new Error(
		'A read-write key and a matching check in this project are required.',
	);
}

function retryAfter(response: Response) {
	const value = response.headers.get('retry-after');
	if (!value) return undefined;
	const delay = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

// None of the body, URL (check UUIDs allow pinging), or headers belong in an error.
async function exchange(
	url: URL,
	method: Route['method'],
	headers: Record<string, string>,
	body?: string,
) {
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			body,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000),
		});
	} catch {
		throw new Error(
			'Healthchecks.io request failed. Check the current state before retrying.',
		);
	}
	if (!response.ok) {
		await response.body?.cancel().catch(() => {});
		throw new ApiError(
			{ url: '/', method },
			{
				url: '/',
				status: response.status,
				statusText: 'Request failed',
				ok: false,
				body: undefined,
			},
			'Healthchecks.io request failed (' + response.status + ').',
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		return await response.text();
	} catch {
		throw new Error('Could not read the Healthchecks.io response.');
	}
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(key: string, request: Request): Promise<unknown> {
	if ('signal' in request) {
		const { checkRef, suffix, rid, body } = request.signal;
		const uuid = await resolveUuid(key, checkRef);
		const url = new URL('https://hc-ping.com/' + uuid + suffix);
		if (rid) url.searchParams.set('rid', rid);
		const result = await exchange(
			url,
			'POST',
			{ 'Content-Type': 'text/plain; charset=utf-8' },
			body,
		);
		// Rate-limited and unknown UUIDs also return HTTP 200 with a different body.
		if (result.trim() !== 'OK')
			throw new Error(
				'Healthchecks.io did not confirm this ping. Check the UUID and ping rate.',
			);
		return { status: 'OK' };
	}
	const { method, query, body } = request;
	const path = request.checkRef
		? 'checks/' + (await resolveUuid(key, request.checkRef)) + request.path
		: request.path;
	const url = new URL('https://healthchecks.io/api/v3/' + path);
	if (query) url.search = query.toString();
	const headers: Record<string, string> = {
		Accept: request.text ? 'text/plain' : 'application/json',
	};
	if (path !== 'status/') headers['X-Api-Key'] = key;
	if (body) headers['Content-Type'] = 'application/json';
	const content = await exchange(
		url,
		method,
		headers,
		body ? JSON.stringify(body) : undefined,
	);
	if (request.text) return content;
	try {
		const result: unknown = JSON.parse(content);
		// The published v3 example is a bare array. The live service wraps it.
		return path.endsWith('/flips/') && Array.isArray(result)
			? { flips: result }
			: result;
	} catch {
		throw new Error(
			'Expected JSON from Healthchecks.io. Check the current state before retrying.',
		);
	}
}
