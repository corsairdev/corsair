import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

const HOSTS: Record<string, string> = {
	live: 'https://api.gandi.net/v5',
	sandbox: 'https://api.sandbox.gandi.net/v5',
};
const REFUSED =
	'the access token is wrong or expired, or it does not allow this. Look at the token in the Gandi admin';

// The body of a refusal can be anything.
function problem(status: number, body: unknown): Problem {
	const { errors } = Object(body);
	return {
		text: status === 401 || status === 403 ? REFUSED : undefined,
		fields: (Array.isArray(errors) ? errors : []).map(
			(one) => Object(one).name,
		),
	};
}

function prepare(id: Id, { dry_run: _, ...args }: Loose): Loose {
	if (id === 'domains.resendReachabilityEmail')
		return { ...args, action: 'resend' };
	if (id === 'zoneKeys.restore') return { ...args, deleted: false };
	if (id === 'domainTemplates.apply') return { ...args, object_type: 'domain' };
	if (id === 'customers.release') {
		const { customer_id, ...rest } = args;
		return {
			...rest,
			action: 'release_resellee',
			params: { id: String(customer_id) },
		};
	}
	return args;
}

/** Who has the transfer code can move the domain away, and a TSIG secret opens the zone. */
function closed(id: Id, reply: unknown): unknown {
	const name =
		id === 'domains.get'
			? 'authinfo'
			: id.startsWith('tsigKeys.')
				? 'secret'
				: undefined;
	const hide = (one: unknown) =>
		name && Object(one)[name] ? { ...Object(one), [name]: '[set]' } : one;
	return Array.isArray(reply) ? reply.map(hide) : hide(reply);
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { key, environment = 'live' } = JSON.parse(resolved);
	const base = HOSTS[environment.toLowerCase()];
	if (!base) throw new AuthMissingError('gandi', 'environment');
	const route: Route = routes[id];
	const dry = args.dry_run === true;
	try {
		const reply = await run(
			id,
			// The answer to a check lists what is wrong with the values.
			dry ? { ...route, mixed: true } : route,
			{
				base,
				headers: {
					Authorization: `Bearer ${key}`,
					...(dry && { 'Dry-Run': '1' }),
				},
				secrets: [key],
			},
			prepare(id, args),
			problem,
		);
		return closed(id, reply);
	} catch (error) {
		// Gandi answers 403 to a wrong or expired token. Every working token may
		// read its own user, so a 403 here means that the token is not accepted.
		if (
			id === 'organizations.getUser' &&
			error instanceof ApiError &&
			error.status === 403
		)
			throw new ApiError(
				{ method: route.method, url: id },
				{
					url: id,
					ok: false,
					status: 401,
					statusText: 'Request failed',
					body: undefined,
				},
				error.message,
				{ retryAfter: error.retryAfter },
			);
		throw error;
	}
}
