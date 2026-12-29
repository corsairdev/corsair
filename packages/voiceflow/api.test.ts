import { createCorsair } from 'corsair/core';
import { voiceflow } from './index';

const key = process.env.VOICEFLOW_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Voiceflow live tests. Set VOICEFLOW_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Voiceflow live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [voiceflow({ key })] });
		const result = await corsair.voiceflow.api.workspaces.list({});
		expect(result.workspaces).toBeDefined();
	});
});
