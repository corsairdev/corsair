import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

/** The secret key of a calendar, also when the whole link was copied. */
export function calendar(raw: string) {
	const key = raw
		.trim()
		.replace(/^https?:\/\/(www\.|api\.)?teamup\.com\//i, '')
		.replace(/[/?#].*$/, '');
	if (!/^ks[a-z0-9]{8,62}$/i.test(key))
		throw new Error(
			'Invalid Teamup calendar key. Copy a link from Settings > Sharing of your calendar, such as https://teamup.com/ks... The short calendar id does not work here.',
		);
	return key;
}

/** Errors of Teamup by their id, and what they mean. */
const REASONS: Partial<Record<string, string>> = {
	invalid_api_key: 'the API key was not accepted',
	login_required: 'the calendar key was not accepted',
	no_permission: 'the calendar link does not allow this',
	account_no_permission: 'the calendar link does not allow this',
	event_undo_expired: 'an event change can be undone for one hour only',
	event_validation_conflict:
		'the event was changed in the meantime, so read it again',
};

// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem {
	const { id } = Object(Object(body).error);
	return {
		code: id,
		text:
			REASONS[id] ??
			(status === 401 ? 'the calendar key was not accepted' : undefined),
	};
}

const HOST = 'https://api.teamup.com';
const unclear = (step: string) =>
	new Error(
		`Teamup Calendar attachments.upload: ${step}. No event was changed, so try again.`,
	);

/** Asks for an upload address, which is good for ten minutes, and sends the file there. */
async function upload(key: string, base: string, input: FileInput) {
	const asked = await fetch(`${base}/attachments/uploadurl`, {
		headers: { 'Teamup-Token': key, Accept: 'application/json' },
		redirect: 'manual',
		signal: AbortSignal.timeout(60_000),
	}).catch(() => undefined);
	if (!asked) throw unclear('no answer from the server');
	const location = asked.headers.get('Location') ?? '';
	const address = URL.canParse(location) ? new URL(location) : undefined;
	if (address?.protocol !== 'https:') {
		if (asked.ok) throw unclear('there was no address to send the file to');
		const { code, text } = problem(
			asked.status,
			await asked.json().catch(() => undefined),
		);
		throw refusal(
			'attachments.upload',
			code === 'invalid_api_key' ? 401 : asked.status,
			text,
		);
	}
	// Only now, so a file address is not visited for a key that Teamup refuses.
	const { file, bytes, contentType } = await resolveFileInput(input, {
		maxBytes: 25 * 1024 * 1024,
		httpsOnly: true,
	});
	// The address is signed, so the keys stay out of this request.
	const sent = await fetch(address, {
		method: 'POST',
		headers: { 'Content-Type': contentType },
		body: new Uint8Array(bytes),
		redirect: 'error',
		signal: AbortSignal.timeout(170_000),
	}).catch(() => undefined);
	if (!sent?.ok) throw unclear('the storage did not take the file');
	const stored = Object(await sent.json().catch(() => undefined));
	if (typeof stored.key !== 'string' || !stored.key)
		throw unclear('the storage did not name the file');
	return {
		name: file.name,
		size: Number(stored.size) || bytes.byteLength,
		mimetype: String(stored.type ?? contentType),
		path: stored.key,
		url: `https://files.teamup.com/attachments/${stored.key}`,
	};
}

function refusal(id: string, status: number, text = 'the request failed') {
	return new ApiError(
		{ method: 'GET', url: id },
		{
			url: id,
			ok: false,
			status,
			statusText: 'Request failed',
			body: undefined,
		},
		`Teamup Calendar ${id} failed (${status}): ${text}.`,
	);
}

/** Leaves out hashes of email addresses, which tell who somebody is even where the address is hidden. Custom fields stay as they are. */
// Replies have passed no schema yet, so anything can come in.
function withoutHashes(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(withoutHashes);
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, item]) =>
			name === 'email_hash'
				? []
				: [[name, name === 'custom' ? item : withoutHashes(item)]],
		),
	);
}

/** A record without its secret calendar key. */
function withoutKey(value: unknown) {
	if (typeof value !== 'object' || !value) return value;
	const { key, ...rest } = value as Loose;
	return rest;
}

/** An address as far as the host. Calendars put the private token of a feed in its path. */
// Replies have passed no schema yet, so anything can come in.
function origin(raw: unknown) {
	const address = hidden(raw);
	return typeof address === 'string'
		? address.replace(/^([a-z]+:\/\/[^/?]*)[/?][\s\S]+$/i, '$1/[set]')
		: address;
}

/** A sub-calendar without the secret part of the address it is filled from. */
function feed(value: unknown) {
	const { attributes } = Object(value);
	if (!attributes?.feed_url) return value;
	return {
		...Object(value),
		attributes: { ...attributes, feed_url: origin(attributes.feed_url) },
	};
}

// The reply has passed no schema yet, so anything can come in.
function shown(id: string, reply: unknown, secret: string) {
	const record = Object(reply);
	// The file can link back to the calendar with its secret key.
	if (id === 'events.exportIcs') {
		const file = String(reply);
		if (!/^\uFEFF?\s*BEGIN:VCALENDAR/i.test(file))
			throw new Error(
				'Teamup Calendar events.exportIcs: the answer is not a calendar file.',
			);
		return file.replaceAll(secret, 'calendar');
	}
	if (/^(events|comments|signups)\./.test(id)) return withoutHashes(reply);
	if (id === 'calendar.get' && record.configuration)
		return {
			...record,
			configuration: {
				...record.configuration,
				link: withoutKey(record.configuration.link),
				...(Array.isArray(record.configuration.subcalendars) && {
					subcalendars: record.configuration.subcalendars.map(feed),
				}),
			},
		};
	if (id === 'keys.list' && Array.isArray(record.keys))
		return { ...record, keys: record.keys.map(withoutKey) };
	if (['keys.get', 'keys.update'].includes(id) && record.key)
		return { ...record, key: withoutKey(record.key) };
	if (id === 'subcalendars.list' && Array.isArray(record.subcalendars))
		return { ...record, subcalendars: record.subcalendars.map(feed) };
	if (id.startsWith('subcalendars.') && record.subcalendar)
		return { ...record, subcalendar: feed(record.subcalendar) };
	return reply;
}

/** Adds what Teamup wants in every request of a kind. */
function prepare(id: string, args: Loose): Loose {
	if (id === 'events.create')
		return {
			signup_enabled: false,
			comments_enabled: false,
			attachments: [],
			...args,
		};
	if (id === 'events.update') {
		// The input schema of this field is a list of records.
		const files = (args.attachments ?? []) as Loose[];
		return {
			...args,
			id: String(args.eventId),
			notes: args.notes ?? '',
			rrule: args.rrule ?? '',
			// Files that are there stay without being named.
			attachments: files.filter((file) => 'path' in file || 'deleted' in file),
		};
	}
	if (id === 'reminders.setForEvent' || id === 'reminders.setDefaults') {
		const dropped =
			id === 'reminders.setDefaults'
				? ['event_id', 'res_id']
				: ['id', 'event_id', 'res_id', 'all_day'];
		// The input schema of this field is a list of records.
		const body = (args.body as Loose[]).map((reminder) =>
			Object.fromEntries(
				Object.entries(reminder).filter(([name]) => !dropped.includes(name)),
			),
		);
		return { ...args, body };
	}
	if (id === 'keys.create') return { subcalendar_permissions: {}, ...args };
	return args;
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	const { key, calendarKey } = JSON.parse(resolved);
	const secret = calendar(calendarKey);
	const base = `${HOST}/${secret}`;
	// The input schema of this operation is FileInputSchema.
	if (id === 'attachments.upload')
		return upload(key, base, args.file as FileInput);
	refuseHidden(args.feed_url);
	// This one is at another host and works without the API key.
	const page = id === 'events.exportIcs';
	let wrongKey = false;
	try {
		return shown(
			id,
			await run(
				id,
				routes[id],
				{
					base: page ? `https://teamup.com/${secret}` : base,
					headers: { ...(!page && { 'Teamup-Token': key }) },
					secrets: [key, secret],
				},
				prepare(id, args),
				(status, body) => {
					const found = problem(status, body);
					wrongKey = found.code === 'invalid_api_key';
					return found;
				},
			),
			secret,
		);
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		// Teamup answers 400 to a wrong API key.
		if (error.status === 400 && wrongKey)
			throw refusal(id, 401, REASONS.invalid_api_key);
		// Only the address of the calendar itself can be missing here.
		if (error.status === 404 && id === 'calendar.get')
			throw refusal(id, 401, 'there is no calendar with this calendar key');
		throw error;
	}
}
