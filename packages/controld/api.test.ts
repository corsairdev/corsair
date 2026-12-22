import { createCorsair } from 'corsair/core';
import { controld } from './index';

const key = process.env.CONTROLD_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Control D live tests. Set CONTROLD_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Control D live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [controld({ key })] });
		const result = await corsair.controld.api.profiles.list({});
		expect(result).toHaveProperty('body.profiles');
	});
});
