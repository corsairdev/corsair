import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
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

const MB = 1024 * 1024;
/** What Trengo takes for a WhatsApp template, by file name, with the limit in MB. */
const FILES: Record<string, { type: string; limit: number }> = {
	jpg: { type: 'image/jpeg', limit: 5 },
	jpeg: { type: 'image/jpeg', limit: 5 },
	png: { type: 'image/png', limit: 5 },
	mp4: { type: 'video/mp4', limit: 16 },
	pdf: { type: 'application/pdf', limit: 5 },
	docx: {
		type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
		limit: 5,
	},
};
const kindOf = (contentType = '', filename = '') => {
	const type = contentType.split(';')[0]!.trim().toLowerCase();
	// Many servers and callers don't name the type of a file. Then its name decides.
	if (!type || /^(application|binary)\/octet-stream$/.test(type))
		return FILES[/\.(\w+)$/.exec(filename)?.[1]?.toLowerCase() ?? ''];
	return Object.values(FILES).find((kind) => kind.type === type);
};

/** Reads the file and refuses what Trengo would refuse, before anything goes to Trengo. */
async function checkedFile(input: FileInput) {
	const { contentType, filename } = Object(input);
	const said = kindOf(contentType, filename);
	const file = await resolveFileInput(input, {
		maxBytes: (said?.limit ?? 16) * MB,
		httpsOnly: true,
	});
	const kind = kindOf(file.contentType, file.filename);
	if (!kind)
		throw new Error(
			'Trengo files.upload takes JPEG, PNG, MP4, PDF and DOCX files only. Give contentType if the file is one of them.',
		);
	if (file.bytes.byteLength > kind.limit * MB)
		throw new Error(
			`Trengo files.upload: this file is larger than the ${kind.limit} MB limit for its type.`,
		);
	return new File([file.file], file.filename, { type: kind.type });
}

/** Sends one operation with the API key. */
export async function send(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	// Journeys are on their own host, which takes no key: the ID of the journey is what lets a caller in.
	const journeys = id.startsWith('journeys.');
	const given =
		id === 'files.upload'
			? // The input schema for this field is FileInputSchema.
				{ file: await checkedFile(args.file as FileInput) }
			: args;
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
		{ ...given, ...BODY[id] },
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
