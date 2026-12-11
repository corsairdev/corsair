import { createCorsair } from 'corsair/core';
import { dify } from './index';

const key = process.env.DIFY_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Dify live tests. Set DIFY_API_KEY to a Dify Cloud app API key (the suite reads app.getInfo on api.dify.ai) to enable them.\n',
	);

(key ? describe : describe.skip)('Dify live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [dify({ key })] });
		const result = await corsair.dify.api.app.getInfo({});
		expect(result.name).toBeDefined();
	});
});
