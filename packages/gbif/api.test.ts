import { setTimeout as wait } from 'node:timers/promises';
import { createCorsair } from 'corsair/core';
import { gbif } from './index';

const enabled = process.env.GBIF_LIVE === '1';
if (!enabled)
	console.warn('Skipping the live GBIF reads. Set GBIF_LIVE=1 to run them.');
const docs: {
	apiExamples: Record<string, { args: object }>;
} = require('./plugin-docs.yaml');

(enabled ? describe : describe.skip)('live reads of GBIF', () => {
	const { api } = createCorsair({
		plugins: [gbif({ permissions: { mode: 'readonly' } })],
	}).gbif;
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
