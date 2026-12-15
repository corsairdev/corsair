import { adrapid } from './index';

const key = process.env.ADRAPID_API_KEY;

describe('adrapid live', () => {
	const run = key ? it : it.skip;

	run('reads the API version', async () => {
		const secret = process.env.ADRAPID_API_KEY;
		if (!secret) return;
		const plugin = adrapid({ key: secret });
		if (!plugin.endpoints || !plugin.keyBuilder)
			throw new Error('plugin is incomplete');
		const built = await plugin.keyBuilder({} as never, 'endpoint');
		const result = await plugin.endpoints.system.info({}, {
			key: built,
			options: { key: secret },
		} as never);
		expect(result.version.length).toBeGreaterThan(0);
	});
});

if (!key) console.warn('ADRAPID_API_KEY is unset; live call skipped');
