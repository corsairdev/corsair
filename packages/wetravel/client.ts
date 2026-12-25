import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

const BASE = 'https://api.wetravel.com';
const HOUR = 60 * 60 * 1000;

// The body of a failed reply can be anything.
function problem(_status: number, body: unknown): Problem {
	const { code, error } = Object(body);
	const { code: inner, fields } = Object(error);
	return {
		code: inner ?? code,
		fields: Array.isArray(fields)
			? fields.map((item) => Object(item).field)
			: undefined,
	};
}

/** Tokens by API key. One lasts an hour, and calls at the same time share it. */
const tokens = new Map<string, { until: number; token: Promise<string> }>();
const EXCHANGE: Route = {
	method: 'POST',
	path: '/v3/auth/tokens/access',
	riskLevel: 'read',
	description: '',
};

async function exchange(key: string) {
	// unknown: the reply comes from outside and has passed no schema. Its one field is checked below.
	let reply: unknown;
	try {
		reply = await run(
			'sign-in',
			EXCHANGE,
			{
				base: BASE,
				headers: { Authorization: `Bearer ${key}` },
				secrets: [key],
			},
			{},
			problem,
		);
	} catch (error) {
		if (
			!(
				error instanceof ApiError && [400, 401, 403, 422].includes(error.status)
			)
		)
			throw error;
		throw new ApiError(
			error.request,
			{
				url: 'sign-in',
				ok: false,
				status: 401,
				statusText: 'Request failed',
				body: undefined,
			},
			'WeTravel sign-in failed (401): the Partner API key is wrong or was revoked.',
		);
	}
	const { access_token } = Object(reply);
	if (typeof access_token !== 'string' || !/^[!-~]+$/.test(access_token))
		throw new Error('WeTravel sign-in gave no token.');
	return access_token;
}

function token(key: string, id: string) {
	const have = tokens.get(id);
	if (have && have.until > Date.now()) return have.token;
	const entry = { until: Date.now() + 0.9 * HOUR, token: exchange(key) };
	if (tokens.size >= 500) tokens.delete(tokens.keys().next().value ?? '');
	tokens.set(id, entry);
	entry.token.catch(() => {
		if (tokens.get(id) === entry) tokens.delete(id);
	});
	return entry.token;
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	const { key } = JSON.parse(resolved);
	const call = (bearer?: string) =>
		run(
			id,
			routes[id],
			{
				base: BASE,
				headers: { ...(bearer && { Authorization: `Bearer ${bearer}` }) },
				secrets: [key, bearer ?? ''],
			},
			args,
			problem,
		);
	// This one is public, and WeTravel documents it without a token.
	if (id === 'availability.list') return call();
	const name = createHash('sha256').update(key).digest('hex');
	const first = token(key, name);
	// A refused sign-in is final.
	const bearer = await first;
	try {
		return await call(bearer);
	} catch (error) {
		// Without a valid token nothing was done, so a change is safe to send again.
		if (!(error instanceof ApiError && error.status === 401)) throw error;
		// Another call may have renewed it by now.
		if (tokens.get(name)?.token === first) tokens.delete(name);
		return call(await token(key, name));
	}
}
