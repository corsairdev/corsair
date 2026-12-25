import { ApiError, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import { explain, isEmptyList } from './errors';

type QueryValue = string | number | boolean | undefined;
export type Request = {
	path: string;
	query?: Record<string, QueryValue>;
	/** `file` returns the bytes as a file with this name. */
	file?: string;
	/** The name of the list in the reply. */
	list?: string;
	/** Two fields that can hold the same ID. The list is read once by each, and the two are joined. */
	either?: [string, string];
};

const base = 'https://www.ebi.ac.uk/chembl/api/data';
const maxBytes = 32 * 1024 * 1024;

/** One path part. An ID can't change which address is called. */
export function segment(value: string | number) {
	const text = String(value);
	if (!text || text === '.' || text === '..' || /[/\\\u0000-\u001f]/.test(text))
		throw new Error('ChEMBL IDs and names cannot contain a slash.');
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
				'The ChEMBL reply is larger than 32 MB. Lower limit.',
			);
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}

const Page = z.looseObject({
	page_meta: z.looseObject({
		total_count: z.number(),
		next: z.string().nullish(),
		previous: z.string().nullish(),
	}),
});

/** The first element decides, or the DOCTYPE, which names it. Each comment and declaration before it is read once, so a long row of them takes no extra time. */
function isSvg(text: string) {
	const prolog = /\s+|<!--[\s\S]*?-->|<\?[\s\S]*?\?>/y;
	const root = /<svg[\s>]|<!DOCTYPE\s+svg[\s>[]/y;
	while (prolog.test(text)) root.lastIndex = prolog.lastIndex;
	return root.test(text);
}

// The reply can be any JSON. Each operation checks it with its own output schema.
export async function request(asked: Request): Promise<unknown> {
	const { either, list = '', query = {}, ...rest } = asked;
	const [first, second] = either ?? [];
	if (!first || !second || query[first] === undefined) return send(asked);
	const { [first]: id, ...others } = query;
	const one = Page.safeParse(await send({ ...rest, list, query }));
	const two = Page.safeParse(
		await send({ ...rest, list, query: { ...others, [second]: id } }),
	);
	// Without two pages there is no list, and the operation's schema refuses that.
	if (!one.success || !two.success) return undefined;
	const pages = [one.data.page_meta, two.data.page_meta];
	return {
		[list]: [one.data[list], two.data[list]].flat(),
		page_meta: {
			...one.data.page_meta,
			total_count: pages.reduce((sum, page) => sum + page.total_count, 0),
			// A link leads to the next page of one search only, so offset is the way to read on.
			next: undefined,
			previous: undefined,
		},
	};
}

// `unknown`, because the reply is checked against the schema of its operation only after this.
async function send({
	path,
	query = {},
	list,
	file,
}: Request): Promise<unknown> {
	const url = new URL(base + path);
	for (const [name, value] of Object.entries(query))
		if (value !== undefined) url.searchParams.set(name, String(value));
	const method = 'GET';
	const signal = AbortSignal.timeout(60_000);
	let response: Response;
	let bytes: Buffer;
	try {
		response = await fetch(url, {
			method,
			headers: {
				Accept: file ? '*/*' : 'application/json',
				'User-Agent': 'Corsair-ChEMBL/0.1.0 (+https://corsair.dev)',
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
				'ChEMBL did not answer within 60 seconds. Add a filter or lower limit.',
			);
		throw new Error('Could not reach ChEMBL. Try again in a moment.');
	}
	if (!response.ok) {
		const { status } = response;
		const text = bytes.toString('utf8');
		// Some lists answer 404 when the filters are fine and nothing matches them.
		if (list && isEmptyList(status, text))
			return {
				[list]: [],
				page_meta: {
					limit: query.limit ?? 20,
					offset: query.offset ?? 0,
					total_count: 0,
					next: null,
					previous: null,
				},
			};
		throw new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
			`ChEMBL answered ${status}. ${explain(status, text)}`,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	if (file && !isSvg(bytes.toString('utf8')))
		throw new Error('ChEMBL did not send a picture. Try again later.');
	if (file)
		return toFileOutput(bytes, 'image/svg+xml', {
			filename: file,
			maxBytes,
			text: true,
		});
	try {
		return JSON.parse(bytes.toString('utf8'));
	} catch {
		throw new Error('ChEMBL sent a reply that is not valid JSON.');
	}
}
