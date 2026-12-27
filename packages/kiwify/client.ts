import { ApiError } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Credentials } from './signin';
import { failure, forget, tokenFor } from './signin';
import type { Problem } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

/** Sends one operation, and once more with a new token when the token was refused. */
export async function request(resolved: string, id: Id, args: Loose) {
	const credentials: Credentials = JSON.parse(resolved);
	// The reference shows a refused token with status 400, and the service answers 401.
	let refused = false;
	const problem = (_status: number, body: unknown): Problem => {
		const { error, message } = Object(body);
		refused =
			error === 'auth_error' &&
			/token|no authentication/i.test(String(message));
		return {
			// Kiwify has fixed codes such as validation_error. Any other text could hold data.
			code: /^[a-z]{1,30}_error$/.test(String(error)) ? error : undefined,
			text:
				message === 'TRIAL_EVENT_PRODUCER_ONLY' ||
				error === 'TRIAL_EVENT_PRODUCER_ONLY'
					? 'trial and plan change events are only for your own products'
					: undefined,
		};
	};
	const once = (token: string) =>
		run(
			id,
			routes[id],
			{
				base: 'https://public-api.kiwify.com/v1',
				headers: {
					Authorization: `Bearer ${token}`,
					'x-kiwify-account-id': credentials.accountId,
				},
				secrets: [token, credentials.clientSecret],
			},
			args,
			problem,
		);
	// Anything can be thrown; only a refusal by Kiwify counts.
	const denied = (error: unknown) =>
		error instanceof ApiError && (error.status === 401 || refused);
	const token = await tokenFor(id, credentials);
	try {
		return await once(token);
	} catch (error) {
		if (!denied(error)) throw error;
		// A refused token ran nothing.
		forget(credentials, token);
		try {
			return await once(await tokenFor(id, credentials));
		} catch (again) {
			throw denied(again)
				? failure(id, 401, 'the API key or the account ID was not accepted')
				: again;
		}
	}
}

/** Shows of a webhook only the server it goes to, and leaves out the token that signs its events. */
// Replies have passed no schema yet, so anything can come in.
function shown(row: unknown, created = false) {
	const { token, ...rest } = Object(row);
	return {
		...rest,
		url: hidden(rest.url),
		...(created && token !== undefined && { token }),
	};
}

/** Sends one operation with an API key. */
export async function send(resolved: string, id: Id, args: Loose) {
	if (id === 'webhooks.create' || id === 'webhooks.update')
		refuseHidden(args.url, args.token);
	const reply = await request(resolved, id, args);
	if (!id.startsWith('webhooks.') || id === 'webhooks.delete') return reply;
	const { data } = Object(reply);
	if (id !== 'webhooks.list') return shown(reply, id === 'webhooks.create');
	return Array.isArray(data)
		? { ...Object(reply), data: data.map((row) => shown(row)) }
		: reply;
}
