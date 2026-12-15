import { helpdesk } from './index';

const key = process.env.HELPDESK_API_KEY;

describe('helpdesk live', () => {
	const run = key ? it : it.skip;

	run('lists licenses', async () => {
		const secret = process.env.HELPDESK_API_KEY;
		if (!secret) return;
		const plugin = helpdesk({ key: secret });
		if (!plugin.endpoints || !plugin.keyBuilder)
			throw new Error('plugin is incomplete');
		const built = await plugin.keyBuilder({} as never, 'endpoint');
		const result = await plugin.endpoints.licenses.list({}, {
			key: built,
			options: { key: secret },
		} as never);
		expect(Array.isArray(result.licenses)).toBe(true);
	});
});

if (!key) console.warn('HELPDESK_API_KEY is unset; live call skipped');
