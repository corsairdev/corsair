import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

/** The address of each region. People paste the address of the API or write the name of the region, so both work. */
const REGIONS: [RegExp, string][] = [
	[
		/^(us|default|global)?$|^(https:\/\/)?api\.ap3api\.com(\/|$)/,
		'https://api.ap3api.com/v1',
	],
	[
		/^(eu|europe)$|^(https:\/\/)?api\.eu\.ap3api\.com(\/|$)/,
		'https://api.eu.ap3api.com/v1',
	],
	[
		/^(au|australia)$|^(https:\/\/)?api\.au\.ap3api\.com(\/|$)/,
		'https://api.au.ap3api.com/v1',
	],
];

/** Ortto explains a refusal in a sentence that can hold a name, so the ones its help pages list are said in our words. */
const REASONS: [RegExp, string][] = [
	[
		/transactional \w+ feature not activated/i,
		'transactional messages are not turned on for this account, and Ortto has to approve them. non_transactional true is no way around that: it makes the message marketing, which is only for subscribed people and needs an unsubscribe link',
	],
	[
		/created date is/i,
		'created is too long ago. Without data retention Ortto takes the last 90 days',
	],
	[/instance id is required/i, 'Ortto does not know this address'],
];

// A failed reply has passed no schema, so its body can be anything.
function problem(status: number, body: unknown): Problem {
	const { error } = Object(body);
	const words = typeof error === 'string' ? error : '';
	return {
		text:
			status === 401
				? 'the API key was not accepted. A key works only in the region of its account: eu for Europe, au for Australia'
				: REASONS.find(([sentence]) => sentence.test(words))?.[1],
	};
}

const KB = 1024;
/** Ortto takes 1 MB for a file and 6 MB for a request, both as base64, which is a third longer than the file. */
const ONE_FILE = 750 * KB;
const ALL_FILES = 4 * KB * KB;
const REQUEST = 6_000_000;

/** Turns the attachments of an email, and of the people who get another one, into what Ortto takes. */
async function attached({
	asset,
	emails,
	...args
}: Loose & { asset: Loose; emails: { asset?: Loose }[] }) {
	let left = ALL_FILES;
	const ready = async (one: Loose) => {
		if (!one.attachments) return one;
		const attachments: Loose[] = [];
		// One after the other, so no more than one file too many is ever held.
		// The input schema of an attachment is FileInputSchema.
		for (const input of one.attachments as FileInput[]) {
			const { bytes, contentType, file } = await resolveFileInput(input, {
				maxBytes: ONE_FILE,
				httpsOnly: true,
			});
			left -= bytes.length;
			if (left < 0)
				throw new Error(
					'Ortto messages.sendEmail: the attachments are more than 4 MB together. Nothing was sent.',
				);
			attachments.push({
				filename: file.name,
				content_type: contentType,
				content: Buffer.from(bytes).toString('base64'),
			});
		}
		return { ...one, attachments };
	};
	const first = await ready(asset);
	const people: Loose[] = [];
	for (const one of emails)
		people.push(one.asset ? { ...one, asset: await ready(one.asset) } : one);
	const all = { ...args, asset: first, emails: people };
	// The HTML counts too, so the files can fit and the request still be too large.
	if (Buffer.byteLength(JSON.stringify(all)) > REQUEST)
		throw new Error(
			'Ortto messages.sendEmail: text and attachments are more than 6 MB together. Nothing was sent.',
		);
	return all;
}

/** Sends one operation with an API key. */
export async function send(resolved: string, id: Id, args: Loose) {
	const { key, region = '' }: { key: string; region?: string } =
		JSON.parse(resolved);
	const base = REGIONS.find(([name]) =>
		name.test(region.trim().toLowerCase()),
	)?.[1];
	if (!base) throw new Error('Ortto: region is us, eu or au.');
	const target: Target = {
		base,
		headers: { 'X-Api-Key': key },
		secrets: [key],
	};
	// The input schema makes both of these objects.
	const sent =
		id === 'messages.sendEmail'
			? await attached(args as Parameters<typeof attached>[0])
			: args;
	return run(id, routes[id], target, sent, problem);
}
