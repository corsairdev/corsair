import { routes } from './endpoints/routes';
import type { Problem } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// The body of a failed reply can be anything. Its text can hold customer data, so only field names are used.
function problem(status: number, body: unknown): Problem {
	const { errors } = Object(body);
	return {
		text:
			status === 401
				? 'the API key was not accepted. Keys that do not start with trpat_ or trsa_ stop working after January 31, 2027'
				: undefined,
		fields:
			errors && typeof errors === 'object' && !Array.isArray(errors)
				? Object.keys(errors)
				: undefined,
	};
}

/** Query values that belong to an operation and are not up to the caller. */
const QUERY: Partial<Record<Id, Record<string, string>>> = {
	'channels.listVoice': { type: 'voip' },
	'files.upload': { type: 'message' },
};
/** One call sends a message or writes a note, so each operation says which one it is. */
const BODY: Partial<Record<Id, Loose>> = {
	'messages.send': { internal_note: false },
	'messages.addNote': { internal_note: true },
};

/** Sends one operation with the API key. */
export async function send(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	// Journeys are on their own host, which takes no key: the ID of the journey is what lets a caller in.
	const journeys = id.startsWith('journeys.');
	const reply = await run(
		id,
		routes[id],
		{
			base: journeys
				? 'https://api.workflows.trengo.com'
				: 'https://app.trengo.com/api/v2',
			headers: journeys ? {} : { Authorization: `Bearer ${key}` },
			query: QUERY[id],
			secrets: [key],
		},
		{ ...args, ...BODY[id] },
		problem,
	);
	if (id !== 'channels.listVoice') return reply;
	// The password signs a phone in to the channel.
	const { data } = Object(reply);
	return Array.isArray(data)
		? {
				...Object(reply),
				data: data.map((channel) => ({ ...channel, password: undefined })),
			}
		: reply;
}
