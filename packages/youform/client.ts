import { hidden, refuseExample, refuseHidden, refusePrinted } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// Laravel puts the refused fields in `errors`. Its messages can repeat a value, so only the names go on.
function problem(status: number, body: unknown, id: string): Problem {
	const { errors } = Object(body);
	return {
		text:
			status === 404 && id !== 'account.get'
				? 'no such record in your workspaces. A form is known by its slug, the code in its link'
				: status === 400 && id === 'submissions.list'
					? 'Youform refused the search. Partial submissions need a Pro plan, so try without is_complete'
					: undefined,
		fields: Object.keys(Object(errors)),
	};
}

/** The address a form reports to can hold a key of the system behind it. */
// Replies have passed no schema yet, so anything can come in.
function masked(form: unknown) {
	const row = Object(form);
	if (row.webhook_url) row.webhook_url = hidden(row.webhook_url);
	return row;
}

/** Sends one operation with an API token. */
export async function send(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	const target: Target = {
		base: 'https://app.youform.com/api',
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	if (id === 'webhooks.create') {
		refuseHidden(args.webhook_url);
		refuseExample(args.webhook_url);
		refusePrinted(args.signing_secret);
	}
	// In a form body, PHP can read the text "false" as true.
	const sent =
		id === 'submissions.setRefillLink'
			? { ...args, enable: args.enable ? 1 : 0 }
			: args;
	const reply = await run(id, routes[id], target, sent, problem);
	if (id === 'forms.get') masked(Object(reply).data);
	if (id === 'forms.list') {
		const { data } = Object(Object(reply).data);
		// Every form comes with all its questions twice, which makes one page megabytes long.
		if (Array.isArray(data))
			for (const row of data.map(masked)) {
				row.fields = undefined;
				row.draft_fields = undefined;
			}
	}
	return reply;
}
