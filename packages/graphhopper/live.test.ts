import { graphhopper } from '.';

const ready = Boolean(process.env.GRAPHHOPPER_API_KEY?.trim());

if (!ready) {
	console.warn('GRAPHHOPPER_API_KEY is unset; skipping the live call');
}

(ready ? describe : describe.skip)('graphhopper live', () => {
	it('geocodes Berlin', async () => {
		const liveKey = process.env.GRAPHHOPPER_API_KEY?.trim();
		if (!liveKey) throw new Error('GRAPHHOPPER_API_KEY is unset');
		const plugin = graphhopper({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const result = await plugin.endpoints.geocode.search(
			{ key: liveKey, options: {} } as never,
			{ query: 'Berlin', limit: 1 },
		);
		expect(Array.isArray(result.hits)).toBe(true);
	});
});
