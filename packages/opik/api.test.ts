import { smoke } from './smoke';

const key = process.env.OPIK_API_KEY;
const setting = process.env.OPIK_WORKSPACE;
if (!key || !setting)
	process.stderr.write(
		'Skipping Opik live test. Set OPIK_API_KEY and OPIK_WORKSPACE to enable it.\n',
	);
(key && setting ? describe : describe.skip)('Opik live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key || !setting) throw new Error('Missing Opik test key');
		expect(await smoke(key, setting)).toBeDefined();
	}, 65000);
});
