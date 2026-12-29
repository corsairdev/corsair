import { timelinesai } from '.';

const ready = Boolean(process.env.TIMELINESAI_API_KEY?.trim());

if (!ready) {
	console.warn('TIMELINESAI_API_KEY is unset; skipping the live call');
}

(ready ? describe : describe.skip)('timelinesai live', () => {
	it('lists WhatsApp accounts', async () => {
		const liveKey = process.env.TIMELINESAI_API_KEY?.trim();
		if (!liveKey) throw new Error('TIMELINESAI_API_KEY is unset');
		const plugin = timelinesai({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const result = await plugin.endpoints.accounts.list(
			{ key: liveKey, options: {} } as never,
			{},
		);
		expect(Array.isArray(result.accounts)).toBe(true);
	});
});
