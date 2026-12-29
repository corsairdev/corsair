import { googlekeepEndpoints } from './endpoints';
import type { GoogleKeepContext } from './index';

const token = process.env.GOOGLEKEEP_API_KEY;
if (!token)
	process.stderr.write(
		'Skipping Google Keep live tests. Set GOOGLEKEEP_API_KEY to a Workspace OAuth access token.\n',
	);

(token ? describe : describe.skip)('Google Keep live API', () => {
	it('lists a page of notes', async () => {
		await expect(
			googlekeepEndpoints.notes.list({ key: token } as GoogleKeepContext, {
				pageSize: 1,
			}),
		).resolves.toEqual(expect.any(Object));
	});
});
