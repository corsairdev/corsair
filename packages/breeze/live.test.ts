import { breeze } from './index';

const key = process.env.BREEZE_API_KEY;

describe('breeze live', () => {
	const run = key ? it : it.skip;

	run('lists projects', async () => {
		const secret = process.env.BREEZE_API_KEY;
		if (!secret) return;
		const plugin = breeze({ key: secret });
		if (!plugin.endpoints || !plugin.keyBuilder)
			throw new Error('plugin is incomplete');
		const built = await plugin.keyBuilder({} as never, 'endpoint');
		const result = await plugin.endpoints.projects.list({
			key: built,
			options: { key: secret },
		} as never);
		expect(Array.isArray(result.projects)).toBe(true);
	});
});

if (!key) console.warn('BREEZE_API_KEY is unset; live call skipped');
