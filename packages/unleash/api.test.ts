import { smoke } from './smoke';

const key = process.env.UNLEASH_API_KEY;
const setting = process.env.UNLEASH_INSTANCE;
if (!key || !setting)
	process.stderr.write(
		'Skipping Unleash live test. Set UNLEASH_API_KEY and UNLEASH_INSTANCE to enable it.\n',
	);
(key && setting ? describe : describe.skip)('Unleash live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key || !setting) throw new Error('Missing Unleash test key');
		expect(await smoke(key, setting)).toBeDefined();
	}, 65000);
});
