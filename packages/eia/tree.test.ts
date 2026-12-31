import { createCorsair } from 'corsair/core';
import { eia } from './index';

type Reply = { response: { endPeriod?: string | number }; apiVersion?: string };
// What EIA answered for these routes, from copies that the Internet Archive keeps, with long lists cut short.
const tree: Record<string, Reply> = require('./tree.json');
const { datasets } = createCorsair({
	plugins: [eia({ key: 'fixture-key', permissions: { mode: 'open' } })],
}).eia.api;
afterEach(() => jest.restoreAllMocks());

it.each(Object.entries(tree))('browses %s', async (route, reply) => {
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(reply));
	await expect(datasets.browse({ route })).resolves.toMatchObject(
		reply.response,
	);
	expect(new URL(String(sent.mock.lastCall?.[0])).pathname).toBe(
		`/v2/${route}`,
	);
});

it('browses from the top, also when the route is empty', async () => {
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({ response: { routes: [] } }),
		);
	await datasets.browse({ route: '' });
	expect(new URL(String(sent.mock.lastCall?.[0])).pathname).toBe('/v2');
});
