import { hidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// The message of a refusal can repeat a value from the request, so only the name of the field in it goes on.
function problem(status: number, body: unknown): Problem {
	const { message } = Object(body);
	const words = [message]
		.flat()
		.filter((part) => typeof part === 'string')
		.join(' ');
	const field =
		/(?:Missing required field: |Unknown (?:parameter|field): |Invalid field: |^Invalid |^')([a-zA-Z][\w.]{1,40})\b/.exec(
			words,
		)?.[1];
	return {
		text:
			status === 401
				? 'the API key was not accepted, or the account is not active'
				: status === 403
					? 'the key lacks the role for this, or it cannot work on this client account'
					: undefined,
		fields: field ? [field] : [],
	};
}

/** The address of a webhook can hold a key of the system it goes to. */
// Replies have passed no schema yet, so anything can come in.
function masked(reply: unknown) {
	const { result } = Object(reply);
	for (const row of [result].flat())
		if (Object(row).targetUrl) row.targetUrl = hidden(row.targetUrl);
	return reply;
}

/** Sends one operation, with addresses as HYROS gives them. */
export async function request(resolved: string, id: Id, args: Loose) {
	const { key, accountId }: { key: string; accountId?: string } =
		JSON.parse(resolved);
	const target: Target = {
		base: 'https://api.hyros.com/v1',
		headers: {
			'API-Key': key,
			...(accountId && { 'Accessible-Account-Id': accountId }),
		},
		secrets: [key],
	};
	return run(id, routes[id], target, args, problem);
}

/** Sends one operation with an API key. */
export async function send(resolved: string, id: Id, args: Loose) {
	if (id === 'leads.setIdentity') {
		const { newEmail, ...rest } = args;
		return request(resolved, id, { ...rest, email: newEmail });
	}
	const reply = await request(resolved, id, args);
	return id.startsWith('webhooks.') ? masked(reply) : reply;
}
