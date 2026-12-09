import { outlineEndpointsNested } from './endpoints';

const apiKey = process.env.OUTLINE_API_KEY;
const baseUrl = process.env.OUTLINE_BASE_URL;
const describeIfKey = apiKey ? describe : describe.skip;
if (!apiKey)
	console.warn(
		'Skipping Outline live smoke test: set OUTLINE_API_KEY (and optionally OUTLINE_BASE_URL).',
	);

describeIfKey('Outline live read-only smoke', () => {
	it('retrieves current API-key authentication details', async () => {
		const ctx: Parameters<typeof outlineEndpointsNested.auth.info>[0] = {
			endpoints: {},
			$getAccountId: () => Promise.resolve('live-outline-workspace'),
			key: apiKey ?? '',
			options: baseUrl ? { baseUrl } : {},
			keys: {
				get_dek: () => Promise.resolve('test-dek'),
				issue_new_dek: () => Promise.resolve('test-dek'),
				get_api_key: () => Promise.resolve(apiKey ?? ''),
				set_api_key: () => Promise.resolve(),
				get_webhook_signature: () => Promise.resolve(null),
				set_webhook_signature: () => Promise.resolve(),
			},
			db: {},
		};
		const result = await outlineEndpointsNested.auth.info(ctx, {});
		expect(result).toHaveProperty('data');
	});
});
