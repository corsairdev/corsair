import type { SnykCallContext, SnykRequest } from './client';
import { sendSnykDirect } from './direct';

/**
 * How an async route answers (the spec documents each):
 *
 * - `started`: a POST Snyk answers with the URL of what it started in
 *   `Location`: 302 Found for an asset search (the results URL), 201 Created
 *   with no body for a v1 import (the import job's status URL).
 * - `poll`: a job GET Snyk answers with 200 and the job while it runs, and
 *   with 303 See Other once its result exists (`Location` names the result).
 *
 * `id` names the answer field for the id in `Location`, read from the path
 * segment after `after`.
 */
type SnykAsyncRoute = {
	kind: 'started' | 'poll';
	id?: { field: string; after: string };
	/** The answer is useless without the id (a search can't be read without it). */
	required?: boolean;
};

const SEARCH: SnykAsyncRoute = {
	kind: 'started',
	id: { field: 'search_id', after: 'searches' },
	required: true,
};

/**
 * The operations whose answer is a redirect or a `Location` header. Core's
 * transport follows redirects and hands back no headers, so these go through
 * `sendSnykDirect` (`redirect: 'manual'`) instead.
 */
export const SNYK_ASYNC_ROUTES: Readonly<Record<string, SnykAsyncRoute>> = {
	'inventoryAssets.createSearch': SEARCH,
	'groups.inventoryAssets.createSearch': SEARCH,
	'tenants.inventoryAssets.createSearch': SEARCH,
	'integrations.importTargets': {
		kind: 'started',
		id: { field: 'job_id', after: 'import' },
	},
	'tests.getJob': { kind: 'poll', id: { field: 'test_id', after: 'tests' } },
	'aiBoms.getJob': {
		kind: 'poll',
		id: { field: 'ai_bom_id', after: 'ai_boms' },
	},
	'findingsDocuments.getJob': {
		kind: 'poll',
		id: { field: 'document_id', after: 'documents' },
	},
	// Its Location is the results route of the same test id.
	'groups.sastRuleExtensions.getTest': { kind: 'poll' },
};

/**
 * The id in a `Location` path, from the segment after `after`
 * (`/orgs/…/inventory/assets/searches/<id>/results` → `<id>`). A relative or
 * absolute URL both work; anything else gives no id.
 */
export function snykLocationId(
	location: string,
	after: string,
): string | undefined {
	let path: string;
	try {
		path = new URL(location, 'https://api.snyk.io').pathname;
	} catch {
		return undefined;
	}
	const parts = path.split('/');
	const at = parts.lastIndexOf(after);
	const raw = at === -1 ? undefined : parts[at + 1];
	if (!raw) return undefined;
	try {
		return decodeURIComponent(raw);
	} catch {
		return undefined;
	}
}

/**
 * A write's answer that isn't the documented one (a started search without
 * its Location). The write has landed, so the operation returns it with a
 * note instead of an error (Y90).
 */
export class SnykUnexpectedAnswer extends Error {
	constructor(
		readonly why: string,
		// `unknown` because the answer is whatever Snyk sent.
		readonly answer: unknown,
	) {
		super(`Snyk answered ${why}`);
		this.name = 'SnykUnexpectedAnswer';
	}
}

/** A JSON object body, or `{}` for none. */
// `unknown` because the body is untrusted provider JSON; the output schema checks it next.
function jsonObjectOf(id: string, text: string): Record<string, unknown> {
	if (text.trim().length === 0) return {};
	// `unknown` because the body is parsed provider JSON.
	let body: unknown;
	try {
		body = JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`Snyk ${id} answered with a body that is not JSON`);
	}
	if (typeof body !== 'object' || body === null || Array.isArray(body)) {
		throw new Error(`Snyk ${id} answered with a body that is not an object`);
	}
	// `unknown` because each field is checked by the operation's output schema.
	return body as Record<string, unknown>;
}

/**
 * Sends an async route and returns what its answer means:
 *
 * - `started`: `{ location, <id> }` from `Location` (the 302 body is a bare
 *   JSON:API envelope and a v1 201 has none).
 * - `poll`, 200: the job with `result_ready: false`.
 * - `poll`, 303: the job (when Snyk sends one) with `result_ready: true`,
 *   `location` and the result's id.
 */
// `unknown` because the answer is checked by the operation's output schema next.
export async function makeSnykAsyncRequest(
	ctx: SnykCallContext,
	request: SnykRequest,
	id: string,
): Promise<Record<string, unknown>> {
	const route = SNYK_ASYNC_ROUTES[id];
	if (!route) throw new Error(`Snyk ${id} is not an async route`);
	const answer = await sendSnykDirect(ctx, request);
	const location = answer.headers.get('location') || undefined;
	const found =
		location && route.id ? snykLocationId(location, route.id.after) : undefined;
	// `unknown` because the fields join the provider's answer.
	const pointer: Record<string, unknown> = {
		...(location ? { location } : {}),
		...(route.id && found ? { [route.id.field]: found } : {}),
	};
	if (route.required && route.id && !found) {
		// Core's output schemas leave every field optional, so this is checked here.
		const why = `${answer.status} without a Location that names the ${route.id.field}`;
		if (request.method !== 'GET') {
			throw new SnykUnexpectedAnswer(why, {
				status: answer.status,
				...pointer,
				...(answer.text.trim() ? { body: answer.text.slice(0, 2000) } : {}),
			});
		}
		throw new Error(`Snyk ${id} answered ${why}`);
	}
	if (route.kind === 'started') return pointer;
	if (answer.status >= 300 && answer.status !== 303) {
		throw new Error(
			`Snyk ${id} answered ${answer.status}, a redirect the route does not document`,
		);
	}
	const job = jsonObjectOf(id, answer.text);
	return answer.status === 303
		? { ...job, result_ready: true, ...pointer }
		: { ...job, result_ready: false };
}
