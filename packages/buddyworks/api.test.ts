import { createCorsair } from 'corsair/core';
import { buddyworks } from './index';

const key = process.env.BUDDYWORKS_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Buddy live tests. Set BUDDYWORKS_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Buddy live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [buddyworks({ key })] });
		const result = await corsair.buddyworks.api.workspaces.list({});
		expect(result).toHaveProperty('workspaces');
	});
});
