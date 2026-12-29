import { createCorsair } from 'corsair/core';
import { builderio } from './index';

const publicKey = process.env.BUILDERIO_PUBLIC_KEY;

if (!publicKey)
	process.stderr.write(
		'Skipping Builder.io live tests. Set BUILDERIO_PUBLIC_KEY to enable them.\n',
	);

(publicKey ? describe : describe.skip)('Builder.io live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [builderio({ publicKey })] });
		const result = await corsair.builderio.api.entries.list({
			model: 'page',
			limit: 1,
		});
		expect(result).toHaveProperty('results');
	});
});
