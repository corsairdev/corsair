import { setTimeout as wait } from 'node:timers/promises';
import { createCorsair } from 'corsair/core';
import { thesportsdb } from './index';

const key = process.env.THESPORTSDB_API_KEY;
if (!key)
	console.warn(
		'Skipping the live TheSportsDB reads. Set THESPORTSDB_API_KEY to a key of your own to run them.',
	);
const docs: {
	apiExamples: Record<string, { args: object }>;
} = require('./plugin-docs.yaml');

(key ? describe : describe.skip)('live reads of TheSportsDB', () => {
	const { api } = createCorsair({
		plugins: [thesportsdb({ key, permissions: { mode: 'readonly' } })],
	}).thesportsdb;
	afterEach(() => wait(1000));
	it.each(Object.entries(docs.apiExamples))(
		'%s',
		async (id, { args }) => {
			const [group = '', action = ''] = id.split('.');
			const reply = await Reflect.get(Reflect.get(api, group), action)(args);
			expect(reply).toBeDefined();
			// A note says that there are more rows, or that nothing was found. Every documented example has to find something.
			expect(reply).not.toHaveProperty(
				'note',
				expect.not.stringMatching(/at most/),
			);
		},
		60_000,
	);
});
