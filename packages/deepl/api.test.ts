import { createCorsair } from 'corsair/core';
import { deepl } from './index';

const key = process.env.DEEPL_API_KEY;
if (!key) {
	process.stderr.write(
		'Skipping DeepL live tests. Set DEEPL_API_KEY to run them.\n',
	);
}

(key ? describe : describe.skip)('DeepL live', () => {
	it('reads API usage', async () => {
		const api = createCorsair({ plugins: [deepl({ key })] }).deepl.api;
		const result = await api.usage.get({});
		expect(result).toBeDefined();
	});
});
