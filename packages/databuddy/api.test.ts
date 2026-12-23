import { createCorsair } from 'corsair';
import { databuddy } from './index';

// Live tests against api.databuddy.cc. They need an organization API key with the
// read:data, manage:websites, manage:flags, read:links, write:links and
// track:events scopes. They create a throwaway website (and a flag and a short
// link on it) and delete everything they create.
const key = process.env.DATABUDDY_API_KEY;
const live = Boolean(key);
if (!live) {
	console.warn('Set DATABUDDY_API_KEY to run the live Databuddy tests.');
}
const liveIt = live ? it : it.skip;

const { api } = createCorsair({
	encryptDataAtRest: false,
	plugins: [databuddy({ key, permissions: { mode: 'open' } })],
}).databuddy;

const stamp = Date.now().toString(36);
let organizationId = '';
let websiteId = '';

beforeAll(async () => {
	if (!live) return;
	const self = await api.apiKeys.self({});
	organizationId = String(self.organizationId);
	const site = await api.websites.create({
		name: `Corsair api test ${stamp}`,
		domain: `corsair-api-${stamp}.example.com`,
		organizationId,
	});
	websiteId = String(site.id);
}, 60_000);

afterAll(async () => {
	if (websiteId) await api.websites.delete({ id: websiteId });
}, 60_000);

liveIt('reads the key, the query catalog and the new website', async () => {
	const types = await api.analytics.listQueryTypes({ includeMeta: true });
	expect(types.types).toContain('summary_metrics');
	const sites = await api.websites.list({ organizationId });
	expect(sites.map((site) => site.id)).toContain(websiteId);
	const listed = await api.analytics.listWebsites({});
	expect(listed.websites.map((site) => site.id)).toContain(websiteId);
});

liveIt('tracks an event and runs a report on the website', async () => {
	const tracked = await api.events.track({
		events: [{ name: 'corsair_api_test', websiteId, anonymousId: stamp }],
	});
	expect(tracked.count).toBe(1);
	const result = await api.analytics.query({
		scope: { website_id: websiteId, timezone: 'UTC' },
		report: { parameters: ['summary_metrics', 'top_pages'], preset: 'last_7d' },
	});
	expect(result.success).toBe(true);
	expect(result.data?.map((item) => item.parameter)).toEqual([
		'summary_metrics',
		'top_pages',
	]);
	const compiled = await api.analytics.compile({
		type: 'summary_metrics',
		projectId: websiteId,
		from: new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10),
		to: new Date().toISOString().slice(0, 10),
	});
	expect(compiled.sql).toContain('SELECT');
});

liveIt('creates, reads, updates and deletes a feature flag', async () => {
	const flag = await api.flags.create({
		websiteId,
		key: `corsair_api_${stamp}`,
		type: 'boolean',
		status: 'inactive',
		defaultValue: false,
		rolloutPercentage: 0,
	});
	expect(flag.key).toBe(`corsair_api_${stamp}`);
	const id = String(flag.id);
	await expect(api.flags.getById({ id, websiteId })).resolves.toMatchObject({
		id,
	});
	await expect(
		api.flags.update({ id, status: 'active' }),
	).resolves.toMatchObject({ status: 'active' });
	await expect(
		api.flags.getByKey({ key: `corsair_api_${stamp}`, websiteId }),
	).resolves.toMatchObject({ id });
	await expect(api.flags.delete({ id })).resolves.toMatchObject({
		success: true,
	});
});

liveIt('creates and deletes a short link', async () => {
	const link = await api.links.create({
		organizationId,
		name: `Corsair api ${stamp}`,
		targetUrl: 'https://example.com/corsair',
	});
	const id = String(link.id);
	try {
		const page = await api.links.paginated({ organizationId, limit: 5 });
		expect(page.items?.some((item) => item.id === id)).toBe(true);
	} finally {
		// The link belongs to the organization, so deleting the website leaves it.
		await expect(api.links.delete({ id })).resolves.toMatchObject({
			success: true,
		});
	}
});

liveIt('reports a missing record with its status and code', async () => {
	await expect(
		api.flags.getById({ id: 'missing-flag', websiteId }),
	).rejects.toMatchObject({ status: 404 });
});
