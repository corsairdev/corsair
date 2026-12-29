import { oksign } from './index';

const key = process.env.OKSIGN_API_KEY;

describe('oksign live', () => {
	const run = key ? it : it.skip;

	run('reads the credit balance', async () => {
		const secret = process.env.OKSIGN_API_KEY;
		if (!secret) return;
		const plugin = oksign({ key: secret });
		if (!plugin.endpoints || !plugin.keyBuilder)
			throw new Error('plugin is incomplete');
		const built = await plugin.keyBuilder(
			{ tenantId: 'default', hasExplicitAccount: false } as never,
			'endpoint',
		);
		const result = await plugin.endpoints.credits.retrieve({
			key: built,
			options: { key: secret },
		} as never);
		expect(result.quantity).toEqual(expect.any(Number));
	});
});

if (!key) console.warn('OKSIGN_API_KEY is unset; live call skipped');
