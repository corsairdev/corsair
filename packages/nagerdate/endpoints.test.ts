// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { NagerDateOperation } from './index';
import { nagerdate, nagerdateEndpointSchemas } from './index';

const plugin = nagerdate();
const {
	nagerdate: { api },
} = createCorsair({ plugins: [plugin] });
// Published v4 preview at https://nagerholidays.com/api
const holidays = [
	{
		date: '2026-01-01',
		name: "New Year's Day",
		countryCode: 'AT',
		nationalHoliday: true,
		subdivisionCodes: null,
		holidayTypes: ['Public'],
	},
	{
		date: '2026-01-06',
		name: 'Epiphany',
		countryCode: 'AT',
		nationalHoliday: true,
		subdivisionCodes: null,
		holidayTypes: ['Public'],
	},
];
const austria = {
	countryCode: 'AT',
	commonName: 'Austria',
	nativeName: 'Österreich',
	officialName: 'Republic of Austria',
	region: 'Europe',
	borders: [
		{
			countryCode: 'DE',
			commonName: 'Germany',
			nativeName: 'Deutschland',
			officialName: 'Federal Republic of Germany',
			region: 'Europe',
		},
	],
};

const cases: {
	id: NagerDateOperation;
	args: object;
	path: string;
	reply: object | string | null;
	result: unknown;
}[] = [
	{
		id: 'holidays.list',
		args: { countryCode: 'at', year: 2026 },
		path: '/api/v4/Holidays/AT/2026',
		reply: holidays,
		result: holidays,
	},
	{
		id: 'holidays.next',
		args: { countryCode: 'AT' },
		path: '/api/v4/Holidays/AT/Next',
		reply: holidays,
		result: holidays,
	},
	{
		id: 'holidays.isToday',
		args: { isoCode: 'AT-1', offset: 2 },
		path: '/api/v4/IotHolidays/AT-1/IsToday/2',
		reply: null,
		result: { isHoliday: true },
	},
	{
		id: 'countries.list',
		args: {},
		path: '/api/v4/Countries/Available',
		reply: [{ countryCode: 'AT', name: 'Austria' }],
		result: [{ countryCode: 'AT', name: 'Austria' }],
	},
	{
		id: 'countries.get',
		args: { countryCode: 'at' },
		path: '/api/v4/Countries/AT',
		reply: austria,
		result: austria,
	},
	{
		id: 'service.version',
		args: {},
		path: '/api/v4/Versions',
		reply: { name: 'Nager.Date', version: '2.0.0' },
		result: { name: 'Nager.Date', version: '2.0.0' },
	},
];
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function request(id: NagerDateOperation, input: object): Promise<unknown> {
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
	const names = Object.keys(nagerdateEndpointSchemas).sort();
	expect(cases.map((c) => c.id).sort()).toEqual(names);
	expect(plugin.authConfig).toBeUndefined();
	expect(plugin.keyBuilder).toBeUndefined();
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<NagerDateOperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const id of names as NagerDateOperation[])
		expect(
			nagerdateEndpointSchemas[id].input.safeParse(docs.apiExamples[id].args)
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
		expect(url).toBe('https://nagerholidays.com' + c.path);
		expect(init).toMatchObject({
			method: 'GET',
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe('read');
	},
);
it.each(cases.filter((c) => c.id !== 'holidays.isToday'))(
	'$id refuses invalid payloads',
	async (c) => {
		mock().mockResolvedValueOnce(Response.json({ error: 'private message' }));
		await expect(request(c.id, c.args)).rejects.toThrow();
	},
);
it.each([
	['holidays.list', { countryCode: 'USA', year: 2025 }],
	['holidays.list', { countryCode: 'AT', year: 1.5 }],
	['countries.get', { countryCode: '..' }],
	['holidays.isToday', { isoCode: '../', offset: 0 }],
	['holidays.isToday', { isoCode: 'US', offset: -13 }],
	['countries.list', { page: 2 }],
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
it('distinguishes a negative holiday check from a failed request and defaults to UTC', async () => {
	const f = mock()
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(new Response(null, { status: 202 }))
		.mockResolvedValueOnce(new Response(null, { status: 404 }));
	await expect(api.holidays.isToday({ isoCode: 'de' })).resolves.toEqual({
		isHoliday: false,
	});
	expect(f.mock.calls[0]?.[0]).toBe(
		'https://nagerholidays.com/api/v4/IotHolidays/DE/IsToday/0',
	);
	await expect(api.holidays.isToday({ isoCode: 'DE' })).rejects.toThrow(
		'Unexpected',
	);
	await expect(api.holidays.isToday({ isoCode: 'DE' })).rejects.toMatchObject({
		status: 404,
	});
});
it('maps a documented 204 only for upcoming holidays', async () => {
	mock()
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(Response.json([]));
	await expect(api.holidays.next({ countryCode: 'AT' })).resolves.toEqual([]);
	await expect(
		api.holidays.list({ countryCode: 'AT', year: 2025 }),
	).resolves.toEqual([]);
});
