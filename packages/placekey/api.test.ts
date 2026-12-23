import { createCorsair } from 'corsair';
import { placekey } from './index';

// Live run against Placekey. Opt in with CORSAIR_RUN_LIVE=1 and
// PLACEKEY_API_KEY. Uses about 12 lookups of the Free key's 10,000 a day, on
// public example places from Placekey's docs.
const key = process.env.PLACEKEY_API_KEY;
const runLive = process.env.CORSAIR_RUN_LIVE === '1';
if (!runLive || !key) {
	console.warn(
		'Set CORSAIR_RUN_LIVE=1 and PLACEKEY_API_KEY to run the live Placekey suite.',
	);
}
const live = runLive && key ? it : it.skip;

const lines: string[] = [];
const log = (op: string, result: string) =>
	lines.push(`${op.padEnd(26)} ${result}`);
afterAll(() => {
	if (lines.length) console.log(`Placekey live run\n${lines.join('\n')}`);
});

const PLACE = {
	locationName: 'Twin Peaks Petroleum',
	streetAddress: '598 Portola Dr',
	city: 'San Francisco',
	region: 'CA',
	postalCode: '94131',
	isoCountryCode: 'US',
};

live(
	'runs every operation against the live API',
	async () => {
		const api = createCorsair({
			encryptDataAtRest: false,
			plugins: [placekey({ key, permissions: { mode: 'open' } })],
		}).placekey.api;

		const full = await api.placekey.get({
			...PLACE,
			placeMetadata: { phoneNumber: '4152826400' },
			fields: [
				'address_placekey',
				'building_placekey',
				'confidence_score',
				'normalized_address',
				'geocode',
				'upi',
				'parcel',
				'geoid',
				'gers',
			],
		});
		log(
			'placekey.get (all fields)',
			`ok   ${full.placekey} address=${full.address_placekey} confidence=${full.confidence_score} geocode=${full.geocode?.location?.lat},${full.geocode?.location?.lng} ${full.geocode?.location_type} street=${full.normalized_address?.formatted_street}`,
		);
		expect(full.placekey).toMatch(/@/);
		expect(full.normalized_address?.city).toBe('San Francisco');

		const address = await api.placekey.fromAddress({
			streetAddress: '1543 Mission Street, Floor 3',
			city: 'San Francisco',
			region: 'CA',
			postalCode: '94105',
			isoCountryCode: 'US',
		});
		log('placekey.fromAddress', `ok   ${address.placekey}`);
		expect(address.placekey).toMatch(/@/);

		const where = await api.placekey.fromCoordinates({
			latitude: 37.7371,
			longitude: -122.44283,
			queryId: 'coords',
		});
		log(
			'placekey.fromCoordinates',
			`ok   ${where.placekey} query_id=${where.query_id}`,
		);
		expect(where.placekey).toMatch(/^@/);

		const geo = await api.geocode.fromAddress(PLACE);
		log(
			'geocode.fromAddress',
			`ok   ${geo.placekey} ${geo.geocode?.location?.lat},${geo.geocode?.location?.lng} ${geo.geocode?.location_type}`,
		);
		expect(typeof geo.geocode?.location?.lat).toBe('number');

		const miss = await api.placekey.fromAddress({
			streetAddress: 'nowhere at all',
		});
		log('placekey.fromAddress (bad)', `ok   error="${miss.error}"`);
		expect(miss.placekey ?? undefined).toBeUndefined();

		const bulk = await api.placekeys.bulk({
			queries: [
				{ ...PLACE, queryId: 'shop' },
				{ streetAddress: 'nowhere', isoCountryCode: 'US' },
				{ latitude: 37.7371, longitude: -122.44283 },
			],
			fields: ['confidence_score'],
		});
		log(
			'placekeys.bulk',
			`ok   ${bulk.map((r) => `${r.query_id}=${r.placekey ?? `error:${r.error}`}`).join(' ')}`,
		);
		expect(bulk).toHaveLength(3);

		const bad = createCorsair({
			encryptDataAtRest: false,
			plugins: [
				placekey({ key: 'not-a-real-key', permissions: { mode: 'open' } }),
			],
		}).placekey.api;
		const error = await bad.placekey
			.fromCoordinates({ latitude: 1, longitude: 1 })
			.then(
				() => undefined,
				(e: unknown) => e as Error & { status?: number },
			);
		log('bad key', `ok   ${error?.status} ${error?.message}`);
		expect(error?.status).toBe(401);
	},
	120_000,
);
