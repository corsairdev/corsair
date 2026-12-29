import { smoke } from './smoke';

const key = process.env.SLAZZER_API_KEY;
const source = process.env.SLAZZER_TEST_IMAGE_URL;
const enabled =
	key && source && process.env.SLAZZER_ALLOW_PAID_PREVIEW === 'yes';
if (!enabled)
	process.stderr.write(
		'Skipping Slazzer live test. Set SLAZZER_API_KEY, SLAZZER_TEST_IMAGE_URL and SLAZZER_ALLOW_PAID_PREVIEW=yes to spend preview credits.\n',
	);
(enabled ? describe : describe.skip)('Slazzer live API', () => {
	it('requests one paid preview through a temporary stored account', async () => {
		if (!key || !source) throw new Error('Missing Slazzer test configuration');
		expect((await smoke(key, source)).base64.length).toBeGreaterThan(0);
	}, 190000);
});
