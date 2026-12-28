import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { perform } from './perform';
import type { Loose } from './shapes';
import { record, tidy } from './shapes';
import type { Id } from './tools';
import { Tools } from './tools';
import type { Problem, Raw, Target } from './transport';
import { fault, retryAfter, run } from './transport';
import { inTurn } from './turns';

/** Accepts the address as people copy it, and returns it without a trailing slash or the page they were on. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	return (
		url.origin +
		url.pathname
			.replace(
				/\/(api(\/.*)?|login|nginx(\/.*)?|access|certificates|users|audit-log|settings|logs)\/?$/,
				'',
			)
			.replace(/\/+$/, '')
	);
}

type Account = { base: string; username: string; key: string };
type Token = { value: string; until: number };
type Slot = { promise: Promise<Token>; ready?: Token };
/** One sign-in for each account. Calls at the same time wait for the same one. */
export const tokens = new Map<string, Slot>();
const MOST = 500;

/** Old sign-ins go, and the oldest ones when there are too many. An account without one signs in again. */
function clear() {
	for (const [name, { ready }] of tokens)
		if (ready && ready.until <= Date.now()) tokens.delete(name);
	// A Map keeps the order in which its entries came in.
	for (const name of tokens.keys()) {
		if (tokens.size < MOST) return;
		tokens.delete(name);
	}
}

/** What the server says when it refuses. A page of something in front of it says nothing here. */
const said = (body: Raw) => {
	const { message } = record(record(body).error);
	return typeof message === 'string' ? message : undefined;
};
const FRONT =
	'something in front of Nginx Proxy Manager asks for a sign-in of its own, such as an access list with a password. Give an address where Nginx Proxy Manager itself answers';

async function signIn(
	id: Id,
	{ base, username, key }: Account,
): Promise<Token> {
	// Nothing has been changed yet when one of these comes.
	const no = (status: number, words: string, wait?: number) =>
		fault(id, routes[id].method, status, words, { wait });
	const response = await fetch(`${base}/api/tokens`, {
		method: 'POST',
		headers: {
			Accept: 'application/json',
			'Content-Type': 'application/json',
			Connection: 'close',
		},
		body: JSON.stringify({ identity: username, secret: key }),
		redirect: 'error',
		signal: AbortSignal.timeout(30_000),
	}).catch(() => {
		// The cause can hold the request.
		throw no(
			504,
			'no answer from the server at the sign-in. Nothing was changed.',
		);
	});
	const { status } = response;
	const body = record(await response.json().catch(() => undefined));
	const words = said(body);
	if (status === 429 || status >= 500)
		throw no(
			status,
			'the sign-in was refused for now. Nothing was changed, so try again later.',
			retryAfter(response),
		);
	// Nginx Proxy Manager answers 400 to a wrong password.
	if (words !== undefined && /invalid|password|disabled|user/i.test(words))
		throw no(401, 'the email or the password was refused.');
	if (status === 401 || status === 403) throw no(401, `${FRONT}.`);
	if (body.requires_2fa)
		throw no(
			401,
			'this user signs in with a second factor, which only a person can give. Make a user of its own for Corsair, without one.',
		);
	const { token, expires } = body;
	if (!response.ok || typeof token !== 'string' || !/^[\w.-]+$/.test(token))
		throw no(
			400,
			'there is no Nginx Proxy Manager at this address. Check the server address. Nothing was changed.',
		);
	const end = Date.parse(String(expires));
	return {
		value: token,
		until: Number.isFinite(end) ? end - 300_000 : Date.now() + 600_000,
	};
}

const place = ({ base, username, key }: Account) =>
	JSON.stringify([base, username, key]);

async function tokenFor(id: Id, account: Account) {
	const name = place(account);
	const now = tokens.get(name);
	if (now && (!now.ready || now.ready.until > Date.now()))
		return (await now.promise).value;
	// Nothing waits between here and the new entry, so only one call signs in.
	clear();
	const slot: Slot = { promise: signIn(id, account) };
	tokens.set(name, slot);
	try {
		slot.ready = await slot.promise;
		return slot.ready.value;
	} catch (error) {
		if (tokens.get(name) === slot) tokens.delete(name);
		throw error;
	}
}

/** Forgets a refused sign-in, unless another call has replaced it already. */
function forget(account: Account, value: string) {
	const name = place(account);
	if (tokens.get(name)?.ready?.value === value) tokens.delete(name);
}

// The server says what is wrong in a sentence, which can repeat names, paths or a whole log. So it is told in our own words.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[/email address already in use/i, 'another user has this email'],
	[
		/already in use/i,
		'one of these names belongs to another host, redirection or 404 host already',
	],
	[
		/does not match the Certificate Key/i,
		'the key does not belong to the certificate',
	],
	[/Certificate has expired/i, 'the certificate has ended'],
	[
		/Certificate Key is not valid|passphrase/i,
		'the key could not be read. It must not have a passphrase',
	],
	[
		/Certificate is not valid|dates from certificate/i,
		'the certificate could not be read',
	],
	[
		/valid email address must be set/i,
		"the connected user has no email, which Let's Encrypt needs",
	],
	[
		/too many (certificates|failed authorizations|new orders)|rate ?limit/i,
		"Let's Encrypt gives no more certificates for these names for now. Wait, as a rule some hours or up to a week",
	],
	[
		/to be a symlink|renewal configuration file/i,
		'the files of this certificate on the server are damaged. Get a new certificate, choose it at the hosts, and delete this one',
	],
	[
		/Cloudflare refused the API token|Client IP Address Filtering/i,
		'Cloudflare refused the token, because it does not allow the address of this server',
	],
	[
		/Cloudflare rejected the API token/i,
		'Cloudflare refused the token. It needs the right Zone, DNS, Edit for this name',
	],
	[
		/could not look up the domain|NXDOMAIN|DNS problem/i,
		"Let's Encrypt could not find one of the names. Check its DNS records",
	],
	[
		/could not reach this server|Timeout during connect|Connection refused|Invalid response from/i,
		"Let's Encrypt could not reach this server on port 80 with one of the names. Check that the name leads here and that port 80 is open, or use dns",
	],
	[
		/Only Let'?s ?Encrypt certificates/i,
		"only a certificate of Let's Encrypt can be renewed",
	],
	[
		/permission to modify advanced configuration/i,
		'only an admin can change nginx directives',
	],
	[
		/Permission Denied/i,
		'this user may not do it. account.get shows what the user may do',
	],
];

// The body of a failed reply can be anything.
function problem(id: Id, status: number, body: Raw): Problem {
	const words = said(body);
	const known =
		words === undefined
			? undefined
			: SAYS.find(([says]) => says.test(words))?.[1];
	const certificate =
		id === 'certificates.request' || id === 'certificates.renew';
	return {
		text:
			known ??
			(status === 401
				? words === undefined
					? FRONT
					: 'the email or the password was refused'
				: status === 400 && certificate && !words?.startsWith('data/')
					? "Let's Encrypt gave no certificate. logs.read with source certificates shows why"
					: undefined),
		// A refused value is named by its place, such as data/forward_port.
		fields: [/^data\/([a-z_]+)/.exec(words ?? '')?.[1]],
	};
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, username, key } = JSON.parse(resolved);
	const account: Account = { base: server(baseUrl), username, key };
	const tools = new Tools(id, new URL(account.base), async (sent, route) => {
		const now = { ...routes[id], ...route };
		let old = false;
		let gone = false;
		const once = (token: string) => {
			const target: Target = {
				base: account.base,
				// nginx closes the connections that wait at each change, so a kept one could be cut in the middle of the next call.
				headers: { Authorization: `Bearer ${token}`, Connection: 'close' },
				secrets: [key, token],
			};
			return run(id, now, target, sent, (status, body) => {
				const words = said(body);
				// These come before the server looks at the request. A sign-in that it cannot read is an Internal Error, which can be another fault too.
				old =
					(words !== undefined && status === 401) ||
					/token has expired/i.test(words ?? '') ||
					(status === 500 &&
						now.method === 'GET' &&
						words === 'Internal Error');
				gone = /cannot be loaded for token/i.test(words ?? '');
				return problem(id, status, body);
			});
		};
		const token = await tokenFor(id, account);
		try {
			return await once(token);
		} catch (error) {
			if (gone)
				throw fault(
					id,
					now.method,
					401,
					'this user was deleted or switched off in Nginx Proxy Manager. Nothing was changed.',
				);
			if (!(error instanceof ApiError) || !old) throw error;
			forget(account, token);
			return once(await tokenFor(id, account));
		}
	});
	const work = async () => {
		try {
			return tidy(await perform(id, args, tools));
		} catch (error) {
			throw tools.told(error);
		}
	};
	if (routes[id].riskLevel === 'read') return work();
	// All hosts are in one configuration, which each change tests as a whole.
	return inTurn(
		[
			JSON.stringify([
				account.base,
				id.startsWith('users.') ? 'users' : 'nginx',
			]),
		],
		work,
	);
}
