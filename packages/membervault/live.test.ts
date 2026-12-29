import { membervault } from '.';

const ready = Boolean(
	process.env.MEMBERVAULT_API_KEY?.trim() &&
		process.env.MEMBERVAULT_ACCOUNT?.trim(),
);

if (!ready) {
	console.warn(
		'MEMBERVAULT_API_KEY or MEMBERVAULT_ACCOUNT is unset; skipping the live call',
	);
}

(ready ? describe : describe.skip)('membervault live', () => {
	it('calls the documented read', async () => {
		const liveKey = process.env.MEMBERVAULT_API_KEY?.trim();
		const account = process.env.MEMBERVAULT_ACCOUNT?.trim();
		if (!liveKey || !account)
			throw new Error('MEMBERVAULT_API_KEY or MEMBERVAULT_ACCOUNT is unset');
		const plugin = membervault({ key: liveKey, account });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const ctx = { key: liveKey, options: { account } } as never;
		const result = await plugin.endpoints.courses.list(ctx, {});
		expect(Array.isArray(result.courses)).toBe(true);
	});
});
