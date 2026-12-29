import { planly } from '.';

const ready = Boolean(process.env.PLANLY_API_KEY?.trim());

if (!ready) {
	console.warn('PLANLY_API_KEY is unset; skipping the live call');
}

(ready ? describe : describe.skip)('planly live', () => {
	it('lists teams', async () => {
		const liveKey = process.env.PLANLY_API_KEY?.trim();
		if (!liveKey) throw new Error('PLANLY_API_KEY is unset');
		const plugin = planly({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const result = await plugin.endpoints.teams.list(
			{ key: liveKey, options: {} } as never,
			{},
		);
		expect(Array.isArray(result.items)).toBe(true);
	});
});
