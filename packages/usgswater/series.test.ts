import { createCorsair } from 'corsair/core';
import { usgswater } from './index';

const { readings, series, locations, quality } = createCorsair({
	plugins: [usgswater()],
}).usgswater.api;
const station = { location_ids: ['USGS-01646500'] };
const flow = { ...station, parameters: ['00060'] };

/** Answers the calls one after the other. The last reply stays. */
function replies(...values: (object | string)[]) {
	let next = 0;
	return jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		const value = values[Math.min(next++, values.length - 1)];
		return new Response(
			typeof value === 'string' ? value : JSON.stringify(value),
		);
	});
}
const page = (features: object[] = [], next?: string) => ({
	type: 'FeatureCollection',
	features,
	links: next
		? [{ rel: 'next', href: `https://api.waterdata.usgs.gov/x?${next}` }]
		: [],
});
const query = () =>
	new URL(String(jest.mocked(fetch).mock.lastCall?.[0])).searchParams;
afterEach(() => jest.restoreAllMocks());

describe('series', () => {
	const lists = [
		['listContinuous', readings.listContinuous, 300],
		['listDaily', readings.listDaily, 400],
		['listField', readings.listField, 200],
		['listAnnualPeaks', readings.listAnnualPeaks, 200],
		[
			'listChannels',
			({ parameters, ...args }: typeof flow) => readings.listChannels(args),
			200,
		],
	] as const;
	it.each(lists)(
		'%s asks for the order of time and a full page',
		async (_, list, limit) => {
			replies(page());
			await list(flow);
			expect(query().get('sortby')).toBe('time');
			expect(query().get('limit')).toBe(String(limit));
		},
	);
	it('says when there may be more rows, and offers no page that USGS refuses', async () => {
		const row = { properties: { time: '2024-05-01' } };
		replies(page([row], 'offset=1&sortby=time'));
		const reply = await readings.listDaily({ ...flow, limit: 1 });
		expect(reply).toMatchObject({
			cut: true,
			note: expect.stringContaining('first 1 rows'),
		});
		expect(reply).not.toHaveProperty('next_cursor');
		replies(page([row]));
		const whole = await readings.listDaily(flow);
		expect(whole.cut).toBe(false);
		expect(whole.note).toBeUndefined();
	});
	it('puts the newest first when asked', async () => {
		replies(page());
		await readings.listDaily({ ...flow, newest_first: true });
		expect(query().get('sortby')).toBe('-time');
	});
	it('wants a parameter or a time for sensor readings', async () => {
		const sent = replies(page());
		await expect(readings.listContinuous(station)).rejects.toThrow(
			'name parameters',
		);
		expect(sent).not.toHaveBeenCalled();
	});
});

describe('times', () => {
	it.each([
		['2024-05-01', '2024-05-01T00:00:00Z/2024-05-01T23:59:59Z'],
		['2024-05-01/2024-05-31', '2024-05-01T00:00:00Z/2024-05-31T23:59:59Z'],
		['2024-05-01/..', '2024-05-01T00:00:00Z/..'],
		['../2024-05-01', '../2024-05-01T23:59:59Z'],
		['P7D', 'P7D'],
		[
			'2024-05-01T10:00:00Z/2024-05-02',
			'2024-05-01T10:00:00Z/2024-05-02T23:59:59Z',
		],
		['2024-05-01T10:00:00Z', '2024-05-01T10:00:00Z'],
	])('reads %s as whole days for sensors', async (time, expected) => {
		replies(page());
		await readings.listContinuous({ ...flow, time });
		expect(query().get('time')).toBe(expected);
		await readings.listLatest({ ...flow, time });
		expect(query().get('time')).toBe(expected);
		await readings.listChannels({ ...station, time });
		expect(query().get('time')).toBe(expected);
	});
	it('leaves dates as they are where USGS reads them as days', async () => {
		replies(page());
		await readings.listDaily({ ...flow, time: '2024-05-01/2024-05-31' });
		expect(query().get('time')).toBe('2024-05-01/2024-05-31');
		await readings.listField({ ...flow, time: '2024-05-01' });
		expect(query().get('time')).toBe('2024-05-01');
	});
	it.each([
		'2024-13-01',
		'2024-02-30',
		'2024-5-1',
		'2024-05-02/2024-05-01',
		'../..',
		'P',
		'05/01/2024',
		'2024-05-01T10:00',
	])('refuses %s before the call', async (time) => {
		const sent = replies(page());
		await expect(readings.listContinuous({ ...flow, time })).rejects.toThrow(
			'use 2024-05-01',
		);
		await expect(readings.listDaily({ ...flow, time })).rejects.toThrow(
			'use 2024-05-01',
		);
		await expect(readings.listField({ ...flow, time })).rejects.toThrow(
			'use 2024-05-01',
		);
		expect(sent).not.toHaveBeenCalled();
	});
});

describe('yearly peaks', () => {
	const peak = (
		time: string,
		time_of_day: string | null,
		id = 'USGS-01646500',
	) => ({
		properties: { monitoring_location_id: id, time, time_of_day },
	});
	const zone = (id: string, time_zone_abbreviation: string) => ({
		id,
		properties: { time_zone_abbreviation },
	});
	it('gives the date at the station, which can be the day before', async () => {
		const sent = replies(
			page([
				peak('1936-03-19', null),
				peak('2024-04-05', '02:15:00+00:00'),
				peak('2024-04-05', '02:15:00+00:00', 'USGS-1'),
			]),
			page([zone('USGS-01646500', 'EST'), zone('USGS-1', 'XYZ')]),
		);
		const { features } = await readings.listAnnualPeaks(flow);
		expect(
			features.map(({ properties }) => [
				properties.local_date,
				properties.local_time,
			]),
		).toEqual([
			['1936-03-19', undefined],
			['2024-04-04', '21:15'],
			[undefined, undefined],
		]);
		expect(sent).toHaveBeenCalledTimes(2);
		expect(query().get('id')).toBe('USGS-01646500,USGS-1');
	});
	it('needs no second call when no peak has a time', async () => {
		const sent = replies(page([peak('1936-03-19', null)]));
		await readings.listAnnualPeaks(flow);
		expect(sent).toHaveBeenCalledTimes(1);
	});
});

describe('names', () => {
	it.each([
		['CO', 'Colorado'],
		['colorado', 'Colorado'],
		['new york', 'New York'],
		['Ontario', 'Ontario'],
	])('takes %s as the state %s', async (state, expected) => {
		replies(page());
		await locations.search({ state });
		expect(query().get('state_name')).toBe(expected);
	});
	it('looks stations up under the name that this list has for them', async () => {
		replies(page());
		// Tried on 2026-12-25: USGS refuses monitoring_location_id here.
		await locations.search({
			location_ids: ['USGS-01646500', 'USGS-04183500'],
		});
		expect(query().get('id')).toBe('USGS-01646500,USGS-04183500');
		expect(query().has('monitoring_location_id')).toBe(false);
	});
	it('sends groups, media and kinds of data in the capitals of USGS', async () => {
		replies('Org_Identifier,Org_FormalName\nUSGS,U.S. Geological Survey\n');
		const place = { location_ids: ['USGS-04183500'] };
		await quality.getResults({
			...place,
			groups: ['nutrient'],
			media: ['WATER'],
		});
		expect(query().get('characteristicGroup')).toBe('Nutrient');
		expect(query().get('activityMediaName')).toBe('Water');
		replies(page());
		await series.search({ data_type: 'daily values' });
		expect(query().get('data_type')).toBe('Daily values');
	});
	it('refuses names and codes that find nothing', async () => {
		const sent = replies('');
		const place = { location_ids: ['USGS-04183500'] };
		await expect(
			quality.getResults({ ...place, groups: ['nutrients'] }),
		).rejects.toThrow('Nutrient');
		await expect(
			quality.getResults({ watersheds: ['04100005*'] }),
		).rejects.toThrow('use digits');
		await expect(series.search({ data_type: 'hourly' })).rejects.toThrow(
			'Peaks',
		);
		expect(sent).not.toHaveBeenCalled();
	});
});

it('says why a list or a table is empty', async () => {
	replies(page());
	await expect(readings.listDaily(flow)).resolves.toMatchObject({
		note: expect.stringContaining('station that does not exist'),
	});
	await expect(locations.search({ county: 'Boulder' })).resolves.toMatchObject({
		note: expect.stringContaining('Boulder County'),
	});
	replies('Org_Identifier,Org_FormalName\n');
	const place = { location_ids: ['USGS-04183500'] };
	await expect(
		quality.getResults({ ...place, characteristics: ['phosphorus'] }),
	).resolves.toMatchObject({
		note: expect.stringContaining('no rows'),
	});
	replies('Org_Identifier,Org_FormalName\nUSGS,x\n');
	await expect(quality.getResults(place)).resolves.not.toHaveProperty('note');
});

it('explains a span that is too long for sensor readings', async () => {
	// Recorded on 2026-12-25.
	const description =
		'The requested time envelope is too large, the query must be limited to 1100 day(s) or less for this collection.';
	const refused = { code: 'InvalidQuery', description };
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(refused, { status: 400 }));
	await expect(
		readings.listContinuous({ ...flow, time: '2020-01-01/..' }),
	).rejects.toThrow('1100 days');
});
