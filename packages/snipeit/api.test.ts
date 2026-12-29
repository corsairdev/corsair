import { smoke } from './smoke';

const key = process.env.SNIPEIT_API_KEY;
const setting = process.env.SNIPEIT_SUBDOMAIN;
if (!key || !setting)
	process.stderr.write(
		'Skipping SnipeIT live test. Set SNIPEIT_API_KEY and SNIPEIT_SUBDOMAIN to enable it.\n',
	);
(key && setting ? describe : describe.skip)('SnipeIT live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key || !setting) throw new Error('Missing SnipeIT test key');
		expect(await smoke(key, setting)).toBeDefined();
	}, 65000);
});
