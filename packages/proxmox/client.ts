import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { perform } from './perform';
import type { Loose } from './shapes';
import { record, said, tidy } from './shapes';
import type { Id } from './tools';
import { NOTHING, Tools } from './tools';
import type { Problem, Raw, Route, Target } from './transport';
import { fault, ProxmoxAPIError, run } from './transport';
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
				/\/(?:api2(?:\/.*)?|pve2(?:\/.*)?|pve-docs(?:\/.*)?|index\.html)$/,
				'',
			)
			.replace(/\/+$/, '')
	);
}

/** The token has two parts, which people also copy as one. */
export function token(username: string, key: string) {
	const [, secret = key] =
		/^(?:PVEAPIToken=)?[^=\s]+@[^=\s]+![^=\s]+=(\S+)$/.exec(key) ?? [];
	return { name: username.replace(/^PVEAPIToken=/, ''), secret };
}
const NAME = /^[^\s:/!=]+@[A-Za-z][\w.-]*![A-Za-z][\w.-]*$/;

/** The server gave up waiting for something, or was cut off from it. What it had begun can still happen. */
const UNCLEAR =
	/worker|unable to fork|time(?:d )?-?out|closed connection|response is bigger/i;
/** It never got its turn, or found nobody to talk to, so it had not begun. */
const WAITED = /can't lock file|lock request timeout|unable to connect/i;

/** What was refused, in the words of the server. It names guests, nodes and storages by their ids. */
function refusal(status: number, body: Raw) {
	const { message, errors } = record(body);
	const [field, words] = Object.entries(record(errors))[0] ?? [];
	const text = said(message);
	if (field && /^[\w[\]-]{1,40}$/.test(field))
		return `${field}: ${said(words) ?? 'not accepted'}`;
	if (status === 403)
		return `the token may not do this${text ? `: ${text}` : ''}. account.get shows what it may do`;
	return text;
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, username, key } = JSON.parse(resolved);
	const { name, secret } = token(username, key);
	const no = (status: number, words: string, wait?: number) =>
		fault(id, routes[id].method, status, words, { wait });
	if (!NAME.test(name))
		throw no(
			401,
			'the token ID was not accepted. It has the form user@realm!name, such as corsair@pve!agent.',
		);
	const target: Target = {
		base: server(baseUrl),
		headers: { Authorization: `PVEAPIToken=${name}=${secret}` },
		secrets: [secret],
	};
	const changes = routes[id].riskLevel !== 'read';
	let sentChange = false;
	const ask = async (sent: Loose, route: Partial<Route>) => {
		const now = { ...routes[id], ...route };
		const reads = now.riskLevel === 'read';
		if (!reads) sentChange = true;
		let status = 0;
		let words: string | undefined;
		const problem = (code: number, body: Raw): Problem => {
			status = code;
			const found = refusal(code, body);
			words = secret && found?.includes(secret) ? undefined : found;
			return { text: words };
		};
		try {
			return await run(id, now, target, sent, problem);
		} catch (error) {
			if (!(error instanceof ApiError) || !status) throw error;
			if (status === 401)
				throw no(
					401,
					'the token was not accepted. Check its ID and its secret, and that it has not expired.',
				);
			// Another node of the cluster did not take the request.
			if (status === 595)
				throw no(
					reads ? 503 : 400,
					`the node does not answer.${reads ? '' : NOTHING}`,
				);
			// The server says no with 500 too. It checks a request before it starts a task, so nothing was done then.
			if (
				status === 500 &&
				words &&
				(reads || !UNCLEAR.test(words) || WAITED.test(words))
			)
				throw no(
					reads && /does not exist|no such/i.test(words) ? 404 : 400,
					`${words}.${reads ? '' : NOTHING}`,
				);
			if (status >= 500 && !reads)
				throw new ProxmoxAPIError(
					id,
					`${words ?? 'the server had a fault'}. Check the outcome before retrying.`,
				);
			if (status >= 400 && status < 500 && status !== 429 && words)
				throw no(status, `${words}.${reads ? '' : NOTHING}`);
			throw error;
		}
	};
	const tools = new Tools(id, args, async (sent, route) => {
		try {
			return await ask(sent, route);
		} catch (error) {
			if (!changes || route.riskLevel !== 'read') throw error;
			// A change reads first. When that fails, nothing was sent yet. After the change, it is not known how it went.
			if (sentChange)
				throw new ProxmoxAPIError(
					id,
					'the change was sent, but the new state could not be read. Check the outcome before retrying.',
				);
			const status = error instanceof ApiError ? Number(error.status) : 0;
			const text =
				error instanceof ApiError
					? said(record(error.body).message)
					: undefined;
			throw no(
				status >= 400 && status < 500 && status !== 408 ? status : 424,
				`${text ?? 'the server could not be reached'}.${NOTHING}`,
				error instanceof ApiError ? error.retryAfter : undefined,
			);
		}
	});
	const work = async () => {
		try {
			return tidy(await perform(id, args, tools, name));
		} catch (error) {
			throw tools.told(error);
		}
	};
	if (routes[id].riskLevel === 'read') return work();
	// Changes to one guest go one after another, and so do those that take a new id. A copy is about both guests.
	const { vmid, new_vmid } = args;
	const fresh =
		vmid === undefined ||
		/^(?:vms|containers)\.create$|^guests\.clone$|^backups\.restore$/.test(id);
	const about = new Set(
		[fresh ? 'new' : undefined, vmid, new_vmid]
			.filter((one) => one !== undefined)
			.map(String),
	);
	return inTurn(
		[...about].map((one) => JSON.stringify([target.base, one])),
		work,
	);
}
