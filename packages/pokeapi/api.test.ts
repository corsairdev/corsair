import { setTimeout as wait } from 'node:timers/promises';
import { createCorsair } from 'corsair/core';
import { pokeapi } from './index';

const enabled = process.env.POKEAPI_LIVE === '1';
if (!enabled)
	console.warn(
		'Skipping the live PokéAPI reads. Set POKEAPI_LIVE=1 to run them.',
	);
const docs: {
	apiExamples: Record<string, { args: object }>;
} = require('./plugin-docs.yaml');

(enabled ? describe : describe.skip)('live reads of PokéAPI', () => {
	const { api } = createCorsair({
		plugins: [pokeapi({ permissions: { mode: 'readonly' } })],
	}).pokeapi;
	afterEach(() => wait(250));
	it.each(Object.entries(docs.apiExamples))(
		'%s',
		async (id, { args }) => {
			const [group = '', action = ''] = id.split('.');
			const reply = await Reflect.get(Reflect.get(api, group), action)(args);
			expect(reply).toBeDefined();
		},
		60_000,
	);
});
