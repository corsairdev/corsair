// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { EurostatOperation } from './index';
import { eurostat, eurostatEndpointSchemas } from './index';

const plugin = eurostat();
const {
	eurostat: { api },
} = createCorsair({ plugins: [plugin] });
// Eurostat's DEMO_R_D3DENS example for EU27_2020 in 2022.
const density = {
	class: 'dataset',
	version: '2.0',
	label: 'Population density by NUTS 3 region',
	source: 'ESTAT',
	updated: '2026-02-25T23:00:00+0100',
	id: ['freq', 'unit', 'geo', 'time'],
	size: [1, 1, 1, 1],
	dimension: {
		freq: {
			label: 'Time frequency',
			category: { index: { A: 0 }, label: { A: 'Annual' } },
		},
		unit: { category: { index: { PER_KM2: 0 } } },
		geo: { category: { index: { EU27_2020: 0 } } },
		time: { category: { index: { '2022': 0 } } },
	},
	value: { '0': 108.9 },
	status: { '0': 'bep' },
};
const rows = {
	total: 1,
	nextOffset: null,
	label: density.label,
	updated: density.updated,
	items: [
		{
			coordinates: {
				freq: 'A',
				unit: 'PER_KM2',
				geo: 'EU27_2020',
				time: '2022',
			},
			value: 108.9,
			status: 'bep',
		},
	],
};
const toc =
	'"title"\t"code"\t"type"\t"last update of data"\t"last table structure change"\t"data start"\t"data end"\t"values"\n"    Population density by NUTS 3 region"\t"demo_r_d3dens"\t"dataset"\t"25.02.2026"\t"25.02.2026"\t"1990"\t"2024"\t57129\n';
const catalogueResult = {
	items: [
		{
			code: 'demo_r_d3dens',
			title: density.label,
			type: 'dataset',
			updated: '25.02.2026',
			structureUpdated: '25.02.2026',
			start: '1990',
			end: '2024',
			values: 57129,
		},
	],
	total: 1,
	nextOffset: null,
};
const flow =
	'<s:Dataflow id="DEMO_R_D3DENS" version="1.0"><c:Name xml:lang="en">Density</c:Name><s:Structure>urn:sdmx:org.sdmx.infomodel.datastructure.DataStructure=ESTAT:DEMO_R_D3DENS(33.0)</s:Structure></s:Dataflow>';
const flowResult = {
	id: 'DEMO_R_D3DENS',
	version: '1.0',
	name: 'Density',
	structure:
		'urn:sdmx:org.sdmx.infomodel.datastructure.DataStructure=ESTAT:DEMO_R_D3DENS(33.0)',
};
const dsd =
	'<s:DataStructure id="DEMO_R_D3DENS" version="33.0"><s:Dimension id="freq" position="1"><s:Enumeration>urn:sdmx:org.sdmx.infomodel.codelist.Codelist=ESTAT:FREQ(3.9)</s:Enumeration></s:Dimension><s:TimeDimension id="TIME_PERIOD"/></s:DataStructure>';
const dsdResult = {
	id: 'DEMO_R_D3DENS',
	version: '33.0',
	dimensions: [
		{
			id: 'freq',
			role: 'Dimension',
			position: 1,
			codelist: 'FREQ',
			version: '3.9',
		},
		{ id: 'TIME_PERIOD', role: 'TimeDimension' },
	],
};
const codes =
	'<s:Codelist id="FREQ" version="3.9"><c:Name xml:lang="en">Time frequency</c:Name><s:Code id="A"><c:Name xml:lang="en">Annual</c:Name><c:Name xml:lang="de">Jährlich</c:Name></s:Code><s:Code id="M"><c:Name xml:lang="en">Monthly</c:Name></s:Code></s:Codelist>';
const codesResult = {
	id: 'FREQ',
	version: '3.9',
	name: 'Time frequency',
	items: [{ id: 'A', name: 'Annual' }],
	total: 1,
	nextOffset: null,
};

const cases: {
	id: EurostatOperation;
	args: object;
	path: string;
	reply: object | string | null;
	result: unknown;
}[] = [
	{
		id: 'data.get',
		args: {
			dataset: 'DEMO_R_D3DENS',
			filters: { geo: 'EU27_2020', time: '2022' },
		},
		path: '/eurostat/api/dissemination/statistics/1.0/data/DEMO_R_D3DENS?lang=EN&geo=EU27_2020&time=2022',
		reply: density,
		result: density,
	},
	{
		id: 'observations.list',
		args: {
			dataset: 'DEMO_R_D3DENS',
			filters: { geo: 'EU27_2020', time: '2022' },
			limit: 5,
		},
		path: '/eurostat/api/dissemination/statistics/1.0/data/DEMO_R_D3DENS?lang=EN&geo=EU27_2020&time=2022',
		reply: density,
		result: rows,
	},
	{
		id: 'datasets.search',
		args: { query: 'demo_r_d3dens', limit: 10 },
		path: '/eurostat/api/dissemination/catalogue/toc/txt?lang=EN',
		reply: toc,
		result: catalogueResult,
	},
	{
		id: 'datasets.get',
		args: { id: 'DEMO_R_D3DENS' },
		path: '/eurostat/api/dissemination/sdmx/3.0/structure/dataflow/ESTAT/DEMO_R_D3DENS?compress=false',
		reply: flow,
		result: flowResult,
	},
	{
		id: 'structures.get',
		args: { id: 'DEMO_R_D3DENS' },
		path: '/eurostat/api/dissemination/sdmx/3.0/structure/datastructure/ESTAT/DEMO_R_D3DENS?compress=false',
		reply: dsd,
		result: dsdResult,
	},
	{
		id: 'codelists.get',
		args: { id: 'FREQ', query: 'Annual' },
		path: '/eurostat/api/dissemination/sdmx/3.0/structure/codelist/ESTAT/FREQ?compress=false',
		reply: codes,
		result: codesResult,
	},
];
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function request(id: EurostatOperation, input: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(input);
}
function mock() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
}
afterEach(() => jest.restoreAllMocks());

it('covers every operation and validates every documentation example', () => {
	const names = Object.keys(eurostatEndpointSchemas).sort();
	expect(cases.map((c) => c.id).sort()).toEqual(names);
	expect(plugin.authConfig).toBeUndefined();
	expect(plugin.keyBuilder).toBeUndefined();
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<EurostatOperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const id of names as EurostatOperation[])
		expect(
			eurostatEndpointSchemas[id].input.safeParse(docs.apiExamples[id].args)
				.success,
		).toBe(true);
});
it.each(cases)(
	'$id sends a bounded read and validates the reply',
	async (c) => {
		const response =
			typeof c.reply === 'string' || c.reply === null
				? new Response(c.reply)
				: Response.json(c.reply);
		const fetcher = mock().mockResolvedValueOnce(response);
		await expect(request(c.id, c.args)).resolves.toEqual(c.result);
		expect(fetcher).toHaveBeenCalledTimes(1);
		const [url, init] = fetcher.mock.calls[0]!;
		expect(url).toBe('https://ec.europa.eu' + c.path);
		expect(init).toMatchObject({
			method: 'GET',
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe('read');
	},
);
it.each(cases)('$id refuses invalid payloads', async (c) => {
	mock().mockResolvedValueOnce(Response.json({ error: 'private message' }));
	await expect(request(c.id, c.args)).rejects.toThrow();
});
it.each([
	['data.get', { dataset: '../../' }],
	['data.get', { dataset: 'x', filters: { format: 'XML' } }],
	['data.get', { dataset: 'x', filters: { geo: 'FR' }, geoLevel: 'country' }],
	[
		'data.get',
		{ dataset: 'x', filters: { TIME: '2020' }, sinceTimePeriod: '2010' },
	],
	['data.get', { dataset: 'x', untilTimePeriod: '2020', lastTimePeriod: 2 }],
	['datasets.search', { limit: 1001 }],
	['codelists.get', { id: '..' }],
	['structures.get', { id: 'abc', version: '../' }],
] as const)('rejects invalid %s inputs before transport', async (id, args) => {
	const fetcher = mock();
	await expect(request(id, args)).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});
it.each([302, 401, 404, 429, 503])(
	'preserves status %i and retry delay without leaking raw errors',
	async (status) => {
		const fetcher = mock().mockResolvedValueOnce(
			new Response('private message', {
				status,
				statusText: 'private',
				headers: { 'Retry-After': '4', location: 'https://example.org' },
			}),
		);
		const c = cases[0]!;
		const error = await request(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 4000 });
		expect(JSON.stringify(error) + String(error)).not.toMatch(
			/private|fixture-only|latitude|apikey|example.org/,
		);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);
it('hides network failures and rejects malformed or missing JSON', async () => {
	mock()
		.mockRejectedValueOnce(new Error('private'))
		.mockResolvedValueOnce(new Response('private'))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const c = cases[0]!;
	await expect(request(c.id, c.args)).rejects.toThrow('Could not reach');
	await expect(request(c.id, c.args)).rejects.toThrow('Invalid JSON');
	await expect(request(c.id, c.args)).rejects.toThrow('Missing');
});
it('decodes row-major sparse cells without expanding missing combinations and repeats filters', async () => {
	const data = {
		...density,
		size: [1, 1, 2, 2],
		dimension: {
			...density.dimension,
			geo: { category: { index: { FR: 1, DE: 0 } } },
			time: { category: { index: ['2020', '2021'] } },
		},
		value: { 0: null, 1: 0, 2: 23 },
		status: { 2: 'b' },
	};
	const f = mock()
		.mockResolvedValueOnce(Response.json(data))
		.mockResolvedValueOnce(Response.json(data));
	const args = {
		dataset: 'demo_r_d3dens',
		filters: { geo: ['DE', 'FR'] },
		limit: 1,
	};
	const first = await api.observations.list(args);
	expect(first).toMatchObject({
		total: 2,
		nextOffset: 1,
		items: [
			{ coordinates: { geo: 'DE', time: '2021' }, value: 0, status: null },
		],
	});
	expect(f.mock.calls[0]?.[0]).toContain('geo=DE&geo=FR');
	await expect(
		api.observations.list({ ...args, offset: 1 }),
	).resolves.toMatchObject({
		nextOffset: null,
		items: [
			{ coordinates: { geo: 'FR', time: '2020' }, value: 23, status: 'b' },
		],
	});
});
it('rejects out-of-range cell indexes and malformed axes', async () => {
	mock()
		.mockResolvedValueOnce(Response.json({ ...density, value: { 1: 7 } }))
		.mockResolvedValueOnce(Response.json({ ...density, size: [1] }));
	await expect(api.data.get({ dataset: 'x' })).rejects.toThrow('Unexpected');
	await expect(api.observations.list({ dataset: 'x' })).rejects.toThrow(
		'Unexpected',
	);
});
it('selects the requested language and version and pages the code list', async () => {
	const f = mock().mockResolvedValueOnce(new Response(codes));
	await expect(
		api.codelists.get({ id: 'freq', lang: 'DE', limit: 1, version: '3.9' }),
	).resolves.toMatchObject({
		items: [{ id: 'A', name: 'Jährlich' }],
		nextOffset: 1,
		total: 2,
	});
	expect(f.mock.calls[0]?.[0]).toContain('FREQ/3.9?compress=false');
});
it.each([
	'<!DOCTYPE Codelist>' + codes,
	'<Codelist id="FREQ">',
	'<Error/>',
	codes.replace('FREQ', 'GEO'),
])('rejects invalid or unexpected XML', async (xml) => {
	mock().mockResolvedValueOnce(new Response(xml));
	await expect(api.codelists.get({ id: 'FREQ' })).rejects.toThrow('Invalid');
});
