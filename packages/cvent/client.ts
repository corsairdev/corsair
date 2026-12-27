import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { Credentials } from './signin';
import { forget, host, tokenFor } from './signin';
import type { Problem } from './transport';
import { run } from './transport';
import { USED_UP } from './used-up';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

/** Cvent explains a fault in sentences, which can hold data. Two of them have a meaning of their own. */
// The body has passed no schema; nothing of it is repeated.
function problem(status: number, body: unknown): Problem {
	const message = String(Object(body).message);
	return {
		text:
			status === 403
				? 'the application lacks the scope for this, or the account does not have this part of Cvent'
				: status === 429 && /limit exceeded/i.test(message)
					? USED_UP
					: undefined,
	};
}

/** Sends one operation, and once more with a new token when the token was refused. */
async function request(resolved: string, id: Id, args: Loose) {
	const credentials: Credentials = JSON.parse(resolved);
	const once = (token: string) =>
		run(
			id,
			routes[id],
			{
				base: `${host(credentials)}/ea`,
				headers: { Authorization: `Bearer ${token}` },
				secrets: [token, credentials.clientSecret],
			},
			args,
			problem,
		);
	const token = await tokenFor(id, credentials);
	try {
		return await once(token);
	} catch (error) {
		// A refused token ran nothing.
		if (!(error instanceof ApiError) || error.status !== 401) throw error;
		forget(credentials, token);
		return once(await tokenFor(id, credentials));
	}
}

/** The path field that a body repeats as `id`. */
const SAME: Partial<Record<Id, string>> = {
	'events.setCustomField': 'customFieldId',
	'contacts.setCustomField': 'customFieldId',
	'sessions.setCustomField': 'customFieldId',
	'contacts.update': 'contactId',
	'contacts.setOptOut': 'contactId',
	'appointments.update': 'apptId',
	'orders.updateQuantityItem': 'quantityItemId',
};
/** Path fields that a body repeats as a record with an id. */
const AGAIN: Partial<Record<Id, Record<string, string>>> = {
	'exhibitors.create': { event: 'eventId' },
	'exhibitors.update': { event: 'eventId' },
	'exhibitors.addAdmin': { exhibitor: 'exhibitorId' },
	'exhibitors.addBoothStaff': { event: 'eventId', exhibitor: 'exhibitorId' },
	'transactions.recordOffline': { event: 'eventId' },
};

/** Government numbers, and links that open the registration of one person without a sign-in. */
const HIDDEN = new Set([
	'socialSecurityNumber',
	'passportNumber',
	'passport',
	'nationalIdentificationNumber',
	'redressNumber',
	'webLinks',
]);

/** The same fields by the names people read, as the history of a contact gives them. */
const HIDDEN_LABEL =
	/social\s*security|\bssn\b|passport|national\s*id|redress|web\s*links?/i;

/** Leaves the fields above out, wherever a record stands in a reply. */
// Replies have passed no schema yet, so anything can come in.
function shown(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(shown);
	if (typeof value !== 'object' || value === null) return value;
	// A line of a history names the field and carries its values under names of their own.
	const secret =
		'updatedFieldName' in value &&
		HIDDEN_LABEL.test(String(value.updatedFieldName));
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, part]) =>
			HIDDEN.has(name) ||
			(secret && (name === 'oldValue' || name === 'newValue'))
				? []
				: [[name, shown(part)]],
		),
	);
}

/** Sends one operation with the credentials of an application. */
export async function send(resolved: string, id: Id, args: Loose) {
	const same = SAME[id];
	const again = Object.entries(AGAIN[id] ?? {}).map(([name, from]) => [
		name,
		{ id: args[from] },
	]);
	return shown(
		await request(resolved, id, {
			...args,
			...(same && { id: args[same] }),
			...Object.fromEntries(again),
		}),
	);
}
