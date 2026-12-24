import { ApiError } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

/** Accepts the address as people copy it, and returns it without a trailing slash or /api. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	return url.origin + url.pathname.replace(/\/+$/, '').replace(/\/api$/, '');
}

const PERMISSION = /^Missing required permission: ([A-Za-z.]{1,60})$/;

// Immich answers a refused value with one entry per value, each with its path.
// https://github.com/immich-app/immich/blob/v4.0.1/server/src/middleware/global-exception.filter.ts
// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem {
	const { success, error, message, errors } = Object(body);
	// albums.addAssetsToMany says this with a good status.
	if (success === false)
		return {
			text:
				error === 'duplicate'
					? 'these albums hold all of these items already'
					: error === 'no_permission'
						? 'there are no such albums or items for this user'
						: undefined,
		};
	const missing = PERMISSION.exec(String(message))?.[1];
	return {
		text: missing
			? `the API key lacks the permission ${missing}`
			: status === 403
				? "the API key does not allow this, or it needs an administrator's key"
				: status === 400
					? 'a value was not accepted, or there is no such record for this user'
					: undefined,
		fields: Array.isArray(errors)
			? errors.map((error) => {
					const { path } = Object(error);
					return Array.isArray(path) ? path.join('.') : undefined;
				})
			: undefined,
	};
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	const { baseUrl, key } = JSON.parse(resolved);
	if (id.startsWith('workflows.')) refuseHidden(args);
	const target = {
		base: `${server(baseUrl)}/api`,
		headers: { 'x-api-key': key },
		secrets: [key],
	};
	const route: Route = routes[id];
	const values = prepare(id, args);
	// Immich drops the slug of a link when a change doesn't name one.
	// https://github.com/immich-app/immich/blob/v4.0.1/server/src/services/shared-link.service.ts
	if (id === 'sharedLinks.update' && values.slug === undefined) {
		const link = await run(
			'sharedLinks.get',
			routes['sharedLinks.get'],
			target,
			{ id: values.id },
			problem,
		);
		values.slug = Object(link).slug ?? null;
	}
	let old = false;
	try {
		return clean(
			id,
			await run(id, route, target, values, (status, body) => {
				old =
					status === 404 &&
					route.method === 'PATCH' &&
					/^Cannot PATCH \//.test(String(Object(body).message));
				return problem(status, body);
			}),
		);
	} catch (error) {
		// Immich 3 has PUT where Immich 4 has PATCH, with the same fields. It answered
		// that it has no such route, so nothing was changed yet.
		if (!old || !(error instanceof ApiError)) throw error;
		return clean(
			id,
			await run(id, { ...route, method: 'PUT' }, target, values, problem),
		);
	}
}

function prepare(id: string, args: Loose): Loose {
	if (id === 'assets.deletePermanently') return { ...args, force: true };
	// A search without any of these gets an answer of the old kind, which has no cursor.
	if (
		/^search\.(smart|metadata)$/.test(id) &&
		args.filter === undefined &&
		args.cursor === undefined &&
		args.orderBy === undefined
	)
		return { ...args, filter: {} };
	if (id === 'assets.upload' && args.metadata)
		return { ...args, metadata: JSON.stringify(args.metadata) };
	return { ...args };
}

// Passwords the server sends back with its settings and links, by their exact place.
function hide(place: unknown, field: string) {
	const record = Object(place);
	const value = record[field];
	if (value)
		record[field] = Array.isArray(value) ? value.map(() => '[set]') : '[set]';
}

// Runs before the schema of the operation checks the reply, so it can be anything.
function clean(id: string, reply: unknown) {
	const { oauth, notifications, appriseNotifications } = Object(reply);
	if (id === 'adminConfig.get') {
		hide(oauth, 'clientSecret');
		hide(notifications?.apprise, 'password');
		if (notifications?.apprise)
			notifications.apprise.url = hidden(notifications.apprise.url);
		hide(notifications?.smtp?.transport, 'password');
	}
	if (id === 'adminConfig.listFields' && Array.isArray(reply))
		for (const entry of reply) {
			const { key, sources } = Object(entry);
			const address = /apprise\.url$/i.test(key);
			if (!address && !/(secret|password)$/i.test(key)) continue;
			for (const place of [entry, ...(Array.isArray(sources) ? sources : [])])
				if (address) Object(place).value = hidden(Object(place).value);
				else hide(place, 'value');
		}
	if (/^sharedLinks\.(list|get|create|update)$/.test(id))
		for (const link of Array.isArray(reply) ? reply : [reply])
			hide(link, 'password');
	// A key without its secret is of no use, so the reply must not pass as complete.
	if (/^apiKeys\.(create|rotate)$/.test(id) && !Object(reply).secret)
		return { ...Object(reply), secret: undefined };
	// Addresses of notification services hold their tokens.
	if (/^(users|adminUsers)\.(get|update)Preferences$/.test(id))
		hide(appriseNotifications, 'urls');
	return id.startsWith('workflows.') ? steps(reply) : reply;
}

/** Settings of a workflow step can hold an address with a token. */
function steps(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(steps);
	if (typeof value === 'string')
		return /^https?:\/\//.test(value) ? hidden(value) : value;
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, item]) => [name, steps(item)]),
	);
}
