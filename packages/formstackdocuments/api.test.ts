import { createCorsair } from 'corsair/core';
import { formstackdocuments } from './index';

const key = process.env.FORMSTACKDOCUMENTS_API_KEY;
const apiSecret = process.env.FORMSTACKDOCUMENTS_API_SECRET;
if (!key || !apiSecret)
	process.stderr.write(
		'Skipping Formstack Documents live tests. Set FORMSTACKDOCUMENTS_API_KEY and FORMSTACKDOCUMENTS_API_SECRET to enable them.\n',
	);

(key && apiSecret ? describe : describe.skip)(
	'Formstack Documents live API',
	() => {
		it('lists documents with the configured API key pair', async () => {
			const api = createCorsair({
				plugins: [formstackdocuments({ key, apiSecret })],
			}).formstackdocuments.api;
			await expect(api.documents.list({})).resolves.toBeInstanceOf(Array);
		}, 35_000);
	},
);
