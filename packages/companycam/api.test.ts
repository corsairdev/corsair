import { createCorsair } from 'corsair/core';
import { companycam } from './index';

const key = process.env.COMPANYCAM_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping CompanyCam live tests. Set COMPANYCAM_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('CompanyCam live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [companycam({ key })] });
		const result = await corsair.companycam.api.projects.list({ limit: 2 });
		expect(result).toMatchObject({ data: expect.any(Array) });
	});
});
