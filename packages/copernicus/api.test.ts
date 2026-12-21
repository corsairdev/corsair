import { operations } from './endpoints/types';
import type { CopernicusContext } from './index';

const clientId = process.env.COPERNICUS_CLIENT_ID;
const clientSecret = process.env.COPERNICUS_CLIENT_SECRET;
const signedIn = Boolean(clientId && clientSecret);
if (!signedIn)
	console.warn(
		'Skipping live Copernicus tests: set COPERNICUS_CLIENT_ID and COPERNICUS_CLIENT_SECRET.',
	);
const ctx = {
	key: JSON.stringify({ clientId, clientSecret }),
} as CopernicusContext;
const live = signedIn ? describe : describe.skip;
const { catalog, products, imagery, openeo, subscriptions } = operations;
const bbox = [12.45, 41.86, 12.53, 41.92];
const timeRange = { from: '2026-06-01T00:00:00Z', to: '2026-06-30T00:00:00Z' };

live('Copernicus Data Space', () => {
	test('finds an image and its product', async () => {
		const { features } = await catalog.search.endpoint(ctx, {
			collections: ['sentinel-2-l2a'],
			bbox,
			datetime: `${timeRange.from}/${timeRange.to}`,
			limit: 1,
		});
		expect(features).toHaveLength(1);
		const found = await products.findByNames.endpoint(ctx, {
			names: [`${features[0]!.id}.SAFE`],
		});
		expect(found.products[0]?.Name).toBe(`${features[0]!.id}.SAFE`);
	});

	test('renders an image', async () => {
		const image = await imagery.render.endpoint(ctx, {
			input: {
				bounds: { bbox },
				data: [{ type: 'sentinel-2-l2a', dataFilter: { timeRange } }],
			},
			output: { width: 64, height: 64 },
			evalscript:
				'//VERSION=3\nfunction setup(){return{input:["B02","B03","B04"],output:{bands:3}}}\nfunction evaluatePixel(s){return[s.B04,s.B03,s.B02]}',
		});
		expect(image.contentType).toBe('image/png');
		expect(image.byteLength).toBeGreaterThan(100);
	});

	test('reads the openEO account and runs a graph', async () => {
		expect((await openeo.getAccount.endpoint(ctx, {})).user_id).toBeTruthy();
		const result = await openeo.run.endpoint(ctx, {
			processGraph: {
				add: { process_id: 'add', arguments: { x: 1, y: 2 }, result: true },
			},
		});
		expect(result.text?.trim()).toBe('3');
	});

	test('creates and cancels an alert', async () => {
		const alert = await subscriptions.create.endpoint(ctx, {
			collection: 'SENTINEL-2',
			point: { latitude: 41.89, longitude: 12.49 },
		});
		try {
			const { notifications } = await subscriptions.readNotifications.endpoint(
				ctx,
				{ subscriptionId: alert.Id },
			);
			expect(Array.isArray(notifications)).toBe(true);
		} finally {
			await subscriptions.cancel.endpoint(ctx, { subscriptionId: alert.Id });
		}
	});
});
