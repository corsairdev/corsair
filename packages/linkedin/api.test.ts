import { request } from 'corsair/http';
import { LINKEDIN_API_VERSION, LinkedInAPIError } from './client';
import {
	LinkedInEndpointInputSchemas,
	LinkedInEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import type { LinkedInContext } from './index';
import { linkedin } from './index';
import { restliList, toRestli } from './restli';

jest.mock('corsair/http', () => {
	const original = jest.requireActual('corsair/http');
	return {
		...original,
		request: jest.fn(),
	};
});

const mockRequest = request as jest.Mock;

const API_BASE = 'https://api.linkedin.com';
const PERSON_URN = 'urn:li:person:abc123';
const ORG_URN = 'urn:li:organization:2414183';
const ORG_URN_ENC = 'urn%3Ali%3Aorganization%3A2414183';
const SHARE_URN = 'urn:li:share:6844785523593134080';
const SHARE_URN_ENC = 'urn%3Ali%3Ashare%3A6844785523593134080';
const UGC_URN = 'urn:li:ugcPost:6856810298419044352';
const UGC_URN_ENC = 'urn%3Ali%3AugcPost%3A6856810298419044352';

// Endpoint handlers only read key, db, options, and $getAccountId at runtime;
// the full CorsairPluginContext carries runtime-bound members a hand-built
// literal cannot satisfy, so widen through unknown once here.
const mockCtx = {
	key: 'test-token',
	$getAccountId: async () => 'test-account-id',
	options: {},
	db: {},
} as unknown as LinkedInContext;

// Tests call raw handlers directly with (ctx, input); narrow the endpoint
// tree to loose call signatures once instead of casting at each call site.
type Handler = (
	ctx: LinkedInContext,
	input: Record<string, unknown>,
) => Promise<unknown>;
type EndpointTree = Record<string, Record<string, Handler | undefined>>;

function lastCall() {
	const call = mockRequest.mock.calls[mockRequest.mock.calls.length - 1];
	return { config: call?.[0], options: call?.[1] };
}

/** Asserts the versioned /rest headers LinkedIn requires on every call. */
function expectRestHeaders() {
	const { config } = lastCall();
	expect(config.BASE).toBe(API_BASE);
	expect(config.HEADERS).toMatchObject({
		Authorization: 'Bearer test-token',
		'X-Restli-Protocol-Version': '2.0.0',
		'LinkedIn-Version': '202611',
	});
}

// ─────────────────────────────────────────────────────────────────────────────
// Response samples copied from LinkedIn's docs (view=li-lms-2026-11)
// ─────────────────────────────────────────────────────────────────────────────

const DOC_POST = {
	lifecycleState: 'PUBLISHED',
	lastModifiedAt: 1634790968774,
	visibility: 'PUBLIC',
	publishedAt: 1634790968774,
	author: 'urn:li:organization:5515715',
	distribution: {
		feedDistribution: 'NONE',
		thirdPartyDistributionChannels: [],
	},
	content: { media: { id: 'urn:li:video:C5F10AQGKQg_6y2a4sQ' } },
	lifecycleStateInfo: { isEditedByAuthor: false },
	isReshareDisabledByAuthor: false,
	createdAt: 1634790968743,
	id: 'urn:li:ugcPost:6856810298419044352',
	commentary: 'comment on Oct 20',
	adContext: {
		dscStatus: 'ACTIVE',
		dscAdType: 'VIDEO',
		isDsc: true,
		dscAdAccount: 'urn:li:sponsoredAccount:520866471',
	},
};

const DOC_POSTS_BY_AUTHOR = {
	paging: { start: 0, count: 10, links: [] },
	elements: [
		{
			lifecycleState: 'PUBLISHED',
			lastModifiedAt: 1634817395768,
			visibility: 'PUBLIC',
			publishedAt: 1634817394721,
			author: 'urn:li:organization:2414183',
			distribution: {
				feedDistribution: 'MAIN_FEED',
				thirdPartyDistributionChannels: [],
			},
			content: {},
			lifecycleStateInfo: { isEditedByAuthor: false },
			isReshareDisabledByAuthor: false,
			createdAt: 1634817394721,
			id: 'urn:li:share:6856921137721544704',
			commentary: '',
		},
	],
};

const DOC_COMMENT = {
	actor: 'urn:li:organization:5637409',
	agent: 'urn:li:person:CnpTkB7V70',
	commentUrn:
		'urn:li:comment:(urn:li:activity:6641861161010679808,6643206422739898368)',
	created: {
		actor: 'urn:li:organization:5637409',
		impersonator: 'urn:li:person:CnpTkB7V70',
		time: 1583863835990,
	},
	id: '6643206422739898368',
	lastModified: {
		actor: 'urn:li:organization:5637409',
		impersonator: 'urn:li:person:CnpTkB7V70',
		time: 1583863835990,
	},
	message: { attributes: [], text: 'commentV2 with image urn' },
	content: [
		{ type: 'IMAGE', entity: { image: 'urn:li:image:C552CAQGu16obsGZENQ' } },
	],
	object: 'urn:li:activity:6641861161010679808',
};

const DOC_REACTIONS = {
	elements: [
		{
			id: 'urn:li:reaction:(urn:li:person:rboDhL7Xsf,urn:li:activity:7067167295080394752)',
			lastModified: { actor: 'urn:li:person:rboDhL7Xsf', time: 1686257332832 },
			reactionType: 'LIKE',
			created: { actor: 'urn:li:person:rboDhL7Xsf', time: 1686257332832 },
			root: 'urn:li:activity:7067167295080394752',
		},
	],
	paging: { count: 10, start: 0, total: 1, links: [] },
};

const DOC_IMAGE = {
	owner: 'urn:li:organization:5583111',
	downloadUrlExpiresAt: 1679083200000,
	downloadUrl:
		'https://media.licdn-ei.com/dms/image/C4E10AQFn10iWtKexVA/image-shrink_1280/0/1675963270302/imagecreatedfirst',
	id: 'urn:li:image:C4E10AQFn10iWtKexVA',
	status: 'AVAILABLE',
};

const DOC_IMAGES_BATCH = {
	results: {
		'urn:li:image:C4E10AQFn10iWtKexVA': DOC_IMAGE,
		'urn:li:image:C4E10AQFgOYeVoHFeBw': {
			owner: 'urn:li:organization:5583111',
			downloadUrlExpiresAt: 1676584800000,
			downloadUrl:
				'https://media.licdn-ei.com/dms/image/C4E10AQFgOYeVoHFeBw/image-shrink_1280/0/1675963270302/imagecreatedfirst',
			id: 'urn:li:image:C4E10AQFgOYeVoHFeBw',
			status: 'WAITING_UPLOAD',
		},
	},
	statuses: {
		'urn:li:image:C4E10AQFn10iWtKexVA': 200,
		'urn:li:image:C4E10AQFgOYeVoHFeBw': 200,
	},
	errors: {},
};

const DOC_IMAGE_UPLOAD = {
	value: {
		uploadUrlExpiresAt: 1650567510704,
		uploadUrl:
			'https://www.linkedin.com/dms-uploads/C4E10AQFoyyAjHPMQuQ/uploaded-image/0?ca=vector_ads&cn=uploads&sync=0&v=beta&ut=08zHQjMjAOLqc1',
		image: 'urn:li:image:C4E10AQFoyyAjHPMQuQ',
	},
};

const DOC_VIDEOS_BATCH = {
	results: {
		'urn:li:video:C4D10AQE9WE5n4uJKUg': {
			owner: 'urn:li:organization:2414183',
			status: 'WAITING_UPLOAD',
			id: 'urn:li:video:C4D10AQE9WE5n4uJKUg',
		},
	},
	statuses: {
		'urn:li:video:C4D10AQE9WE5n4uJKUg': 200,
		'urn:li:video:C5F10AQElP1fVH1Ke6g': 404,
	},
	errors: {
		'urn:li:video:C5F10AQElP1fVH1Ke6g': {
			message: 'Could not find entity',
			status: 404,
			code: 'NOT_FOUND',
		},
	},
};

const DOC_VIDEO = {
	duration: 32066,
	aspectRatioWidth: 16,
	owner: 'urn:li:organization:18799005',
	thumbnail:
		'https://media-exp1.licdn.com/dms/image/C4E10AQGUkQY7trgh-Q/ads-video-thumbnail_720_1280/0/1635274077531',
	downloadUrlExpiresAt: 1650549600000,
	downloadUrl:
		'https://dms.licdn.com/playlist/C4E10AQGUkQY7trgh-Q/mp4-720p-30fp-crf28/0/1635274088269',
	id: 'urn:li:video:C4E10AQGUkQY7trgh-Q',
	aspectRatioHeight: 9,
	status: 'AVAILABLE',
};

const DOC_ACLS = {
	elements: [
		{
			role: 'DIRECT_SPONSORED_CONTENT_POSTER',
			organization: 'urn:li:organization:1234123',
			roleAssignee: 'urn:li:person:abCdEf',
			state: 'REQUESTED',
		},
	],
	paging: { count: 10, start: 0, links: [] },
};

const DOC_FOLLOWER_GAINS = {
	paging: { count: 10, start: 0 },
	elements: [
		{
			timeRange: { start: 1536364800000, end: 1536451200000 },
			followerGains: { organicFollowerGain: 223, paidFollowerGain: 12 },
			organizationalEntity: 'urn:li:organization:2414183',
		},
	],
};

const DOC_FOLLOWER_LIFETIME = {
	paging: { count: 10, start: 0 },
	elements: [
		{
			followerCountsByAssociationType: [
				{
					followerCounts: { organicFollowerCount: 196, paidFollowerCount: 0 },
					associationType: 'EMPLOYEE',
				},
			],
			followerCountsBySeniority: [
				{
					followerCounts: { organicFollowerCount: 4, paidFollowerCount: 0 },
					seniority: 'urn:li:seniority:2',
				},
			],
			organizationalEntity: 'urn:li:organization:1234',
		},
	],
};

const DOC_PAGE_STATS = {
	paging: { count: 10, start: 0 },
	elements: [
		{
			organization: 'urn:li:organization:2414183',
			timeRange: { start: 1451606400000, end: 1451692800000 },
			totalPageStatistics: {
				clicks: {
					desktopCustomButtonClickCounts: [],
					mobileCustomButtonClickCounts: [],
				},
				views: {
					careersPageViews: { uniquePageViews: 0, pageViews: 0 },
					overviewPageViews: { uniquePageViews: 0, pageViews: 0 },
					allPageViews: { pageViews: 0 },
				},
			},
		},
	],
};

const DOC_SHARE_STATS = {
	paging: { count: 10, start: 0 },
	elements: [
		{
			totalShareStatistics: {
				uniqueImpressionsCount: 9327,
				clickCount: 109276,
				engagement: 0.007549471334119487,
				likeCount: 52,
				commentCount: 70,
				shareCount: 0,
				impressionCount: 14490816,
			},
			organizationalEntity: 'urn:li:organization:2414183',
		},
	],
};

const DOC_FACETS = {
	elements: [
		{
			facetName: 'industries',
			availableEntityFinders: [
				'AD_TARGETING_FACET',
				'TYPEAHEAD',
				'SIMILAR_ENTITIES',
			],
			entityTypes: ['INDUSTRY'],
			adTargetingFacetUrn: 'urn:li:adTargetingFacet:industries',
		},
	],
};

const DOC_AUDIENCE = {
	elements: [{ active: 0, total: 25312600 }],
	paging: { count: 10, links: [], start: 0 },
};

const DOC_TYPEAHEAD = {
	elements: [
		{
			urn: 'urn:li:fieldOfStudy:100990',
			facetUrn: 'urn:li:adTargetingFacet:fieldsOfStudy',
			name: 'Economics',
		},
	],
};

const DOC_AD_ACCOUNTS = {
	elements: [
		{
			test: false,
			changeAuditStamps: {
				created: { time: 1479402003000 },
				lastModified: { time: 1479402004534 },
			},
			currency: 'USD',
			id: 507404993,
			name: 'Dunder Mifflin Account',
			notifiedOnCampaignOptimization: true,
			notifiedOnCreativeApproval: true,
			notifiedOnCreativeRejection: true,
			notifiedOnEndOfCampaign: true,
			reference: 'urn:li:organization:2414183',
			servingStatuses: ['BILLING_HOLD'],
			status: 'ACTIVE',
			type: 'BUSINESS',
			version: { versionTag: '4' },
		},
	],
	metadata: { nextPageToken: 'DgGerr1iVQreCJVjZDOW_grcp63nueBDipsS4DJpvJo' },
};

const DOC_CAMPAIGNS = {
	elements: [
		{
			account: 'urn:li:sponsoredAccount:506289162',
			associatedEntity: 'urn:li:organization:2414183',
			campaignGroup: 'urn:li:sponsoredCampaignGroup:602277684',
			costType: 'CPC',
			dailyBudget: { amount: '1800', currencyCode: 'USD' },
			id: 141049524,
			name: 'Campaign Sponsored update B',
			runSchedule: { end: 9876543210123, start: 1234567890987 },
			servingStatuses: ['ACCOUNT_SERVING_HOLD'],
			status: 'ACTIVE',
			test: false,
			type: 'SPONSORED_UPDATES',
			unitCost: { amount: '15', currencyCode: 'USD' },
		},
	],
	metadata: { nextPageToken: 'DgGerr1iVQreCJVjZDOW_grcp63nueBDipsS4DJpvJo' },
};

const DOC_ANALYTICS = {
	elements: [
		{
			clicks: 177,
			impressions: 54494,
			dateRange: {
				end: { day: 24, month: 5, year: 2025 },
				start: { day: 1, month: 1, year: 2024 },
			},
			pivotValues: ['urn:li:sponsoredCreative:1234567'],
		},
	],
	paging: { count: 10, links: [], start: 0 },
};

describe('LinkedIn endpoint behavior (mocked HTTP)', () => {
	const plugin = linkedin({ key: 'test-token' });
	const endpoints = plugin.endpoints as unknown as EndpointTree;

	function call(group: string, name: string, input: Record<string, unknown>) {
		const handler = endpoints[group]?.[name];
		if (!handler) throw new Error(`[test] missing endpoint ${group}.${name}`);
		return handler(mockCtx, input);
	}

	beforeEach(() => {
		mockRequest.mockReset();
		mockRequest.mockResolvedValue({ ok: true });
	});

	it('covers all 28 endpoints', () => {
		const leaves = Object.values(endpoints).flatMap((group) =>
			Object.values(group ?? {}),
		);
		expect(leaves).toHaveLength(28);
	});

	it('pins a LinkedIn-Version that is still supported', () => {
		// 202611 is supported until 2027-11-16 per LinkedIn's versioning page.
		expect(LINKEDIN_API_VERSION).toBe('202611');
	});

	describe('profile', () => {
		it('getMyInfo GETs /v2/userinfo without a LinkedIn-Version header', async () => {
			const userinfo = {
				sub: '782bbtaQ',
				name: 'John Doe',
				given_name: 'John',
				family_name: 'Doe',
				picture:
					'https://media.licdn-ei.com/dms/image/C5F03AQHqK8v7tB1HCQ/profile-displayphoto-shrink_100_100/0/',
				locale: 'en-US',
				email: 'doe@email.com',
				email_verified: true,
			};
			mockRequest.mockResolvedValue(userinfo);
			await call('profile', 'getMyInfo', {});

			const { config, options } = lastCall();
			expect(config.BASE).toBe(API_BASE);
			expect(config.HEADERS).toMatchObject({
				Authorization: 'Bearer test-token',
				'X-Restli-Protocol-Version': '2.0.0',
			});
			// OpenID Connect userinfo is not a versioned /rest API.
			expect(config.HEADERS['LinkedIn-Version']).toBeUndefined();
			expect(options).toMatchObject({ method: 'GET', url: '/v2/userinfo' });
			expect(
				LinkedInEndpointOutputSchemas.GetMyInfo.safeParse(userinfo).success,
			).toBe(true);
		});

		it('getPerson uses the /v2/people/(id:{id}) key and strips a person URN', async () => {
			const profile = {
				firstName: {
					localized: { en_US: 'Bob' },
					preferredLocale: { country: 'US', language: 'en' },
				},
				localizedFirstName: 'Bob',
				localizedHeadline: 'API Enthusiast at LinkedIn',
				vanityName: 'bsmith',
				id: 'yrZCpj2Z12',
				localizedLastName: 'Smith',
				profilePicture: {
					displayImage: 'urn:li:digitalmediaAsset:C4D00AAAAbBCDEFGhiJ',
				},
			};
			mockRequest.mockResolvedValue(profile);
			await call('profile', 'getPerson', {
				person_id: 'urn:li:person:yrZCpj2Z12',
			});

			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: '/v2/people/(id:yrZCpj2Z12)',
			});
			expect(
				LinkedInEndpointOutputSchemas.GetPerson.safeParse(profile).success,
			).toBe(true);
		});

		it('getPerson sends a Rest.li projection unencoded', async () => {
			mockRequest.mockResolvedValue({ id: 'abc' });
			await call('profile', 'getPerson', {
				person_id: 'abc',
				projection: '(id,localizedFirstName)',
			});
			expect(lastCall().options.url).toBe(
				'/v2/people/(id:abc)?projection=(id,localizedFirstName)',
			);
		});
	});

	describe('posts', () => {
		it('create POSTs /rest/posts with distribution and returns the x-restli-id', async () => {
			mockRequest.mockResolvedValue(SHARE_URN);
			const result = await call('posts', 'create', {
				author: ORG_URN,
				commentary: 'Sample text Post',
			});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'POST',
				url: '/rest/posts',
				responseHeader: 'x-restli-id',
				body: {
					author: ORG_URN,
					commentary: 'Sample text Post',
					visibility: 'PUBLIC',
					distribution: {
						feedDistribution: 'MAIN_FEED',
						targetEntities: [],
						thirdPartyDistributionChannels: [],
					},
					lifecycleState: 'PUBLISHED',
				},
			});
			expect(result).toEqual({ id: SHARE_URN });
			expect(
				LinkedInEndpointOutputSchemas.CreatePost.safeParse(result).success,
			).toBe(true);
		});

		it('create builds ArticleContent with source, title, description and thumbnail', async () => {
			mockRequest.mockResolvedValue(SHARE_URN);
			await call('posts', 'create', {
				author: ORG_URN,
				commentary: 'test article post',
				article_url: 'https://lnkd.in/eabXpqi',
				article_title: 'prod test title two',
				article_description: 'test description',
				article_thumbnail: 'urn:li:image:C49klciosC89',
			});

			expect(lastCall().options.body.content).toEqual({
				article: {
					source: 'https://lnkd.in/eabXpqi',
					thumbnail: 'urn:li:image:C49klciosC89',
					title: 'prod test title two',
					description: 'test description',
				},
			});
		});

		it('create nests image media with alt text under content.media', async () => {
			mockRequest.mockResolvedValue(SHARE_URN);
			await call('posts', 'create', {
				author: PERSON_URN,
				commentary: 'See this',
				image_urn: 'urn:li:image:img1',
				image_alt_text: 'A chart',
			});

			expect(lastCall().options.body.content).toEqual({
				media: { id: 'urn:li:image:img1', altText: 'A chart' },
			});
		});

		it('create reports a missing x-restli-id without claiming the post failed', async () => {
			mockRequest.mockResolvedValue('');
			await expect(
				call('posts', 'create', { author: ORG_URN, commentary: 'x' }),
			).rejects.toThrow(/probably created/);
		});

		it('CreatePost input schema follows the Posts API rules', () => {
			const schema = LinkedInEndpointInputSchemas.CreatePost;
			const base = { author: PERSON_URN, commentary: 'c' };
			expect(
				schema.safeParse({
					...base,
					article_url: 'https://example.com',
					article_title: 't',
					image_urn: 'urn:li:image:img1',
				}).success,
			).toBe(false);
			// LinkedIn does not scrape the URL, so the title is required.
			expect(
				schema.safeParse({ ...base, article_url: 'https://example.com' })
					.success,
			).toBe(false);
			// Only PUBLISHED is accepted on create; LOGGED_IN replaces LOGGED_IN_MEMBERS.
			expect(
				schema.safeParse({ ...base, lifecycleState: 'DRAFT' }).success,
			).toBe(false);
			expect(
				schema.safeParse({ ...base, visibility: 'LOGGED_IN_MEMBERS' }).success,
			).toBe(false);
			expect(
				schema.safeParse({ ...base, visibility: 'LOGGED_IN' }).success,
			).toBe(true);
		});

		it('createArticleShare now sends the same inputs to /rest/posts', async () => {
			mockRequest.mockResolvedValue(UGC_URN);
			const result = await call('posts', 'createArticleShare', {
				authorUrn: PERSON_URN,
				article_url: 'https://example.com/article',
				article_title: 'Title',
				article_description: 'Desc',
				text: 'Check it out',
				visibility: 'CONNECTIONS',
			});

			expectRestHeaders();
			expect(lastCall().options).toEqual(
				expect.objectContaining({
					method: 'POST',
					url: '/rest/posts',
					responseHeader: 'x-restli-id',
					body: {
						author: PERSON_URN,
						commentary: 'Check it out',
						visibility: 'CONNECTIONS',
						distribution: {
							feedDistribution: 'MAIN_FEED',
							targetEntities: [],
							thirdPartyDistributionChannels: [],
						},
						lifecycleState: 'PUBLISHED',
						content: {
							article: {
								source: 'https://example.com/article',
								title: 'Title',
								description: 'Desc',
							},
						},
					},
				}),
			);
			expect(result).toEqual({ id: UGC_URN });
		});

		it('CreateArticleShare requires a title and an image URN thumbnail', () => {
			const schema = LinkedInEndpointInputSchemas.CreateArticleShare;
			const base = { authorUrn: PERSON_URN, article_url: 'https://x.y' };
			expect(schema.safeParse(base).success).toBe(false);
			expect(
				schema.safeParse({
					...base,
					article_title: 't',
					article_thumbnail: 'https://x.y/thumb.png',
				}).success,
			).toBe(false);
			expect(
				schema.safeParse({
					...base,
					article_title: 't',
					article_thumbnail: 'urn:li:image:abc',
				}).success,
			).toBe(true);
		});

		it('getContent GETs the encoded post URN with viewContext', async () => {
			mockRequest.mockResolvedValue(DOC_POST);
			const result = await call('posts', 'getContent', {
				post_urn: UGC_URN,
				view_context: 'AUTHOR',
			});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: `/rest/posts/${UGC_URN_ENC}?viewContext=AUTHOR`,
			});
			expect(
				LinkedInEndpointOutputSchemas.GetPostContent.safeParse(result).success,
			).toBe(true);
		});

		it('list uses the author finder with paging and the FINDER method header', async () => {
			mockRequest.mockResolvedValue(DOC_POSTS_BY_AUTHOR);
			const result = await call('posts', 'list', {
				author: ORG_URN,
				count: 10,
				start: 20,
				sort_by: 'LAST_MODIFIED',
			});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: `/rest/posts?author=${ORG_URN_ENC}&q=author&start=20&count=10&sortBy=LAST_MODIFIED`,
				headers: { 'X-RestLi-Method': 'FINDER' },
			});
			expect(
				LinkedInEndpointOutputSchemas.ListPosts.safeParse(result).success,
			).toBe(true);
		});

		it('routes all three delete variants to DELETE /rest/posts/{encoded URN}', async () => {
			await call('posts', 'delete', { post_id: SHARE_URN });
			await call('posts', 'deleteShare', { share_id: '6844785523593134080' });
			await call('posts', 'deleteUgc', { ugc_post_urn: UGC_URN });
			await call('posts', 'deleteUgc', { ugc_post_urn: '6856810298419044352' });

			expect(mockRequest.mock.calls.map((c) => c[1])).toEqual([
				expect.objectContaining({
					method: 'DELETE',
					url: `/rest/posts/${SHARE_URN_ENC}`,
				}),
				expect.objectContaining({
					method: 'DELETE',
					url: `/rest/posts/${SHARE_URN_ENC}`,
				}),
				expect.objectContaining({
					method: 'DELETE',
					url: `/rest/posts/${UGC_URN_ENC}`,
				}),
				expect.objectContaining({
					method: 'DELETE',
					url: `/rest/posts/${UGC_URN_ENC}`,
				}),
			]);
			for (const call of mockRequest.mock.calls) {
				expect(call[0].HEADERS['LinkedIn-Version']).toBe('202611');
			}
		});
	});

	describe('comments and reactions', () => {
		it('comments.create POSTs to /rest/socialActions/{urn}/comments', async () => {
			mockRequest.mockResolvedValue(DOC_COMMENT);
			const result = await call('comments', 'create', {
				commented_on_urn: SHARE_URN,
				actor: PERSON_URN,
				message: 'Nice post',
			});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'POST',
				url: `/rest/socialActions/${SHARE_URN_ENC}/comments`,
				body: {
					actor: PERSON_URN,
					object: SHARE_URN,
					message: { text: 'Nice post' },
				},
			});
			expect(
				LinkedInEndpointOutputSchemas.CreateComment.safeParse(result).success,
			).toBe(true);
		});

		it('comments.create replies to a comment with parentComment and the thread as object', async () => {
			const parent =
				'urn:li:comment:(urn:li:activity:6631349431612559360,6275822846992351232)';
			await call('comments', 'create', {
				commented_on_urn: parent,
				actor: PERSON_URN,
				message: 'Reply',
			});

			expect(lastCall().options).toMatchObject({
				url: `/rest/socialActions/${encodeURIComponent(parent)}/comments`,
				body: {
					actor: PERSON_URN,
					object: 'urn:li:activity:6631349431612559360',
					parentComment: parent,
					message: { text: 'Reply' },
				},
			});
		});

		it('comments.list GETs comments with start/count', async () => {
			mockRequest.mockResolvedValue({
				elements: [DOC_COMMENT],
				paging: { start: 0, count: 10, links: [], total: 1 },
			});
			const result = await call('comments', 'list', {
				entity_urn: UGC_URN,
				start: 0,
				count: 10,
			});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: `/rest/socialActions/${UGC_URN_ENC}/comments?start=0&count=10`,
			});
			expect(
				LinkedInEndpointOutputSchemas.ListComments.safeParse(result).success,
			).toBe(true);
		});

		it('reactions.list uses the Reactions API entity finder', async () => {
			mockRequest.mockResolvedValue(DOC_REACTIONS);
			const result = await call('reactions', 'list', {
				entity_urn: SHARE_URN,
				count: 10,
			});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: `/rest/reactions/(entity:${SHARE_URN_ENC})?q=entity&sort=(value:REVERSE_CHRONOLOGICAL)&count=10`,
			});
			expect(
				LinkedInEndpointOutputSchemas.ListReactions.safeParse(result).success,
			).toBe(true);
		});
	});

	describe('images and videos', () => {
		it('images.get GETs /rest/images/{encoded URN}', async () => {
			mockRequest.mockResolvedValue(DOC_IMAGE);
			const result = await call('images', 'get', {
				image_urn: 'urn:li:image:C4E10AQFn10iWtKexVA',
			});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: '/rest/images/urn%3Ali%3Aimage%3AC4E10AQFn10iWtKexVA',
			});
			expect(
				LinkedInEndpointOutputSchemas.GetImage.safeParse(result).success,
			).toBe(true);
		});

		it('images.list batch-gets URNs with ids=List(...) and lists them in order', async () => {
			mockRequest.mockResolvedValue(DOC_IMAGES_BATCH);
			const result = (await call('images', 'list', {
				urns: [
					'urn:li:image:C4E10AQFn10iWtKexVA',
					'urn:li:image:C4E10AQFgOYeVoHFeBw',
				],
			})) as { elements: Array<{ id: string }> };

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: '/rest/images?ids=List(urn%3Ali%3Aimage%3AC4E10AQFn10iWtKexVA,urn%3Ali%3Aimage%3AC4E10AQFgOYeVoHFeBw)',
			});
			expect(result.elements.map((e) => e.id)).toEqual([
				'urn:li:image:C4E10AQFn10iWtKexVA',
				'urn:li:image:C4E10AQFgOYeVoHFeBw',
			]);
			expect(
				LinkedInEndpointOutputSchemas.GetImages.safeParse(result).success,
			).toBe(true);
		});

		it('images.list pages an ad account media library with q=associatedAccount', async () => {
			mockRequest.mockResolvedValue({
				elements: [DOC_IMAGE],
				paging: { start: 0, count: 1 },
			});
			await call('images', 'list', {
				associated_account: 'urn:li:sponsoredAccount:123456789',
				start: 0,
				count: 1,
			});

			expect(lastCall().options.url).toBe(
				'/rest/images?q=associatedAccount&associatedAccount=urn%3Ali%3AsponsoredAccount%3A123456789&start=0&count=1',
			);
		});

		it('images.list rejects calls with no urns or account before hitting LinkedIn', async () => {
			await expect(call('images', 'list', {})).rejects.toThrow(
				/requires a non-empty urns list or associated_account/,
			);
			expect(mockRequest).not.toHaveBeenCalled();
			const schema = LinkedInEndpointInputSchemas.GetImages;
			expect(schema.safeParse({}).success).toBe(false);
			// LinkedIn has no owner finder; an owner alone is not enough.
			expect(schema.safeParse({ owner: PERSON_URN }).success).toBe(false);
		});

		it('images.initializeUpload wraps the owner in initializeUploadRequest', async () => {
			mockRequest.mockResolvedValue(DOC_IMAGE_UPLOAD);
			const result = await call('images', 'initializeUpload', {
				owner: 'urn:li:organization:5583111',
			});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'POST',
				url: '/rest/images?action=initializeUpload',
				body: {
					initializeUploadRequest: { owner: 'urn:li:organization:5583111' },
				},
			});
			expect(
				LinkedInEndpointOutputSchemas.InitializeImageUpload.safeParse(result)
					.success,
			).toBe(true);
		});

		it('images.registerUpload now calls the Images API initializeUpload action', async () => {
			mockRequest.mockResolvedValue(DOC_IMAGE_UPLOAD);
			const result = await call('images', 'registerUpload', {
				owner: PERSON_URN,
			});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'POST',
				url: '/rest/images?action=initializeUpload',
				body: { initializeUploadRequest: { owner: PERSON_URN } },
			});
			expect(
				LinkedInEndpointOutputSchemas.RegisterImageUpload.safeParse(result)
					.success,
			).toBe(true);
		});

		it('videos.list batch-gets a single video URN and keeps per-URN errors', async () => {
			mockRequest.mockResolvedValue(DOC_VIDEOS_BATCH);
			const result = (await call('videos', 'list', {
				urns: [
					'urn:li:video:C4D10AQE9WE5n4uJKUg',
					'urn:li:video:C5F10AQElP1fVH1Ke6g',
				],
			})) as { elements: unknown[]; errors: Record<string, unknown> };

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: '/rest/videos?ids=List(urn%3Ali%3Avideo%3AC4D10AQE9WE5n4uJKUg,urn%3Ali%3Avideo%3AC5F10AQElP1fVH1Ke6g)',
			});
			expect(result.elements).toHaveLength(1);
			expect(result.errors).toHaveProperty('urn:li:video:C5F10AQElP1fVH1Ke6g');
			expect(
				LinkedInEndpointOutputSchemas.GetVideos.safeParse(result).success,
			).toBe(true);
		});

		it('videos.list sends video_urn as a one-item batch', async () => {
			mockRequest.mockResolvedValue({
				results: { [DOC_VIDEO.id]: DOC_VIDEO },
				statuses: { [DOC_VIDEO.id]: 200 },
				errors: {},
			});
			const result = (await call('videos', 'list', {
				video_urn: DOC_VIDEO.id,
			})) as {
				elements: unknown[];
			};

			expect(lastCall().options.url).toBe(
				'/rest/videos?ids=List(urn%3Ali%3Avideo%3AC4E10AQGUkQY7trgh-Q)',
			);
			expect(result.elements).toEqual([DOC_VIDEO]);
		});

		it('videos.list pages an ad account media library', async () => {
			await call('videos', 'list', {
				associated_account: 'urn:li:sponsoredAccount:123456789',
				count: 5,
			});
			expect(lastCall().options.url).toBe(
				'/rest/videos?q=associatedAccount&associatedAccount=urn%3Ali%3AsponsoredAccount%3A123456789&count=5',
			);
		});

		it('videos.list rejects calls with no finder before hitting LinkedIn', async () => {
			await expect(call('videos', 'list', {})).rejects.toThrow(
				/requires video_urn, a non-empty urns list, or associated_account/,
			);
			expect(mockRequest).not.toHaveBeenCalled();
			expect(LinkedInEndpointInputSchemas.GetVideos.safeParse({}).success).toBe(
				false,
			);
		});
	});

	describe('organizations', () => {
		it('getCompanyInfo uses the roleAssignee finder for the authenticated member', async () => {
			mockRequest.mockResolvedValue(DOC_ACLS);
			const result = await call('organizations', 'getCompanyInfo', {
				role: ['ADMINISTRATOR'],
				start: 0,
				count: 10,
			});

			// One call: the finder answers for the token's member, no userinfo lookup.
			expect(mockRequest).toHaveBeenCalledTimes(1);
			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: '/rest/organizationAcls?q=roleAssignee&role=ADMINISTRATOR&state=APPROVED&start=0&count=10',
			});
			expect(
				LinkedInEndpointOutputSchemas.GetCompanyInfo.safeParse(result).success,
			).toBe(true);
		});

		it('GetCompanyInfo accepts one role and the documented role states', () => {
			const schema = LinkedInEndpointInputSchemas.GetCompanyInfo;
			expect(schema.safeParse({ role: 'CONTENT_ADMINISTRATOR' }).success).toBe(
				true,
			);
			expect(
				schema.safeParse({ role: ['ADMINISTRATOR', 'ANALYST'] }).success,
			).toBe(false);
			expect(schema.safeParse({ state: 'REQUESTED' }).success).toBe(true);
			expect(schema.safeParse({ state: 'PENDING' }).success).toBe(false);
		});

		it('getNetworkSize reads the follower count from networkSizes', async () => {
			mockRequest.mockResolvedValue({ firstDegreeSize: 219145 });
			const result = await call('organizations', 'getNetworkSize', {
				organization_urn: ORG_URN,
			});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: `/rest/networkSizes/${ORG_URN_ENC}?edgeType=COMPANY_FOLLOWED_BY_MEMBER`,
			});
			expect(result).toEqual({
				firstDegreeSize: 219145,
				totalFollowerCount: 219145,
			});
			expect(
				LinkedInEndpointOutputSchemas.GetNetworkSize.safeParse(result).success,
			).toBe(true);
		});

		it('getFollowerStats serializes timeIntervals with timeRange in Rest.li 2.0', async () => {
			mockRequest.mockResolvedValue(DOC_FOLLOWER_GAINS);
			const result = await call('organizations', 'getFollowerStats', {
				organization_urn: ORG_URN,
				time_integrated: { start: 1536364800000, end: 1536796800000 },
			});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: `/rest/organizationalEntityFollowerStatistics?q=organizationalEntity&organizationalEntity=${ORG_URN_ENC}&timeIntervals=(timeRange:(start:1536364800000,end:1536796800000),timeGranularityType:DAY)`,
			});
			expect(
				LinkedInEndpointOutputSchemas.GetFollowerStats.safeParse(result)
					.success,
			).toBe(true);
		});

		it('getFollowerStats omits timeIntervals for lifetime demographics', async () => {
			mockRequest.mockResolvedValue(DOC_FOLLOWER_LIFETIME);
			const result = await call('organizations', 'getFollowerStats', {
				organization_urn: ORG_URN,
			});

			expect(lastCall().options.url).toBe(
				`/rest/organizationalEntityFollowerStatistics?q=organizationalEntity&organizationalEntity=${ORG_URN_ENC}`,
			);
			expect(
				LinkedInEndpointOutputSchemas.GetFollowerStats.safeParse(result)
					.success,
			).toBe(true);
		});

		it('getPageStats sends the documented timeIntervals and granularity', async () => {
			mockRequest.mockResolvedValue(DOC_PAGE_STATS);
			const result = await call('organizations', 'getPageStats', {
				organization_urn: ORG_URN,
				time_integrated: { start: 1551398400000, end: 1552003200000 },
				time_granularity: 'MONTH',
				start: 0,
				count: 25,
			});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: `/rest/organizationPageStatistics?q=organization&organization=${ORG_URN_ENC}&timeIntervals=(timeRange:(start:1551398400000,end:1552003200000),timeGranularityType:MONTH)&start=0&count=25`,
			});
			expect(
				LinkedInEndpointOutputSchemas.GetOrgPageStats.safeParse(result).success,
			).toBe(true);
		});

		it('getShareStats uses the organizationalEntity finder', async () => {
			mockRequest.mockResolvedValue(DOC_SHARE_STATS);
			const result = await call('organizations', 'getShareStats', {
				organization_urn: ORG_URN,
				time_integrated: { start: 1551398400000 },
			});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: `/rest/organizationalEntityShareStatistics?q=organizationalEntity&organizationalEntity=${ORG_URN_ENC}&timeIntervals=(timeRange:(start:1551398400000),timeGranularityType:DAY)`,
			});
			expect(
				LinkedInEndpointOutputSchemas.GetShareStats.safeParse(result).success,
			).toBe(true);
		});

		it('getShareStats lists specific posts with List(...)', async () => {
			await call('organizations', 'getShareStats', {
				organization_urn: ORG_URN,
				shares: [
					'urn:li:share:7132564752928563200',
					'urn:li:share:7132402731377438720',
				],
				ugc_posts: ['urn:li:ugcPost:1000000'],
			});

			expect(lastCall().options.url).toBe(
				`/rest/organizationalEntityShareStatistics?q=organizationalEntity&organizationalEntity=${ORG_URN_ENC}&shares=List(urn%3Ali%3Ashare%3A7132564752928563200,urn%3Ali%3Ashare%3A7132402731377438720)&ugcPosts=List(urn%3Ali%3AugcPost%3A1000000)`,
			);
			expect(
				LinkedInEndpointInputSchemas.GetShareStats.safeParse({
					organization_urn: ORG_URN,
					shares: ['urn:li:share:1'],
					time_integrated: { start: 1 },
				}).success,
			).toBe(false);
		});
	});

	describe('ads', () => {
		it('getTargetingFacets GETs /rest/adTargetingFacets', async () => {
			mockRequest.mockResolvedValue(DOC_FACETS);
			const result = await call('ads', 'getTargetingFacets', {});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: '/rest/adTargetingFacets',
			});
			expect(
				LinkedInEndpointOutputSchemas.GetAdTargetingFacets.safeParse(result)
					.success,
			).toBe(true);
		});

		it('getAudienceCounts GETs targetingCriteriaV2 in Rest.li 2.0 form', async () => {
			mockRequest.mockResolvedValue(DOC_AUDIENCE);
			const target = {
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
			};
			const result = await call('ads', 'getAudienceCounts', { target });

			expectRestHeaders();
			// The encoded sample request from LinkedIn's Audience Counts page.
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: '/rest/audienceCounts?q=targetingCriteriaV2&targetingCriteria=(include:(and:List((or:(urn%3Ali%3AadTargetingFacet%3Alocations:List(urn%3Ali%3Ageo%3A102221843))),(or:(urn%3Ali%3AadTargetingFacet%3Askills:List(urn%3Ali%3Askill%3A17))))))',
			});
			expect(lastCall().options.body).toBeUndefined();
			expect(
				LinkedInEndpointOutputSchemas.GetAudienceCounts.safeParse(result)
					.success,
			).toBe(true);
		});

		it('GetAudienceCounts validates the targetingCriteria shape', () => {
			const schema = LinkedInEndpointInputSchemas.GetAudienceCounts;
			expect(
				schema.safeParse({
					target: { includedTargetingFacets: { locations: ['urn:li:geo:1'] } },
				}).success,
			).toBe(false);
			expect(
				schema.safeParse({
					target: {
						include: {
							and: [
								{
									or: { 'urn:li:adTargetingFacet:locations': ['urn:li:geo:1'] },
								},
							],
						},
						exclude: {
							or: { 'urn:li:adTargetingFacet:locations': ['urn:li:geo:2'] },
						},
					},
				}).success,
			).toBe(true);
		});

		it('searchTargetingEntities uses the typeahead finder with an encoded facet URN', async () => {
			mockRequest.mockResolvedValue(DOC_TYPEAHEAD);
			const result = await call('ads', 'searchTargetingEntities', {
				query: 'econ',
				facet: 'fieldsOfStudy',
				entity_type: 'FIELD_OF_STUDY',
				locale: { language: 'en', country: 'US' },
			});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: '/rest/adTargetingEntities?q=typeahead&queryVersion=QUERY_USES_URNS&facet=urn%3Ali%3AadTargetingFacet%3AfieldsOfStudy&query=econ&entityType=FIELD_OF_STUDY&locale=(language:en,country:US)',
			});
			expect(
				LinkedInEndpointOutputSchemas.SearchAdTargetingEntities.safeParse(
					result,
				).success,
			).toBe(true);
		});

		it('searchTargetingEntities still reads the older type input as the facet', async () => {
			await call('ads', 'searchTargetingEntities', {
				query: 'afric',
				type: 'urn:li:adTargetingFacet:locations',
			});
			expect(lastCall().options.url).toBe(
				'/rest/adTargetingEntities?q=typeahead&queryVersion=QUERY_USES_URNS&facet=urn%3Ali%3AadTargetingFacet%3Alocations&query=afric',
			);
			expect(
				LinkedInEndpointInputSchemas.SearchAdTargetingEntities.safeParse({
					query: 'x',
				}).success,
			).toBe(false);
		});

		it('listAccounts searches ad accounts with a cursor', async () => {
			mockRequest.mockResolvedValue(DOC_AD_ACCOUNTS);
			const result = await call('ads', 'listAccounts', {
				status: ['ACTIVE', 'CANCELED'],
				type: ['BUSINESS'],
				sort_order: 'DESCENDING',
				page_size: 50,
				page_token: 'tok',
			});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: '/rest/adAccounts?q=search&search=(status:(values:List(ACTIVE,CANCELED)),type:(values:List(BUSINESS)))&sortOrder=DESCENDING&pageSize=50&pageToken=tok',
			});
			expect(
				LinkedInEndpointOutputSchemas.ListAdAccounts.safeParse(result).success,
			).toBe(true);
		});

		it('listAccounts without filters lists every accessible account', async () => {
			await call('ads', 'listAccounts', {});
			expect(lastCall().options.url).toBe('/rest/adAccounts?q=search');
		});

		it('listCampaigns searches an account and defaults the required criteria', async () => {
			mockRequest.mockResolvedValue(DOC_CAMPAIGNS);
			const result = await call('ads', 'listCampaigns', {
				ad_account: 'urn:li:sponsoredAccount:506289162',
			});

			expectRestHeaders();
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: '/rest/adAccounts/506289162/adCampaigns?q=search&search=(status:(values:List(ACTIVE,PAUSED,ARCHIVED,COMPLETED,CANCELED,DRAFT)))',
			});
			expect(
				LinkedInEndpointOutputSchemas.ListAdCampaigns.safeParse(result).success,
			).toBe(true);

			await call('ads', 'listCampaigns', {
				ad_account: '506289162',
				type: ['SPONSORED_UPDATES'],
				campaign_group: ['urn:li:sponsoredCampaignGroup:602277684'],
			});
			// Without a status, the default still leaves out campaigns being
			// deleted or removed, whatever other filters are set.
			expect(lastCall().options.url).toBe(
				'/rest/adAccounts/506289162/adCampaigns?q=search&search=(status:(values:List(ACTIVE,PAUSED,ARCHIVED,COMPLETED,CANCELED,DRAFT)),type:(values:List(SPONSORED_UPDATES)),campaignGroup:(values:List(urn%3Ali%3AsponsoredCampaignGroup%3A602277684)))',
			);

			await call('ads', 'listCampaigns', {
				ad_account: '506289162',
				status: ['REMOVED'],
			});
			expect(lastCall().options.url).toBe(
				'/rest/adAccounts/506289162/adCampaigns?q=search&search=(status:(values:List(REMOVED)))',
			);
		});

		it('getAnalytics builds the analytics finder query', async () => {
			mockRequest.mockResolvedValue(DOC_ANALYTICS);
			const result = await call('ads', 'getAnalytics', {
				pivot: 'CREATIVE',
				time_granularity: 'ALL',
				date_range: { start: { year: 2024, month: 1, day: 1 } },
				campaigns: ['urn:li:sponsoredCampaign:1234567'],
			});

			expectRestHeaders();
			// LinkedIn's sample: q=analytics&pivot=CREATIVE&timeGranularity=ALL&dateRange=(start:(year:2024,month:1,day:1))&campaigns=List(urn%3Ali%3AsponsoredCampaign%3A1234567)
			expect(lastCall().options).toMatchObject({
				method: 'GET',
				url: '/rest/adAnalytics?q=analytics&pivot=CREATIVE&timeGranularity=ALL&dateRange=(start:(year:2024,month:1,day:1))&campaigns=List(urn%3Ali%3AsponsoredCampaign%3A1234567)',
			});
			expect(
				LinkedInEndpointOutputSchemas.GetAdAnalytics.safeParse(result).success,
			).toBe(true);
		});

		it('getAnalytics wraps account IDs as URNs and sends fields as a plain list', async () => {
			await call('ads', 'getAnalytics', {
				pivot: 'MEMBER_COMPANY',
				time_granularity: 'DAILY',
				date_range: {
					start: { year: 2024, month: 5, day: 28 },
					end: { year: 2024, month: 9, day: 30 },
				},
				accounts: ['502840441'],
				fields: ['impressions', 'costInLocalCurrency', 'pivotValues'],
			});

			expect(lastCall().options.url).toBe(
				'/rest/adAnalytics?q=analytics&pivot=MEMBER_COMPANY&timeGranularity=DAILY&dateRange=(start:(year:2024,month:5,day:28),end:(year:2024,month:9,day:30))&accounts=List(urn%3Ali%3AsponsoredAccount%3A502840441)&fields=impressions,costInLocalCurrency,pivotValues',
			);
			expect(
				LinkedInEndpointInputSchemas.GetAdAnalytics.safeParse({
					pivot: 'CAMPAIGN',
					time_granularity: 'ALL',
					date_range: { start: { year: 2024, month: 1, day: 1 } },
				}).success,
			).toBe(false);
		});
	});

	describe('auth resilience', () => {
		it('retries once with a fresh token when the API rejects with 401', async () => {
			const { ApiError } = jest.requireActual('corsair/http');
			const unauthorized = new ApiError(
				{ method: 'GET', url: '/v2/userinfo' },
				{
					url: '/v2/userinfo',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: {},
				},
				'Unauthorized',
			);
			mockRequest.mockRejectedValueOnce(unauthorized);
			mockRequest.mockResolvedValueOnce({ sub: 'abc123' });

			const refreshCtx = {
				...(mockCtx as unknown as Record<string, unknown>),
				_refreshAuth: jest.fn().mockResolvedValue('fresh-token'),
			} as unknown as LinkedInContext;

			const handler = endpoints.profile?.getMyInfo;
			if (!handler) throw new Error('[test] missing profile.getMyInfo');
			await handler(refreshCtx, {});

			expect(mockRequest).toHaveBeenCalledTimes(2);
			expect(mockRequest.mock.calls[1]?.[0].HEADERS.Authorization).toBe(
				'Bearer fresh-token',
			);
		});
	});

	describe('request guard', () => {
		it('rejects endpoints longer than the URL bound before any request', async () => {
			await expect(
				call('images', 'get', {
					image_urn: `urn:li:image:${'a'.repeat(4096)}`,
				}),
			).rejects.toThrow(/exceeds 2048 characters/);
			expect(mockRequest).not.toHaveBeenCalled();
		});

		it('never lets a projection add query parameters', async () => {
			await call('profile', 'getPerson', {
				person_id: 'abc',
				projection: '(id)&evil=1',
			});
			expect(lastCall().options.url).toBe(
				'/v2/people/(id:abc)?projection=%28id%29%26evil%3D1',
			);
		});
	});

	describe('error handlers', () => {
		it('matches wrapped rate limits, forwards Retry-After and leaves retries to core', async () => {
			// the client wraps every ApiError as LinkedInAPIError before the
			// framework consults these matchers, so the wrapped type must match
			const rateLimited = new LinkedInAPIError(
				'Too Many Requests',
				429,
				undefined,
				3000,
			);
			expect(errorHandlers.RATE_LIMIT_ERROR.match(rateLimited)).toBe(true);
			// core's request() already retried the 429 three times
			await expect(
				errorHandlers.RATE_LIMIT_ERROR.handler(rateLimited),
			).resolves.toEqual({ maxRetries: 0, headersRetryAfterMs: 3000 });

			// LinkedIn's canonical 429 body carries no status digits in the text
			expect(
				errorHandlers.RATE_LIMIT_ERROR.match(new Error('Too Many Requests')),
			).toBe(true);
		});

		it('matches wrapped LinkedInAPIError 401s without retrying', async () => {
			const unauthorized = new LinkedInAPIError('Unauthorized', 401);
			expect(errorHandlers.AUTH_ERROR.match(unauthorized)).toBe(true);
			await expect(errorHandlers.AUTH_ERROR.handler()).resolves.toEqual({
				maxRetries: 0,
			});
		});

		it('does not classify ordinary errors as rate limits', () => {
			expect(
				errorHandlers.RATE_LIMIT_ERROR.match(new Error('Bad Request')),
			).toBe(false);
		});
	});
});

describe('input checks', () => {
	it('rejects image alt text without an image', () => {
		const schema = LinkedInEndpointInputSchemas.CreatePost;
		const base = { author: PERSON_URN, commentary: 'Hello' };
		expect(
			schema.safeParse({ ...base, image_alt_text: 'A chart' }).success,
		).toBe(false);
		expect(
			schema.safeParse({
				...base,
				image_urn: 'urn:li:image:C4E10AQ',
				image_alt_text: 'A chart',
			}).success,
		).toBe(true);
	});

	it('requires a start when follower statistics get a time range', () => {
		const schema = LinkedInEndpointInputSchemas.GetFollowerStats;
		expect(
			schema.safeParse({
				organization_urn: ORG_URN,
				time_integrated: { end: 1 },
			}).success,
		).toBe(false);
		expect(
			schema.safeParse({
				organization_urn: ORG_URN,
				time_integrated: { start: 0, end: 1 },
			}).success,
		).toBe(true);
		expect(schema.safeParse({ organization_urn: ORG_URN }).success).toBe(true);
	});

	it('rejects a blank facet even when the older type is set', () => {
		const schema = LinkedInEndpointInputSchemas.SearchAdTargetingEntities;
		expect(
			schema.safeParse({ query: 'eng', facet: '', type: 'fieldsOfStudy' })
				.success,
		).toBe(false);
		expect(
			schema.safeParse({ query: 'eng', type: 'fieldsOfStudy' }).success,
		).toBe(true);
	});
});

describe('Rest.li values', () => {
	it("writes an empty string as '' so it differs from an empty list", () => {
		expect(restliList(['']).restli).toBe("List('')");
		expect(restliList([]).restli).toBe('List()');
		expect(toRestli({ '': '' })).toBe("('':'')");
		expect(toRestli("it's")).toBe('it%27s');
	});
});

describe('posts.create without the schema', () => {
	it('refuses alt text without an image before publishing anything', async () => {
		mockRequest.mockClear();
		const tree = linkedin().endpoints as unknown as EndpointTree;
		await expect(
			tree.posts!.create!(mockCtx, {
				author: PERSON_URN,
				commentary: 'Hello',
				image_alt_text: 'A chart',
			}),
		).rejects.toThrow('image_alt_text requires image_urn');
		expect(mockRequest).not.toHaveBeenCalled();
	});
});
