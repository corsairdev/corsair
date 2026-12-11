import { createCorsair } from 'corsair/core';
import { seqera } from './index';

const key = process.env.SEQERA_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Seqera live tests. Set SEQERA_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Seqera live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [seqera({ key })] });
		const result = await corsair.seqera.api.organizations.list({});
		expect(result).toHaveProperty('organizations');
	});
});
