import { smoke } from './smoke';

const key = process.env.CLOUDPDF_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping CloudPDF live test. Set CLOUDPDF_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('CloudPDF live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing CloudPDF test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
