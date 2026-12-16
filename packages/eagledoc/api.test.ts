import { createCorsair } from 'corsair/core';
import { eagledoc } from './index';

const key = process.env.EAGLEDOC_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Eagle Doc live tests. Set EAGLEDOC_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Eagle Doc live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [eagledoc({ key })] });
		const result = await corsair.eagledoc.api.usage.getCurrent({});
		expect(result.currentMonth).toBeDefined();
	});
});
