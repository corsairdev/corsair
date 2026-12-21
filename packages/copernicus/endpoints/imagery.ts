import { z } from 'zod';
import { action, file, operation, segment } from './operation';
import {
	area,
	bbox,
	cql,
	id,
	links,
	none,
	oneArea,
	oneAreaMessage,
	page,
	queryables,
	record,
	stacCollection,
	stacItem,
	stacLink,
	stacWhere,
	storage,
	timeRange,
	uuid,
} from './shared';

const hub = { host: 'sentinelHub' } as const;
const rendering = 120_000;

const bounds = z
	.strictObject({
		bbox: bbox.optional(),
		geometry: area
			.optional()
			.describe('GeoJSON Polygon or MultiPolygon to cut the result to.'),
		properties: z
			.strictObject({
				crs: z
					.string()
					.describe(
						'Defaults to longitude and latitude. For meters use http://www.opengis.net/def/crs/EPSG/0/3857.',
					),
			})
			.optional(),
	})
	.refine(
		(value) => value.bbox || value.geometry,
		'Give a bbox or a geometry.',
	);

const source = z.strictObject({
	type: id.describe(
		'sentinel-1-grd, sentinel-2-l1c, sentinel-2-l2a, sentinel-3-olci, sentinel-3-olci-l2, sentinel-3-slstr, sentinel-3-slstr-l2, sentinel-3-synergy-l2, sentinel-5p-l2, landsat-ot-l1, dem, or byoc-<collection ID> for your own data.',
	),
	id: id
		.optional()
		.describe('A name for this source when the evalscript combines several.'),
	dataFilter: z
		.looseObject({
			timeRange: timeRange.partial().optional(),
			mosaickingOrder: z
				.enum(['mostRecent', 'leastRecent', 'leastCC'])
				.optional()
				.describe('leastCC puts the least cloudy image on top.'),
			maxCloudCoverage: z.number().min(0).max(100).optional(),
			orbitDirection: z.enum(['ASCENDING', 'DESCENDING']).optional(),
			acquisitionMode: z.string().optional(),
			polarization: z.string().optional(),
			resolution: z.string().optional(),
			timeliness: z.string().optional(),
			demInstance: z.string().optional(),
		})
		.optional(),
	processing: z
		.looseObject({
			upsampling: z.enum(['NEAREST', 'BILINEAR', 'BICUBIC']).optional(),
			downsampling: z.enum(['NEAREST', 'BILINEAR', 'BICUBIC']).optional(),
			harmonizeValues: z.boolean().optional(),
			backCoeff: z.string().optional(),
			orthorectify: z.boolean().optional(),
			demInstance: z.string().optional(),
			speckleFilter: record.optional(),
			radiometricTerrainOversampling: z.number().min(1).max(4).optional(),
			view: z.enum(['NADIR', 'OBLIQUE']).optional(),
			minQa: z.number().int().min(0).max(100).optional(),
			clampNegative: z.boolean().optional(),
			egm: z.boolean().optional(),
		})
		.optional(),
});
const sources = z.array(source).min(1);
const input = z.strictObject({ bounds, data: sources });

const evalscript = z
	.string()
	.min(1)
	.describe(
		'JavaScript that Copernicus runs for each pixel. True color from sentinel-2-l2a: //VERSION=3\nfunction setup(){return{input:["B02","B03","B04"],output:{bands:3}}}\nfunction evaluatePixel(s){return[2.5*s.B04,2.5*s.B03,2.5*s.B02]}',
	);
const statisticsScript = z
	.string()
	.min(1)
	.describe(
		'JavaScript that Copernicus runs for each pixel. It must also output dataMask. Vegetation index from sentinel-2-l2a: //VERSION=3\nfunction setup(){return{input:["B04","B08","dataMask"],output:[{id:"ndvi",bands:1},{id:"dataMask",bands:1}]}}\nfunction evaluatePixel(s){return{ndvi:[(s.B08-s.B04)/(s.B08+s.B04)],dataMask:[s.dataMask]}}',
	);

const responses = <F extends [string, ...string[]]>(formats: F) =>
	z
		.array(
			z.strictObject({
				identifier: id
					.default('default')
					.describe('An output ID from the evalscript, or userdata.'),
				format: z.strictObject({
					type: z.enum(formats),
					quality: z.number().int().min(0).max(100).optional(),
				}),
			}),
		)
		.min(1);
const size = (max: number) => ({
	width: z.number().int().min(1).max(max).optional(),
	height: z.number().int().min(1).max(max).optional(),
	resx: z.number().positive().optional().describe('Pixel size in CRS units.'),
	resy: z.number().positive().optional(),
});
type Size = { width?: number; height?: number; resx?: number; resy?: number };
const oneSize = (value: Size) =>
	!(
		(value.width !== undefined || value.height !== undefined) &&
		(value.resx !== undefined || value.resy !== undefined)
	);
const oneSizeMessage = 'Use width and height, or resx and resy, not both.';

const statisticsWindow = {
	timeRange,
	aggregationInterval: z.strictObject({
		of: z.string().regex(/^P/).describe('An ISO 8601 duration such as P1D.'),
		lastIntervalBehavior: z.enum(['SKIP', 'SHORTEN', 'EXTEND']).optional(),
	}),
	...size(2500),
};
const calculations = z
	.record(
		z.string(),
		z.strictObject({
			histograms: z
				.record(
					z.string(),
					z.strictObject({
						valueType: z
							.enum(['float', 'integer'])
							.default('float')
							.describe(
								'integer when the evalscript output sets sampleType to UINT8, UINT16 or another whole-number type.',
							),
						nBins: z.number().int().positive().optional(),
						binWidth: z.number().positive().optional(),
						lowEdge: z.number().optional(),
						highEdge: z.number().optional(),
						bins: z.array(z.number()).optional(),
					}),
				)
				.optional(),
			statistics: z
				.record(
					z.string(),
					z.strictObject({
						percentiles: z
							.strictObject({ k: z.array(z.number().min(0).max(100)) })
							.optional(),
					}),
				)
				.optional(),
		}),
	)
	.optional()
	.describe('Extra histograms and percentiles, by evalscript output.');

type Calculations = z.output<typeof calculations>;
/**
 * Copernicus refuses a histogram whose bounds are written as whole numbers when the output holds decimals, and
 * JSON.stringify writes 1.0 as 1. So the body is built as text, with the decimal point kept.
 */
function statisticsBody<T extends { calculations?: Calculations }>(body: T) {
	const mark = (value: number | undefined) =>
		value === undefined
			? undefined
			: `@float:${Number.isInteger(value) ? value.toFixed(1) : value}`;
	const calculations =
		body.calculations &&
		Object.fromEntries(
			Object.entries(body.calculations).map(([output, item]) => [
				output,
				{
					...item,
					histograms:
						item.histograms &&
						Object.fromEntries(
							Object.entries(item.histograms).map(
								([band, { valueType, ...histogram }]) => [
									band,
									valueType === 'integer'
										? histogram
										: {
												nBins: histogram.nBins,
												binWidth: mark(histogram.binWidth),
												lowEdge: mark(histogram.lowEdge),
												highEdge: mark(histogram.highEdge),
												bins: histogram.bins?.map(mark),
											},
								],
							),
						),
				},
			]),
		);
	return new Blob(
		[
			JSON.stringify({ ...body, calculations }).replace(
				/"@float:(-?[\d.]+(?:e[-+]?\d+)?)"/g,
				'$1',
			),
		],
		{ type: 'application/json' },
	);
}

// NaN stands for an interval without valid pixels, and JSON carries it as text.
const figure = z.union([z.number(), z.string()]).nullish();
const bandStatistics = z.looseObject({
	stats: z
		.looseObject({
			min: figure,
			max: figure,
			mean: figure,
			stDev: figure,
			sampleCount: z.number().nullish(),
			noDataCount: z.number().nullish(),
			percentiles: z.record(z.string(), figure).nullish(),
		})
		.nullish(),
	histogram: record.nullish(),
});
const asyncTask = z.looseObject({
	id: z.string(),
	status: z.string().nullish(),
});

export const imagery = {
	render: file(
		'read',
		'Render satellite data for an area and time as a PNG, JPEG, TIFF or JSON file. Uses processing units from your monthly allowance, about 1 for a 512 by 512 image.',
		z.strictObject({
			input,
			output: z
				.strictObject({
					...size(2500),
					responses: responses([
						'image/png',
						'image/jpeg',
						'image/tiff',
						'application/json',
					]).optional(),
				})
				.refine(oneSize, oneSizeMessage)
				.optional()
				.describe('Defaults to a 256 by 256 PNG.'),
			evalscript,
		}),
		(body) => ({
			...hub,
			path: '/process/v1',
			method: 'POST',
			body,
			// Several outputs only fit in an archive.
			binary: {
				accept:
					(body.output?.responses?.length ?? 1) > 1
						? 'application/tar'
						: undefined,
			},
			timeout: rendering,
		}),
		'copernicus-image',
	),
	statistics: operation(
		'read',
		'Calculate statistics for an area over time without downloading images, for example average vegetation every 10 days. Uses processing units from your monthly allowance.',
		z.strictObject({
			input,
			aggregation: z
				.strictObject({ ...statisticsWindow, evalscript: statisticsScript })
				.refine(oneSize, oneSizeMessage),
			calculations,
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					interval: z
						.looseObject({ from: z.string(), to: z.string() })
						.nullish(),
					outputs: z
						.record(
							z.string(),
							z.looseObject({
								bands: z.record(z.string(), bandStatistics).nullish(),
							}),
						)
						.nullish(),
					error: record.nullish(),
				}),
			),
			status: z.string().nullish(),
		}),
		(body) => ({
			...hub,
			path: '/statistics/v1',
			method: 'POST',
			body: statisticsBody(body),
			timeout: rendering,
		}),
	),
	startAsync: operation(
		'destructive',
		'Render an image of up to 10,000 by 10,000 pixels in the background and save it to your S3 bucket. Uses processing units.',
		z.strictObject({
			input,
			output: z
				.strictObject({
					...size(10_000),
					responses: responses([
						'image/png',
						'image/jpeg',
						'image/tiff',
						'application/json',
					]),
					delivery: storage,
				})
				.refine(oneSize, oneSizeMessage),
			evalscript,
		}),
		asyncTask,
		(body) => ({ ...hub, path: '/async/v1/process', method: 'POST', body }),
	),
	getAsync: operation(
		'read',
		'Check a background render. Copernicus answers 404 once it has finished, so look in your bucket for the result.',
		z.strictObject({ requestId: uuid }),
		asyncTask,
		(args) => ({ ...hub, path: `/async/v1/process/${args.requestId}` }),
	),
	listCollections: operation(
		'read',
		'List the collections that imagery.render and imagery.statistics can use.',
		none,
		z.looseObject({ collections: z.array(stacCollection) }),
		() => ({ ...hub, path: '/catalog/v1/collections' }),
	),
	getCollection: operation(
		'read',
		'Get one Sentinel Hub collection.',
		z.strictObject({ collectionId: id }),
		stacCollection,
		(args) => ({
			...hub,
			path: `/catalog/v1/collections/${segment(args.collectionId)}`,
		}),
	),
	listQueryables: operation(
		'read',
		'List the properties imagery.search can filter a collection on.',
		z.strictObject({ collectionId: id }),
		queryables,
		(args) => ({
			...hub,
			path: `/catalog/v1/collections/${segment(args.collectionId)}/queryables`,
		}),
	),
	search: operation(
		'read',
		'Find which images Sentinel Hub can render for a place and time. Use catalog.search for more collections and without an account.',
		z
			.strictObject({
				...stacWhere,
				collections: z
					.array(id)
					.length(1)
					.describe('One collection ID, for example ["sentinel-2-l2a"].'),
				limit: z.number().int().min(1).max(100).optional(),
				distinct: id
					.optional()
					.describe('Return only the distinct values, for example date.'),
				next: z
					.union([z.string(), z.number()])
					.optional()
					.describe('context.next from the previous page.'),
			})
			.refine(oneArea, oneAreaMessage),
		z.looseObject({
			// `distinct` returns bare values in place of items.
			features: z.array(z.union([stacItem, z.string(), z.number()])),
			context: z
				.looseObject({
					next: z.union([z.string(), z.number()]).nullish(),
					returned: z.number().nullish(),
				})
				.nullish(),
			links: z.array(stacLink).nullish(),
		}),
		({ filter, ...body }) => ({
			...hub,
			path: '/catalog/v1/search',
			method: 'POST',
			body: { ...body, ...cql(filter) },
		}),
	),
	getItem: operation(
		'read',
		'Get one Sentinel Hub image record.',
		z.strictObject({ collectionId: id, itemId: id }),
		stacItem,
		(args) => ({
			...hub,
			path: `/catalog/v1/collections/${segment(args.collectionId)}/items/${segment(args.itemId)}`,
		}),
	),
};

const task = z.looseObject({
	id: z.string(),
	status: z.string().nullish(),
	userAction: z.string().nullish(),
	error: z.string().nullish(),
	completionPercentage: z.number().nullish(),
	created: z.string().nullish(),
	lastUpdated: z.string().nullish(),
	request: record.nullish(),
});
const taskList = z.looseObject({
	data: z.array(task),
	links: links.nullish(),
});
const grid = z.looseObject({
	id: z.number(),
	name: z.string().nullish(),
	properties: record.nullish(),
});
const taskPage = {
	...page,
	sort: z.string().optional().describe('For example created:desc.'),
};
const access =
	' Needs a Copernicus account type with Batch Processing; general accounts get a 403.';
const array = z.strictObject({
	dtype: z.string(),
	order: z.enum(['C', 'F']),
	chunks: z.array(z.number().int().positive()).length(3),
	fill_value: z.number(),
	compressor: record.nullish(),
	customAttributes: record.optional(),
});
const taskId = z.strictObject({ taskId: uuid });
const batchPath = (args: { taskId: string }) =>
	`/batch/v2/process/${args.taskId}`;

export const batch = {
	list: operation(
		'read',
		`List batch renders of large areas.${access}`,
		z.strictObject({ ...taskPage, search: z.string().optional() }),
		taskList,
		(query) => ({ ...hub, path: '/batch/v2/process', query }),
	),
	create: operation(
		'write',
		`Set up a batch render of a large area to your S3 bucket. Nothing runs until batch.start.${access}`,
		z.strictObject({
			description: z.string().optional(),
			processRequest: z.strictObject({
				input,
				output: z.strictObject({
					responses: responses([
						'image/tiff',
						'application/json',
						'zarr/array',
					]).optional(),
				}),
				evalscript,
			}),
			input: z.discriminatedUnion('type', [
				z.strictObject({
					type: z.literal('tiling-grid'),
					id: z.number().int().describe('From batch.listTilingGrids.'),
					resolution: z.number().positive(),
					bufferX: z.number().int().optional(),
					bufferY: z.number().int().optional(),
				}),
				z.strictObject({ type: z.literal('geopackage'), features: storage }),
			]),
			output: z.discriminatedUnion('type', [
				z.strictObject({
					type: z.literal('raster'),
					delivery: storage,
					overwrite: z.boolean().optional(),
					skipExisting: z.boolean().optional(),
					cogOutput: z.boolean().optional(),
					cogParameters: record.optional(),
					createCollection: z.boolean().optional(),
					collectionId: uuid.optional(),
				}),
				z.strictObject({
					type: z.literal('zarr'),
					delivery: storage,
					group: z.looseObject({ zarr_format: z.number().int() }),
					arrayParameters: array.optional(),
					arrayOverrides: z.record(z.string(), array).optional(),
				}),
			]),
			instanceType: z.enum(['normal', 'large']).optional(),
		}),
		task,
		(body) => ({ ...hub, path: '/batch/v2/process', method: 'POST', body }),
	),
	get: operation(
		'read',
		`Get a batch render's status, progress and cost.${access}`,
		taskId,
		task,
		(args) => ({ ...hub, path: batchPath(args) }),
	),
	update: operation(
		'write',
		`Change a batch render's description.${access}`,
		z.strictObject({ taskId: uuid, description: z.string() }),
		record,
		({ description, ...args }) => ({
			...hub,
			path: batchPath(args),
			method: 'PUT',
			body: { description },
		}),
	),
	analyse: action(
		'write',
		`Estimate a batch render's cost before starting it. Uses a small share of processing units.${access}`,
		taskId,
		(args) => ({
			...hub,
			path: `${batchPath(args)}/analyse`,
			method: 'POST',
		}),
	),
	start: action(
		'destructive',
		`Start a batch render. It can use a large share of your processing units.${access}`,
		taskId,
		(args) => ({ ...hub, path: `${batchPath(args)}/start`, method: 'POST' }),
	),
	stop: action(
		'destructive',
		`Stop a batch render. Finished tiles stay in your bucket.${access}`,
		taskId,
		(args) => ({ ...hub, path: `${batchPath(args)}/stop`, method: 'POST' }),
	),
	listTilingGrids: operation(
		'read',
		'List the grids a batch render can split an area into.',
		z.strictObject(page),
		z.looseObject({ data: z.array(grid), links: links.nullish() }),
		(query) => ({ ...hub, path: '/batch/v2/tilinggrids', query }),
	),
	getTilingGrid: operation(
		'read',
		'Get one tiling grid.',
		z.strictObject({ gridId: z.number().int().min(0) }),
		grid,
		(args) => ({ ...hub, path: `/batch/v2/tilinggrids/${args.gridId}` }),
	),
};

const requestId = z.strictObject({ requestId: uuid });
const statisticsPath = (args: { requestId: string }) =>
	`/statistics/batch/v1/${args.requestId}`;

export const batchStatistics = {
	list: operation(
		'read',
		`List batch statistics requests.${access}`,
		z.strictObject(taskPage),
		taskList,
		(query) => ({ ...hub, path: '/statistics/batch/v1', query }),
	),
	create: operation(
		'write',
		`Set up statistics for many areas at once, read from a GeoPackage in your S3 bucket. Nothing runs until batchStatistics.start.${access}`,
		z.strictObject({
			input: z.strictObject({
				features: storage.describe('The GeoPackage that holds the areas.'),
				data: sources,
			}),
			aggregation: z
				.strictObject({
					...statisticsWindow,
					evalscript: statisticsScript.optional(),
					evalscriptReference: storage.optional(),
				})
				.refine(oneSize, oneSizeMessage)
				.refine(
					(value) => !value.evalscript !== !value.evalscriptReference,
					'Give an evalscript or an evalscriptReference.',
				),
			calculations,
			output: storage,
		}),
		task,
		(body) => ({
			...hub,
			path: '/statistics/batch/v1',
			method: 'POST',
			body: statisticsBody(body),
		}),
	),
	get: operation(
		'read',
		`Get a batch statistics request.${access}`,
		requestId,
		task,
		(args) => ({ ...hub, path: statisticsPath(args) }),
	),
	getStatus: operation(
		'read',
		`Get only the status of a batch statistics request.${access}`,
		requestId,
		task,
		(args) => ({ ...hub, path: `${statisticsPath(args)}/status` }),
	),
	analyse: action(
		'write',
		`Estimate the cost of a batch statistics request.${access}`,
		requestId,
		(args) => ({
			...hub,
			path: `${statisticsPath(args)}/analyse`,
			method: 'POST',
		}),
	),
	start: action(
		'destructive',
		`Start a batch statistics request. It can use a large share of your processing units.${access}`,
		requestId,
		(args) => ({
			...hub,
			path: `${statisticsPath(args)}/start`,
			method: 'POST',
		}),
	),
	stop: action(
		'destructive',
		`Stop a batch statistics request.${access}`,
		requestId,
		(args) => ({
			...hub,
			path: `${statisticsPath(args)}/stop`,
			method: 'POST',
		}),
	),
};
