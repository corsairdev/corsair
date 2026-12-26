import { setTimeout as wait } from 'node:timers/promises';
import { createCorsair } from 'corsair/core';
import { spoonacular } from './index';

const key = process.env.SPOONACULAR_API_KEY;
if (!key)
	console.warn(
		'Skipping the live spoonacular reads. Set SPOONACULAR_API_KEY to a key of your own to run them.',
	);
const docs: {
	apiExamples: Record<string, { args: object }>;
} = require('./plugin-docs.yaml');

(key ? describe : describe.skip)('live reads of spoonacular', () => {
	const { api } = createCorsair({
		plugins: [spoonacular({ key, permissions: { mode: 'readonly' } })],
	}).spoonacular;
	afterEach(() => wait(1000));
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
