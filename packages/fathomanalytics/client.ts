import { routes } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// https://usefathom.com/api/v1/errors
// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem {
	const { error, errors } = Object(body);
	const said = String(error);
	return {
		text:
			status === 401
				? 'the API token was not accepted'
				: status === 403
					? 'the account has reached its number of sites'
					: said.includes("doesn't have permission")
						? 'the API token does not have the permission for this'
						: Object(error).code === 'api_concurrency_limit_reached'
							? 'too many requests at the same time, wait for some to finish'
							: status === 400 && !Object.keys(Object(errors)).length
								? 'the request was not accepted. Fathom also says this when the subscription has ended, when the account is locked for an unpaid invoice or for going over its plan, and for an hourly report over more than 7 days'
								: undefined,
		fields: Object.keys(Object(errors)),
	};
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { key } = JSON.parse(resolved);
	const target: Target = {
		base: 'https://api.usefathom.com/v1',
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	const call = (values: Loose, query?: Target['query']) =>
		run(id, routes[id], { ...target, query }, values, problem);
	// The reply has passed no schema yet.
	const unsure = (text: string): never => {
		throw new Error(
			`Fathom Analytics ${id}: ${text} Check the outcome before retrying.`,
		);
	};
	switch (id) {
		case 'sites.setSharing': {
			const reply = await call(args);
			const { sharing } = Object(reply);
			if (sharing !== args.sharing)
				unsure(
					`the answer does not say that sharing is ${args.sharing} now${['none', 'private', 'public'].includes(sharing) ? `, but ${sharing}` : ''}.`,
				);
			return reply;
		}
		case 'sites.delete':
		case 'milestones.delete':
		case 'events.resetCurrency':
		case 'events.setCurrency': {
			const reply = await call(args);
			const { deleted, updated } = Object(reply);
			if ((id === 'events.setCurrency' ? updated : deleted) !== true)
				unsure('the answer does not say that it is done.');
			return reply;
		}
		case 'reports.currentVisitors':
			// Only true is documented, and a server can read the text "false" as yes.
			return call({ ...args, detailed: args.detailed || undefined });
		case 'sites.create':
			return call({ ...args, sharing: 'none' });
		case 'reports.traffic':
		case 'reports.events': {
			const { site_id, filters, ...rest } = args;
			const site = String(site_id);
			return call(
				{ ...rest, filters: filters && JSON.stringify(filters) },
				id === 'reports.events'
					? { entity: 'event', site_id: site }
					: { entity: 'pageview', entity_id: site },
			);
		}
		default:
			return call(args);
	}
}
