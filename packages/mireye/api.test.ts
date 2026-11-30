import { createCorsair } from 'corsair';
import { mireye } from '.';

const key = process.env.MIREYE_API_TOKEN;

if (process.env.CORSAIR_RUN_LIVE !== '1') {
	console.warn('Set CORSAIR_RUN_LIVE=1 to run the live Mireye tests.');
}
if (!key) {
	console.warn('Set MIREYE_API_TOKEN to run the authenticated Mireye test.');
}

const publicTest = process.env.CORSAIR_RUN_LIVE === '1' ? it : it.skip;
const authenticatedTest =
	process.env.CORSAIR_RUN_LIVE === '1' && key ? it : it.skip;
const { api } = createCorsair({
	encryptDataAtRest: false,
	plugins: [mireye({ key })],
}).mireye;

publicTest('reads the live Mireye field catalog', async () => {
	const result = await api.fields.list({});
	expect(result.fields.some((field) => field.name === 'elevation')).toBe(true);
	expect(result.presets.terrain).toContain('elevation');
});

authenticatedTest(
	'geocodes a public address and reads a terrain field from Mireye',
	async () => {
		const point = await api.locations.geocode({
			address: '2201 Seawall Blvd, Galveston, TX',
		});
		expect(point.lat).toBeCloseTo(29, 0);
		const result = await api.locations.fetch({
			lat: point.lat,
			lng: point.lng,
			fields: ['elevation'],
		});
		expect(result.fields.elevation?.status).toBe('ok');
		expect(result.fields.elevation?.value).toEqual(expect.any(Number));
	},
);
