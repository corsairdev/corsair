import { smoke } from './smoke';

const key = process.env.PDFGEN_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping PDFgen live test. Set PDFGEN_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('PDFgen live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing PDFgen test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
