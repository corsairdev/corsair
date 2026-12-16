import { createCorsair } from 'corsair/core';
import { botpenguin } from './index';

const key = process.env.BOTPENGUIN_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping BotPenguin live tests. Set BOTPENGUIN_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('BotPenguin live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [botpenguin({ key })] });
		const result = await corsair.botpenguin.api.segments.list({});
		expect(result.success).toBeDefined();
	});
});
