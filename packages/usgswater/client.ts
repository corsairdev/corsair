import { ApiError, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import { localTime } from './endpoints/times';
import { explain, isBadKey } from './errors';

type QueryValue = string | number | boolean | string[] | undefined;
export type Request = {
	path: string;
	query?: Record<string, QueryValue>;
	/** For a list in the order of time. USGS refuses a second page of it. */
	sorted?: boolean;
	/** Adds the date and time at the station to each row. */
	local?: boolean;
	/** `file` returns the bytes as a file with this name. */
	file?: string;
};

const base = 'https://api.waterdata.usgs.gov';
const maxBytes = 32 * 1024 * 1024;

/** One path part. An ID can't change which address is called. */
export function segment(value: string | number) {
	const text = String(value);
	if (!text || text === '.' || text === '..' || /[/\\\u0000-\u001f]/.test(text))
		throw new Error('USGS Water IDs and names cannot contain a slash.');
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
				'The USGS Water reply is larger than 32 MB. Ask for fewer stations or a shorter time.',
			);
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}

type Page = {
	features: object[];
	links?: { rel?: string; href?: string }[];
	next?: string | null;
};
// The reply is not checked yet, so it can be anything.
const hasFeatures = (reply: unknown): reply is Page =>
	typeof reply === 'object' &&
	reply !== null &&
	'features' in reply &&
	Array.isArray(reply.features);
/** Some lists page by a cursor and others by an offset. The samples service sends a token. */
function nextCursor({ links = [], next }: Page) {
	const href = links.find((link) => link.rel === 'next')?.href;
	if (!href) return next ?? null;
	const { searchParams } = new URL(href);
	const offset = searchParams.get('offset');
	return searchParams.get('cursor') ?? (offset && `offset:${offset}`);
}
/** Turns next_cursor back into the input that USGS reads. */
export const pageAfter = (cursor = '') =>
	cursor.startsWith('offset:')
		? { offset: cursor.slice(7) }
		: { cursor: cursor || undefined };

const Rows = z
	.looseObject({
		properties: z.looseObject({
			monitoring_location_id: z.string(),
			time: z.string(),
			time_of_day: z.string().nullish(),
		}),
	})
	.array();
const Stations = z.object({
	features: z
		.object({
			id: z.string(),
			properties: z.object({ time_zone_abbreviation: z.string().nullish() }),
		})
		.array(),
});

/** Peaks carry the date in UTC, which can be the day after the one at the station. */
async function withLocalTimes(features: object[], key: string) {
	const rows = Rows.safeParse(features);
	// The operation's schema says what is wrong with such a reply.
	if (!rows.success) return features;
	const timed = rows.data.filter(({ properties }) => properties.time_of_day);
	const ids = [
		...new Set(timed.map((row) => row.properties.monitoring_location_id)),
	];
	const zones = new Map<string, string | null | undefined>();
	// One address holds 100 stations.
	for (let i = 0; i < ids.length; i += 100) {
		const reply = await send(
			{
				path: '/ogcapi/v1/collections/monitoring-locations/items',
				query: {
					id: ids.slice(i, i + 100).join(','),
					properties: 'time_zone_abbreviation',
					limit: 100,
					f: 'json',
				},
			},
			key,
		);
		const found = Stations.safeParse(reply);
		if (!found.success)
			throw new Error('USGS Water sent an unexpected reply at stations.');
		for (const { id, properties } of found.data.features)
			zones.set(id, properties.time_zone_abbreviation);
	}
	return rows.data.map(({ properties, ...row }) => {
		const { monitoring_location_id, time, time_of_day } = properties;
		const local = localTime(
			time,
			time_of_day,
			zones.get(monitoring_location_id),
		);
		return { ...row, properties: { ...properties, ...local } };
	});
}

// The reply can be any JSON. Each operation checks it with its own output schema.
export async function request(asked: Request, key: string): Promise<unknown> {
	const reply = await send(asked, key);
	if (asked.file || !hasFeatures(reply)) return reply;
	const next_cursor = nextCursor(reply);
	if (!asked.sorted) return { ...reply, next_cursor };
	const features = asked.local
		? await withLocalTimes(reply.features, key)
		: reply.features;
	return { ...reply, features, cut: next_cursor !== null };
}

// `unknown`, because the reply is checked against the schema of its operation only after this.
async function send(
	{ path, query = {}, file }: Request,
	key: string,
): Promise<unknown> {
	const url = new URL(base + path);
	for (const [name, value] of Object.entries(query))
		for (const one of Array.isArray(value) ? value : [value])
			if (one !== undefined) url.searchParams.append(name, String(one));
	const method = 'GET';
	const signal = AbortSignal.timeout(60_000);
	let response: Response;
	let bytes: Buffer;
	try {
		response = await fetch(url, {
			method,
			headers: {
				Accept: file ? '*/*' : 'application/json',
				'User-Agent': 'Corsair-USGSWater/0.1.0 (+https://corsair.dev)',
				...(key && { 'X-Api-Key': key }),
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
				'USGS Water did not answer within 60 seconds. Name stations, parameters and a shorter time.',
			);
		throw new Error('Could not reach USGS Water. Try again in a moment.');
	}
	if (!response.ok) {
		const text = bytes.toString('utf8');
		// A wrong key gets a 403. A 401 is what tells Corsair that the key is at fault.
		const status = isBadKey(text) ? 401 : response.status;
		throw new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
			`USGS Water answered ${status}. ${explain(status, text)}`,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	// The first line of a table names its columns. A web page or a message is not one, even in a 200.
	const isTable = /^\uFEFF?(?:"[^"\n]*"|\w+),[\w"]/;
	if (file && !isTable.test(bytes.subarray(0, 500).toString('utf8')))
		throw new Error('USGS Water did not send a table. Try again later.');
	if (file)
		return toFileOutput(bytes, 'text/csv', {
			filename: file,
			maxBytes,
			text: true,
		});
	try {
		return JSON.parse(bytes.toString('utf8'));
	} catch {
		throw new Error('USGS Water sent a reply that is not valid JSON.');
	}
}
