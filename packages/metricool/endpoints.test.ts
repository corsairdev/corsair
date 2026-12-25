import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { metricool, metricoolEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof metricoolEndpointSchemas;
type Case = {
	id: Id;
	// Arguments differ per operation.
	args: Record<string, unknown>;
	method: string;
	path: string;
	query: string[][];
	// Request and reply bodies differ per operation.
	body: unknown;
	encode: string;
	accept: string;
	status: number;
	// Request and reply bodies differ per operation.
	response: unknown;
	// Set when the plugin leaves something out of the reply on purpose.
	expected?: unknown;
	risk: string;
};
// wire.json is made from the API reference, not from the plugin's routes.
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: unknown; output?: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const options = { key: 'fixture', userId: '11' };
const plugin = metricool({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).metricool
	.api as unknown as Record<
	string,
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The cases name operations as text, so the typed tree is read by name.
const call = (id: string, args: unknown) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
};
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

async function sent(init: RequestInit | undefined) {
	const body = init?.body;
	if (body === undefined || body === null) return null;
	if (typeof body === 'string') return JSON.parse(body);
	if (body instanceof URLSearchParams) return [...body];
	if (body instanceof FormData)
		return Promise.all(
			[...body].map(async ([name, value]) => [
				name,
				typeof value === 'string'
					? value
					: [value.name, value.type, await value.text()],
			]),
		);
	return Buffer.from(body as Uint8Array).toString('utf8');
}
// How a form carries one value, by the rules in the API reference.
// Form values differ per operation, and each part is a name with its text or file.
function form(name: string, value: unknown): unknown[] {
	if (value === null || value === undefined) return [];
	if (Array.isArray(value)) return value.flatMap((v) => form(`${name}[]`, v));
	if (typeof value !== 'object') return [[name, String(value)]];
	const file = value as {
		base64?: string;
		filename: string;
		contentType: string;
	};
	if (file.base64)
		return [
			[
				name,
				[
					file.filename,
					file.contentType,
					Buffer.from(file.base64, 'base64').toString('utf8'),
				],
			],
		];
	return Object.entries(value).flatMap(([k, v]) => form(`${name}[${k}]`, v));
}

it.each(wire)('$id sends $method $path', async (c) => {
	const plain =
		typeof c.response === 'string' && c.accept !== 'application/json';
	mock.mockResolvedValueOnce(
		new Response(
			c.response === null
				? null
				: plain
					? String(c.response)
					: JSON.stringify(c.response),
			{ status: c.status, headers: { 'Content-Type': c.accept } },
		),
	);
	const reply = await call(c.id, c.args);
	expect(mock).toHaveBeenCalledTimes(1);
	const [address, init] = mock.mock.calls[0]!;
	const url = new URL(String(address));
	expect(url.origin + url.pathname).toBe(`https://app.metricool.com${c.path}`);
	expect([...url.searchParams].sort()).toEqual(
		[...[['userId', '11']], ...c.query].sort(),
	);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({ 'X-Mc-Auth': 'fixture' }))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type')).toBe(
		c.encode === 'json' ? 'application/json' : null,
	);
	expect(await sent(init)).toEqual(
		['form', 'multipart'].includes(c.encode)
			? Object.entries(c.body as object).flatMap(([k, v]) => form(k, v))
			: c.body,
	);
	if (plain && !c.expected && typeof reply === 'object')
		expect(reply).toMatchObject({ byteLength: 5, contentType: c.accept });
	else expect(reply).toEqual(c.expected ?? c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('covers every operation', () => {
	expect(wire.map((c) => c.id).sort()).toEqual(
		Object.keys(metricoolEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = metricoolEndpointSchemas[example.id][io];
		const parsed = schema.safeParse(example[io]);
		if (!parsed.success)
			throw new Error(
				`${example.id} ${io}: ${JSON.stringify(parsed.error.issues[0])}`,
			);
	}
});

it('refuses an unknown argument and a path that leaves its place', async () => {
	for (const c of wire) {
		await expect(call(c.id, { ...c.args, notAField: 1 })).rejects.toThrow(
			'notAField',
		);
		for (const name of Object.keys(c.args).filter((n) =>
			PATHS[c.id]?.includes(n),
		))
			for (const bad of ['..', '.', 'a/b', 'a\\b', '', 'a\nb'])
				await expect(call(c.id, { ...c.args, [name]: bad })).rejects.toThrow(
					name,
				);
	}
	expect(mock).not.toHaveBeenCalled();
});

it('refuses a list reply without its list', async () => {
	const lists = wire.filter((c) => (LISTS as readonly string[]).includes(c.id));
	for (const c of lists) {
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow('shape');
	}
	expect(mock).toHaveBeenCalledTimes(lists.length);
});

it('takes a change without an answer as done, and says when it cannot read one', async () => {
	const quiet = wire.filter(
		(c) => c.risk !== 'read' && (routes[c.id] as Route).empty,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of ['', ' \n', '{}', '{"id":1}']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeDefined();
		}
		for (const [body, words] of [
			['<html></html>', 'its reply could not be read'],
			['{"id":', 'its reply could not be read'],
			['{"error":"private"}', 'the answer reports an error'],
			['[]', 'its reply has a shape'],
			['["private"]', 'its reply has a shape'],
			['true', 'its reply has a shape'],
			['"private"', 'its reply has a shape'],
		] as const) {
			mock.mockResolvedValueOnce(new Response(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain(words);
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
		}
	}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
		[401, 'access token'],
		[404, 'no such record'],
		[503, 'server had a fault'],
	] as const) {
		mock.mockResolvedValueOnce(
			new Response('private customer text', { status }),
		);
		const error = await call(c.id, c.args).then(
			() => undefined,
			(e: Error) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, body: undefined });
		expect(error!.message).toContain(words);
		expect(error!.message).not.toContain('private');
	}
});

it('takes no refusal inside a good status for a result', async () => {
	for (const c of wire) {
		const route: Route = routes[c.id];
		for (const body of [
			{ success: false },
			{ ok: false },
			...(route.mixed ? [] : [{ error: 'private' }, { errors: ['private'] }]),
		]) {
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain('the answer reports an error');
			expect(error.message).not.toContain('private');
		}
	}
});

it('warns about an unclear write and hides the cause', async () => {
	for (const c of wire.filter((v) => v.risk !== 'read')) {
		mock.mockRejectedValueOnce(new Error('private address'));
		const error: Error = await call(c.id, c.args).then(
			() => new Error('no failure'),
			(e) => e,
		);
		expect(error.message).toContain('Check the outcome before retrying.');
		expect(error.message).not.toContain('private');
	}
});

const build = (ctx: object) =>
	Promise.resolve(
		plugin.keyBuilder!(
			{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
			'endpoint',
		),
	);
it('uses options only for the default account and refuses a broken key', async () => {
	const stored = await build({
		hasExplicitAccount: false,
		keys: { get_api_key: async () => 'stored' },
	});
	expect(JSON.parse(String(stored))).toMatchObject({ key: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
		{ hasExplicitAccount: false, keys: { get_api_key: async () => 'a\nb' } },
	])
		await expect(build(scope)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

const PATHS: Partial<Record<Id, readonly string[]>> = {
	'audience.getAges': ['provider'],
	'website.getTotal': ['metric'],
	'website.getTotals': ['category'],
	'audience.getCities': ['provider'],
	'audience.getCountries': ['provider'],
	'website.getDistribution': ['type'],
	'audience.getGendersByAge': ['provider'],
	'audience.getGenders': ['provider'],
	'website.getTodayDistribution': ['type'],
	'website.getTimeline': ['metric'],
	'audience.getTrafficSources': ['provider'],
	'ads.getMetaAccount': ['facebookAdsId'],
	'ads.applyRecommendation': ['recommendationId'],
	'analytics.listBlueskyFollowers': ['type'],
	'ads.getCampaignTotal': ['campaignId'],
	'ads.getCampaignTimeline': ['campaignId'],
	'competitors.listBlueskyPostsOf': ['competitorId'],
	'competitors.listFacebookPostsOf': ['competitorId'],
	'competitors.listInstagramPostsOf': ['competitorId'],
	'competitors.listInstagramReelsOf': ['competitorId'],
	'competitors.listTwitchClipsOf': ['competitorId'],
	'competitors.listTwitchVideosOf': ['competitorId'],
	'competitors.listXPostsOf': ['competitorId'],
	'competitors.listYoutubeVideosOf': ['competitorId'],
	'competitors.getTotal': ['competitorId'],
	'competitors.getTimeline': ['competitorId'],
	'competitors.list': ['network'],
	'competitors.add': ['network'],
	'competitors.remove': ['network'],
	'competitors.setFavorite': ['network', 'competitorId'],
	'analytics.listGoogleBusinessMedia': ['type'],
	'analytics.listXFollowers': ['type'],
	'reports.list': ['blogId'],
	'reports.get': ['blogId', 'jobId'],
	'reports.delete': ['blogId', 'jobId'],
	'flows.get': ['id'],
	'flows.update': ['id'],
	'flows.delete': ['id'],
	'flows.listExecutions': ['id'],
	'flows.getTimeline': ['id'],
	'flows.setStatus': ['id'],
	'hashtagTracker.getDistribution': ['id'],
	'inbox.updateNote': ['noteId'],
	'inbox.deleteNote': ['noteId'],
	'notifications.markRead': ['id'],
	'organizations.listBrands': ['organizationId'],
	'dashboards.get': ['dashboardId'],
	'dashboards.update': ['dashboardId'],
	'dashboards.delete': ['dashboardId'],
	'dashboards.getAnalytics': ['dashboardId'],
	'dashboards.getShareLink': ['dashboardId'],
	'dashboards.createShareLink': ['dashboardId'],
	'dashboards.deleteShareLink': ['dashboardId'],
	'dashboards.listAvailableContent': ['dashboardId'],
	'dashboards.listBestPosts': ['dashboardId'],
	'dashboards.listBestPostsByNetwork': ['dashboardId'],
	'dashboards.getProgress': ['dashboardId'],
	'dashboards.listContent': ['dashboardId'],
	'dashboards.addContent': ['dashboardId'],
	'dashboards.removeContent': ['dashboardId'],
	'dashboards.exportContent': ['dashboardId'],
	'dashboards.getInsights': ['dashboardId'],
	'dashboards.updateInsights': ['dashboardId'],
	'dashboards.regenerateInsights': ['dashboardId'],
	'dashboards.countPlanned': ['dashboardId'],
	'dashboards.sync': ['dashboardId'],
	'studio.deleteReport': ['reportId'],
	'studio.getShareLink': ['reportId'],
	'studio.createShareLink': ['reportId'],
	'studio.deleteShareLink': ['reportId'],
	'studio.listVersions': ['reportId'],
	'studio.getActiveVersion': ['reportId'],
	'studio.getVersion': ['versionId'],
	'studio.deleteVersion': ['versionId'],
	'studio.getProgress': ['versionId'],
	'posts.bestTimes': ['provider'],
	'networks.getInstagramAudio': ['audioId'],
	'library.getPost': ['id'],
	'library.updatePost': ['id'],
	'library.deletePost': ['id'],
	'library.listPostEvents': ['id'],
	'library.setAssignee': ['postId'],
	'library.setState': ['postId'],
	'library.updateState': ['stateId'],
	'library.deleteState': ['stateId'],
	'library.moveState': ['stateId'],
	'posts.restore': ['id'],
	'posts.get': ['id'],
	'posts.update': ['id'],
	'posts.reschedule': ['id'],
	'posts.delete': ['id'],
	'reviews.decide': ['id'],
	'posts.listNotes': ['postId'],
	'posts.addNote': ['postId'],
	'posts.updateNote': ['postId', 'noteId'],
	'posts.deleteNote': ['postId', 'noteId'],
	'posts.listEvents': ['uuid'],
	'brands.disconnectNetwork': ['provider'],
	'catalogs.listRegions': ['region'],
	'savedTexts.update': ['savedTextId'],
	'savedTexts.delete': ['savedTextId'],
	'smartLinks.get': ['id'],
	'smartLinks.update': ['id'],
	'smartLinks.delete': ['id'],
	'smartLinks.listButtonClicks': ['id'],
	'smartLinks.listImageClicks': ['id'],
	'smartLinks.getTimeline': ['id'],
	'calendars.assign': ['calendarId'],
	'calendars.unassign': ['calendarId'],
	'calendars.refresh': ['calendarId'],
	'calendars.listEvents': ['calendarId'],
	'calendars.create': ['calendarType'],
	'brands.get': ['blogId'],
	'brands.update': ['blogId'],
	'brands.delete': ['blogId'],
	'tags.startAutoTagging': ['blogId'],
	'tags.getAutoTagging': ['blogId', 'runId'],
	'tags.listAutoTagged': ['blogId', 'runId'],
	'tags.undoAutoTagging': ['blogId', 'runId'],
	'brands.getFeed': ['blogId'],
	'brands.setFeed': ['blogId'],
	'brands.deletePicture': ['blogId'],
	'brands.setPicture': ['blogId'],
	'tags.list': ['blogId'],
	'tags.create': ['blogId'],
	'tags.createMany': ['blogId'],
	'tags.update': ['blogId', 'tagId'],
	'tags.delete': ['blogId', 'tagId'],
};
const LISTS: readonly Id[] = [
	'media.searchGifs',
	'website.listSessions',
	'ads.listAdGroups',
	'ads.listAds',
	'ads.listCampaigns',
	'ads.listKeywords',
	'analytics.listTopPosts',
	'ads.listGoogleCampaigns',
	'ads.listTiktokCampaigns',
	'ads.getCampaignTimeline',
	'competitors.findBlueskyAccounts',
	'competitors.findYoutubeAccounts',
	'analytics.listTwitchClips',
	'analytics.listInstagramCollabs',
	'competitors.getTimeline',
	'competitors.list',
	'analytics.getDistribution',
	'analytics.listPopularHashtags',
	'analytics.listGoogleBusinessKeywords',
	'ads.listGoogleKeywords',
	'analytics.listGoogleBusinessMedia',
	'analytics.listInstagramPosts',
	'analytics.listInstagramHashtags',
	'analytics.listPins',
	'analytics.getXFollowsPerPost',
	'analytics.listFacebookReels',
	'analytics.listInstagramReels',
	'googleReviews.list',
	'analytics.listInstagramStories',
	'analytics.listTwitchSubscriptions',
	'analytics.getTimeline',
	'analytics.listTwitchVideos',
	'flows.list',
	'flows.listPublishedPosts',
	'flows.listLatestPosts',
	'flows.listScheduledPosts',
	'flows.listTemplates',
	'flows.listExecutions',
	'flows.getTimeline',
	'hashtagTracker.list',
	'hashtagTracker.getDistribution',
	'inbox.listConversations',
	'inbox.listNotes',
	'inbox.listMentionable',
	'inbox.listComments',
	'inbox.listReviews',
	'media.searchPhotos',
	'media.searchVideos',
	'organizations.list',
	'organizations.listBrands',
	'dashboards.list',
	'studio.listReports',
	'studio.listVersions',
	'posts.bestTimes',
	'networks.listPinterestBoards',
	'networks.listFacebookAudio',
	'networks.listInstagramCatalogs',
	'networks.searchLinkedinMentions',
	'networks.listInstagramProducts',
	'networks.listTiktokTracks',
	'networks.listYoutubeCategories',
	'networks.listYoutubePlaylists',
	'library.listPosts',
	'library.listAssignable',
	'library.listPostEvents',
	'library.listStates',
	'posts.listMentionable',
	'posts.list',
	'posts.listNotes',
	'posts.listEvents',
	'reviews.listTasks',
	'brands.listInstagramFeed',
	'catalogs.listCountries',
	'catalogs.listRegions',
	'catalogs.listTimezones',
	'savedTexts.list',
	'savedTexts.listTags',
	'account.getApiUsage',
	'smartLinks.list',
	'smartLinks.listButtonClicks',
	'smartLinks.listImageClicks',
	'smartLinks.getTimeline',
	'tags.listAutoTagged',
	'tags.list',
];
// Checked in their own test file.
const UNSENT: readonly string[] = [
	'posts.update',
	'library.updatePost',
	'smartLinks.update',
];
