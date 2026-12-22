import { createCorsair } from 'corsair/core';
import { cometapi } from './index';

const key = process.env.COMETAPI_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping CometAPI live tests. Set COMETAPI_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('CometAPI live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [cometapi({ key })] });
		const result = await corsair.cometapi.api.usage.get({});
		expect(result.data).toBeDefined();
	});
});
