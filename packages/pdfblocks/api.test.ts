import { smoke } from './smoke';

const key =
	process.env.PDFBLOCKS_ALLOW_BILLING === 'yes'
		? process.env.PDFBLOCKS_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping PDFBlocks live test. Set PDFBLOCKS_API_KEY and PDFBLOCKS_ALLOW_BILLING=yes for one billable extraction.\n',
	);
(key ? describe : describe.skip)('PDFBlocks live API', () => {
	it('extracts a blank page through a temporary stored account', async () => {
		if (!key) throw new Error('Missing PDFBlocks test key');
		expect(await smoke(key)).toBeDefined();
	}, 165000);
});
