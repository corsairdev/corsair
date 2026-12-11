import { helixdb } from './index';

const key = process.env.HELIXDB_API_KEY;
const baseUrl = process.env.HELIXDB_BASE_URL;
if (!key || !baseUrl) {
	console.warn(
		'HELIXDB_API_KEY or HELIXDB_BASE_URL is unset. Live calls are skipped.',
	);
}

(key && baseUrl ? describe : describe.skip)('helixdb live', () => {
	it('checks readiness', async () => {
		if (!key || !baseUrl) throw new Error('missing HelixDB credentials');
		const plugin = helixdb({
			authType: 'api_key',
			key,
			baseUrl,
			databaseId: process.env.HELIXDB_DATABASE_ID,
		});
		const ready = plugin.endpoints?.health.ready;
		if (!ready) throw new Error('missing health.ready');
		const result = await ready(
			{
				key,
				options: { baseUrl, databaseId: process.env.HELIXDB_DATABASE_ID },
			} as never,
			{},
		);
		expect(result.ok).toBe(true);
	});
});
