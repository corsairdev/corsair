import { sendlane } from '.';

const ready = Boolean(process.env.SENDLANE_API_KEY?.trim());

if (!ready) {
	console.warn('SENDLANE_API_KEY is unset; skipping the live call');
}

(ready ? describe : describe.skip)('sendlane live', () => {
	it('calls the documented read', async () => {
		const liveKey = process.env.SENDLANE_API_KEY?.trim();
		if (!liveKey) throw new Error('SENDLANE_API_KEY is unset');
		const plugin = sendlane({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const ctx = { key: liveKey, options: {} } as never;
		const result = await plugin.endpoints.lists.list(ctx, {});
		expect(Array.isArray(result.lists)).toBe(true);
	});
});
