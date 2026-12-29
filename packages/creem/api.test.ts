import { smoke } from './smoke';

const key = process.env.CREEM_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Creem live test. Set CREEM_API_KEY and run pnpm --filter @corsair-dev/creem test --runTestsByPath api.test.ts.\n',
	);
(key ? describe : describe.skip)('Creem live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Creem test key');
		expect(await smoke(key)).toBeDefined();
	}, 165000);
});
