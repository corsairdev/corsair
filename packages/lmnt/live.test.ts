import { lmnt } from './index';

const key = process.env.LMNT_API_KEY;

describe('lmnt live', () => {
	const run = key ? it : it.skip;

	run('reads the account', async () => {
		const secret = process.env.LMNT_API_KEY;
		if (!secret) return;
		const plugin = lmnt({ key: secret });
		if (!plugin.endpoints || !plugin.keyBuilder)
			throw new Error('plugin is incomplete');
		const built = await plugin.keyBuilder({} as never, 'endpoint');
		const result = await plugin.endpoints.account.get({}, {
			key: built,
			options: { key: secret },
		} as never);
		expect(result.plan.length).toBeGreaterThan(0);
	});
});

if (!key) console.warn('LMNT_API_KEY is unset; live call skipped');
