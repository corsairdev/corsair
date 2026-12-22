import { createCorsair } from 'corsair/core';
import { hubstaff } from './index';

const { HUBSTAFF_LIVE, HUBSTAFF_ACCESS_TOKEN } = process.env;
const enabled = HUBSTAFF_LIVE === '1' && HUBSTAFF_ACCESS_TOKEN;
if (!enabled)
	process.stderr.write(
		'Skipping Hubstaff live tests. Set HUBSTAFF_LIVE and HUBSTAFF_ACCESS_TOKEN to enable them.\n',
	);

(enabled ? describe : describe.skip)('Hubstaff live API', () => {
	it('gets the user who authorized the token', async () => {
		const corsair = createCorsair({
			plugins: [hubstaff({ key: HUBSTAFF_ACCESS_TOKEN })],
		});
		await expect(corsair.hubstaff.api.users.me({})).resolves.toMatchObject({
			user: expect.any(Object),
		});
	});
});
