import { setTimeout as wait } from 'node:timers/promises';
import { createCorsair } from 'corsair/core';
import { openfoodfacts } from './index';

// Open Food Facts wants the email address of whoever makes the calls, so a live run needs yours.
const contact = process.env.OPENFOODFACTS_CONTACT;
if (!contact)
	console.warn(
		'Skipping the live Open Food Facts reads. Set OPENFOODFACTS_CONTACT to your email address to run them.',
	);
const docs: {
	apiExamples: Record<string, { args: object }>;
} = require('./plugin-docs.yaml');

(contact ? describe : describe.skip)('live reads of Open Food Facts', () => {
	const { api } = createCorsair({
		plugins: [
			openfoodfacts({ key: contact, permissions: { mode: 'readonly' } }),
		],
	}).openfoodfacts;
	afterEach(() => wait(6_000));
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
