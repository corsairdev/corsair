import { z } from 'zod';
import { action, operation, segment } from './operation';
import { area, id, links, page, record, uuid } from './shared';

const hub = { host: 'sentinelHub' } as const;

const band = z.strictObject({
	source: z.string().optional(),
	bandIndex: z.number().int().optional(),
	bitDepth: z.union([z.literal(8), z.literal(16), z.literal(32)]),
	sampleFormat: z.enum(['UINT', 'INT', 'FLOAT']),
	noData: z.number().optional(),
});
const s3Bucket = z
	.string()
	.trim()
	.min(1)
	.describe('A bucket name. Copernicus needs read access to it.');
const storageIdentifier = z
	.enum(['waw3-1', 'waw3-2', 'waw4-1'])
	.optional()
	.describe('The CREODIAS cloud region that holds the bucket.');

const collection = z.looseObject({
	id: z.string(),
	name: z.string().nullish(),
	s3Bucket: z.string().nullish(),
	created: z.string().nullish(),
	additionalData: record.nullish(),
});
const one = <T extends z.ZodType>(data: T) => z.object({ data });
const many = <T extends z.ZodType>(data: T) =>
	z.looseObject({ data: z.array(data), links: links.nullish() });
const list = {
	...page,
	search: z.string().optional(),
};
const collectionId = z.strictObject({ collectionId: uuid });

const collectionFields = {
	name: id,
	s3Bucket,
	noData: z.number().optional(),
	additionalData: z
		.strictObject({
			bands: z.record(z.string(), band).optional(),
			storageIdentifier,
		})
		.optional(),
};
const byocPath = (args: { collectionId: string }) =>
	`/byoc/v1/collections/${args.collectionId}`;

const tile = z.looseObject({
	id: z.string(),
	path: z.string().nullish(),
	status: z.string().nullish(),
	sensingTime: z.string().nullish(),
	created: z.string().nullish(),
	coverGeometry: record.nullish(),
	additionalData: record.nullish(),
});
const tileFields = {
	coverGeometry: area.optional(),
	sensingTime: z.iso.datetime({ offset: true }).nullish(),
};
const tileId = z.strictObject({ collectionId: uuid, tileId: uuid });
const tilePath = (args: { collectionId: string; tileId: string }) =>
	`${byocPath(args)}/tiles/${args.tileId}`;

export const ownData = {
	listCollections: operation(
		'read',
		'List the collections you made from your own GeoTIFFs.',
		z.strictObject(list),
		many(collection),
		(query) => ({ ...hub, path: '/byoc/v1/collections', query }),
	),
	createCollection: operation(
		'write',
		'Register your own GeoTIFFs in an S3 bucket as a collection that imagery.render can use.',
		z.strictObject(collectionFields),
		one(collection),
		(body) => ({ ...hub, path: '/byoc/v1/collections', method: 'POST', body }),
	),
	getCollection: operation(
		'read',
		'Get one of your collections.',
		collectionId,
		one(collection),
		(args) => ({ ...hub, path: byocPath(args) }),
	),
	updateCollection: action(
		'write',
		'Update one of your collections. Send the full set of fields, since missing ones are cleared.',
		z.strictObject({ collectionId: uuid, ...collectionFields }),
		({ collectionId, ...body }) => ({
			...hub,
			path: byocPath({ collectionId }),
			method: 'PUT',
			body,
		}),
	),
	deleteCollection: action(
		'destructive',
		'Delete one of your collections. The files in your bucket stay.',
		collectionId,
		(args) => ({ ...hub, path: byocPath(args), method: 'DELETE' }),
	),
	copyTiles: action(
		'write',
		'Copy every tile record from one of your collections to another.',
		z.strictObject({ collectionId: uuid, toCollectionId: uuid }),
		(args) => ({
			...hub,
			path: `${byocPath(args)}/copyTiles`,
			method: 'POST',
			query: { toCollection: args.toCollectionId },
		}),
	),
	listTiles: operation(
		'read',
		'List the tiles in one of your collections with their import status.',
		z.strictObject({
			collectionId: uuid,
			...page,
			sort: z.string().optional(),
			path: z.string().optional(),
			status: z
				.enum(['WAITING', 'QUEUED', 'INGESTING', 'INGESTED', 'FAILED'])
				.optional(),
		}),
		many(tile),
		({ collectionId, ...query }) => ({
			...hub,
			path: `${byocPath({ collectionId })}/tiles`,
			query,
		}),
	),
	createTile: operation(
		'write',
		'Add a tile to one of your collections and start importing it.',
		z.strictObject({
			collectionId: uuid,
			path: id.describe(
				'Path in the bucket. Use (BAND) where the band name goes, for example 2026/06/(BAND).tif.',
			),
			...tileFields,
		}),
		one(tile),
		({ collectionId, ...body }) => ({
			...hub,
			path: `${byocPath({ collectionId })}/tiles`,
			method: 'POST',
			body,
		}),
	),
	getTile: operation('read', 'Get one tile.', tileId, one(tile), (args) => ({
		...hub,
		path: tilePath(args),
	})),
	updateTile: action(
		'write',
		"Change a tile's cover geometry or sensing time.",
		z.strictObject({ collectionId: uuid, tileId: uuid, ...tileFields }),
		({ collectionId, tileId, ...body }) => ({
			...hub,
			path: tilePath({ collectionId, tileId }),
			method: 'PUT',
			body,
		}),
	),
	deleteTile: action(
		'destructive',
		'Remove a tile from your collection. The file in your bucket stays.',
		tileId,
		(args) => ({ ...hub, path: tilePath(args), method: 'DELETE' }),
	),
	reingestTile: action(
		'write',
		'Import a tile again after its file changed.',
		tileId,
		(args) => ({ ...hub, path: `${tilePath(args)}/reingest`, method: 'POST' }),
	),
};

const zarrCollection = z.looseObject({
	...collection.shape,
	path: z.string().nullish(),
	status: z.string().nullish(),
	crs: z.string().nullish(),
	ingestionErrors: z.string().nullish(),
});
const zarrArray = z.looseObject({
	name: z.string().nullish(),
	path: z.string().nullish(),
	zarray: record.nullish(),
	zattrs: record.nullish(),
});
const zarrPath = (args: { collectionId: string }) =>
	`/zarr/v1/collections/${args.collectionId}`;

export const zarr = {
	listCollections: operation(
		'read',
		'List the collections you made from your own Zarr data.',
		z.strictObject(list),
		many(zarrCollection),
		(query) => ({ ...hub, path: '/zarr/v1/collections', query }),
	),
	createCollection: operation(
		'write',
		'Register Zarr data in your S3 bucket as a collection.',
		z.strictObject({
			name: id,
			s3Bucket,
			path: id.describe('Path to the Zarr group in the bucket.'),
			crs: z
				.string()
				.min(1)
				.describe('For example http://www.opengis.net/def/crs/EPSG/0/4326.'),
			storageIdentifier,
		}),
		one(zarrCollection),
		(body) => ({ ...hub, path: '/zarr/v1/collections', method: 'POST', body }),
	),
	getCollection: operation(
		'read',
		'Get one Zarr collection with its import status.',
		collectionId,
		one(zarrCollection),
		(args) => ({ ...hub, path: zarrPath(args) }),
	),
	renameCollection: action(
		'write',
		'Rename a Zarr collection.',
		z.strictObject({ collectionId: uuid, name: id }),
		({ collectionId, name }) => ({
			...hub,
			path: zarrPath({ collectionId }),
			method: 'PUT',
			body: { name },
		}),
	),
	deleteCollection: action(
		'destructive',
		'Delete a Zarr collection. The files in your bucket stay.',
		collectionId,
		(args) => ({ ...hub, path: zarrPath(args), method: 'DELETE' }),
	),
	reingestCollection: operation(
		'write',
		'Import a Zarr collection again after its files changed.',
		collectionId,
		one(zarrCollection),
		(args) => ({ ...hub, path: `${zarrPath(args)}/reingest`, method: 'PUT' }),
	),
	listArrays: operation(
		'read',
		'List the arrays in a Zarr collection.',
		z.strictObject({ collectionId: uuid, ...list }),
		many(zarrArray),
		({ collectionId, ...query }) => ({
			...hub,
			path: `${zarrPath({ collectionId })}/arrays`,
			query,
		}),
	),
	getArray: operation(
		'read',
		'Get one array from a Zarr collection.',
		z.strictObject({ collectionId: uuid, arrayName: id }),
		one(zarrArray),
		(args) => ({
			...hub,
			path: `${zarrPath(args)}/arrays/${segment(args.arrayName)}`,
		}),
	),
};
