import { makeDialMyCallsRequest } from './client';
import { DialMyCallsEndpointOutputSchemas } from './endpoints/types';

const apiKey = process.env.DIALMYCALLS_API_KEY ?? '';
const describeLive = apiKey.length > 0 ? describe : describe.skip;

if (!apiKey)
	console.warn(
		'Skipping DialMyCalls live API tests: DIALMYCALLS_API_KEY is not set.',
	);

describeLive('DialMyCalls live API (read-only)', () => {
	it('reads and validates account details without exposing the configured key', async () => {
		// Live provider JSON is untrusted until the documented account response schema validates it.
		const untrustedResponse: unknown = await makeDialMyCallsRequest<unknown>(
			'/account',
			apiKey,
		);
		const response =
			DialMyCallsEndpointOutputSchemas.getAccount.parse(untrustedResponse);
		expect(response.meta.result).toBe('success');
		expect(typeof response.meta.status).toBe('number');
		if (response.results.credits_available !== undefined) {
			expect(typeof response.results.credits_available).toBe('number');
		}
		expect(JSON.stringify(response)).not.toContain(apiKey);
	});
});
