import { createCorsair } from 'corsair/core';
import { surecontact } from './index';

const key = process.env.SURECONTACT_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping SureContact live tests. Set SURECONTACT_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('SureContact live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [surecontact({ key })] });
		const result = await corsair.surecontact.api.contacts.list({
			page: 1,
			per_page: 1,
		});
		expect(result).toEqual(expect.any(Object));
	});
});
