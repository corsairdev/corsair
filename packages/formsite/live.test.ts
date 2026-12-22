import { formsite } from '.';

const ready = Boolean(
	process.env.FORMSITE_API_KEY?.trim() &&
		process.env.FORMSITE_SERVER?.trim() &&
		process.env.FORMSITE_USER?.trim(),
);

if (!ready) {
	console.warn(
		'FORMSITE_API_KEY or FORMSITE_SERVER or FORMSITE_USER is unset; skipping the live call',
	);
}

(ready ? describe : describe.skip)('formsite live', () => {
	it('calls the documented read', async () => {
		const liveKey = process.env.FORMSITE_API_KEY?.trim();
		const server = process.env.FORMSITE_SERVER?.trim();
		const userDir = process.env.FORMSITE_USER?.trim();
		if (!liveKey || !server || !userDir)
			throw new Error(
				'FORMSITE_API_KEY, FORMSITE_SERVER, or FORMSITE_USER is unset',
			);
		const plugin = formsite({ key: liveKey, server, userDir });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const ctx = { key: liveKey, options: { server, userDir } } as never;
		const result = await plugin.endpoints.forms.list(ctx, {});
		expect(Array.isArray(result.forms)).toBe(true);
	});
});
