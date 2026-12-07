// Runs the endpoints through core's real request() with fetch mocked, to
// check what goes over the wire: the final URL (Rest.li 2.0 syntax intact),
// the headers LinkedIn requires, and the id read from x-restli-id.
import type { LinkedInContext } from './index';
import { linkedin } from './index';

type Handler = (
	ctx: LinkedInContext,
	input: Record<string, unknown>,
) => Promise<unknown>;
type EndpointTree = Record<string, Record<string, Handler | undefined>>;

const ctx = {
	key: 'test-token',
	$getAccountId: async () => 'test-account-id',
	options: {},
	db: {},
} as unknown as LinkedInContext;

const endpoints = linkedin({ key: 'test-token' })
	.endpoints as unknown as EndpointTree;

function call(group: string, name: string, input: Record<string, unknown>) {
	const handler = endpoints[group]?.[name];
	if (!handler) throw new Error(`[test] missing endpoint ${group}.${name}`);
	return handler(ctx, input);
}

const originalFetch = global.fetch;
let fetchMock: jest.Mock;

function jsonResponse(body: unknown, init: ResponseInit = {}): Response {
	return new Response(JSON.stringify(body), {
		status: 200,
		headers: { 'Content-Type': 'application/json' },
		...init,
	});
}

function sent(): {
	url: string;
	method: string;
	headers: Headers;
	body?: string;
} {
	const [url, init] = fetchMock.mock.calls[fetchMock.mock.calls.length - 1] as [
		string,
		RequestInit,
	];
	return {
		url,
		method: String(init.method),
		headers: new Headers(init.headers),
		body: typeof init.body === 'string' ? init.body : undefined,
	};
}

beforeEach(() => {
	fetchMock = jest.fn();
	global.fetch = fetchMock as unknown as typeof fetch;
});

afterEach(() => {
	global.fetch = originalFetch;
});

describe('LinkedIn requests on the wire (mocked fetch, real core request)', () => {
	it('creates a post and returns the URN from the x-restli-id header', async () => {
		fetchMock.mockResolvedValue(
			new Response(null, {
				status: 201,
				headers: { 'x-restli-id': 'urn:li:share:6844785523593134080' },
			}),
		);

		const result = await call('posts', 'create', {
			author: 'urn:li:organization:5515715',
			commentary: 'Sample text Post',
		});

		expect(result).toEqual({ id: 'urn:li:share:6844785523593134080' });
		const req = sent();
		expect(req.url).toBe('https://api.linkedin.com/rest/posts');
		expect(req.method).toBe('POST');
		expect(req.headers.get('LinkedIn-Version')).toBe('202611');
		expect(req.headers.get('X-Restli-Protocol-Version')).toBe('2.0.0');
		expect(req.headers.get('Authorization')).toBe('Bearer test-token');
		expect(JSON.parse(req.body ?? '{}')).toEqual({
			author: 'urn:li:organization:5515715',
			commentary: 'Sample text Post',
			visibility: 'PUBLIC',
			distribution: {
				feedDistribution: 'MAIN_FEED',
				targetEntities: [],
				thirdPartyDistributionChannels: [],
			},
			lifecycleState: 'PUBLISHED',
		});
	});

	it('keeps the Rest.li timeIntervals syntax unencoded in the final URL', async () => {
		fetchMock.mockResolvedValue(jsonResponse({ elements: [] }));

		await call('organizations', 'getShareStats', {
			organization_urn: 'urn:li:organization:2414183',
			time_integrated: { start: 1551398400000, end: 1552003200000 },
		});

		// LinkedIn's documented Rest.li 2.0 request, character for character.
		expect(sent().url).toBe(
			'https://api.linkedin.com/rest/organizationalEntityShareStatistics?q=organizationalEntity&organizationalEntity=urn%3Ali%3Aorganization%3A2414183&timeIntervals=(timeRange:(start:1551398400000,end:1552003200000),timeGranularityType:DAY)',
		);
	});

	it('sends audience-count targeting criteria exactly as the docs encode it', async () => {
		fetchMock.mockResolvedValue(
			jsonResponse({ elements: [{ active: 0, total: 25312600 }] }),
		);

		await call('ads', 'getAudienceCounts', {
			target: {
				include: {
					and: [
						{
							or: {
								'urn:li:adTargetingFacet:locations': ['urn:li:geo:102221843'],
							},
						},
						{ or: { 'urn:li:adTargetingFacet:skills': ['urn:li:skill:17'] } },
					],
				},
			},
		});

		const req = sent();
		expect(req.method).toBe('GET');
		expect(req.url).toBe(
			'https://api.linkedin.com/rest/audienceCounts?q=targetingCriteriaV2&targetingCriteria=(include:(and:List((or:(urn%3Ali%3AadTargetingFacet%3Alocations:List(urn%3Ali%3Ageo%3A102221843))),(or:(urn%3Ali%3AadTargetingFacet%3Askills:List(urn%3Ali%3Askill%3A17))))))',
		);
	});

	it('sends the FINDER method header on the posts author finder', async () => {
		fetchMock.mockResolvedValue(jsonResponse({ elements: [], paging: {} }));

		await call('posts', 'list', { author: 'urn:li:organization:2414183' });

		const req = sent();
		expect(req.url).toBe(
			'https://api.linkedin.com/rest/posts?author=urn%3Ali%3Aorganization%3A2414183&q=author',
		);
		expect(req.headers.get('X-RestLi-Method')).toBe('FINDER');
		expect(req.headers.get('LinkedIn-Version')).toBe('202611');
	});

	it('keeps the reactions entity key and sort expression intact', async () => {
		fetchMock.mockResolvedValue(jsonResponse({ elements: [] }));

		await call('reactions', 'list', {
			entity_urn: 'urn:li:activity:7067167295080394752',
			sort: 'RELEVANCE',
		});

		expect(sent().url).toBe(
			'https://api.linkedin.com/rest/reactions/(entity:urn%3Ali%3Aactivity%3A7067167295080394752)?q=entity&sort=(value:RELEVANCE)',
		);
	});

	it('sends no LinkedIn-Version header to OpenID Connect userinfo', async () => {
		fetchMock.mockResolvedValue(jsonResponse({ sub: '782bbtaQ' }));

		await call('profile', 'getMyInfo', {});

		const req = sent();
		expect(req.url).toBe('https://api.linkedin.com/v2/userinfo');
		expect(req.headers.get('LinkedIn-Version')).toBeNull();
	});

	it('surfaces a 403 as an error that carries the status', async () => {
		fetchMock.mockResolvedValue(
			jsonResponse(
				{
					status: 403,
					message: 'Not enough permissions to access: GET /adAccounts',
				},
				{ status: 403 },
			),
		);

		await expect(call('ads', 'listAccounts', {})).rejects.toMatchObject({
			status: 403,
		});
	});
});
