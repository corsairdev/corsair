import { bindWebhooksRecursively } from '../core/webhooks/bind';

function bind(keyBuilder: (ctx: any, source: any) => Promise<string>) {
	const handler = jest.fn(async (ctx: { key?: string }) => ({
		success: true,
		key: ctx.key,
	}));
	const tree: Record<string, any> = {};
	bindWebhooksRecursively({
		webhooks: { push: { match: () => true, handler } },
		hooks: undefined,
		ctx: {},
		webhooksTree: tree,
		keyBuilder: keyBuilder as any,
	});
	return { tree, handler };
}

describe('webhook bind with hubVerified', () => {
	it('still gives the handler the OAuth token', async () => {
		const { tree, handler } = bind(async () => 'oauth-token');
		await tree.push.handler({ hubVerified: true });
		expect(handler.mock.calls[0]![0].key).toBe('oauth-token');
	});

	it('does not fail when the signing secret is missing', async () => {
		const { tree, handler } = bind(async () => {
			throw new Error('webhook signature missing');
		});
		await tree.push.handler({ hubVerified: true });
		expect(handler.mock.calls[0]![0].key).toBeUndefined();
	});

	it('still throws for an unverified event', async () => {
		const { tree } = bind(async () => {
			throw new Error('webhook signature missing');
		});
		await expect(tree.push.handler({})).rejects.toThrow('signature missing');
	});
});
