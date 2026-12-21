import { createCorsair } from 'corsair/core';
import { printnode } from './index';

const key = process.env.PRINTNODE_API_KEY?.trim();
if (!key)
	process.stderr.write(
		'Skipping PrintNode reads. Set PRINTNODE_API_KEY to run them.\n',
	);
(key ? describe : describe.skip)('authenticated PrintNode reads', () => {
	const api = createCorsair({
		plugins: [printnode({ key, permissions: { mode: 'readonly' } })],
	}).printnode.api;
	it('verifies the account', async () => {
		expect((await api.account.me({})).id).toBeGreaterThan(0);
	}, 70000);
	it.each([
		['computers', () => api.computers.list({ limit: 1 })],
		['printers', () => api.printers.list({ limit: 1 })],
		['jobs', () => api.jobs.list({ limit: 1 })],
		['states', () => api.jobs.states({ limit: 1 })],
		['webhooks', () => api.webhooks.list({})],
	] as const)(
		'reads %s',
		async (_label, read) => {
			expect(Array.isArray(await read())).toBe(true);
		},
		70000,
	);
});
