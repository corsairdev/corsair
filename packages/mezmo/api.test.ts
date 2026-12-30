import { makeMezmoRequest } from './client';
import { MezmoEndpointOutputSchemas } from './endpoints/types';

const LIVE_KEY = process.env.MEZMO_API_KEY ?? '';
if (!LIVE_KEY)
	console.warn(
		'Skipping Mezmo live smoke test: set MEZMO_API_KEY to run the read-only account listing.',
	);
const describeLive = LIVE_KEY.length > 0 ? describe : describe.skip;

describeLive('Mezmo live API smoke (read-only, env-gated)', () => {
	it('lists accounts using the configured access token', async () => {
		// unknown because live API JSON is untrusted until the output schema validates it.
		const response: unknown = await makeMezmoRequest(
			'/v3/auth/account',
			LIVE_KEY,
			{ method: 'GET' },
		);
		const parsed = MezmoEndpointOutputSchemas['account.list'].parse(response);
		expect(Array.isArray(parsed.data)).toBe(true);
	});
});
