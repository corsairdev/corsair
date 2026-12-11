import { createCorsair } from 'corsair';
import type { ZohoFormsRegion } from './index';
import { zohoforms } from './index';

const key = process.env.ZOHO_FORMS_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'api.test.ts: Skipping Zoho Forms live tests. Set ZOHO_FORMS_ACCESS_TOKEN.\n',
	);

(key ? describe : describe.skip)('Zoho Forms live API', () => {
	it('lists forms with the supplied access token', async () => {
		const corsair = createCorsair({
			plugins: [
				zohoforms({
					key,
					region: process.env.ZOHO_FORMS_REGION as ZohoFormsRegion | undefined,
				}),
			],
		});
		const result = await corsair.zohoforms.api.forms.list({});
		expect(result).toMatchObject({ code: 'SUCCESS' });
	});
});
