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
		'transactional messages are not turned on for this account. Ortto has to approve them, or send with non_transactional true',
	],
	[
		/created date is/i,
		'created is too long ago. Without data retention Ortto takes the last 90 days',
	],
	[/instance id is required/i, 'Ortto does not know this address'],
];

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

/** Ortto takes a file as base64 with its name and type, at most 1 MB once encoded. */
async function attached(asset: Loose | undefined) {
	if (!asset?.attachments) return asset;
	const attachments = await Promise.all(
		// The input schema of an attachment is FileInputSchema.
		(asset.attachments as FileInput[]).map(async (input) => {
			const { bytes, contentType, file } = await resolveFileInput(input, {
				maxBytes: 750 * 1024,
				httpsOnly: true,
			});
			return {
				filename: file.name,
				content_type: contentType,
				content: Buffer.from(bytes).toString('base64'),
			};
		}),
	);
	return { ...asset, attachments };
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
	let sent = args;
	if (id === 'messages.sendEmail') {
		// The input schema makes both of these objects.
		const { asset, emails } = args as {
			asset: Loose;
			emails: { asset?: Loose }[];
		};
		sent = {
			...args,
			asset: await attached(asset),
			emails: await Promise.all(
				emails.map(async (one) =>
					one.asset ? { ...one, asset: await attached(one.asset) } : one,
				),
			),
		};
	}
	return run(id, routes[id], target, sent, problem);
}
