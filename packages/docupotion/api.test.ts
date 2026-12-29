import { smoke } from './smoke';

const key = process.env.DOCUPOTION_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping DocuPotion live test. Set DOCUPOTION_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('DocuPotion live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing DocuPotion test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
