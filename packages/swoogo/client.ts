import { ApiError } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Credentials } from './signin';
import { forget, tokenFor } from './signin';
import type { Problem, Route, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// A refused value comes as a list with its field and a sentence. The sentence can hold customer data, so only the names go on.
function problem(status: number, body: unknown): Problem {
	const rows = Array.isArray(body) ? body : Object(body).errors;
	return {
		fields: Array.isArray(rows)
			? rows.map((row) => Object(row).field)
			: undefined,
		text:
			status === 403
				? 'your user may not do this, or the record belongs to another account'
				: status === 404
					? 'there is no such record, or your user cannot see it'
					: undefined,
	};
}

/** Leaves out what works as a key: the codes that open a registration, and header values of webhooks. */
// Replies have passed no schema yet, so anything can come in.
function masked(id: Id, reply: unknown) {
	const group = id.split('.')[0]!;
	return JSON.parse(JSON.stringify(reply), (name, value) => {
		if (name === 'ext_token' || (name === 'secure_id' && group !== 'sessions'))
			return undefined;
		if (
			group.startsWith('webhook') &&
			name === 'headers' &&
			Array.isArray(value)
		)
			return value.map((row) =>
				Object(row).value ? { ...row, value: '[set]' } : row,
			);
		return group.startsWith('webhook') && name === 'url'
			? hidden(value)
			: value;
	});
}

/** Sends one operation, and once more with a new token when the token was refused. */
export async function send(resolved: string, id: Id, args: Loose) {
	const credentials: Credentials = JSON.parse(resolved);
	const route: Route = routes[id];
	if (id.startsWith('webhook')) refuseHidden(args.url, args.headers);
	const { custom_fields: custom, ...rest } = args;
	const input: Loose = route.spread
		? { ...rest, ...Object(custom) }
		: { ...args };
	// Swoogo reads this one list as JSON text.
	if (id === 'contacts.forget' && args.registrantIds)
		input.registrantIds = JSON.stringify(args.registrantIds);
	// Each record is known by its id, so a choice of fields keeps it.
	if (route.standard) {
		const chosen = String(args.fields ?? route.standard);
		input.fields = /(^|,)\s*id\s*(,|$)/.test(chosen) ? chosen : `id,${chosen}`;
	}
	const query: Record<string, string> = {
		// The same address adds the session, so this is what makes it a check.
		...(id === 'registrants.checkSession' && { validate_only: 'true' }),
	};
	const once = async (token: string) => {
		const target: Target = {
			base: 'https://api.swoogo.com/api/v1',
			headers: { Authorization: `Bearer ${token}` },
			query,
			secrets: [token, credentials.consumerSecret],
		};
		return masked(id, await run(id, route, target, input, problem));
	};
	const token = await tokenFor(id, credentials);
	try {
		return await once(token);
	} catch (error) {
		if (!(error instanceof ApiError) || error.status !== 401) throw error;
		// A refused token ran nothing.
		forget(credentials, token);
		return once(await tokenFor(id, credentials));
	}
}
