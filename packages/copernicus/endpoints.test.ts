import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { z } from 'zod';
import { operations } from './endpoints/types';
import type { CopernicusContext } from './index';

type Case = {
	/** Method and address, from the Copernicus API references. */
	call: string;
	/** The body, where it differs from the input. */
	body?: unknown;
	reply?: unknown;
	/** The result, where it differs from the reply. */
	result?: unknown;
};

const U = '4be60c5f-7687-4a1b-a392-d53685717047';
const V = '91822f33-b15c-5b60-aa39-6d9f6f5c773b';
const image = 'S2B_MSIL2A_20260628T100029_N0512_R122_T33TTG_20260628T135323';
const hash = '75ba1ccda75c3474341a13530888e5e85a8228eafa968045257194f1953f47aa';
const jobId = 'j-2612211853184ba488ffb13e8740c069';
const stac = 'https://stac.dataspace.copernicus.eu/v1';
const odata = 'https://catalogue.dataspace.copernicus.eu/odata/v1';
const trace = 'https://trace.dataspace.copernicus.eu/api/v1';
const sh = 'https://sh.dataspace.copernicus.eu';
const eo = 'https://openeo.dataspace.copernicus.eu/openeo/1.2';

const collection = { id: 'sentinel-2-l2a', title: 'Sentinel-2 Level-2A' };
const item = {
	id: image,
	collection: 'sentinel-2-l2a',
	bbox: [11.35, 41.4, 12.72, 42.42],
	properties: { 'eo:cloud_cover': 3.2 },
};
const product = {
	Id: V,
	Name: `${image}.SAFE`,
	ContentLength: 1028206516,
	Online: true,
	Assets: [{ Type: 'QUICKLOOK', Id: U }],
};
const history = {
	id: 'c2fdb832-5de4-5077-a3b3-408a3b6dec5f',
	event: 'COPY',
	timestamp: '2026-06-28T14:37:46.492408Z',
	obsolescence: null,
	product: { name: `${image}.SAFE.zip`, hash, size: 1028206516 },
};
const alert = {
	Id: U,
	Status: 'running',
	SubscriptionEvent: ['created'],
	SubscriptionType: 'pull',
};
const task = { id: U, status: 'CREATED', userAction: 'NONE' };
const own = { id: U, name: 'Drone survey', s3Bucket: 'my-bucket' };
const tile = { id: V, path: '2026/06/(BAND).tif', status: 'WAITING' };
const links = { currentToken: '0' };
const graph = {
	add: { process_id: 'add', arguments: { x: 1, y: 2 }, result: true },
};
const ndvi = {
	id: 'ndvi',
	summary: 'Normalized Difference Vegetation Index',
	description: 'Computes the index.',
	categories: ['cubes'],
	parameters: [{ name: 'data' }],
};
const done = { success: true };
const rome =
	"Collection/Name eq 'SENTINEL-2' and Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'productType' and att/OData.CSC.StringAttribute/Value eq 'S2MSI2A')";
const cql = { 'filter-lang': 'cql2-json' };

const cases: Record<string, Case> = {
	'catalog.listCollections': {
		call: `GET ${stac}/collections?limit=5&q=sentinel-2`,
		reply: { collections: [collection], numberMatched: 1 },
	},
	'catalog.getCollection': {
		call: `GET ${stac}/collections/sentinel-2-l2a`,
		reply: collection,
	},
	'catalog.listQueryables': {
		call: `GET ${stac}/collections/sentinel-2-l2a/queryables`,
		reply: { title: 'Queryables', properties: { datetime: {} } },
	},
	'catalog.search': {
		call: `POST ${stac}/search`,
		body: { ...cql, fields: { exclude: ['assets', 'links'] } },
		reply: {
			features: [item],
			links: [{ rel: 'next', href: stac, body: { token: 'next:abc' } }],
		},
		result: {
			features: [item],
			links: [{ rel: 'next', href: stac, body: { token: 'next:abc' } }],
			nextToken: 'next:abc',
		},
	},
	'catalog.getItem': {
		call: `GET ${stac}/collections/sentinel-2-l2a/items/${image}`,
		reply: item,
	},
	'products.search': {
		call: `GET ${odata}/Products?$filter=${rome} and ContentDate/Start ge 2026-06-01T00:00:00.000Z and ContentDate/Start le 2026-06-30T00:00:00.000Z and OData.CSC.Intersects(area=geography'SRID=4326;POINT(12.49 41.89)') and Attributes/OData.CSC.DoubleAttribute/any(att:att/Name eq 'cloudCover' and att/OData.CSC.DoubleAttribute/Value le 20)&$orderby=ContentDate/Start desc&$top=5&$expand=Assets`,
		reply: {
			value: [product],
			'@odata.nextLink': `${odata}/Products?%24top=5&%24skip=5`,
		},
		result: { products: [product], nextSkip: 5 },
	},
	'products.get': {
		call: `GET ${odata}/Products(${V})?$expand=Attributes&$expand=Assets`,
		reply: product,
	},
	'products.findByNames': {
		call: `POST ${odata}/Products/OData.CSC.FilterList`,
		body: { names: undefined, FilterProducts: [{ Name: `${image}.SAFE` }] },
		reply: { value: [product] },
		result: { products: [product] },
	},
	'products.listAttributes': {
		call: `GET ${odata}/Attributes(SENTINEL-2)`,
		reply: [{ Name: 'cloudCover', ValueType: 'Double' }],
		result: { attributes: [{ Name: 'cloudCover', ValueType: 'Double' }] },
	},
	'products.listFiles': {
		call: `GET https://download.dataspace.copernicus.eu/odata/v1/Products(${V})/Nodes(${image}.SAFE)/Nodes(GRANULE)/Nodes`,
		reply: { result: [{ Id: 'a', Name: 'a', ContentLength: 0 }] },
		result: { files: [{ Id: 'a', Name: 'a', ContentLength: 0 }] },
	},
	'products.getQuicklook': { call: `GET ${odata}/Assets(${U})/$value` },
	'products.listDeleted': {
		call: `GET ${odata}/DeletedProducts?$filter=Collection/Name eq 'SENTINEL-2' and DeletionDate ge 2026-01-01T00:00:00.000Z and DeletionCause eq 'Duplicated product'&$top=10`,
		reply: {
			value: [{ Id: V, Name: 'a', DeletionCause: 'Duplicated product' }],
		},
		result: {
			products: [{ Id: V, Name: 'a', DeletionCause: 'Duplicated product' }],
		},
	},
	'traces.getByProduct': {
		call: `GET ${trace}/traces/name/${image}.SAFE.zip`,
		reply: [history],
		result: { traces: [history] },
	},
	'traces.getByHash': {
		call: `GET ${trace}/traces/hash/${hash}`,
		reply: [history],
		result: { traces: [history] },
	},
	'traces.getById': {
		call: `GET ${trace}/traces/${history.id}`,
		reply: history,
	},
	'traces.validate': {
		call: `GET ${trace}/traces/${image}.SAFE.zip/validate?filehash=${hash}`,
		reply: { success: true, message: 'Successfully validated' },
	},
	'traces.listObsolete': {
		call: `GET ${trace}/traces/obsolete?name_prefix=S2B_MSIL2A&start=2026-06-01T00:00:00.000Z&end=2026-06-30T00:00:00.000Z`,
		reply: { traces: [], total: 0, next: null },
	},
	'subscriptions.list': {
		call: `GET ${odata}/Subscriptions/Info`,
		reply: [alert],
		result: { subscriptions: [alert] },
	},
	'subscriptions.get': {
		call: `GET ${odata}/Subscriptions(${U})`,
		reply: alert,
	},
	'subscriptions.create': {
		call: `POST ${odata}/Subscriptions`,
		body: {
			collection: undefined,
			productType: undefined,
			point: undefined,
			FilterParam: `${rome} and OData.CSC.Intersects(area=geography'SRID=4326;POINT(12.49 41.89)')`,
			StageOrder: true,
			Priority: 1,
			Status: 'running',
			SubscriptionEvent: ['created'],
			SubscriptionType: 'pull',
		},
		reply: alert,
	},
	'subscriptions.update': {
		call: `PATCH ${odata}/Subscriptions(${U})`,
		body: { status: undefined, Status: 'paused' },
		reply: { ...alert, Status: 'paused' },
	},
	'subscriptions.readNotifications': {
		call: `GET ${odata}/Subscriptions(${U})/Read?$top=10`,
		reply: [{ SubscriptionEvent: 'created', ProductId: V, AckId: 'abc' }],
		result: {
			notifications: [
				{ SubscriptionEvent: 'created', ProductId: V, AckId: 'abc' },
			],
		},
	},
	'subscriptions.acknowledge': {
		call: `POST ${odata}/Subscriptions(${U})/Ack?$ackid=MTc1NjI4NTcwNjU4MS0w`,
		reply: { AckMessagesNum: 1, CurrentQueueLength: 2, MaxQueueLength: 100000 },
	},
	'subscriptions.cancel': {
		call: `DELETE ${odata}/Subscriptions(${U})`,
		result: done,
	},
	'imagery.render': { call: `POST ${sh}/process/v1` },
	'imagery.statistics': {
		call: `POST ${sh}/statistics/v1`,
		reply: {
			data: [
				{
					interval: {
						from: '2026-06-01T00:00:00Z',
						to: '2026-06-11T00:00:00Z',
					},
					outputs: { ndvi: { bands: { B0: { stats: { mean: 0.28 } } } } },
				},
				{
					interval: {
						from: '2026-06-11T00:00:00Z',
						to: '2026-06-21T00:00:00Z',
					},
					outputs: { ndvi: { bands: { B0: { stats: { mean: 'NaN' } } } } },
				},
			],
			status: 'OK',
		},
	},
	'imagery.startAsync': {
		call: `POST ${sh}/async/v1/process`,
		reply: { id: U, status: 'RUNNING' },
	},
	'imagery.getAsync': {
		call: `GET ${sh}/async/v1/process/${U}`,
		reply: { id: U, status: 'RUNNING' },
	},
	'imagery.listCollections': {
		call: `GET ${sh}/catalog/v1/collections`,
		reply: { collections: [collection] },
	},
	'imagery.getCollection': {
		call: `GET ${sh}/catalog/v1/collections/sentinel-2-l2a`,
		reply: collection,
	},
	'imagery.listQueryables': {
		call: `GET ${sh}/catalog/v1/collections/sentinel-2-l2a/queryables`,
		reply: { properties: { 'eo:cloud_cover': { type: 'number' } } },
	},
	'imagery.search': {
		call: `POST ${sh}/catalog/v1/search`,
		body: cql,
		reply: { features: [item], context: { next: '5', returned: 5 } },
	},
	'imagery.getItem': {
		call: `GET ${sh}/catalog/v1/collections/sentinel-2-l2a/items/${image}.SAFE`,
		reply: item,
	},
	'batch.list': {
		call: `GET ${sh}/batch/v2/process?count=10&sort=created:desc`,
		reply: { data: [task], links },
	},
	'batch.create': { call: `POST ${sh}/batch/v2/process`, reply: task },
	'batch.get': { call: `GET ${sh}/batch/v2/process/${U}`, reply: task },
	'batch.update': {
		call: `PUT ${sh}/batch/v2/process/${U}`,
		reply: { description: 'Italy, June 2026' },
	},
	'batch.analyse': {
		call: `POST ${sh}/batch/v2/process/${U}/analyse`,
		result: done,
	},
	'batch.start': {
		call: `POST ${sh}/batch/v2/process/${U}/start`,
		result: done,
	},
	'batch.stop': {
		call: `POST ${sh}/batch/v2/process/${U}/stop`,
		result: done,
	},
	'batch.listTilingGrids': {
		call: `GET ${sh}/batch/v2/tilinggrids`,
		reply: { data: [{ id: 0, name: '20km grid' }] },
	},
	'batch.getTilingGrid': {
		call: `GET ${sh}/batch/v2/tilinggrids/1`,
		reply: { id: 1, name: '10km grid' },
	},
	'batchStatistics.list': {
		call: `GET ${sh}/statistics/batch/v1?count=10`,
		reply: { data: [task], links },
	},
	'batchStatistics.create': {
		call: `POST ${sh}/statistics/batch/v1`,
		reply: task,
	},
	'batchStatistics.get': {
		call: `GET ${sh}/statistics/batch/v1/${U}`,
		reply: task,
	},
	'batchStatistics.getStatus': {
		call: `GET ${sh}/statistics/batch/v1/${U}/status`,
		reply: { id: U, status: 'PARTIAL', completionPercentage: 80 },
	},
	'batchStatistics.analyse': {
		call: `POST ${sh}/statistics/batch/v1/${U}/analyse`,
		result: done,
	},
	'batchStatistics.start': {
		call: `POST ${sh}/statistics/batch/v1/${U}/start`,
		result: done,
	},
	'batchStatistics.stop': {
		call: `POST ${sh}/statistics/batch/v1/${U}/stop`,
		result: done,
	},
	'ownData.listCollections': {
		call: `GET ${sh}/byoc/v1/collections?count=10`,
		reply: { data: [own], links },
	},
	'ownData.createCollection': {
		call: `POST ${sh}/byoc/v1/collections`,
		reply: { data: own },
	},
	'ownData.getCollection': {
		call: `GET ${sh}/byoc/v1/collections/${U}`,
		reply: { data: own },
	},
	'ownData.updateCollection': {
		call: `PUT ${sh}/byoc/v1/collections/${U}`,
		result: done,
	},
	'ownData.deleteCollection': {
		call: `DELETE ${sh}/byoc/v1/collections/${U}`,
		result: done,
	},
	'ownData.copyTiles': {
		call: `POST ${sh}/byoc/v1/collections/${U}/copyTiles?toCollection=${V}`,
		result: done,
	},
	'ownData.listTiles': {
		call: `GET ${sh}/byoc/v1/collections/${U}/tiles?status=FAILED`,
		reply: { data: [tile], links },
	},
	'ownData.createTile': {
		call: `POST ${sh}/byoc/v1/collections/${U}/tiles`,
		reply: { data: tile },
	},
	'ownData.getTile': {
		call: `GET ${sh}/byoc/v1/collections/${U}/tiles/${V}`,
		reply: { data: tile },
	},
	'ownData.updateTile': {
		call: `PUT ${sh}/byoc/v1/collections/${U}/tiles/${V}`,
		result: done,
	},
	'ownData.deleteTile': {
		call: `DELETE ${sh}/byoc/v1/collections/${U}/tiles/${V}`,
		result: done,
	},
	'ownData.reingestTile': {
		call: `POST ${sh}/byoc/v1/collections/${U}/tiles/${V}/reingest`,
		result: done,
	},
	'zarr.listCollections': {
		call: `GET ${sh}/zarr/v1/collections`,
		reply: { data: [own] },
	},
	'zarr.createCollection': {
		call: `POST ${sh}/zarr/v1/collections`,
		reply: { data: { ...own, status: 'CREATED' } },
	},
	'zarr.getCollection': {
		call: `GET ${sh}/zarr/v1/collections/${U}`,
		reply: { data: own },
	},
	'zarr.renameCollection': {
		call: `PUT ${sh}/zarr/v1/collections/${U}`,
		result: done,
	},
	'zarr.deleteCollection': {
		call: `DELETE ${sh}/zarr/v1/collections/${U}`,
		result: done,
	},
	'zarr.reingestCollection': {
		call: `PUT ${sh}/zarr/v1/collections/${U}/reingest`,
		reply: { data: own },
	},
	'zarr.listArrays': {
		call: `GET ${sh}/zarr/v1/collections/${U}/arrays`,
		reply: { data: [{ name: 'sst' }] },
	},
	'zarr.getArray': {
		call: `GET ${sh}/zarr/v1/collections/${U}/arrays/sst`,
		reply: { data: { name: 'sst', path: 'sst.zarr/sst' } },
	},
	'openeo.getAccount': {
		call: `GET ${eo}/me`,
		reply: { user_id: U, name: 'Ada' },
	},
	'openeo.listCollections': {
		call: `GET ${eo}/collections`,
		reply: {
			collections: [
				{ id: 'SENTINEL2_L2A', title: 'Sentinel-2 L2A', description: 'Long' },
				{ id: 'SENTINEL1_GRD', title: 'Sentinel-1 GRD' },
			],
		},
		result: { collections: [{ id: 'SENTINEL2_L2A', title: 'Sentinel-2 L2A' }] },
	},
	'openeo.getCollection': {
		call: `GET ${eo}/collections/SENTINEL2_L2A`,
		reply: { id: 'SENTINEL2_L2A' },
	},
	'openeo.listQueryables': {
		call: `GET ${eo}/collections/SENTINEL2_L2A/queryables`,
		reply: { properties: {} },
	},
	'openeo.listProcesses': {
		call: `GET ${eo}/processes`,
		reply: { processes: [ndvi, { id: 'add', summary: 'Addition' }] },
		result: {
			processes: [
				{ id: 'ndvi', summary: ndvi.summary, categories: ndvi.categories },
			],
		},
	},
	'openeo.getProcess': {
		call: `GET ${eo}/processes`,
		reply: { processes: [{ id: 'add' }, ndvi] },
		result: ndvi,
	},
	'openeo.listFileFormats': {
		call: `GET ${eo}/file_formats`,
		reply: { input: { GTiff: {} }, output: { PNG: {} } },
	},
	'openeo.listUdfRuntimes': {
		call: `GET ${eo}/udf_runtimes`,
		reply: { Python: { default: '3' } },
	},
	'openeo.listJobOptions': {
		call: `GET ${eo}/processing_parameters`,
		reply: { create_job_parameters: [{ name: 'driver-memory' }] },
	},
	'openeo.validate': {
		call: `POST ${eo}/validation`,
		body: { processGraph: undefined, process_graph: graph },
		reply: { errors: [] },
	},
	'openeo.run': {
		call: `POST ${eo}/result`,
		body: { processGraph: undefined, process: { process_graph: graph } },
	},
	'jobs.list': {
		call: `GET ${eo}/jobs?limit=10`,
		reply: { jobs: [{ id: jobId, status: 'created' }], links: [] },
	},
	'jobs.create': {
		call: `POST ${eo}/jobs`,
		body: { processGraph: undefined, process: { process_graph: graph } },
		result: { jobId },
	},
	'jobs.get': {
		call: `GET ${eo}/jobs/${jobId}`,
		reply: { id: jobId, status: 'finished', costs: 2 },
	},
	'jobs.start': { call: `POST ${eo}/jobs/${jobId}/results`, result: done },
	'jobs.cancel': { call: `DELETE ${eo}/jobs/${jobId}/results`, result: done },
	'jobs.delete': { call: `DELETE ${eo}/jobs/${jobId}`, result: done },
	'jobs.listResults': {
		call: `GET ${eo}/jobs/${jobId}/results`,
		reply: { assets: { 'openEO.tif': { href: 'https://example.com/a' } } },
	},
	'jobs.listLogs': {
		call: `GET ${eo}/jobs/${jobId}/logs?level=error`,
		reply: { logs: [{ id: '1', level: 'error', message: 'Out of memory' }] },
	},
	'processGraphs.list': {
		call: `GET ${eo}/process_graphs`,
		reply: { processes: [{ id: 'ndvi_max' }] },
	},
	'processGraphs.get': {
		call: `GET ${eo}/process_graphs/ndvi_max`,
		reply: { id: 'ndvi_max', process_graph: graph },
	},
	'processGraphs.save': {
		call: `PUT ${eo}/process_graphs/ndvi_max`,
		body: { processGraph: undefined, process_graph: graph },
		result: done,
	},
	'processGraphs.delete': {
		call: `DELETE ${eo}/process_graphs/ndvi_max`,
		result: done,
	},
};

// The documented examples are the test inputs, so an example that stops working fails here.
const docs = z
	.object({
		apiExamples: z.record(
			z.string(),
			z.object({ args: z.record(z.string(), z.json()) }),
		),
	})
	.parse(parse(readFileSync(join(__dirname, 'plugin-docs.yaml'), 'utf8')));
const all = Object.entries(operations).flatMap(([group, items]) =>
	Object.entries(items).map(([name, op]) => [`${group}.${name}`, op] as const),
);
const files = new Set([
	'products.getQuicklook',
	'imagery.render',
	'openeo.run',
]);
/** Writes that Copernicus takes without a body. */
const bodyless = new Set([
	'subscriptions.acknowledge',
	'batch.analyse',
	'batch.start',
	'batch.stop',
	'batchStatistics.analyse',
	'batchStatistics.start',
	'batchStatistics.stop',
	'ownData.copyTiles',
	'ownData.reingestTile',
	'zarr.reingestCollection',
	'jobs.start',
]);
const pathIds = new Set([
	'taskId',
	'requestId',
	'collectionId',
	'tileId',
	'graphId',
	'subscriptionId',
]);
const plain = (value: unknown) => JSON.parse(JSON.stringify(value));
const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47]);

afterEach(() => jest.restoreAllMocks());

test('every operation has a documented example and a case', () => {
	const paths = all.map(([path]) => path).sort();
	expect(Object.keys(docs.apiExamples).sort()).toEqual(paths);
	expect(Object.keys(cases).sort()).toEqual(paths);
});

test.each(all)('%s', async (path, op) => {
	const spec = cases[path]!;
	const args = docs.apiExamples[path]!.args;
	const sent: { call: string; body?: unknown; signed: boolean }[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		if (String(url).endsWith('/token'))
			return Response.json({ access_token: 'token', expires_in: 1800 });
		const raw = init?.body;
		const text = raw instanceof Blob ? await raw.text() : raw;
		sent.push({
			call: `${init?.method} ${decodeURIComponent(String(url))}`,
			body: typeof text === 'string' ? JSON.parse(text) : undefined,
			signed: new Headers(init?.headers).has('Authorization'),
		});
		if (files.has(path))
			return new Response(png, {
				headers: { 'Content-Type': 'application/octet-stream' },
			});
		if (path === 'jobs.create')
			return new Response(null, {
				status: 201,
				headers: { 'OpenEO-Identifier': jobId },
			});
		return spec.reply === undefined
			? new Response(null, { status: 204 })
			: Response.json(spec.reply);
	});

	const endpoint = op.endpoint as (
		ctx: CopernicusContext,
		args: unknown,
	) => Promise<unknown>;
	const key = JSON.stringify({ clientId: 'sh-test', clientSecret: 'secret' });
	const result = await endpoint({ key } as CopernicusContext, args);

	expect(sent).toHaveLength(1);
	expect(sent[0]!.call).toBe(spec.call);
	expect(sent[0]!.signed).toBe(!op.description.includes('No account needed'));
	const method = sent[0]!.call.split(' ')[0]!;
	const needsBody =
		['POST', 'PUT', 'PATCH'].includes(method) && !bodyless.has(path);
	expect(sent[0]!.body !== undefined).toBe(needsBody);
	if (needsBody) {
		const own = Object.fromEntries(
			Object.entries(args).filter(([name]) => !pathIds.has(name)),
		);
		expect(withoutDefaults(sent[0]!.body)).toEqual(
			plain({ ...own, ...(spec.body as object | undefined) }),
		);
	}
	if (files.has(path))
		expect(result).toMatchObject({ contentType: 'image/png', byteLength: 4 });
	else expect(plain(result)).toEqual(spec.result ?? spec.reply);
});

/** Bodies as sent, minus nothing: valueType is ours and must never reach Copernicus. */
function withoutDefaults(body: unknown) {
	expect(JSON.stringify(body)).not.toContain('valueType');
	return body;
}

test('risk levels follow the operation', () => {
	const risk = Object.fromEntries(
		all.map(([path, op]) => [path, op.riskLevel]),
	);
	for (const [path, { call }] of Object.entries(cases))
		if (call.startsWith('DELETE'))
			expect([path, risk[path]]).toEqual([path, 'destructive']);
	for (const path of [
		'imagery.startAsync',
		'batch.start',
		'batchStatistics.start',
		'jobs.start',
		'openeo.run',
		'subscriptions.acknowledge',
	])
		expect([path, risk[path]]).toEqual([path, 'destructive']);
	expect(risk['imagery.render']).toBe('read');
	expect(risk['jobs.create']).toBe('write');
});
