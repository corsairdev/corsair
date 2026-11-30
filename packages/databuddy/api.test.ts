import { createCorsair } from 'corsair';
import { databuddy } from './index';

const key = process.env.DATABUDDY_API_KEY;
const websiteId = process.env.DATABUDDY_WEBSITE_ID;

if (process.env.CORSAIR_RUN_LIVE !== '1') {
	console.warn('Set CORSAIR_RUN_LIVE=1 to run the live Databuddy tests.');
}
if (!key || !websiteId) {
	console.warn(
		'Set DATABUDDY_API_KEY and DATABUDDY_WEBSITE_ID to run the authenticated analytics test.',
	);
}

const publicTest = process.env.CORSAIR_RUN_LIVE === '1' ? it : it.skip;
const organizationTest =
	process.env.CORSAIR_RUN_LIVE === '1' && key ? it : it.skip;
const authenticatedTest =
	process.env.CORSAIR_RUN_LIVE === '1' && key && websiteId ? it : it.skip;
const { api } = createCorsair({
	encryptDataAtRest: false,
	plugins: [databuddy({ key })],
}).databuddy;

publicTest('reads the live Databuddy query catalog', async () => {
	const result = await api.analytics.listQueryTypes({ includeMeta: true });
	expect(result.types).toContain('summary_metrics');
	expect(result.configs?.summary_metrics?.meta).toBeDefined();
});

organizationTest(
	'reads the key organization and runs a scoped analytics report',
	async () => {
		const { organizationId } = await api.apiKeys.self({});
		const websites = await api.websites.listManaged({
			body: { organizationId },
		});
		expect(Array.isArray(websites)).toBe(true);
		const result = await api.analytics.query({
			scope: { organization_id: organizationId },
			report: { parameters: ['mcp_summary'], preset: 'last_week' },
		});
		expect(
			Array.isArray(result.data) &&
				result.data.some(
					(item) => item.parameter === 'mcp_summary' && item.success,
				),
		).toBe(true);
	},
);

authenticatedTest(
	'lists sites and queries analytics from Databuddy',
	async () => {
		const { websites } = await api.websites.list({});
		expect(websites.some((site) => site.id === websiteId)).toBe(true);

		const result = await api.analytics.query({
			scope: { website_id: websiteId },
			report: { parameters: ['summary_metrics'], preset: 'last_week' },
		});
		expect(result).toMatchObject({
			data: [{ parameter: 'summary_metrics', success: true }],
		});
	},
);
