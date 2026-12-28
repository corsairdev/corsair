import { setTimeout as wait } from 'node:timers/promises';
import { createCorsair } from 'corsair/core';
import { chembl } from './index';

const enabled = process.env.CHEMBL_LIVE === '1';
if (!enabled)
	console.warn(
		'Skipping the live ChEMBL reads. Set CHEMBL_LIVE=1 to run them.',
	);
const docs: {
	apiExamples: Record<string, { args: object }>;
} = require('./plugin-docs.yaml');

(enabled ? describe : describe.skip)('live reads of ChEMBL', () => {
	const { api } = createCorsair({
		plugins: [chembl({ permissions: { mode: 'readonly' } })],
	}).chembl;
	afterEach(() => wait(250));
	it.each(Object.entries(docs.apiExamples))(
		'%s',
		async (id, { args }) => {
			const [group = '', action = ''] = id.split('.');
			const reply = await Reflect.get(Reflect.get(api, group), action)(args);
			expect(reply).toBeDefined();
			// A note says that nothing was found. Every documented example has to find something.
			expect(reply).not.toHaveProperty('note');
		},
		60_000,
	);
});
