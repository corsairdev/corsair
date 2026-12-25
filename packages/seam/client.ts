import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// The body of a failed reply can be anything. Its message can name people and doors, so only the type is repeated.
function problem(_status: number, body: unknown): Problem {
	const { type, validation_errors: fields } = Object(Object(body).error);
	return {
		code: type,
		text: type === 'unauthorized' ? 'the API key was not accepted' : undefined,
		fields:
			fields && typeof fields === 'object'
				? Object.keys(fields).filter((name) => name !== '_errors')
				: undefined,
	};
}

const NEW_SESSION = ['clientSessions.create', 'clientSessions.getOrCreate'];
const SHOWS_LINK = [
	'accessMethods.get',
	'instantKeys.get',
	'userIdentities.generateInstantKey',
];

/** Whether a field signs somebody in or opens a door, where this operation should not show it. */
const secret = (id: string, name: string) =>
	name === 'client_session_token' ||
	// The address of a calendar feed is its password.
	name === 'ical_url' ||
	(name === 'token' && !NEW_SESSION.includes(id)) ||
	(name === 'instant_key_url' && !SHOWS_LINK.includes(id)) ||
	(name === 'secret' &&
		id.startsWith('webhooks.') &&
		id !== 'webhooks.create') ||
	(name === 'url' && id === 'connectWebviews.list');

// Replies have passed no schema yet, so anything can come in.
function clean(id: Id, value: unknown): unknown {
	if (Array.isArray(value)) return value.map((item) => clean(id, item));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !secret(id, name))
			.map(([name, item]) => [
				name,
				// What customers write there is theirs, whatever they call it.
				name.endsWith('custom_metadata')
					? item
					: name === 'url' && id.startsWith('webhooks.')
						? hidden(item)
						: clean(id, item),
			]),
	);
}

/** Sends one operation with the API key and returns the reply as it came. */
export async function request(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	return run(
		id,
		routes[id],
		{
			base: 'https://connect.getseam.com',
			headers: { Authorization: `Bearer ${key}` },
			secrets: [key],
		},
		args,
		problem,
	);
}

export async function send(resolved: string, id: Id, args: Loose) {
	if (id.startsWith('webhooks.')) refuseHidden(args.url);
	return clean(id, await request(resolved, id, args));
}
