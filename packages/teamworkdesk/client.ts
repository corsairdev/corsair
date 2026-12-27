import { routes } from './endpoints/routes';
import { baseOf } from './site';
import type { Problem } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;

/** Desk answers with a list of faults, each with a short code such as E5. */
// The body has passed no schema; only its code is repeated.
function problem(status: number, body: unknown): Problem {
	const [first] = [Object(body).errors].flat();
	return {
		code: Object(first).code,
		text:
			status === 401
				? 'the API key was not accepted. Check the key and the site'
				: undefined,
	};
}

/** Passwords, keys and addresses that open a file without a sign-in. Desk can send them along with a record. */
const HIDDEN = new Set([
	'password',
	'smtpPassword',
	'smtpUsername',
	'token',
	'oauth2token',
	'oauth2tokens',
	'proxyKey',
	'downloadURL',
	's3Path',
	's3link',
	'ldKey',
	'socket_id',
	'loginString',
	'webhookendpoints',
]);

// Replies are checked by the output schemas afterwards.
function shown(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(shown);
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !HIDDEN.has(name))
			.map(([name, inner]) => [name, shown(inner)]),
	);
}

/** Sends one operation with an API key, to the site it belongs to. */
// Arguments and replies differ per operation; both are checked by its schemas.
export async function send(
	resolved: string,
	id: Id,
	args: Record<string, unknown>,
) {
	const { key, site }: { key: string; site: string } = JSON.parse(resolved);
	const route = routes[id];
	const answer = await run(
		id,
		route,
		{
			base: `${baseOf(site)}/desk/api`,
			headers: { Authorization: `Bearer ${key}` },
			secrets: [key],
		},
		args,
		problem,
	);
	// A file is not a record, so nothing in it is a field.
	return 'reply' in route ? answer : shown(answer);
}
