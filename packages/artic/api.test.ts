import { setTimeout as wait } from 'node:timers/promises';
import { createCorsair } from 'corsair/core';
import { artic } from './index';

// The museum asks for the project and email address of whoever makes the calls, so a live run needs yours.
const contact = process.env.ARTIC_CONTACT;
if (!contact)
	console.warn(
		'Skipping the live Art Institute of Chicago reads. Set ARTIC_CONTACT to your project and email address to run them.',
	);
const docs: {
	apiExamples: Record<string, { args: object }>;
} = require('./plugin-docs.yaml');

(contact ? describe : describe.skip)(
	'live reads of Art Institute of Chicago',
	() => {
		const { api } = createCorsair({
			plugins: [artic({ key: contact, permissions: { mode: 'readonly' } })],
		}).artic;
		afterEach(() => wait(1100));
		it.each(Object.entries(docs.apiExamples))(
			'%s',
			async (id, { args }) => {
				const [group = '', action = ''] = id.split('.');
				const reply = await Reflect.get(Reflect.get(api, group), action)(args);
				expect(reply).toBeDefined();
				// A note says that nothing was found. Every documented example has to find something.
				expect(reply).not.toHaveProperty('note');
				if (Array.isArray(reply.data)) expect(reply.data).not.toHaveLength(0);
			},
			60_000,
		);
	},
);
