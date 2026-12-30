import { createCorsair } from 'corsair/core';
import { lumos } from './index';

const key = process.env.LUMOS_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Lumos live tests. Set LUMOS_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Lumos live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [lumos({ key })] });
		const result = await corsair.lumos.api.apps.list({ page_size: 1 });
		expect(result.apps).toBeDefined();
	});
});
