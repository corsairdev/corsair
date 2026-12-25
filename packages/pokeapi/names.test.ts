import { createCorsair } from 'corsair/core';
import { pokeapi } from './index';

const { api } = createCorsair({
	plugins: [pokeapi({ permissions: { mode: 'open' } })],
}).pokeapi;
const answer = () =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ id: 1, name: 'any' }));
const path = (sent: ReturnType<typeof answer>) =>
	new URL(String(sent.mock.calls[0]?.[0])).pathname;
afterEach(() => jest.restoreAllMocks());

it('takes names with two hyphens in a row', async () => {
	const sent = answer();
	await api.moves.get({ id: 'breakneck-blitz--physical' }).catch(() => {});
	expect(path(sent)).toBe('/api/v2/move/breakneck-blitz--physical/');
});
it('takes the IDs -1 and 0 only where the API has them', async () => {
	const sent = answer();
	await api.moveAilments.get({ id: -1 }).catch(() => {});
	expect(path(sent)).toBe('/api/v2/move-ailment/-1/');
	sent.mockClear();
	await api.moveCategories.get({ id: 0 }).catch(() => {});
	expect(path(sent)).toBe('/api/v2/move-category/0/');
	sent.mockClear();
	await expect(api.moves.get({ id: 0 })).rejects.toThrow();
	await expect(api.moveCategories.get({ id: -1 })).rejects.toThrow();
	expect(sent).not.toHaveBeenCalled();
});
