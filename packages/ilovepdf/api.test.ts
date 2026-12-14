import { createCorsair } from 'corsair/core';
import { ilovepdf } from './index';

const key = process.env.ILOVEPDF_API_KEY;
const publicKey = process.env.ILOVEPDF_PUBLIC_KEY;

if (!key || !publicKey)
	process.stderr.write(
		'Skipping iLovePDF live tests. Set ILOVEPDF_API_KEY (the secret key) and ILOVEPDF_PUBLIC_KEY to enable them.\n',
	);

(key && publicKey ? describe : describe.skip)('iLovePDF live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [ilovepdf({ key, publicKey })] });
		const result = await corsair.ilovepdf.api.signatures.list({
			page: 0,
			'per-page': 20,
		});
		expect(result.length).toBeDefined();
	});
});
