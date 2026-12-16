import { createCorsair } from 'corsair/core';
import { chilipiper } from './index';

const key = process.env.CHILIPIPER_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Chili Piper live tests. Set CHILIPIPER_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Chili Piper live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [chilipiper({ key })] });
		const result = await corsair.chilipiper.api.health.ping({});
		expect(result.text).toEqual(expect.any(String));
	});
});
