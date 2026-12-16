import { createCorsair } from 'corsair/core';
import { salesmsg } from './index';

const key = process.env.SALESMSG_ACCESS_TOKEN;
const contact = Number(process.env.SALESMSG_CONTACT_ID);
const configured = !!key && Number.isSafeInteger(contact) && contact > 0;

if (!configured)
	process.stderr.write(
		'Skipping Salesmsg live tests. Set SALESMSG_ACCESS_TOKEN and SALESMSG_CONTACT_ID to enable them.\n',
	);

(configured ? describe : describe.skip)('Salesmsg live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [salesmsg({ key })] });
		const result = await corsair.salesmsg.api.contacts.get({ contact });
		expect(result.id).toBeDefined();
	});
});
