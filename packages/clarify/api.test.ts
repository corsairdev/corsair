import { createCorsair } from 'corsair/core';
import { clarify } from './index';

const key = process.env.CLARIFY_API_KEY;

const workspace = process.env.CLARIFY_WORKSPACE;

if (!key || !workspace)
	process.stderr.write(
		'Skipping Clarify live tests. Set CLARIFY_API_KEY and CLARIFY_WORKSPACE to enable them.\n',
	);

(key && workspace ? describe : describe.skip)('Clarify live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [clarify({ key, workspace })] });
		const result = await corsair.clarify.api.workspaces.get({});
		expect(result.data).toBeDefined();
	});
});
