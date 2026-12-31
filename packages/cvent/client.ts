import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { cventEndpointInputSchemas } from './endpoints/types';
import type { Credentials } from './signin';
import { forget, host, tokenFor } from './signin';
import type { Problem } from './transport';
import { CventAPIError, run } from './transport';
import { TOO_FAST, USED_UP } from './used-up';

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
				: status === 431
					? 'the application has more than 50 scopes, and Cvent refuses every call then. Take scopes away from it in the Cvent developer portal'
					: status === 429 && /limit exceeded/i.test(message)
						? USED_UP
						: status === 429 && /too many requests/i.test(message)
							? TOO_FAST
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
				base: `${host(id, credentials)}/ea`,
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

/** Government numbers, access codes, and links that open the registration or survey of one person without a sign-in. */
const HIDDEN = new Set([
	'socialSecurityNumber',
	'passportNumber',
	'passport',
	'nationalIdentificationNumber',
	'redressNumber',
	'knownTravelerNumber',
	'webLinks',
	'surveyUrl',
	'licenseCode',
]);

/** The same numbers by the names people read, as a history, a custom field or a question gives them. */
const HIDDEN_LABEL =
	/social\s*security|\bssn\b|passport|national\s*id|redress|known\s*travel/i;
/** What stands beside such a name. */
const ANSWERS = new Set([
	'value',
	'values',
	'secondaryValue',
	'compositeValue',
	'answer',
	'answers',
	'response',
	'responses',
	'oldValue',
	'newValue',
]);

/** Whether a record is the answer to a field or question that names a hidden number. */
// Replies have passed no schema yet, so anything can come in.
function secret(record: object) {
	const { updatedFieldName, name, fieldName, question, amount }: Loose = {
		...record,
	};
	if (/web\s*links?/i.test(String(updatedFieldName))) return true;
	// A discount has a name and a value too, beside its amount.
	const names = [
		updatedFieldName,
		amount === undefined && name,
		fieldName,
		...['name', 'text', 'shortText'].map((part) => Object(question)[part]),
	];
	return names.some(
		(label) => typeof label === 'string' && HIDDEN_LABEL.test(label),
	);
}

/** Leaves the fields above out, wherever a record stands in a reply. */
// Replies have passed no schema yet, so anything can come in.
function shown(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(shown);
	if (typeof value !== 'object' || value === null) return value;
	const answers = secret(value);
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, part]) =>
			HIDDEN.has(name) || (answers && ANSWERS.has(name))
				? []
				: [[name, shown(part)]],
		),
	);
}

/** Cvent blanks every value of a session that a save leaves out. So the save carries what is there, with the changes on top. */
async function wholeSession(
	resolved: string,
	{ sessionId, ...changes }: Loose,
) {
	const saved = Object(await request(resolved, 'sessions.get', { sessionId }));
	const eventId = Object(saved.event).id;
	if (
		String(saved.id).toLowerCase() !== String(sessionId).toLowerCase() ||
		!eventId ||
		!saved.title
	)
		throw new CventAPIError(
			'Cvent sessions.update: the session could not be read first, so nothing was changed.',
		);
	const kept = Object.keys(cventEndpointInputSchemas['sessions.update'].shape)
		.filter((name) => saved[name] !== undefined && saved[name] !== null)
		.map((name) => [name, saved[name]]);
	const place = Object(saved.location).id;
	return {
		...Object.fromEntries(kept),
		event: { id: eventId },
		// The code and name of a place can only be read.
		...(place && { location: { id: place } }),
		...Object.fromEntries(
			Object.entries(changes).filter(([, value]) => value !== undefined),
		),
		sessionId,
	};
}

/** Sends one operation with the credentials of an application. */
export async function send(resolved: string, id: Id, input: Loose) {
	const args =
		id === 'sessions.update' ? await wholeSession(resolved, input) : input;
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
