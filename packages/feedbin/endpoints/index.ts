import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { ORIGIN, responseBytes, scrubOutput, send } from '../client';
import type { FeedbinContext } from '../index';

const acknowledgement = z.object({
	ok: z.literal(true),
	status: z.number(),
	responseVerified: z.literal(false).optional(),
	response: z.unknown().optional(),
});
type Request = Parameters<typeof send>[1];
type Risk = 'read' | 'write' | 'destructive';

function actionableIssues(
	issues: readonly z.core.$ZodIssue[],
): z.core.$ZodIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union') return [issue];
		const nested = issue.errors
			.flat()
			.filter(
				(entry) => entry.code === 'unrecognized_keys' || entry.path.length > 0,
			);
		return nested.length
			? actionableIssues(nested).map((entry) => ({
					...entry,
					path: [...issue.path, ...entry.path],
				}))
			: [issue];
	});
}

function issueSummary(error: z.ZodError) {
	return actionableIssues(error.issues)
		.slice(0, 5)
		.map((issue) => {
			// Unknown input keys and keys in caller-defined JSON are arbitrary text.
			const path = issue.path
				.slice(0, 1)
				.filter(
					(part) =>
						typeof part === 'number' ||
						/^[a-z_\[\]-]{1,64}$/.test(String(part)),
				);
			return `${path.join('.') || 'input'}: ${issue.code === 'unrecognized_keys' ? 'contains unknown fields' : issue.message}`;
		})
		.join(', ');
}

async function decode(response: Response): Promise<unknown> {
	const bytes = await responseBytes(response);
	const text = Buffer.from(bytes).toString('utf8');
	return text.trim() ? JSON.parse(text) : undefined;
}

function ownedLocation(location: string | null, path: string) {
	if (!location) return undefined;
	try {
		const url = new URL(location, ORIGIN);
		if (
			url.origin !== ORIGIN ||
			url.username ||
			url.password ||
			url.hash ||
			url.search
		)
			return undefined;
		const id = new RegExp(`^/v2/${path}/([0-9]+)\\.json$`).exec(
			url.pathname,
		)?.[1];
		const value = id ? Number(id) : undefined;
		return value !== undefined && Number.isSafeInteger(value) && value > 0
			? value
			: undefined;
	} catch {
		return undefined;
	}
}

function pageMetadata(response: Response, path: string) {
	const result: {
		nextPage?: number;
		lastPage?: number;
		recordCount?: number;
		etag?: string;
		lastModified?: string;
	} = {};
	const link =
		response.headers.get('Link') ?? response.headers.get('Links') ?? '';
	for (const match of link
		.slice(0, 16_384)
		.matchAll(/<([^>]+)>;\s*rel="(next|last)"/g)) {
		try {
			const url = new URL(match[1] ?? '', ORIGIN);
			if (
				url.origin !== ORIGIN ||
				url.username ||
				url.password ||
				url.pathname !== path
			)
				continue;
			const page = Number(url.searchParams.get('page'));
			if (Number.isSafeInteger(page) && page > 0) {
				if (match[2] === 'next') result.nextPage = page;
				else result.lastPage = page;
			}
		} catch {
			continue;
		}
	}
	const rawCount = response.headers.get('X-Feedbin-Record-Count');
	const count = rawCount === null ? -1 : Number(rawCount);
	if (Number.isSafeInteger(count) && count >= 0) result.recordCount = count;
	const etag = response.headers.get('ETag');
	const lastModified = response.headers.get('Last-Modified');
	if (etag && etag.length <= 512) result.etag = etag;
	if (lastModified && lastModified.length <= 128)
		result.lastModified = lastModified;
	return result;
}

type EndpointResult<Level extends Risk, Output> = Level extends 'read'
	? Output
	: Output | z.output<typeof acknowledgement>;

function operation<
	Input extends z.ZodType,
	Output extends z.ZodType,
	Level extends Risk,
>(
	id: string,
	riskLevel: Level,
	description: string,
	input: Input,
	documented: Output,
	wire: (input: z.output<Input>) => Request,
) {
	const readOnly = riskLevel === 'read';
	const output = readOnly ? documented : z.union([documented, acknowledgement]);
	const endpoint: CorsairEndpoint<
		FeedbinContext,
		z.input<Input>,
		z.output<Output> | z.output<typeof acknowledgement>
	> = async (ctx, raw) => {
		const valid = input.safeParse(raw ?? {});
		if (!valid.success)
			throw new Error(
				`Invalid Feedbin input for ${id}. ${issueSummary(valid.error)}`,
			);
		const [email = '', key = ''] = ctx.key.split('\n');
		const request = wire(valid.data);
		const response = await send({ key, email }, request);
		const secrets = [key, Buffer.from(`${email}:${key}`).toString('base64')];
		const received = request.location
			? ownedLocation(response.headers.get('Location'), request.location)
			: undefined;
		const status = response.status;
		const metadata = request.page
			? (scrubOutput(pageMetadata(response, request.path), secrets) as object)
			: {};
		let decoded: unknown;
		let readable = true;
		try {
			decoded = scrubOutput(await decode(response), secrets);
		} catch {
			if (readOnly)
				throw new Error(`Could not decode the Feedbin ${id} response`);
			readable = false;
		}
		if (status === 304 && request.page)
			decoded = { notModified: true, ...metadata };
		else if (request.page && Array.isArray(decoded))
			decoded = { entries: decoded, ...metadata };
		else if (
			request.statusOnly ||
			(received !== undefined && decoded === undefined)
		)
			decoded = {
				ok: true,
				status,
				...(received === undefined ? {} : { id: received }),
			};
		const parsed = documented.safeParse(decoded);
		if (parsed.success) return parsed.data;
		if (!readOnly)
			return {
				ok: true,
				status,
				responseVerified: false,
				...(readable && decoded !== undefined
					? { response: scrubOutput(decoded, secrets, true) }
					: {}),
			};
		if (decoded === undefined)
			throw new Error(`Feedbin ${id} returned an empty response body`);
		throw new Error(
			`Feedbin ${id} response did not match its documented shape. ${issueSummary(parsed.error)}`,
		);
	};
	return {
		endpoint: endpoint as CorsairEndpoint<
			FeedbinContext,
			z.input<Input>,
			EndpointResult<Level, z.output<Output>>
		>,
		input,
		output,
		riskLevel,
		description,
	};
}

const id = z.int().positive();
const text = z.string().min(1);
const flag = z.boolean().optional();
const limit = z.int().min(1).max(100);
const extended = z.literal('extended');
const time = z.iso.datetime({ offset: true });
const website = z.url({ protocol: /^https?$/ });
const feed = z.looseObject({
	id,
	feed_url: z.string().nullish(),
	site_url: z.string().nullish(),
	title: z.string().nullish(),
});
const subscription = feed.extend({
	feed_id: id,
	created_at: z.string().nullish(),
});
const choice = z.looseObject({ feed_url: text, title: z.string().nullish() });
const locationAck = z.object({ ok: z.literal(true), status: z.int(), id });
const entry = z.looseObject({
	id,
	feed_id: id,
	title: z.string().nullish(),
	author: z.string().nullish(),
	summary: z.string().nullish(),
	content: z.string().nullish(),
	url: z.string().nullish(),
	extracted_content_url: z.string().nullish(),
	published: z.string().nullish(),
	created_at: z.string().nullish(),
	content_diff: z.string().nullish(),
	original: z
		.looseObject({
			id: id.optional(),
			title: z.string().nullish(),
			content: z.string().nullish(),
		})
		.nullish(),
	images: z.json().optional(),
	enclosure: z.json().optional(),
	json_feed: z.json().optional(),
});
const cacheFields = {
	etag: z
		.string()
		.regex(/^[^\r\n]{1,512}$/)
		.optional(),
	modifiedSince: z
		.string()
		.regex(/^[^\r\n]{1,128}$/)
		.optional(),
};
const pagination = z.object({
	nextPage: id.optional(),
	lastPage: id.optional(),
	recordCount: z.int().nonnegative().optional(),
	etag: z.string().optional(),
	lastModified: z.string().optional(),
});
const unchanged = pagination.extend({ notModified: z.literal(true) });
const entryPage = z.union([
	pagination.extend({ entries: z.array(entry) }),
	unchanged,
]);
const searchPage = z.union([
	pagination.extend({ entries: z.union([z.array(id), z.array(entry)]) }),
	unchanged,
]);
const tagging = z.looseObject({ id, feed_id: id, name: text });
const savedSearch = z.looseObject({
	id,
	name: text,
	query: z.string().nullish(),
});
const importJob = z.looseObject({
	id,
	complete: z.boolean(),
	created_at: z.string().nullish(),
	import_items: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				feed_url: z.string().nullish(),
				status: z.enum(['pending', 'complete', 'failed']),
			}),
		)
		.optional(),
});
const icon = z.object({ host: text, url: text });
const opmlInput = z
	.string()
	.max(2 * 1024 * 1024)
	.refine(
		(value) =>
			/^\s*(?:<\?xml[^>]*\?>\s*)?<opml(?:\s|>)/i.test(value) &&
			!/<!DOCTYPE|<!ENTITY/i.test(value),
		'Provide an OPML document without external entity declarations',
	);

const operations = {
	'account.verify': operation(
		'account.verify',
		'read',
		'Verify the connected Feedbin credentials using the authentication status.',
		z.strictObject({}),
		acknowledgement,
		() => ({
			method: 'GET',
			path: '/v2/authentication.json',
			statusOnly: true,
		}),
	),
	'subscriptions.list': operation(
		'subscriptions.list',
		'read',
		'List subscriptions and optionally return feed metadata from extended mode.',
		z.strictObject({ since: time.optional(), mode: extended.optional() }),
		z.array(subscription),
		(input) => ({
			method: 'GET',
			path: '/v2/subscriptions.json',
			query: { since: input.since, mode: input.mode },
		}),
	),
	'subscriptions.get': operation(
		'subscriptions.get',
		'read',
		'Read the subscription with the specified subscription ID.',
		z.strictObject({ id }),
		subscription,
		(input) => ({
			method: 'GET',
			path: `/v2/subscriptions/${input.id}.json`,
			errorPath: '/v2/subscriptions/{id}.json',
		}),
	),
	'subscriptions.create': operation(
		'subscriptions.create',
		'destructive',
		'Subscribe to a feed by URL or look up feed choices by hostname or search text. Multiple candidates are returned as a list.',
		z.strictObject({ feed_url: text }),
		z.union([subscription, z.array(choice), locationAck]),
		(input) => ({
			method: 'POST',
			path: '/v2/subscriptions.json',
			body: { feed_url: input.feed_url },
			discovery: true,
			timeoutMs: 90_000,
			location: 'subscriptions',
		}),
	),
	'subscriptions.update': operation(
		'subscriptions.update',
		'destructive',
		'Change the display title of an existing subscription.',
		z.strictObject({ id, title: text }),
		subscription,
		(input) => ({
			method: 'PATCH',
			path: `/v2/subscriptions/${input.id}.json`,
			errorPath: '/v2/subscriptions/{id}.json',
			body: { title: input.title },
		}),
	),
	'subscriptions.delete': operation(
		'subscriptions.delete',
		'destructive',
		'Remove a subscription by its subscription ID.',
		z.strictObject({ id }),
		acknowledgement,
		(input) => ({
			method: 'DELETE',
			path: `/v2/subscriptions/${input.id}.json`,
			errorPath: '/v2/subscriptions/{id}.json',
			statusOnly: true,
		}),
	),
	'feeds.get': operation(
		'feeds.get',
		'read',
		'Read feed metadata by its feed ID.',
		z.strictObject({ id }),
		feed,
		(input) => ({
			method: 'GET',
			path: `/v2/feeds/${input.id}.json`,
			errorPath: '/v2/feeds/{id}.json',
		}),
	),
	'entries.list': operation(
		'entries.list',
		'read',
		'Retrieve a page of account entries. Repeat the same filters with nextPage to continue. A conditional request can return notModified.',
		z.strictObject({
			...cacheFields,
			ids: z.array(id).min(1).max(100).optional(),
			page: id.optional(),
			per_page: limit.optional(),
			since: time.optional(),
			read: flag,
			starred: flag,
			mode: extended.optional(),
			include_original: flag,
			include_enclosure: flag,
			include_content_diff: flag,
		}),
		entryPage,
		(input) => ({
			method: 'GET',
			path: '/v2/entries.json',
			query: {
				ids: input.ids?.join(','),
				page: input.page,
				per_page: input.per_page,
				since: input.since,
				read: input.read,
				starred: input.starred,
				mode: input.mode,
				include_original: input.include_original,
				include_enclosure: input.include_enclosure,
				include_content_diff: input.include_content_diff,
			},
			page: true,
			cache: { etag: input.etag, modified: input.modifiedSince },
		}),
	),
	'entries.listByFeed': operation(
		'entries.listByFeed',
		'read',
		'Retrieve a page of entries for a single subscribed feed, optionally limiting the date or reading state.',
		z.strictObject({
			...cacheFields,
			id,
			page: id.optional(),
			per_page: limit.optional(),
			since: time.optional(),
			read: flag,
			starred: flag,
			mode: extended.optional(),
			include_original: flag,
			include_enclosure: flag,
			include_content_diff: flag,
		}),
		entryPage,
		(input) => ({
			method: 'GET',
			path: `/v2/feeds/${input.id}/entries.json`,
			errorPath: '/v2/feeds/{id}/entries.json',
			query: {
				page: input.page,
				per_page: input.per_page,
				since: input.since,
				read: input.read,
				starred: input.starred,
				mode: input.mode,
				include_original: input.include_original,
				include_enclosure: input.include_enclosure,
				include_content_diff: input.include_content_diff,
			},
			page: true,
			cache: { etag: input.etag, modified: input.modifiedSince },
		}),
	),
	'entries.get': operation(
		'entries.get',
		'read',
		'Read one entry and request original, enclosure, or diff metadata when needed.',
		z.strictObject({
			id,
			mode: extended.optional(),
			include_original: flag,
			include_enclosure: flag,
			include_content_diff: flag,
		}),
		entry,
		(input) => ({
			method: 'GET',
			path: `/v2/entries/${input.id}.json`,
			errorPath: '/v2/entries/{id}.json',
			query: {
				mode: input.mode,
				include_original: input.include_original,
				include_enclosure: input.include_enclosure,
				include_content_diff: input.include_content_diff,
			},
		}),
	),
	'unreadEntries.list': operation(
		'unreadEntries.list',
		'read',
		'List unread entries by entry ID.',
		z.strictObject({}),
		z.array(id),
		() => ({ method: 'GET', path: '/v2/unread_entries.json' }),
	),
	'unreadEntries.markUnread': operation(
		'unreadEntries.markUnread',
		'destructive',
		'Mark the entry IDs as unread. The response contains the IDs that were changed.',
		z.strictObject({ unread_entries: z.array(id).min(1).max(1000) }),
		z.array(id),
		(input) => ({
			method: 'POST',
			path: '/v2/unread_entries.json',
			body: { unread_entries: input.unread_entries },
		}),
	),
	'unreadEntries.markRead': operation(
		'unreadEntries.markRead',
		'destructive',
		'Mark the entry IDs as read. The response contains the IDs that were changed.',
		z.strictObject({ unread_entries: z.array(id).min(1).max(1000) }),
		z.array(id),
		(input) => ({
			method: 'DELETE',
			path: '/v2/unread_entries.json',
			body: { unread_entries: input.unread_entries },
		}),
	),
	'starredEntries.list': operation(
		'starredEntries.list',
		'read',
		'List starred entries by entry ID.',
		z.strictObject({}),
		z.array(id),
		() => ({ method: 'GET', path: '/v2/starred_entries.json' }),
	),
	'starredEntries.star': operation(
		'starredEntries.star',
		'destructive',
		'Star the entry IDs. The response contains the IDs that were changed.',
		z.strictObject({ starred_entries: z.array(id).min(1).max(1000) }),
		z.array(id),
		(input) => ({
			method: 'POST',
			path: '/v2/starred_entries.json',
			body: { starred_entries: input.starred_entries },
		}),
	),
	'starredEntries.unstar': operation(
		'starredEntries.unstar',
		'destructive',
		'Remove the stars from the entry IDs. The response contains the IDs that were changed.',
		z.strictObject({ starred_entries: z.array(id).min(1).max(1000) }),
		z.array(id),
		(input) => ({
			method: 'DELETE',
			path: '/v2/starred_entries.json',
			body: { starred_entries: input.starred_entries },
		}),
	),
	'recentlyReadEntries.list': operation(
		'recentlyReadEntries.list',
		'read',
		'List recently read entries by entry ID.',
		z.strictObject({}),
		z.array(id),
		() => ({ method: 'GET', path: '/v2/recently_read_entries.json' }),
	),
	'recentlyReadEntries.record': operation(
		'recentlyReadEntries.record',
		'destructive',
		'Record the entries in the recently-read history. The response contains the IDs that were changed.',
		z.strictObject({ recently_read_entries: z.array(id).min(1).max(1000) }),
		z.array(id),
		(input) => ({
			method: 'POST',
			path: '/v2/recently_read_entries.json',
			body: { recently_read_entries: input.recently_read_entries },
		}),
	),
	'updatedEntries.list': operation(
		'updatedEntries.list',
		'read',
		'List updated entries by entry ID.',
		z.strictObject({ since: time.optional() }),
		z.array(id),
		(input) => ({
			method: 'GET',
			path: '/v2/updated_entries.json',
			query: { since: input.since },
		}),
	),
	'updatedEntries.markRead': operation(
		'updatedEntries.markRead',
		'destructive',
		'Acknowledge the specified updated entry IDs. The response contains the IDs that were changed.',
		z.strictObject({ updated_entries: z.array(id).min(1).max(1000) }),
		z.array(id),
		(input) => ({
			method: 'DELETE',
			path: '/v2/updated_entries.json',
			body: { updated_entries: input.updated_entries },
		}),
	),
	'taggings.list': operation(
		'taggings.list',
		'read',
		'List feed-to-tag associations.',
		z.strictObject({}),
		z.array(tagging),
		() => ({ method: 'GET', path: '/v2/taggings.json' }),
	),
	'taggings.get': operation(
		'taggings.get',
		'read',
		'Read a specific tag association.',
		z.strictObject({ id }),
		tagging,
		(input) => ({
			method: 'GET',
			path: `/v2/taggings/${input.id}.json`,
			errorPath: '/v2/taggings/{id}.json',
		}),
	),
	'taggings.create': operation(
		'taggings.create',
		'destructive',
		'Tag a feed. For an existing association, read the returned ID.',
		z.strictObject({ feed_id: id, name: text }),
		z.union([tagging, locationAck]),
		(input) => ({
			method: 'POST',
			path: '/v2/taggings.json',
			body: { feed_id: input.feed_id, name: input.name },
			location: 'taggings',
		}),
	),
	'taggings.delete': operation(
		'taggings.delete',
		'destructive',
		'Remove a tag association without altering other associations.',
		z.strictObject({ id }),
		acknowledgement,
		(input) => ({
			method: 'DELETE',
			path: `/v2/taggings/${input.id}.json`,
			errorPath: '/v2/taggings/{id}.json',
			statusOnly: true,
		}),
	),
	'tags.rename': operation(
		'tags.rename',
		'destructive',
		'Rename a tag and return the resulting associations.',
		z.strictObject({ old_name: text, new_name: text }),
		z.array(tagging),
		(input) => ({
			method: 'POST',
			path: '/v2/tags.json',
			body: { old_name: input.old_name, new_name: input.new_name },
		}),
	),
	'tags.delete': operation(
		'tags.delete',
		'destructive',
		'Delete a tag and return the remaining associations.',
		z.strictObject({ name: text }),
		z.array(tagging),
		(input) => ({
			method: 'DELETE',
			path: '/v2/tags.json',
			body: { name: input.name },
		}),
	),
	'savedSearches.list': operation(
		'savedSearches.list',
		'read',
		'List the saved search definitions.',
		z.strictObject({}),
		z.array(savedSearch),
		() => ({ method: 'GET', path: '/v2/saved_searches.json' }),
	),
	'savedSearches.results': operation(
		'savedSearches.results',
		'read',
		'Page through matching entry IDs or retrieve the full matching entries.',
		z.strictObject({
			...cacheFields,
			id,
			page: id.optional(),
			include_entries: flag,
		}),
		searchPage,
		(input) => ({
			method: 'GET',
			path: `/v2/saved_searches/${input.id}.json`,
			errorPath: '/v2/saved_searches/{id}.json',
			query: { page: input.page, include_entries: input.include_entries },
			page: true,
			cache: { etag: input.etag, modified: input.modifiedSince },
		}),
	),
	'savedSearches.create': operation(
		'savedSearches.create',
		'destructive',
		'Create a saved search with a name and query.',
		z.strictObject({ name: text, query: text }),
		z.union([savedSearch, locationAck]),
		(input) => ({
			method: 'POST',
			path: '/v2/saved_searches.json',
			body: { name: input.name, query: input.query },
			location: 'saved_searches',
		}),
	),
	'savedSearches.update': operation(
		'savedSearches.update',
		'destructive',
		'Change the name or query of a saved search.',
		z
			.strictObject({ id, name: text.optional(), query: text.optional() })
			.refine(
				(value) => !!(value.name || value.query),
				'Supply a name or query',
			),
		savedSearch,
		(input) => ({
			method: 'PATCH',
			path: `/v2/saved_searches/${input.id}.json`,
			errorPath: '/v2/saved_searches/{id}.json',
			body: { name: input.name, query: input.query },
		}),
	),
	'savedSearches.delete': operation(
		'savedSearches.delete',
		'destructive',
		'Remove the selected saved search.',
		z.strictObject({ id }),
		acknowledgement,
		(input) => ({
			method: 'DELETE',
			path: `/v2/saved_searches/${input.id}.json`,
			errorPath: '/v2/saved_searches/{id}.json',
			statusOnly: true,
		}),
	),
	'pages.create': operation(
		'pages.create',
		'destructive',
		'Save an article URL as an entry. The title is used if Feedbin cannot find a title.',
		z.strictObject({ url: website, title: text.optional() }),
		entry,
		(input) => ({
			method: 'POST',
			path: '/v2/pages.json',
			body: { url: input.url, title: input.title },
			timeoutMs: 90_000,
		}),
	),
	'pages.delete': operation(
		'pages.delete',
		'destructive',
		'Remove the saved page with the specified entry ID.',
		z.strictObject({ id }),
		acknowledgement,
		(input) => ({
			method: 'DELETE',
			path: `/v2/pages/${input.id}.json`,
			errorPath: '/v2/pages/{id}.json',
			statusOnly: true,
		}),
	),
	'imports.create': operation(
		'imports.create',
		'destructive',
		'Submit an OPML document and return the import ID for status polling.',
		z.strictObject({ opml: opmlInput }),
		importJob,
		(input) => ({
			method: 'POST',
			path: '/v2/imports.json',
			body: input.opml,
			timeoutMs: 90_000,
		}),
	),
	'imports.list': operation(
		'imports.list',
		'read',
		'List OPML imports and whether they have finished.',
		z.strictObject({}),
		z.array(importJob),
		() => ({ method: 'GET', path: '/v2/imports.json' }),
	),
	'imports.get': operation(
		'imports.get',
		'read',
		'Read an OPML import and the pending, complete, or failed status of its entries.',
		z.strictObject({ id }),
		importJob,
		(input) => ({
			method: 'GET',
			path: `/v2/imports/${input.id}.json`,
			errorPath: '/v2/imports/{id}.json',
		}),
	),
	'icons.list': operation(
		'icons.list',
		'read',
		'List icons for the account subscriptions.',
		z.strictObject({}),
		z.array(icon),
		() => ({ method: 'GET', path: '/v2/icons.json' }),
	),
} as const;
export const feedbinEndpoints = {
	account: { verify: operations['account.verify'].endpoint },
	subscriptions: {
		list: operations['subscriptions.list'].endpoint,
		get: operations['subscriptions.get'].endpoint,
		create: operations['subscriptions.create'].endpoint,
		update: operations['subscriptions.update'].endpoint,
		delete: operations['subscriptions.delete'].endpoint,
	},
	feeds: { get: operations['feeds.get'].endpoint },
	entries: {
		list: operations['entries.list'].endpoint,
		listByFeed: operations['entries.listByFeed'].endpoint,
		get: operations['entries.get'].endpoint,
	},
	unreadEntries: {
		list: operations['unreadEntries.list'].endpoint,
		markUnread: operations['unreadEntries.markUnread'].endpoint,
		markRead: operations['unreadEntries.markRead'].endpoint,
	},
	starredEntries: {
		list: operations['starredEntries.list'].endpoint,
		star: operations['starredEntries.star'].endpoint,
		unstar: operations['starredEntries.unstar'].endpoint,
	},
	recentlyReadEntries: {
		list: operations['recentlyReadEntries.list'].endpoint,
		record: operations['recentlyReadEntries.record'].endpoint,
	},
	updatedEntries: {
		list: operations['updatedEntries.list'].endpoint,
		markRead: operations['updatedEntries.markRead'].endpoint,
	},
	taggings: {
		list: operations['taggings.list'].endpoint,
		get: operations['taggings.get'].endpoint,
		create: operations['taggings.create'].endpoint,
		delete: operations['taggings.delete'].endpoint,
	},
	tags: {
		rename: operations['tags.rename'].endpoint,
		delete: operations['tags.delete'].endpoint,
	},
	savedSearches: {
		list: operations['savedSearches.list'].endpoint,
		results: operations['savedSearches.results'].endpoint,
		create: operations['savedSearches.create'].endpoint,
		update: operations['savedSearches.update'].endpoint,
		delete: operations['savedSearches.delete'].endpoint,
	},
	pages: {
		create: operations['pages.create'].endpoint,
		delete: operations['pages.delete'].endpoint,
	},
	imports: {
		create: operations['imports.create'].endpoint,
		list: operations['imports.list'].endpoint,
		get: operations['imports.get'].endpoint,
	},
	icons: { list: operations['icons.list'].endpoint },
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const feedbinEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const feedbinEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const feedbinEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const feedbinEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
