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
	// Gandi itself adds two mailboxes that cost money after a year.
	if (id === 'domains.register' || id === 'domainTransfers.start')
		return { ...args, mailbox_optin: args.mailbox_optin ?? false };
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

/**
 * Who has the transfer code can move the domain away, a TSIG secret opens the zone,
 * and an HMAC key orders certificates on the subscription.
 */
const SECRETS: Record<string, string> = {
	'domains.get': 'authinfo',
	tsigKeys: 'secret',
	acme: 'eab_hmac',
};
// The reply is checked by the operation's output schema after this returns.
function closed(id: Id, reply: unknown): unknown {
	const name = SECRETS[id] ?? SECRETS[id.split('.')[0] ?? ''];
	if (!name) return reply;
	// One record of a reply that has passed no schema yet.
	const hide = (one: unknown) =>
		Object(one)[name] ? { ...Object(one), [name]: '[set]' } : one;
	if (Array.isArray(reply)) return reply.map(hide);
	const { items } = Object(reply);
	return Array.isArray(items)
		? { ...Object(reply), items: items.map(hide) }
		: hide(reply);
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { key, environment } = JSON.parse(resolved);
	const base = HOSTS[(environment || 'live').toLowerCase()];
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
