import { bugbug } from '.';

const ready = Boolean(process.env.BUGBUG_API_KEY?.trim());

if (!ready) {
	console.warn('BUGBUG_API_KEY is unset; skipping the live call');
}

(ready ? describe : describe.skip)('bugbug live', () => {
	it('lists tests', async () => {
		const liveKey = process.env.BUGBUG_API_KEY?.trim();
		if (!liveKey) throw new Error('BUGBUG_API_KEY is unset');
		const plugin = bugbug({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const result = await plugin.endpoints.tests.list(
			{ key: liveKey, options: {} } as never,
			{},
		);
		expect(Array.isArray(result.items)).toBe(true);
	});
});
