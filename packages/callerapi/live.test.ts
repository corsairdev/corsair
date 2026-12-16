import { callerapi } from '.';

const ready = Boolean(process.env.CALLERAPI_API_KEY?.trim());

if (!ready) {
	console.warn('CALLERAPI_API_KEY is unset; skipping the live call');
}

(ready ? describe : describe.skip)('callerapi live', () => {
	it('reads the account', async () => {
		const liveKey = process.env.CALLERAPI_API_KEY?.trim();
		if (!liveKey) throw new Error('CALLERAPI_API_KEY is unset');
		const plugin = callerapi({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const result = await plugin.endpoints.account.get(
			{ key: liveKey, options: {} } as never,
			{},
		);
		expect(result.status === 'success' || Boolean(result.email)).toBe(true);
	});
});
