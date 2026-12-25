import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// Laravel puts the refused fields in `errors`; its messages can hold customer data, so only the names go on.
function problem(status: number, body: unknown): Problem {
	return {
		text:
			status === 403
				? 'the token lacks the scope for this, or your role in Bonzo does not allow it'
				: undefined,
		fields: Object.keys(Object(Object(body).errors)),
	};
}

/** The address a lead webhook calls back can hold a login or key of another system. */
// Replies have passed no schema yet, so anything can come in.
function masked(reply: unknown) {
	const { data } = Object(reply);
	for (const row of Array.isArray(data) ? data : [data])
		if (Object(row).callback_url) row.callback_url = hidden(row.callback_url);
	return reply;
}

/** Sends one operation with an API token. */
export async function send(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	const target: Target = {
		base: 'https://app.getbonzo.com/api',
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	const leads = id.startsWith('leadWebhooks.');
	if (leads) refuseHidden(args.callback_url);
	const reply = await run(id, routes[id], target, args, problem);
	return leads ? masked(reply) : reply;
}
