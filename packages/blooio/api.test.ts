import { smoke } from './smoke';

const key = process.env.BLOOIO_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Blooio live test. Set BLOOIO_API_KEY and run pnpm --filter @corsair-dev/blooio test --runTestsByPath api.test.ts.\n',
	);
(key ? describe : describe.skip)('Blooio live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Blooio test key');
		expect(await smoke(key)).toBeDefined();
	}, 165000);
});
