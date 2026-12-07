import { createCorsair } from 'corsair/core';
import { mercury } from './index';

const key = process.env.MERCURY_API_TOKEN;
const live = key ? describe : describe.skip;
if (!key) {
	it('reports missing live credentials', () => {
		console.warn('Skipping Mercury live tests. Set MERCURY_API_TOKEN.');
	});
}
live('Mercury sandbox accounts', () => {
	it('reads accounts available to the sandbox token', async () => {
		const { api } = createCorsair({
			plugins: [mercury({ key, sandbox: true })],
		}).mercury;
		await expect(api.accounts.list({})).resolves.toMatchObject({
			accounts: expect.any(Array),
		});
	});
});
