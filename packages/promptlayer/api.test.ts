import { createCorsair } from 'corsair/core';
import { promptlayer } from './index';

const key = process.env.PROMPTLAYER_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping PromptLayer live tests. Set PROMPTLAYER_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('PromptLayer live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [promptlayer({ key })] });
		const result = await corsair.promptlayer.api.prompts.list({
			page: 1,
			per_page: 10,
			label: 'prod',
		});
		expect(result.items).toBeDefined();
	});
});
