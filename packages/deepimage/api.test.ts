import { smoke } from './smoke';

const key = process.env.DEEPIMAGE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping DeepImage live test. Set DEEPIMAGE_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('DeepImage live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing DeepImage test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
