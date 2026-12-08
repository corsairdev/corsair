import { createCorsair } from 'corsair/core';
import { assemblyai } from './index';

const key = process.env.ASSEMBLYAI_API_KEY;
if (!key) {
	process.stderr.write(
		'Skipping AssemblyAI live tests. Set ASSEMBLYAI_API_KEY to run them.\n',
	);
}

(key ? describe : describe.skip)('AssemblyAI live', () => {
	it('lists transcripts', async () => {
		const api = createCorsair({ plugins: [assemblyai({ key })] }).assemblyai
			.api;
		const result = await api.transcripts.list({ limit: 1 });
		expect(result).toBeDefined();
	});
});
