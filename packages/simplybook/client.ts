import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import { api, company } from './host';
import type { Problem, Route, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

/** Fixed sentences of SimplyBook.me, and what to do about them. */
const HINTS: readonly [says: RegExp, text: string][] = [
	[
		/membership is required/i,
		'this service needs a membership, so give client_membership_id, or skip_membership if the business agrees',
	],
	[/too long period/i, 'the range is too long, so ask for at most 45 days'],
	[/too many attempts/i, 'too many sign-ins, so wait a few minutes'],
	[
		/limit exhausted/i,
		'the daily request limit of the company was reached, so try again tomorrow',
	],
	[/too many requests/i, 'too many requests, so wait before the next one'],
];
const STATUS: Partial<Record<number, string>> = {
	402: 'the SimplyBook.me plan of the company has ended',
	403: 'the staff user of this key may not do this, or a custom feature it needs is switched off',
};

// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem {
	const { message, data } = Object(body);
	const said = JSON.stringify([message, data]);
	return {
		text: HINTS.find(([says]) => says.test(said))?.[1] ?? STATUS[status],
		fields: Array.isArray(data) ? undefined : Object.keys(Object(data)),
	};
}

type Account = {
	key: string;
	companyLogin: string;
	userLogin: string;
	baseUrl: string;
	enterpriseHost?: string;
};
const HOUR = 60 * 60 * 1000;
/** Sessions by account. SimplyBook.me limits sign-ins, so calls share one session and one sign-in. */
const sessions = new Map<string, { until: number; token: Promise<string> }>();

const login: Route = {
	method: 'POST',
	path: '/admin/auth',
	body: 'json',
	riskLevel: 'read',
	description: '',
};
const refusal = (status: number, words: string, retryAfter?: number) =>
	new ApiError(
		{ method: 'POST', url: 'sign-in' },
		{
			url: 'sign-in',
			ok: false,
			status,
			statusText: 'Request failed',
			body: undefined,
		},
		`SimplyBook.me sign-in failed (${status}): ${words}.`,
		{ retryAfter },
	);

async function signIn(account: Account) {
	const { key, companyLogin, userLogin, baseUrl, enterpriseHost } = account;
	const target = {
		base: api(baseUrl, enterpriseHost),
		headers: {},
		secrets: [key],
	};
	const args = {
		company: company(companyLogin),
		login: userLogin,
		password: key,
	};
	let limited = false;
	let reply: Loose;
	try {
		reply = Object(
			await run('sign-in', login, target, args, (status, body) => {
				limited = /too many/i.test(String(Object(body).message));
				return problem(status, body);
			}),
		);
	} catch (error) {
		if (limited)
			throw refusal(
				429,
				'too many sign-ins, so wait a few minutes',
				error instanceof ApiError ? error.retryAfter : undefined,
			);
		// A wrong company, user, key or place answers 400, 401 or 403.
		if (error instanceof ApiError && [400, 401, 403].includes(error.status))
			throw refusal(
				401,
				'the company login, user login, API User Key or REST API Endpoint is wrong',
			);
		throw error;
	}
	if (reply.require2fa === true)
		throw refusal(
			401,
			'this is a password that needs a second step. Use an API User Key from Custom Features > API',
		);
	if (typeof reply.token !== 'string' || !/^[!-~]+$/.test(reply.token))
		throw new Error('SimplyBook.me sign-in gave no session.');
	return reply.token;
}

function session(account: Account, id: string) {
	const have = sessions.get(id);
	if (have && have.until > Date.now()) return have.token;
	const token = signIn(account);
	if (sessions.size >= 500) sessions.delete(sessions.keys().next().value ?? '');
	// A session lasts about an hour.
	sessions.set(id, { until: Date.now() + 0.8 * HOUR, token });
	token.catch(() => {
		if (sessions.get(id)?.token === token) sessions.delete(id);
	});
	return token;
}

/** Adds what the name of an operation stands for. */
function prepare(id: keyof typeof routes, args: Loose): Loose {
	if (['services.create', 'providers.create', 'locations.create'].includes(id))
		return { ...args, is_visible: false };
	if (id === 'notes.create') return { ...args, time_blocked: false };
	if (id === 'notes.blockTime') return { ...args, time_blocked: true };
	return args;
}

/** Sends one operation, and signs in again once when the session has ended. */
export async function request(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	const account: Account = JSON.parse(resolved);
	const hash = createHash('sha256').update(resolved).digest('hex');
	const attempt = (token: string) => {
		const target: Target = {
			base: api(account.baseUrl, account.enterpriseHost),
			headers: {
				'X-Company-Login': company(account.companyLogin),
				'X-Token': token,
			},
			secrets: [account.key, token],
		};
		return run(id, routes[id], target, prepare(id, args), problem);
	};
	const first = session(account, hash);
	const token = await first;
	try {
		return await attempt(token);
	} catch (error) {
		// A session that ended is refused before anything is done, so a change is safe to send again.
		if (!(error instanceof ApiError && error.status === 401)) throw error;
		if (sessions.get(hash)?.token === first) sessions.delete(hash);
		return attempt(await session(account, hash));
	}
}

/** The same, without the passwords and tokens in the addresses of webhooks. */
export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	if (!id.startsWith('webhooks.')) return request(resolved, id, args);
	refuseHidden(args.url);
	const reply = await request(resolved, id, args);
	// Anything but a record goes on as it is, for the output schema to refuse.
	const shown = (hook: Loose | null) =>
		hook && typeof hook === 'object' && 'url' in hook
			? { ...hook, url: hidden(hook.url) }
			: hook;
	return Array.isArray(reply) ? reply.map(shown) : shown(reply as Loose | null);
}
