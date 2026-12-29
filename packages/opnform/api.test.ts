import { createCorsair } from 'corsair/core';
import { opnform } from './index';

const key = process.env.OPNFORM_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping OpnForm live tests. Set OPNFORM_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('OpnForm live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [opnform({ key })] });
		const result = await corsair.opnform.api.workspaces.list({});
		expect(Array.isArray(result)).toBe(true);
	});
});
