import { setTimeout as wait } from 'node:timers/promises';
import { createCorsair } from 'corsair/core';
import { eia } from './index';

const key = process.env.EIA_API_KEY;
if (!key)
	console.warn(
		'Skipping the live EIA Open Data reads. Set EIA_API_KEY to a key of your own to run them.',
	);
const docs: {
	apiExamples: Record<string, { args: object }>;
} = require('./plugin-docs.yaml');

(key ? describe : describe.skip)('live reads of EIA Open Data', () => {
	const { api } = createCorsair({
		plugins: [eia({ key, permissions: { mode: 'readonly' } })],
	}).eia;
	afterEach(() => wait(500));
	it.each(Object.entries(docs.apiExamples))(
		'%s',
		async (id, { args }) => {
			const [group = '', action = ''] = id.split('.');
			const reply = await Reflect.get(Reflect.get(api, group), action)(args);
			expect(reply).toBeDefined();
			// A note says that there are more rows, or that nothing was found. Every documented example has to find something.
			expect(reply).not.toHaveProperty(
				'note',
				expect.not.stringMatching(/^Rows /),
			);
		},
		60_000,
	);
});
