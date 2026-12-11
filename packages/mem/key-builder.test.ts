import { mem } from './index';

type Builder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function builder(options: Parameters<typeof mem>[0] = {}): Builder {
	return mem(options).keyBuilder as unknown as Builder;
}

describe('mem key builder', () => {
	it('uses the key option first', async () => {
		await expect(
			builder({ key: 'opt-key' })(
				{ authType: 'api_key', keys: { get_api_key: async () => 'stored' } },
				'endpoint',
			),
		).resolves.toBe('opt-key');
	});

	it('throws when the stored key is missing', async () => {
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: async () => undefined } },
				'endpoint',
			),
		).rejects.toThrow(/api_key/);
	});

	it('has no webhook key', async () => {
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: async () => 'stored' } },
				'webhook',
			),
		).resolves.toBe('');
	});
});
