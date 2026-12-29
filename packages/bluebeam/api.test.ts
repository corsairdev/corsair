import { createCorsair } from 'corsair/core';
import { z } from 'zod';
import { bluebeam } from './index';

const key = process.env.BLUEBEAM_ACCESS_TOKEN;

if (!key)
	process.stderr.write(
		'Skipping Bluebeam live tests. Set BLUEBEAM_ACCESS_TOKEN to enable them.\n',
	);

(key ? describe : describe.skip)('Bluebeam live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({
			plugins: [
				bluebeam({
					key,
					region: z
						.enum(['us', 'au', 'de', 'uk', 'se'])
						.optional()
						.parse(process.env.BLUEBEAM_REGION),
				}),
			],
		});
		const result = await corsair.bluebeam.api.projects.list({ limit: 1 });
		expect(result.Projects).toBeDefined();
	});
});
