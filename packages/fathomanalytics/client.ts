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
	switch (id) {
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
