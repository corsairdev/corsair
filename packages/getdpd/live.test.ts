import { getdpd } from '.';

const ready = Boolean(process.env.DPD_API_KEY?.trim());

if (!ready) {
	console.warn('DPD_API_KEY is unset; skipping the live call');
}

(ready ? describe : describe.skip)('getdpd live', () => {
	it('pings the account', async () => {
		const liveKey = process.env.DPD_API_KEY?.trim();
		if (!liveKey) throw new Error('DPD_API_KEY is unset');
		const plugin = getdpd({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const result = await plugin.endpoints.account.ping({
			key: liveKey,
			options: {},
		} as never);
		expect(result.status).toBe('SUCCESS');
	});
});
