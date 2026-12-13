import { smoke } from './smoke';

const key = process.env.TIDYCAL_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping TidyCal live test. Set TIDYCAL_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('TidyCal live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing TidyCal test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
