import { setTimeout as wait } from 'node:timers/promises';
import { createCorsair } from 'corsair/core';
import { ensembl } from './index';

const enabled = process.env.ENSEMBL_LIVE === '1';
if (!enabled)
	console.warn(
		'Skipping the live Ensembl reads. Set ENSEMBL_LIVE=1 to run them.',
	);
const docs: {
	apiExamples: Record<string, { args: object }>;
} = require('./plugin-docs.yaml');

(enabled ? describe : describe.skip)('live reads of Ensembl', () => {
	const { api } = createCorsair({
		plugins: [ensembl({ permissions: { mode: 'readonly' } })],
	}).ensembl;
	afterEach(() => wait(250));
	it.each(Object.entries(docs.apiExamples))(
		'%s',
		async (id, { args }) => {
			const [group = '', action = ''] = id.split('.');
			const reply = await Reflect.get(Reflect.get(api, group), action)(args);
			expect(reply).toBeDefined();
			// A note says that nothing was found. Every documented example has to find something.
			expect(reply).not.toHaveProperty('note');
			if ('results' in reply)
				expect(Object.keys(reply.results)).not.toHaveLength(0);
		},
		60_000,
	);
});
