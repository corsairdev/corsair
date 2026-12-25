import { setTimeout as wait } from 'node:timers/promises';
import { createCorsair } from 'corsair/core';
import { usgswater } from './index';

const enabled = process.env.USGSWATER_LIVE === '1';
if (!enabled)
	console.warn(
		'Skipping the live USGS Water reads. Set USGSWATER_LIVE=1 to run them.',
	);
const docs: {
	apiExamples: Record<string, { args: object }>;
} = require('./plugin-docs.yaml');

(enabled ? describe : describe.skip)('live reads of USGS Water', () => {
	const { api } = createCorsair({
		plugins: [usgswater({ permissions: { mode: 'readonly' } })],
	}).usgswater;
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
