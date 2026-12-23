import { createPlanetScaleOperation } from './endpoints';
import type { PlanetScaleContext } from './index';

const {
	PLANETSCALE_SERVICE_TOKEN_ID,
	PLANETSCALE_SERVICE_TOKEN,
	PLANETSCALE_ORGANIZATION,
} = process.env;
const enabled = Boolean(
	PLANETSCALE_SERVICE_TOKEN_ID &&
		PLANETSCALE_SERVICE_TOKEN &&
		PLANETSCALE_ORGANIZATION,
);
if (!enabled)
	process.stderr.write(
		'Skipping PlanetScale live suite. Set PLANETSCALE_SERVICE_TOKEN_ID, PLANETSCALE_SERVICE_TOKEN and PLANETSCALE_ORGANIZATION.\n',
	);
const live = enabled ? describe : describe.skip;
live('PlanetScale Management API', () => {
	it('gets the organization for the service token', async () => {
		const ctx = {
			key: `${PLANETSCALE_SERVICE_TOKEN_ID}:${PLANETSCALE_SERVICE_TOKEN}`,
			options: {},
			$getAccountId: async () => 'live-smoke',
		} as PlanetScaleContext;
		const result = await createPlanetScaleOperation('organizations.get')(ctx, {
			organization: PLANETSCALE_ORGANIZATION as string,
		});
		expect(typeof result).toBe('object');
		expect(result).not.toBeNull();
	});
});
