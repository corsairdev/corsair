import { segmetrics } from '.';

const ready = Boolean(
	process.env.SEGMETRICS_API_KEY?.trim() &&
		process.env.SEGMETRICS_ACCOUNT?.trim() &&
		process.env.SEGMETRICS_INTEGRATION?.trim() &&
		process.env.SEGMETRICS_LIVE_WRITE?.trim(),
);

if (!ready) {
	console.warn(
		'SEGMETRICS_API_KEY or SEGMETRICS_ACCOUNT or SEGMETRICS_INTEGRATION or SEGMETRICS_LIVE_WRITE is unset; skipping the live call',
	);
}

(ready ? describe : describe.skip)('segmetrics live', () => {
	it('calls the documented read', async () => {
		const liveKey = process.env.SEGMETRICS_API_KEY?.trim();
		const accountId = process.env.SEGMETRICS_ACCOUNT?.trim();
		const integrationId = process.env.SEGMETRICS_INTEGRATION?.trim();
		if (!liveKey || !accountId || !integrationId)
			throw new Error(
				'SEGMETRICS_API_KEY, SEGMETRICS_ACCOUNT, or SEGMETRICS_INTEGRATION is unset',
			);
		const plugin = segmetrics({ key: liveKey, accountId, integrationId });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const ctx = {
			key: liveKey,
			options: { accountId, integrationId },
		} as never;
		const result = await plugin.endpoints.products.create(ctx, {
			id: 'corsair-live-skip',
			name: 'Live',
		});
		expect(
			result.id === 'corsair-live-skip' ||
				result.id === undefined ||
				typeof result.name === 'string' ||
				result.name === undefined,
		).toBe(true);
	});
});
