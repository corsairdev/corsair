import { mailercloud } from '.';

const ready = Boolean(process.env.MAILERCLOUD_API_KEY?.trim());

if (!ready) {
	console.warn('MAILERCLOUD_API_KEY is unset; skipping the live call');
}

(ready ? describe : describe.skip)('mailercloud live', () => {
	it('calls the documented read', async () => {
		const liveKey = process.env.MAILERCLOUD_API_KEY?.trim();
		if (!liveKey) throw new Error('MAILERCLOUD_API_KEY is unset');
		const plugin = mailercloud({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const ctx = { key: liveKey, options: {} } as never;
		const result = await plugin.endpoints.plan.get(ctx, {});
		expect(result.plan === undefined || typeof result.plan === 'string').toBe(
			true,
		);
	});
});
