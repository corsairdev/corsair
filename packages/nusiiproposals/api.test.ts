// Live smoke tests are excluded from the default Jest run and use read-only
// API operations only. Run with NUSIIPROPOSALS_API_KEY and `pnpm test:live`.
import { makeNusiiProposalsRequest } from './client';
import { NusiiProposalsEndpointOutputSchemas } from './endpoints/types';

const LIVE_KEY = process.env.NUSIIPROPOSALS_API_KEY ?? '';
const HAS_LIVE_KEY = LIVE_KEY.length > 0;
if (!HAS_LIVE_KEY) {
	console.warn(
		'Skipping Nusii live API tests: NUSIIPROPOSALS_API_KEY is not set.',
	);
}
const describeLive = HAS_LIVE_KEY ? describe : describe.skip;

describeLive('Nusii live API (read-only, env-gated)', () => {
	it('GET /account/me returns a JSON:API account resource', async () => {
		// The transport parses untrusted provider JSON; the registered schema
		// validates and narrows it before assertions.
		const response: unknown = await makeNusiiProposalsRequest<unknown>(
			'/account/me',
			LIVE_KEY,
		);
		const account =
			NusiiProposalsEndpointOutputSchemas.accountMe.parse(response);
		expect(account.data.type).toBe('accounts');
		expect(account.data.attributes.email.length).toBeGreaterThan(0);
	});

	it('GET /proposals?page=1&per=1 returns a paginated JSON:API collection', async () => {
		// The response is untrusted until parsed by the documented output schema.
		const response: unknown = await makeNusiiProposalsRequest<unknown>(
			'/proposals',
			LIVE_KEY,
			{ method: 'GET', query: { page: 1, per: 1 } },
		);
		const proposals =
			NusiiProposalsEndpointOutputSchemas.proposalsList.parse(response);
		expect(Array.isArray(proposals.data)).toBe(true);
		expect(proposals.meta.current_page).toBe(1);
	});
});
