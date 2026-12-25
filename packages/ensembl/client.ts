import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { explain } from './errors';

type QueryValue = string | number | boolean | undefined;
export type Request = {
	path: string;
	/** The human genome to ask about. The older one has a server of its own. */
	assembly?: 'GRCh38' | 'GRCh37';
	/** A list is sent as one parameter for each value. */
	query?: Record<string, QueryValue | string[]>;
	/** A list of IDs or names. It only reads. */
	body?: object;
	/** Puts the reply under this name, so that there is room for what it leaves out. */
	wrap?: string;
	/** The bases that each variant expects in the genome. */
	check?: Reference[];
};
type Reference = { variant: string; place: string; bases: string };

const base = 'https://rest.ensembl.org';
const olderBase = 'https://grch37.rest.ensembl.org';
const maxBytes = 32 * 1024 * 1024;

/** One path part. An ID can't change which address is called. */
export function segment(value: string | number) {
	const text = String(value);
	if (!text || text === '.' || text === '..' || /[/\\\u0000-\u001f]/.test(text))
		throw new Error('Ensembl IDs and names cannot contain a slash.');
	return encodeURIComponent(text);
}

function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+(?:\.\d+)?$/.test(value)
		? Math.ceil(Number(value) * 1000)
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
}

async function read(response: Response) {
	const reader = response.body?.getReader();
	const chunks: Uint8Array[] = [];
	let size = 0;
	while (reader) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.byteLength;
		if (size > maxBytes) {
			void reader.cancel().catch(() => {});
			throw new RangeError(
				'The Ensembl reply is larger than 32 MB. Ask for a smaller region or fewer IDs.',
			);
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}

const Sequences = z.looseObject({ query: z.string(), seq: z.string() }).array();

/** Ensembl leaves a place that does not exist out of the reply, but answers 404 when all of them are. */
function noneFound(error: unknown) {
	if (error instanceof ApiError && error.status === 404) return [];
	throw error;
}

/** Ensembl predicts an effect even when the reference allele is not in the genome. This finds those variants, and the ones at a place that does not exist. */
async function wrongReferences(asked: Request, references: Reference[]) {
	const path = asked.path.replace(
		/^\/vep\/([^/]+)\/region$/,
		'/sequence/region/$1',
	);
	const wrong: string[] = [];
	const nowhere: string[] = [];
	// One call takes 50 places.
	for (let i = 0; i < references.length; i += 50) {
		const some = references.slice(i, i + 50);
		const regions = [...new Set(some.map(({ place }) => place))];
		const { assembly } = asked;
		const found = Sequences.safeParse(
			await send({ path, assembly, body: { regions } }).catch(noneFound),
		);
		if (!found.success)
			throw new Error('Ensembl sent an unexpected reply at sequence.');
		const bases = new Map(
			found.data.map(({ query, seq }) => [query, seq.toUpperCase()]),
		);
		for (const one of some) {
			const real = bases.get(one.place);
			// A place without bases in the reply does not exist. Ensembl would still call it intergenic.
			if (real === undefined) nowhere.push(one.variant);
			else if (real !== one.bases) wrong.push(one.variant);
		}
	}
	return { wrong, nowhere };
}

// The reply can be any JSON. Each operation checks it with its own output schema.
export async function request(asked: Request): Promise<unknown> {
	const { wrap, check, ...rest } = asked;
	if (!check || !wrap) {
		const reply = await send(rest);
		return wrap ? { [wrap]: reply } : reply;
	}
	const { wrong, nowhere } = await wrongReferences(rest, check);
	const variants = check
		.map(({ variant }) => variant)
		.filter(
			(variant) => !wrong.includes(variant) && !nowhere.includes(variant),
		);
	return {
		[wrap]: variants.length ? await send({ ...rest, body: { variants } }) : [],
		wrong_reference: wrong,
	};
}

// `unknown`, because the reply is checked against the schema of its operation only after this.
async function send({
	path,
	assembly,
	query = {},
	body,
}: Request): Promise<unknown> {
	const url = new URL((assembly === 'GRCh37' ? olderBase : base) + path);
	// The server is written in Perl, where the text "false" counts as true.
	for (const [name, value] of Object.entries(query))
		for (const one of Array.isArray(value) ? value : [value])
			if (one !== undefined)
				url.searchParams.append(
					name,
					String(typeof one === 'boolean' ? Number(one) : one),
				);
	const method = body ? 'POST' : 'GET';
	const signal = AbortSignal.timeout(60_000);
	let response: Response;
	let bytes: Buffer;
	try {
		response = await fetch(url, {
			method,
			body: body && JSON.stringify(body),
			headers: {
				Accept: 'application/json',
				...(body && { 'Content-Type': 'application/json' }),
				'User-Agent': 'Corsair-Ensembl/0.1.0 (+https://corsair.dev)',
			},
			credentials: 'omit',
			redirect: 'manual',
			signal,
		});
		bytes = await read(response);
	} catch (error) {
		if (error instanceof RangeError) throw error;
		if (signal.aborted)
			throw new Error(
				'Ensembl did not answer within 60 seconds. Ask for a smaller region, fewer IDs or a more exact term.',
			);
		throw new Error('Could not reach Ensembl. Try again in a moment.');
	}
	if (!response.ok) {
		const { status } = response;
		throw new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
			`Ensembl answered ${status}. ${explain(status, bytes.toString('utf8'))}`,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	try {
		return JSON.parse(bytes.toString('utf8'));
	} catch {
		throw new Error('Ensembl sent a reply that is not valid JSON.');
	}
}
