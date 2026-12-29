import { createCorsair } from 'corsair/core';
import { z } from 'zod';
import { itglue } from './index';

const key = process.env.ITGLUE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping IT Glue live tests. Set ITGLUE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('IT Glue live API', () => {
	it('lists organizations in the configured data center', async () => {
		const region = z
			.enum(['us', 'eu', 'au'])
			.optional()
			.parse(process.env.ITGLUE_REGION);
		const corsair = createCorsair({ plugins: [itglue({ key, region })] });
		await expect(
			corsair.itglue.api.organizations.list({ 'page[size]': 1 }),
		).resolves.toMatchObject({ data: expect.any(Array) });
	});
});
