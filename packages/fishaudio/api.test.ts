import { createCorsair } from 'corsair/core';
import { fishaudio } from './index';

const key = process.env.FISHAUDIO_API_KEY?.trim();
if (!key)
	process.stderr.write(
		'Skipping Fish Audio live tests. Set FISHAUDIO_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Fish Audio live API', () => {
	it('reads the authenticated API key metadata', async () => {
		const client = createCorsair({ plugins: [fishaudio({ key })] });
		const result = await client.fishaudio.api.apiKeys.get({});
		expect(result).toBeDefined();
	});
});
