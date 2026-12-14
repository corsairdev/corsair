import { procfu } from './index';

const key = process.env.PROCFU_API_KEY;

describe('procfu live', () => {
	const run = key ? it : it.skip;

	run('generates a dummy word', async () => {
		const secret = process.env.PROCFU_API_KEY;
		if (!secret) return;
		const plugin = procfu({ key: secret });
		if (!plugin.endpoints || !plugin.keyBuilder)
			throw new Error('plugin is incomplete');
		const built = await plugin.keyBuilder({} as never, 'endpoint');
		const result = await plugin.endpoints.data.dummy({ type: 'word' }, {
			key: built,
			options: { key: secret },
		} as never);
		expect(result.value.length).toBeGreaterThan(0);
	});
});

if (!key) console.warn('PROCFU_API_KEY is unset; live call skipped');
