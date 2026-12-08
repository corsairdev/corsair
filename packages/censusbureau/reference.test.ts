import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { censusbureau } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = createCorsair({ plugins: [censusbureau({ key: 'fixture-key' })] })
	.censusbureau.api;
const discovery = createCorsair({ plugins: [censusbureau()] }).censusbureau.api;
const dataset = '2024/acs/acs5';

afterEach(() => jest.restoreAllMocks());

function expectGet(url: string, response: Response) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const actual = new URL(String(input));
			const expected = new URL(url);
			actual.searchParams.sort();
			expected.searchParams.sort();
			expect(actual.href).toBe(expected.href);
			expect(init?.method).toBe('GET');
			expect(init?.body).toBeUndefined();
			expect(init?.redirect).toBe('manual');
			return response;
		});
}

const metadata = {
	dataset: [
		{
			title: 'ACS 5-Year Detailed Tables',
			c_vintage: 2024,
			c_dataset: ['acs', 'acs5'],
		},
	],
};
const variable = {
	name: 'B01001_001E',
	label: 'Estimate!!Total:',
	concept: 'Sex by Age',
	predicateType: 'int',
	group: 'B01001',
	limit: 0,
	attributes: 'B01001_001EA,B01001_001M,B01001_001MA',
};

it('gets the catalog without a key at the documented root URL', async () => {
	expectGet('https://api.census.gov/data.json', Response.json(metadata));
	await expect(discovery.datasets.list({})).resolves.toEqual(metadata);
});

it('gets the selected dataset metadata', async () => {
	expectGet(
		'https://api.census.gov/data/2024/acs/acs5.json',
		Response.json(metadata),
	);
	await expect(discovery.datasets.get({ dataset })).resolves.toEqual(metadata);
});

it('gets variables and one variable descriptor', async () => {
	const list = { variables: { B01001_001E: variable } };
	expectGet(
		'https://api.census.gov/data/2024/acs/acs5/variables.json',
		Response.json(list),
	);
	await expect(discovery.variables.list({ dataset })).resolves.toEqual(list);
	expectGet(
		'https://api.census.gov/data/2024/acs/acs5/variables/B01001_001E.json',
		Response.json(variable),
	);
	await expect(
		discovery.variables.get({ dataset, variable: 'B01001_001E' }),
	).resolves.toEqual(variable);
});

it('gets the published group list and its variables', async () => {
	const groups = { groups: [{ name: 'B01001', description: 'Sex by Age' }] };
	const group = { variables: { B01001_001E: variable } };
	expectGet(
		'https://api.census.gov/data/2024/acs/acs5/groups.json',
		Response.json(groups),
	);
	await expect(discovery.groups.list({ dataset })).resolves.toEqual(groups);
	expectGet(
		'https://api.census.gov/data/2024/acs/acs5/groups/B01001.json',
		Response.json(group),
	);
	await expect(
		discovery.groups.get({ dataset, group: 'B01001' }),
	).resolves.toEqual(group);
});

it('gets the available geographies, tags, and published queries', async () => {
	const entry = {
		name: 'us',
		geoLevelDisplay: '010',
		referenceDate: '2024-01-01',
	};
	const geo = { fips: [entry] };
	const tags = { tags: 'aian' };
	const examples = {
		get: 'NAME',
		tabulate: [],
		fips: [{ ...entry, exampleValue: '1' }],
	};
	expectGet(
		'https://api.census.gov/data/2024/acs/acs5/geography.json',
		Response.json(geo),
	);
	await expect(discovery.geographies.list({ dataset })).resolves.toEqual(geo);
	expectGet(
		'https://api.census.gov/data/2024/acs/acs5/tags.json',
		Response.json(tags),
	);
	await expect(discovery.tags.list({ dataset })).resolves.toEqual(tags);
	expectGet(
		'https://api.census.gov/data/2024/acs/acs5/examples.json',
		Response.json(examples),
	);
	await expect(discovery.examples.list({ dataset })).resolves.toEqual(examples);
});

// https://www.census.gov/content/dam/Census/library/publications/2020/acs/acs_api_handbook_2020.pdf#page=17
it('runs a documented county query and keeps string-valued FIPS codes intact', async () => {
	const rows = [
		['NAME', 'B01001_001E', 'state', 'county'],
		['Los Angeles County, California', '10137915', '06', '037'],
	];
	expectGet(
		'https://api.census.gov/data/2016/acs/acs1?get=NAME,B01001_001E&for=county&in=state:06&key=fixture-key',
		Response.json(rows),
	);
	await expect(
		api.datasets.query({
			dataset: '2016/acs/acs1',
			get: 'NAME,B01001_001E',
			for: 'county',
			in: 'state:06',
		}),
	).resolves.toEqual(rows);
});

it('preserves the documented geography error without the request key', async () => {
	expectGet(
		'https://api.census.gov/data/2024/acs/acs5?get=NAME&for=county&key=fixture-key',
		new Response('error: unknown/unsupported geography hierarchy', {
			status: 400,
		}),
	);
	const result = api.datasets.query({ dataset, get: 'NAME', for: 'county' });
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({
		status: 400,
		message: 'US Census Bureau 400: unknown/unsupported geography hierarchy',
		url: 'https://api.census.gov/data/{dataset}',
	});
	await expect(
		result.catch(errorHandlers.BAD_REQUEST_ERROR.match),
	).resolves.toBe(true);
});

it('passes dataset-defined predicates and represents a status-only empty result', async () => {
	// https://www.census.gov/foreign-trade/reference/guides/Guide_to_International_Trade_Datasets.pdf#page=10
	expectGet(
		'https://api.census.gov/data/timeseries/intltrade/exports/enduse?get=E_ENDUSE,E_ENDUSE_LDESC,CTY_CODE,ALL_VAL_MO,ALL_VAL_YR&YEAR=2013&MONTH=01&CTY_CODE=2470&E_ENDUSE=00100&key=fixture-key',
		new Response(null, { status: 204 }),
	);
	await expect(
		api.datasets.query({
			dataset: 'timeseries/intltrade/exports/enduse',
			get: 'E_ENDUSE,E_ENDUSE_LDESC,CTY_CODE,ALL_VAL_MO,ALL_VAL_YR',
			predicates: {
				YEAR: '2013',
				MONTH: '01',
				CTY_CODE: '2470',
				E_ENDUSE: '00100',
			},
		}),
	).resolves.toEqual([]);
});

it('rejects path traversal and credential overrides before making requests', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.datasets.query({ dataset: '../foo', get: 'NAME' }),
	).rejects.toThrow('dataset');
	await expect(
		api.datasets.query({
			dataset,
			get: 'NAME',
			predicates: { key: 'override' },
		}),
	).rejects.toThrow('predicate');
	expect(mock).not.toHaveBeenCalled();
});
