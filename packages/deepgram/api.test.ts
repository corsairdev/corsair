import { createCorsair } from 'corsair/core';
import { deepgram } from './index';

const key = process.env.DEEPGRAM_API_KEY;
if (!key) {
	process.stderr.write(
		'Skipping Deepgram live tests. Set DEEPGRAM_API_KEY to run them.\n',
	);
}

(key ? describe : describe.skip)('Deepgram live', () => {
	it('lists projects', async () => {
		const api = createCorsair({ plugins: [deepgram({ key })] }).deepgram.api;
		const result = await api.projects.list({});
		expect(result).toBeDefined();
	});
});
