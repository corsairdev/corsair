import { smoke } from './smoke';

const key = process.env.JOGGAI_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping JoggAI live test. Set JOGGAI_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('JoggAI live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing JoggAI test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
