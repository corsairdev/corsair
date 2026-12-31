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
it('says what to try when a name is only that of a species', async () => {
	// PokéAPI's own answer for pokemon/deoxys, seen on 2026-12-25.
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({ status: 404, message: 'Not Found' }, { status: 404 }),
		);
	await expect(api.pokemon.get({ id: 'deoxys' })).rejects.toThrow(
		'such as deoxys-normal',
	);
});
it('checks and types every step of an evolution', async () => {
	const step = (name: string, evolves_to: object[]) => ({
		species: { name, url: 'https://pokeapi.co/api/v2/pokemon-species/1/' },
		evolves_to,
	});
	const read = (last: object) => {
		const chain = step('pichu', [step('pikachu', [last])]);
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ id: 10, chain }));
		return api.evolutionChains.get({ id: 10 });
	};
	const { chain } = await read(step('raichu', []));
	expect(chain?.evolves_to?.[0]?.evolves_to?.[0]?.species?.name).toBe('raichu');
	await expect(read({ species: 'raichu' })).rejects.toThrow('unexpected reply');
});
