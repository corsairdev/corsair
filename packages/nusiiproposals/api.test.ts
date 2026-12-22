// Live smoke tests are excluded from the default Jest run and use read-only
// API operations only. Run with NUSIIPROPOSALS_API_KEY and `pnpm test:live`.
import { createCorsair } from 'corsair/core';
import { nusiiproposals } from './index';

const key = process.env.NUSIIPROPOSALS_API_KEY;
if (!key) {
	console.warn('Skipping Nusii live API tests: set NUSIIPROPOSALS_API_KEY.');
}
const describeLive = key ? describe : describe.skip;

describeLive('Nusii live API', () => {
	const api = createCorsair({ plugins: [nusiiproposals({ key })] })
		.nusiiproposals.api;
	it('reads the authenticated account', async () => {
		const account = await api.account.me({});
		expect(account.data.type).toBe('accounts');
		expect(account.data.attributes.email.length).toBeGreaterThan(0);
	});
	it('reads one page of proposals', async () => {
		const proposals = await api.proposals.list({ page: 1, per: 1 });
		expect(Array.isArray(proposals.data)).toBe(true);
		expect(proposals.meta.current_page).toBe(1);
	});
});
