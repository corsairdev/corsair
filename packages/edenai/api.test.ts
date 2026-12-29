import { createCorsair } from 'corsair/core';
import { edenai } from './index';

const key = process.env.EDENAI_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Eden AI live tests. Set EDENAI_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Eden AI live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [edenai({ key })] });
		const result = await corsair.edenai.api.models.list({});
		expect(result.data).toBeDefined();
	});
});
