import { pushbytechulus } from '.';

const ready = Boolean(
	process.env.PUSHBYTECHULUS_API_KEY?.trim() &&
		process.env.PUSHBYTECHULUS_LIVE_WRITE === '1',
);

if (!ready) {
	console.warn(
		'PUSHBYTECHULUS_API_KEY or PUSHBYTECHULUS_LIVE_WRITE is unset; skipping the live call',
	);
}

(ready ? describe : describe.skip)('push by techulus live', () => {
	it('sends one documented notification', async () => {
		const liveKey = process.env.PUSHBYTECHULUS_API_KEY?.trim();
		if (!liveKey) throw new Error('PUSHBYTECHULUS_API_KEY is unset');
		const plugin = pushbytechulus({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const ctx = { key: liveKey, options: {} } as never;
		const result = await plugin.endpoints.notifications.send(ctx, {
			title: 'Corsair',
			body: 'Plugin check',
		});
		expect(result).toEqual({ ok: true });
	});
});
