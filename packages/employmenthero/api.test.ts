import { createCorsair } from 'corsair/core';
import { employmenthero } from './index';

const {
	EMPLOYMENTHERO_LIVE,
	EMPLOYMENTHERO_ACCESS_TOKEN,
	EMPLOYMENTHERO_ORGANISATION_ID,
} = process.env;
const enabled =
	EMPLOYMENTHERO_LIVE === '1' &&
	EMPLOYMENTHERO_ACCESS_TOKEN &&
	EMPLOYMENTHERO_ORGANISATION_ID;
if (!enabled)
	process.stderr.write(
		'Skipping Employment Hero live tests. Set EMPLOYMENTHERO_LIVE, EMPLOYMENTHERO_ACCESS_TOKEN and EMPLOYMENTHERO_ORGANISATION_ID to enable them.\n',
	);

(enabled ? describe : describe.skip)('Employment Hero live API', () => {
	it('gets the authorised organisation employee page', async () => {
		const corsair = createCorsair({
			plugins: [employmenthero({ key: EMPLOYMENTHERO_ACCESS_TOKEN })],
		});
		await expect(
			corsair.employmenthero.api.employees.list({
				organisation_id: EMPLOYMENTHERO_ORGANISATION_ID ?? '',
			}),
		).resolves.toBeDefined();
	});
});
