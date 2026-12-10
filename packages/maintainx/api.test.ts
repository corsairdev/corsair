import { makeMaintainxRequest } from './client';
import { MaintainxEndpointOutputSchemas } from './endpoints/types';

const apiKey = process.env.MAINTAINX_API_KEY;
const liveTest = apiKey ? it : it.skip;

if (!apiKey) {
	console.warn(
		'Skipping MaintainX live smoke test: MAINTAINX_API_KEY is not set.',
	);
}

describe('MaintainX live API smoke test', () => {
	liveTest(
		'reads one asset and validates the documented response',
		async () => {
			const organizationId = process.env.MAINTAINX_ORGANIZATION_ID;
			const response = await makeMaintainxRequest('/assets', apiKey, {
				method: 'GET',
				authRequired: true,
				query: { limit: 1 },
				...(organizationId
					? { headers: { 'x-organization-id': organizationId } }
					: {}),
			});
			const parsed =
				MaintainxEndpointOutputSchemas['assets.list'].parse(response);
			expect(parsed.assets.length).toBeLessThanOrEqual(1);
		},
	);
});
