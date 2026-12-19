import { randomBytes } from 'node:crypto';
import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { ZoteroContext } from '../index';
import * as r from './resources';

type Risk = 'read' | 'write' | 'destructive';
type Route<I extends z.ZodType, O extends z.ZodType> = {
	input: I;
	output: r.Page<O>;
	description: string;
	riskLevel: Risk;
	endpoint: CorsairEndpoint<ZoteroContext, z.input<I>, z.output<r.Page<O>>>;
};

// A 200 batch response can mix saved, unchanged and rejected rows. Ensure
// every submitted index is accounted for without echoing provider errors.
function complete(value: unknown, count: number) {
	if (!value || typeof value !== 'object') return false;
	if (!('result' in value) || !value.result || typeof value.result !== 'object')
		return false;
	const groups = value.result as Record<string, object>;
	const rows = [
		groups.successful ?? groups.success,
		groups.unchanged,
		groups.failed,
	].flatMap((m) => Object.keys(m ?? {}));
	return (
		rows.length === count &&
		new Set(rows).size === count &&
		rows.every((k) => Number(k) < count && String(Number(k)) === k)
	);
}
function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	schema: O,
	description: string,
	route: (input: z.output<I>) => Request,
	riskLevel: Risk = 'read',
): Route<I, O> {
	const output = r.page(schema);
	const endpoint: Route<I, O>['endpoint'] = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Zotero request. Check the library, keys and operation parameters.',
			);
		const options = route(parsed.data);
		const response = await request(ctx.key, options);
		const result = output.safeParse(response);
		if (
			!result.success ||
			(Array.isArray(options.body) && !complete(response, options.body.length))
		)
			throw new Error(
				'Invalid Zotero response. Check the library before submitting a change again.',
			);
		return result.data;
	};
	return { input, output, description, riskLevel, endpoint };
}

const text = z.string().min(1);
const scope = {
	libraryType: z.enum(['user', 'group']),
	libraryId: r.libraryId,
};
function prefix(input: { libraryType: 'user' | 'group'; libraryId: number }) {
	return input.libraryType + 's/' + input.libraryId + '/';
}
const limit = z.int().min(1).max(100);
const page = { start: r.version.optional(), limit: limit.optional() };
const sorted = {
	...page,
	direction: z.enum(['asc', 'desc']).optional(),
	sort: z
		.enum([
			'dateAdded',
			'dateModified',
			'title',
			'creator',
			'itemType',
			'date',
			'publisher',
			'publicationTitle',
			'journalAbbreviation',
			'language',
			'accessDate',
			'libraryCatalog',
			'callNumber',
			'rights',
			'addedBy',
		])
		.optional(),
};
const local = {
	locale: z
		.string()
		.regex(/^[a-zA-Z-]+$/)
		.optional(),
};
const styles = {
	...local,
	style: z
		.string()
		.regex(/^[A-Za-z0-9_-]+$/)
		.optional(),
	linkwrap: z.boolean().optional(),
};
const exportsList = [
	'bibtex',
	'biblatex',
	'bookmarks',
	'coins',
	'csljson',
	'csv',
	'mods',
	'refer',
	'rdf_bibliontology',
	'rdf_dc',
	'rdf_zotero',
	'ris',
	'tei',
	'wikipedia',
] as const;
const format = {
	...styles,
	include: z
		.array(z.enum(['data', 'bib', 'citation', ...exportsList]))
		.min(1)
		.optional(),
};
const filter = z.union([text, z.array(text).min(1)]);
const keys = z.array(r.key).min(1).max(50);
const queries = {
	q: text.optional(),
	qmode: z.enum(['titleCreatorYear', 'everything']).optional(),
	tag: filter.optional(),
	itemType: filter.optional(),
	itemKey: keys.optional(),
	includeTrashed: z.boolean().optional(),
	since: r.version.optional(),
};
const items = { ...sorted, ...queries, ...format };
const tags = {
	...page,
	sort: z.enum(['title', 'numItems']).optional(),
	direction: z.enum(['asc', 'desc']).optional(),
	q: text.optional(),
	qmode: z.enum(['contains', 'startsWith']).optional(),
	tag: filter.optional(),
	since: r.version.optional(),
};
const within = {
	...tags,
	itemQ: text.optional(),
	itemQMode: z.enum(['contains', 'startsWith']).optional(),
	itemTag: filter.optional(),
	itemType: filter.optional(),
};
const collections = {
	...sorted,
	since: r.version.optional(),
	collectionKey: keys.optional(),
};
const searches = {
	...sorted,
	since: r.version.optional(),
	searchKey: keys.optional(),
};
const createOptions = {
	libraryVersion: r.version.optional(),
	writeToken: z
		.string()
		.regex(/^[a-zA-Z0-9]{32}$/)
		.optional(),
};
function create(
	path: string,
	args: { libraryVersion?: number; writeToken?: string },
	body: object[],
): Request {
	return {
		path,
		method: 'POST',
		body,
		version: args.libraryVersion,
		writeToken:
			args.libraryVersion === undefined
				? (args.writeToken ?? randomBytes(16).toString('hex'))
				: undefined,
	};
}

const { itemKey: _itemKey, ...children } = items;
const { collectionKey: _collectionKey, ...childCollections } = collections;
const operations = {
	'keys.current': operation(
		z.strictObject({}),
		r.access,
		'Check a key and read the user ID and library grants without returning the key.',
		() => ({ path: 'keys/current', auth: true }),
		'read',
	),
	'groups.list': operation(
		z.strictObject({ userId: r.libraryId, ...page }),
		z.array(r.group),
		'List groups available to a Zotero user.',
		({ userId, ...query }) => ({ path: 'users/' + userId + '/groups', query }),
		'read',
	),
	'groups.get': operation(
		z.strictObject({ groupId: r.libraryId }),
		r.group,
		'Read group metadata and sharing policy.',
		({ groupId }) => ({ path: 'groups/' + groupId }),
		'read',
	),
	'groups.versions': operation(
		z.strictObject({ userId: r.libraryId }),
		r.groupVersions,
		'Get a user’s group IDs and metadata versions.',
		({ userId }) => ({
			path: 'users/' + userId + '/groups',
			query: { format: 'versions' },
		}),
		'read',
	),
	'metadata.itemTypes': operation(
		z.strictObject({ ...local }),
		r.types,
		'List item types in the requested locale.',
		(query) => ({ path: 'itemTypes', query }),
		'read',
	),
	'metadata.fields': operation(
		z.strictObject({ ...local }),
		r.names,
		'List bibliographic fields with localized labels.',
		(query) => ({ path: 'itemFields', query }),
		'read',
	),
	'metadata.fieldsForType': operation(
		z.strictObject({ itemType: text, ...local }),
		r.names,
		'List valid fields for an item type.',
		(query) => ({ path: 'itemTypeFields', query }),
		'read',
	),
	'metadata.creatorTypes': operation(
		z.strictObject({ itemType: text, ...local }),
		r.creatorTypes,
		'List creator roles for an item type.',
		(query) => ({ path: 'itemTypeCreatorTypes', query }),
		'read',
	),
	'metadata.creatorFields': operation(
		z.strictObject({ ...local }),
		r.names,
		'List the localized fields for creators.',
		(query) => ({ path: 'creatorFields', query }),
		'read',
	),
	'metadata.template': operation(
		z.strictObject({
			itemType: text,
			linkMode: z
				.enum([
					'imported_file',
					'imported_url',
					'linked_url',
					'linked_file',
					'embedded_image',
				])
				.optional(),
		}),
		r.template,
		'Fetch editable defaults before creating an item.',
		(query) => ({ path: 'items/new', query }),
		'read',
	),
	'metadata.schema': operation(
		z.strictObject({}),
		r.schema,
		'Read the current schema version and the fields and roles for every item type.',
		(query) => ({ path: 'schema', query }),
		'read',
	),
	'items.get': operation(
		z.strictObject({ ...scope, itemKey: r.key, ...format }),
		r.item,
		'Read one item with its current object version.',
		({ libraryType, libraryId, itemKey, ...query }) => ({
			path: prefix({ libraryType, libraryId }) + 'items/' + itemKey,
			query,
		}),
		'read',
	),
	'items.versions': operation(
		z.strictObject({ ...scope, ...queries, ...page }),
		r.versions,
		'List items as a key-to-version map for incremental sync.',
		({ libraryType, libraryId, ...query }) => ({
			path: prefix({ libraryType, libraryId }) + 'items',
			query: { ...query, format: 'versions' },
		}),
		'read',
	),
	'items.keys': operation(
		z.strictObject({ ...scope, ...queries, ...page }),
		z.array(r.key),
		'List items as object keys only.',
		({ libraryType, libraryId, ...query }) => ({
			path: prefix({ libraryType, libraryId }) + 'items',
			query: { ...query, format: 'keys' },
			format: 'keys',
		}),
		'read',
	),
	'collections.get': operation(
		z.strictObject({ ...scope, collectionKey: r.key }),
		r.collection,
		'Read one collection with its current object version.',
		({ libraryType, libraryId, collectionKey, ...query }) => ({
			path: prefix({ libraryType, libraryId }) + 'collections/' + collectionKey,
			query,
		}),
		'read',
	),
	'collections.versions': operation(
		z.strictObject({ ...scope, ...collections }),
		r.versions,
		'List collections as a key-to-version map for incremental sync.',
		({ libraryType, libraryId, ...query }) => ({
			path: prefix({ libraryType, libraryId }) + 'collections',
			query: { ...query, format: 'versions' },
		}),
		'read',
	),
	'collections.keys': operation(
		z.strictObject({ ...scope, ...collections }),
		z.array(r.key),
		'List collections as object keys only.',
		({ libraryType, libraryId, ...query }) => ({
			path: prefix({ libraryType, libraryId }) + 'collections',
			query: { ...query, format: 'keys' },
			format: 'keys',
		}),
		'read',
	),
	'searches.get': operation(
		z.strictObject({ ...scope, searchKey: r.key }),
		r.search,
		'Read one search with its current object version.',
		({ libraryType, libraryId, searchKey, ...query }) => ({
			path: prefix({ libraryType, libraryId }) + 'searches/' + searchKey,
			query,
		}),
		'read',
	),
	'searches.versions': operation(
		z.strictObject({ ...scope, ...searches }),
		r.versions,
		'List searches as a key-to-version map for incremental sync.',
		({ libraryType, libraryId, ...query }) => ({
			path: prefix({ libraryType, libraryId }) + 'searches',
			query: { ...query, format: 'versions' },
		}),
		'read',
	),
	'searches.keys': operation(
		z.strictObject({ ...scope, ...searches }),
		z.array(r.key),
		'List searches as object keys only.',
		({ libraryType, libraryId, ...query }) => ({
			path: prefix({ libraryType, libraryId }) + 'searches',
			query: { ...query, format: 'keys' },
			format: 'keys',
		}),
		'read',
	),
	'items.list': operation(
		z.strictObject({ ...scope, ...items }),
		z.array(r.item),
		'Search a library by title, creator, full text, item type or tags.',
		({ libraryId, libraryType, ...query }) => ({
			path: prefix({ libraryId, libraryType }) + 'items',
			query,
		}),
		'read',
	),
	'tags.forItems': operation(
		z.strictObject({ ...scope, ...within }),
		z.array(r.tag),
		'List tags associated with a library by title, creator, full text, item type or tags.',
		({ libraryId, libraryType, ...query }) => ({
			path: prefix({ libraryId, libraryType }) + 'items/tags',
			query,
		}),
		'read',
	),
	'items.top': operation(
		z.strictObject({ ...scope, ...items }),
		z.array(r.item),
		'Search only top-level items.',
		({ libraryId, libraryType, ...query }) => ({
			path: prefix({ libraryId, libraryType }) + 'items/top',
			query,
		}),
		'read',
	),
	'tags.forTopItems': operation(
		z.strictObject({ ...scope, ...within }),
		z.array(r.tag),
		'List tags associated with only top-level items.',
		({ libraryId, libraryType, ...query }) => ({
			path: prefix({ libraryId, libraryType }) + 'items/top/tags',
			query,
		}),
		'read',
	),
	'items.trash': operation(
		z.strictObject({ ...scope, ...items }),
		z.array(r.item),
		'List items in the trash.',
		({ libraryId, libraryType, ...query }) => ({
			path: prefix({ libraryId, libraryType }) + 'items/trash',
			query,
		}),
		'read',
	),
	'tags.forTrash': operation(
		z.strictObject({ ...scope, ...within }),
		z.array(r.tag),
		'List tags on items in the trash.',
		({ libraryId, libraryType, ...query }) => ({
			path: prefix({ libraryId, libraryType }) + 'items/trash/tags',
			query,
		}),
		'read',
	),
	'items.children': operation(
		z.strictObject({ ...scope, itemKey: r.key, ...children }),
		z.array(r.item),
		'Find child notes and attachments.',
		({ libraryId, libraryType, itemKey, ...query }) => ({
			path:
				prefix({ libraryId, libraryType }) + 'items/' + itemKey + '/children',
			query,
		}),
		'read',
	),
	'items.publications': operation(
		z.strictObject({ userId: r.libraryId, ...items }),
		z.array(r.item),
		'Search a user’s My Publications items.',
		({ userId, ...query }) => ({
			path: 'users/' + userId + '/' + 'publications/items',
			query,
		}),
		'read',
	),
	'tags.forPublications': operation(
		z.strictObject({ userId: r.libraryId, ...within }),
		z.array(r.tag),
		'List tags associated with a user’s My Publications items.',
		({ userId, ...query }) => ({
			path: 'users/' + userId + '/' + 'publications/items/tags',
			query,
		}),
		'read',
	),
	'items.inCollection': operation(
		z.strictObject({ ...scope, collectionKey: r.key, ...items }),
		z.array(r.item),
		'Search all items in one collection.',
		({ libraryId, libraryType, collectionKey, ...query }) => ({
			path:
				prefix({ libraryId, libraryType }) +
				'collections/' +
				collectionKey +
				'/items',
			query,
		}),
		'read',
	),
	'tags.forCollectionItems': operation(
		z.strictObject({ ...scope, collectionKey: r.key, ...within }),
		z.array(r.tag),
		'List tags associated with all items in one collection.',
		({ libraryId, libraryType, collectionKey, ...query }) => ({
			path:
				prefix({ libraryId, libraryType }) +
				'collections/' +
				collectionKey +
				'/items/tags',
			query,
		}),
		'read',
	),
	'items.topInCollection': operation(
		z.strictObject({ ...scope, collectionKey: r.key, ...items }),
		z.array(r.item),
		'Search top-level items in one collection.',
		({ libraryId, libraryType, collectionKey, ...query }) => ({
			path:
				prefix({ libraryId, libraryType }) +
				'collections/' +
				collectionKey +
				'/items/top',
			query,
		}),
		'read',
	),
	'tags.forTopCollectionItems': operation(
		z.strictObject({ ...scope, collectionKey: r.key, ...within }),
		z.array(r.tag),
		'List tags associated with top-level items in one collection.',
		({ libraryId, libraryType, collectionKey, ...query }) => ({
			path:
				prefix({ libraryId, libraryType }) +
				'collections/' +
				collectionKey +
				'/items/top/tags',
			query,
		}),
		'read',
	),
	'collections.list': operation(
		z.strictObject({ ...scope, ...collections }),
		z.array(r.collection),
		'List collections in a library.',
		({ libraryId, libraryType, ...query }) => ({
			path: prefix({ libraryId, libraryType }) + 'collections',
			query,
		}),
		'read',
	),
	'collections.top': operation(
		z.strictObject({ ...scope, ...collections }),
		z.array(r.collection),
		'List top-level collections.',
		({ libraryId, libraryType, ...query }) => ({
			path: prefix({ libraryId, libraryType }) + 'collections/top',
			query,
		}),
		'read',
	),
	'collections.children': operation(
		z.strictObject({ ...scope, collectionKey: r.key, ...childCollections }),
		z.array(r.collection),
		'List immediate subcollections.',
		({ libraryId, libraryType, collectionKey, ...query }) => ({
			path:
				prefix({ libraryId, libraryType }) +
				'collections/' +
				collectionKey +
				'/collections',
			query,
		}),
		'read',
	),
	'searches.list': operation(
		z.strictObject({ ...scope, ...searches }),
		z.array(r.search),
		'List saved searches and their conditions.',
		({ libraryId, libraryType, ...query }) => ({
			path: prefix({ libraryId, libraryType }) + 'searches',
			query,
		}),
		'read',
	),
	'tags.list': operation(
		z.strictObject({ ...scope, ...tags }),
		z.array(r.tag),
		'Search the library’s tags by prefix, substring or tag filter.',
		({ libraryId, libraryType, ...query }) => ({
			path: prefix({ libraryId, libraryType }) + 'tags',
			query,
		}),
		'read',
	),
	'tags.forItem': operation(
		z.strictObject({ ...scope, itemKey: r.key, ...tags }),
		z.array(r.tag),
		'List tags on a single item.',
		({ libraryId, libraryType, itemKey, ...query }) => ({
			path: prefix({ libraryId, libraryType }) + 'items/' + itemKey + '/tags',
			query,
		}),
		'read',
	),
	'tags.inCollection': operation(
		z.strictObject({ ...scope, collectionKey: r.key, ...tags }),
		z.array(r.tag),
		'List tags in a collection.',
		({ libraryId, libraryType, collectionKey, ...query }) => ({
			path:
				prefix({ libraryId, libraryType }) +
				'collections/' +
				collectionKey +
				'/tags',
			query,
		}),
		'read',
	),
	'items.export': operation(
		z.strictObject({
			...scope,
			...queries,
			...sorted,
			limit,
			format: z.enum(exportsList),
			collectionKey: r.key.optional(),
			topLevel: z.boolean().optional(),
		}),
		z.string(),
		'Export selected items as BibTeX, RIS, CSL JSON, CSV or another supported format.',
		({ libraryId, libraryType, collectionKey, topLevel, ...query }) => ({
			path:
				prefix({ libraryId, libraryType }) +
				(collectionKey ? 'collections/' + collectionKey + '/' : '') +
				(topLevel ? 'items/top' : 'items'),
			query,
			format: 'text',
		}),
		'read',
	),
	'items.bibliography': operation(
		z.strictObject({
			...scope,
			...queries,
			...styles,
			collectionKey: r.key.optional(),
			topLevel: z.boolean().optional(),
		}),
		z.string().min(1),
		'Format up to 150 matching items as an XHTML bibliography.',
		({ libraryId, libraryType, collectionKey, topLevel, ...query }) => ({
			path:
				prefix({ libraryId, libraryType }) +
				(collectionKey ? 'collections/' + collectionKey + '/' : '') +
				(topLevel ? 'items/top' : 'items'),
			query: { ...query, format: 'bib' },
			format: 'text',
		}),
		'read',
	),
	'sync.deleted': operation(
		z.strictObject({ ...scope, since: r.version }),
		r.deleted,
		'Get deletions since the last completed library sync.',
		(args) => ({
			path: prefix(args) + 'deleted',
			query: { since: args.since },
		}),
		'read',
	),
	'fulltext.versions': operation(
		z.strictObject({ ...scope, since: r.version }),
		r.versions,
		'Find attachments whose indexed text changed since a library version.',
		(args) => ({
			path: prefix(args) + 'fulltext',
			query: { since: args.since },
		}),
		'read',
	),
	'fulltext.get': operation(
		z.strictObject({ ...scope, itemKey: r.key }),
		r.fulltext,
		'Read indexed text for an attachment.',
		(args) => ({ path: prefix(args) + 'items/' + args.itemKey + '/fulltext' }),
		'read',
	),
	'fulltext.put': operation(
		z.strictObject({ ...scope, itemKey: r.key, data: r.fulltextWrite }),
		r.receipt,
		'Replace an attachment’s text index with page counts for PDFs or character counts for text.',
		(args) => ({
			path: prefix(args) + 'items/' + args.itemKey + '/fulltext',
			method: 'PUT',
			body: args.data,
		}),
		'destructive',
	),
	'items.create': operation(
		z
			.strictObject({
				...scope,
				...createOptions,
				records: z.array(r.itemCreate).min(1).max(50),
			})
			.refine(
				(v) => v.writeToken === undefined || v.libraryVersion === undefined,
			),
		r.batch(r.item),
		'Create one to fifty items. Check failed rows even on HTTP 200.',
		(args) => create(prefix(args) + 'items', args, args.records),
		'write',
	),
	'items.updateMany': operation(
		z.strictObject({ ...scope, records: z.array(r.itemChange).min(1).max(50) }),
		r.batch(r.item),
		'Update up to fifty items using their individual keys and versions.',
		(args) => ({
			path: prefix(args) + 'items',
			method: 'POST',
			body: args.records,
		}),
		'write',
	),
	'items.delete': operation(
		z.strictObject({ ...scope, itemKey: r.key, version: r.version }),
		r.receipt,
		'Permanently remove one item at its last read version.',
		(args) => ({
			path: prefix(args) + 'items/' + args.itemKey,
			method: 'DELETE',
			version: args.version,
		}),
		'destructive',
	),
	'items.deleteMany': operation(
		z.strictObject({ ...scope, keys, libraryVersion: r.version }),
		r.receipt,
		'Permanently remove up to fifty items at the last read library version.',
		(args) => ({
			path: prefix(args) + 'items',
			method: 'DELETE',
			version: args.libraryVersion,
			query: { itemKey: args.keys },
		}),
		'destructive',
	),
	'collections.create': operation(
		z
			.strictObject({
				...scope,
				...createOptions,
				records: z
					.array(r.collectionData.extend({ key: r.newKey.optional() }))
					.min(1)
					.max(50),
			})
			.refine(
				(v) => v.writeToken === undefined || v.libraryVersion === undefined,
			),
		r.batch(r.collection),
		'Create one to fifty collections. Check failed rows even on HTTP 200.',
		(args) => create(prefix(args) + 'collections', args, args.records),
		'write',
	),
	'collections.updateMany': operation(
		z.strictObject({
			...scope,
			records: z
				.array(r.collectionData.extend({ key: r.key, version: r.version }))
				.min(1)
				.max(50),
		}),
		r.batch(r.collection),
		'Update up to fifty collections using their individual keys and versions.',
		(args) => ({
			path: prefix(args) + 'collections',
			method: 'POST',
			body: args.records,
		}),
		'write',
	),
	'collections.delete': operation(
		z.strictObject({ ...scope, collectionKey: r.key, version: r.version }),
		r.receipt,
		'Permanently remove one collection at its last read version.',
		(args) => ({
			path: prefix(args) + 'collections/' + args.collectionKey,
			method: 'DELETE',
			version: args.version,
		}),
		'destructive',
	),
	'collections.deleteMany': operation(
		z.strictObject({ ...scope, keys, libraryVersion: r.version }),
		r.receipt,
		'Permanently remove up to fifty collections at the last read library version.',
		(args) => ({
			path: prefix(args) + 'collections',
			method: 'DELETE',
			version: args.libraryVersion,
			query: { collectionKey: args.keys },
		}),
		'destructive',
	),
	'searches.create': operation(
		z
			.strictObject({
				...scope,
				...createOptions,
				records: z
					.array(r.searchData.extend({ key: r.newKey.optional() }))
					.min(1)
					.max(50),
			})
			.refine(
				(v) => v.writeToken === undefined || v.libraryVersion === undefined,
			),
		r.batch(r.search),
		'Create one to fifty searches. Check failed rows even on HTTP 200.',
		(args) => create(prefix(args) + 'searches', args, args.records),
		'write',
	),
	'searches.updateMany': operation(
		z.strictObject({
			...scope,
			records: z
				.array(r.searchData.extend({ key: r.key, version: r.version }))
				.min(1)
				.max(50),
		}),
		r.batch(r.search),
		'Update up to fifty searches using their individual keys and versions.',
		(args) => ({
			path: prefix(args) + 'searches',
			method: 'POST',
			body: args.records,
		}),
		'write',
	),
	'searches.deleteMany': operation(
		z.strictObject({ ...scope, keys, libraryVersion: r.version }),
		r.receipt,
		'Permanently remove up to fifty searches at the last read library version.',
		(args) => ({
			path: prefix(args) + 'searches',
			method: 'DELETE',
			version: args.libraryVersion,
			query: { searchKey: args.keys },
		}),
		'destructive',
	),
	'items.update': operation(
		z.strictObject({
			...scope,
			itemKey: r.key,
			version: r.version,
			data: r.itemPatch,
		}),
		r.receipt,
		'Change specific item fields or replace its complete tags or collection membership list.',
		(args) => ({
			path: prefix(args) + 'items/' + args.itemKey,
			method: 'PATCH',
			version: args.version,
			body: args.data,
		}),
		'write',
	),
	'items.replace': operation(
		z.strictObject({
			...scope,
			itemKey: r.key,
			version: r.version,
			data: r.itemReplace,
		}),
		r.receipt,
		'Replace a whole item. Omitted fields can be cleared.',
		(args) => ({
			path: prefix(args) + 'items/' + args.itemKey,
			method: 'PUT',
			version: args.version,
			body: args.data,
		}),
		'destructive',
	),
	'collections.update': operation(
		z.strictObject({
			...scope,
			collectionKey: r.key,
			version: r.version,
			data: r.collectionData,
		}),
		r.collectionReceipt,
		'Rename or move a collection at its last read version.',
		(args) => ({
			path: prefix(args) + 'collections/' + args.collectionKey,
			method: 'PUT',
			version: args.version,
			body: args.data,
		}),
		'write',
	),
	'items.trashItem': operation(
		z.strictObject({ ...scope, itemKey: r.key, version: r.version }),
		r.receipt,
		'Move an item to the trash.',
		(args) => ({
			path: prefix(args) + 'items/' + args.itemKey,
			method: 'PATCH',
			version: args.version,
			body: { deleted: 1 },
		}),
		'destructive',
	),
	'items.restore': operation(
		z.strictObject({ ...scope, itemKey: r.key, version: r.version }),
		r.receipt,
		'Restore a trashed item.',
		(args) => ({
			path: prefix(args) + 'items/' + args.itemKey,
			method: 'PATCH',
			version: args.version,
			body: { deleted: 0 },
		}),
		'write',
	),
	'tags.deleteMany': operation(
		z.strictObject({
			...scope,
			names: z
				.array(
					text.refine(
						(v) => !v.includes('||') && !v.startsWith('-') && v.trim() === v,
					),
				)
				.min(1)
				.max(50),
			libraryVersion: r.version,
		}),
		r.receipt,
		'Delete one to fifty named tags across the library.',
		(args) => ({
			path: prefix(args) + 'tags',
			method: 'DELETE',
			version: args.libraryVersion,
			query: { tag: args.names.join(' || ') },
		}),
		'destructive',
	),
};
export const zoteroEndpoints = {
	keys: { current: operations['keys.current'].endpoint },
	groups: {
		list: operations['groups.list'].endpoint,
		get: operations['groups.get'].endpoint,
		versions: operations['groups.versions'].endpoint,
	},
	metadata: {
		itemTypes: operations['metadata.itemTypes'].endpoint,
		fields: operations['metadata.fields'].endpoint,
		fieldsForType: operations['metadata.fieldsForType'].endpoint,
		creatorTypes: operations['metadata.creatorTypes'].endpoint,
		creatorFields: operations['metadata.creatorFields'].endpoint,
		template: operations['metadata.template'].endpoint,
		schema: operations['metadata.schema'].endpoint,
	},
	items: {
		get: operations['items.get'].endpoint,
		versions: operations['items.versions'].endpoint,
		keys: operations['items.keys'].endpoint,
		list: operations['items.list'].endpoint,
		top: operations['items.top'].endpoint,
		trash: operations['items.trash'].endpoint,
		children: operations['items.children'].endpoint,
		publications: operations['items.publications'].endpoint,
		inCollection: operations['items.inCollection'].endpoint,
		topInCollection: operations['items.topInCollection'].endpoint,
		export: operations['items.export'].endpoint,
		bibliography: operations['items.bibliography'].endpoint,
		create: operations['items.create'].endpoint,
		updateMany: operations['items.updateMany'].endpoint,
		delete: operations['items.delete'].endpoint,
		deleteMany: operations['items.deleteMany'].endpoint,
		update: operations['items.update'].endpoint,
		replace: operations['items.replace'].endpoint,
		trashItem: operations['items.trashItem'].endpoint,
		restore: operations['items.restore'].endpoint,
	},
	collections: {
		get: operations['collections.get'].endpoint,
		versions: operations['collections.versions'].endpoint,
		keys: operations['collections.keys'].endpoint,
		list: operations['collections.list'].endpoint,
		top: operations['collections.top'].endpoint,
		children: operations['collections.children'].endpoint,
		create: operations['collections.create'].endpoint,
		updateMany: operations['collections.updateMany'].endpoint,
		delete: operations['collections.delete'].endpoint,
		deleteMany: operations['collections.deleteMany'].endpoint,
		update: operations['collections.update'].endpoint,
	},
	searches: {
		get: operations['searches.get'].endpoint,
		versions: operations['searches.versions'].endpoint,
		keys: operations['searches.keys'].endpoint,
		list: operations['searches.list'].endpoint,
		create: operations['searches.create'].endpoint,
		updateMany: operations['searches.updateMany'].endpoint,
		deleteMany: operations['searches.deleteMany'].endpoint,
	},
	tags: {
		forItems: operations['tags.forItems'].endpoint,
		forTopItems: operations['tags.forTopItems'].endpoint,
		forTrash: operations['tags.forTrash'].endpoint,
		forPublications: operations['tags.forPublications'].endpoint,
		forCollectionItems: operations['tags.forCollectionItems'].endpoint,
		forTopCollectionItems: operations['tags.forTopCollectionItems'].endpoint,
		list: operations['tags.list'].endpoint,
		forItem: operations['tags.forItem'].endpoint,
		inCollection: operations['tags.inCollection'].endpoint,
		deleteMany: operations['tags.deleteMany'].endpoint,
	},
	sync: { deleted: operations['sync.deleted'].endpoint },
	fulltext: {
		versions: operations['fulltext.versions'].endpoint,
		get: operations['fulltext.get'].endpoint,
		put: operations['fulltext.put'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const zoteroEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const zoteroEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const zoteroEndpointInputSchemas = project('input');
export const zoteroEndpointOutputSchemas = project('output');
