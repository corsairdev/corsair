import type { IncidentIOContext } from './index';
import { createIncidentIOOperation } from './index';

const key = process.env.INCIDENT_IO_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping incident.io live test. Set INCIDENT_IO_API_KEY.\n',
	);

(key ? describe : describe.skip)('incident.io live API', () => {
	it('reads the vendor identity endpoint', async () => {
		const result = await createIncidentIOOperation('auth.getIdentity')(
			{
				key,
				options: {},
				$getAccountId: async () => 'test-account',
			} as IncidentIOContext,
			{},
		);
		expect(result?.identity?.name).toBeTruthy();
	});
});
