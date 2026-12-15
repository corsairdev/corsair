import { dromo } from './index';

const key = process.env.DROMO_API_KEY;

describe('dromo live', () => {
	const run = key ? it : it.skip;

	run('lists import schemas', async () => {
		const secret = process.env.DROMO_API_KEY;
		if (!secret) return;
		const plugin = dromo({ key: secret });
		if (!plugin.endpoints || !plugin.keyBuilder)
			throw new Error('plugin is incomplete');
		const built = await plugin.keyBuilder({} as never, 'endpoint');
		const result = await plugin.endpoints.schemas.list({}, {
			key: built,
			options: { key: secret },
		} as never);
		expect(Array.isArray(result.schemas)).toBe(true);
	});
});

if (!key) console.warn('DROMO_API_KEY is unset; live call skipped');
