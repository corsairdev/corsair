import { createCorsair } from 'corsair/core';
import { anthropic } from './index';

const key = process.env.ANTHROPIC_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Claude API live tests. Set ANTHROPIC_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Claude API live', () => {
	it('lists available models', async () => {
		const corsair = createCorsair({ plugins: [anthropic({ key })] });
		const result = await corsair.anthropic.api.models.list({ limit: 1 });
		expect(result).toHaveProperty('data.0.id');
	});
});
