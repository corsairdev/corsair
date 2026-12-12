import { createCorsair } from 'corsair/core';
import { donately } from './index';

const key = process.env.DONATELY_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Donately live tests. Set DONATELY_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Donately live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [donately({ key })] });
		const result = await corsair.donately.api.accounts.getCurrent({});
		expect(result.id).toBeDefined();
	});
});
