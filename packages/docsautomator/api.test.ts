import { createCorsair } from 'corsair/core';
import { docsautomator } from './index';

const key = process.env.DOCSAUTOMATOR_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping DocsAutomator live tests. Set DOCSAUTOMATOR_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('DocsAutomator live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [docsautomator({ key })] });
		const result = await corsair.docsautomator.api.automations.list({});
		expect(result).toHaveProperty('automations');
	});
});
