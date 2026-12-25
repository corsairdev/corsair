import { setTimeout as wait } from 'node:timers/promises';
import { createCorsair } from 'corsair/core';
import { secedgar } from './index';

// The SEC wants the name and email address of whoever makes the calls, so a live run needs yours.
const contact = process.env.SECEDGAR_CONTACT;
if (!contact)
	console.warn(
		'Skipping the live SEC EDGAR reads. Set SECEDGAR_CONTACT to your name and email address to run them.',
	);
const docs: {
	apiExamples: Record<string, { args: object }>;
} = require('./plugin-docs.yaml');

(contact ? describe : describe.skip)('live reads of SEC EDGAR', () => {
	const { api } = createCorsair({
		plugins: [secedgar({ key: contact, permissions: { mode: 'readonly' } })],
	}).secedgar;
	afterEach(() => wait(500));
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
