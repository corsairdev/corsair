import { createCorsair } from 'corsair/core';
import { checkvist } from './index';

const key = process.env.CHECKVIST_API_KEY;
const username = process.env.CHECKVIST_USERNAME;
if (!key || !username)
	process.stderr.write(
		'Skipping Checkvist live tests. Set CHECKVIST_API_KEY and CHECKVIST_USERNAME to enable them.\n',
	);
(key && username ? describe : describe.skip)('Checkvist live API', () => {
	it('lists checklists', async () => {
		const corsair = createCorsair({ plugins: [checkvist({ key, username })] });
		expect(Array.isArray(await corsair.checkvist.api.checklists.list({}))).toBe(
			true,
		);
	});
});
