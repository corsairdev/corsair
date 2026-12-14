import type { PingOneContext } from './index';
import { createPingOneOperation } from './index';

const clientId = process.env.PINGONE_CLIENT_ID;
const clientSecret = process.env.PINGONE_CLIENT_SECRET;
const environmentId = process.env.PINGONE_ENVIRONMENT_ID;
const region = process.env.PINGONE_REGION;

const ready = Boolean(clientId && clientSecret && environmentId);
if (!ready) {
	process.stderr.write(
		'Skipping PingOne live test. Set PINGONE_CLIENT_ID, PINGONE_CLIENT_SECRET and PINGONE_ENVIRONMENT_ID (and PINGONE_REGION outside North America).\n',
	);
}

(ready ? describe : describe.skip)('PingOne live API', () => {
	it("lists the populations of the worker app's environment", async () => {
		const result = await createPingOneOperation('populations.list')(
			{
				key: `${clientId}:${clientSecret}`,
				options: {
					environmentId,
					...(region ? { region: region as 'na' } : {}),
				},
				$getAccountId: async () => 'test-account',
			} as PingOneContext,
			{ environmentID: environmentId as string },
		);
		expect(result).toEqual(
			expect.objectContaining({ _embedded: expect.anything() }),
		);
	});
});
