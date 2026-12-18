import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { platformOfUrl } from './endpoints';
import { corsairsocial } from './index';

// Calls through the path customers use: createCorsair with Hub configured. Core asks Hub for Corsair's key,
// so this checks what Hub is asked, which provider route each platform reaches, and what the caller gets back.
// Provider replies follow the provider's documented responses.

const HUB_URL = 'https://hub.test';
const PROVIDER = 'https://api.scrapecreators.com/';

// `unknown` because request bodies are parsed JSON, read with matchers.
type Sent = { url: string; headers: Headers; body: Record<string, unknown> };

// `unknown` because each test answers the provider call with its own JSON shape.
function mockNetwork(
	providerReply: unknown,
	providerStatus = 200,
	hubExtra: Record<string, unknown> = {},
) {
	const sent: Sent[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = String(
			input instanceof Request
				? input.url
				: input instanceof URL
					? input
					: input,
		);
		const raw = init?.body;
		sent.push({
			url,
			headers: new Headers(init?.headers),
			body: typeof raw === 'string' && raw ? JSON.parse(raw) : {},
		});
		// `unknown` because each route answers its own JSON shape.
		let body: unknown = {};
		let status = 200;
		if (url.endsWith('/managed-pricing/credentials')) {
			body = { api_key: 'hub-minted-key', expires_in: 300, ...hubExtra };
		} else if (url.endsWith('/managed-pricing/job-kinds')) {
			body = { kinds: [] };
		} else if (url.startsWith(PROVIDER)) {
			body = providerReply;
			status = providerStatus;
		}
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
	return {
		outcomes: () =>
			sent.filter((s) => s.url.endsWith('/managed-pricing/usage/outcome')),
		toHub: () =>
			sent.filter((s) => s.url.endsWith('/managed-pricing/credentials')),
		toProvider: () =>
			sent
				.filter((s) => s.url.startsWith(PROVIDER))
				.map((s) => ({ ...s, parsed: new URL(s.url) })),
	};
}

async function createClient() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'corsairsocial', 'default');
	const corsair = createCorsair({
		plugins: [corsairsocial()],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		hub: {
			projectApiKey: 'ck_dev_test',
			signingSecret: 'signing-secret',
			apiUrl: HUB_URL,
			// A ck_dev_ key would otherwise start the dev tunnel, whose background retries outlive the test.
			tunnel: false,
		},
	});
	return { corsair, testDb };
}

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	// Hub config starts core's connect loop, which warns about workflows.
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('corsairsocial', () => {
	it("reads a profile from the platform's route with Hub's key, and drops the account's credits", async () => {
		const net = mockNetwork({
			success: true,
			credits_remaining: 41230,
			user: { uniqueId: 'khaby.lame', nickname: 'Khabane lame' },
			stats: { followerCount: 162000000 },
		});
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.corsairsocial.api.creators.profile({
				platform: 'tiktok',
				handle: '@khaby.lame',
			});
			expect(net.toHub()[0]?.url).toBe(
				`${HUB_URL}/managed-pricing/credentials`,
			);
			const [call] = net.toProvider();
			expect(call?.parsed.pathname).toBe('/v1/tiktok/profile');
			expect(call?.parsed.searchParams.get('handle')).toBe('khaby.lame');
			expect(call?.headers.get('x-api-key')).toBe('hub-minted-key');
			expect(result.platform).toBe('tiktok');
			expect(result.profile).toEqual(
				expect.objectContaining({ stats: { followerCount: 162000000 } }),
			);
			expect(result.profile).not.toHaveProperty('credits_remaining');
		} finally {
			testDb.cleanup();
		}
	});

	it.each([
		['instagram', '/v1/instagram/profile'],
		['youtube', '/v1/youtube/channel'],
		['twitter', '/v1/twitter/profile'],
		['threads', '/v1/threads/profile'],
		['bluesky', '/v1/bluesky/profile'],
		['twitch', '/v1/twitch/profile'],
	] as const)('reads a %s profile from %s', async (platform, path) => {
		const net = mockNetwork({ success: true });
		const { corsair, testDb } = await createClient();
		try {
			await corsair.corsairsocial.api.creators.profile({
				platform,
				handle: 'someone',
			});
			expect(net.toProvider()[0]?.parsed.pathname).toBe(path);
		} finally {
			testDb.cleanup();
		}
	});

	it('pages posts with the route’s own cursor and hands it back as a string', async () => {
		const net = mockNetwork({
			aweme_list: [{ aweme_id: '1' }],
			max_cursor: 1712000000000,
			has_more: true,
		});
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.corsairsocial.api.creators.posts({
				platform: 'tiktok',
				handle: 'khaby.lame',
				cursor: '1713000000000',
			});
			const [call] = net.toProvider();
			expect(call?.parsed.pathname).toBe('/v3/tiktok/profile/videos');
			expect(call?.parsed.searchParams.get('max_cursor')).toBe('1713000000000');
			expect(result.cursor).toBe('1712000000000');
		} finally {
			testDb.cleanup();
		}
	});

	it('says there is no next page when the platform says so', async () => {
		mockNetwork({ items: [], next_max_id: 'abc', more_available: false });
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.corsairsocial.api.creators.posts({
				platform: 'instagram',
				handle: 'natgeo',
			});
			expect(result.cursor).toBeNull();
		} finally {
			testDb.cleanup();
		}
	});

	it('searches YouTube for channels, not videos', async () => {
		const net = mockNetwork({
			channels: [{ channelId: 'UC1' }],
			continuationToken: 'next-token',
		});
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.corsairsocial.api.creators.search({
				platform: 'youtube',
				query: 'tech reviews',
			});
			const [call] = net.toProvider();
			expect(call?.parsed.pathname).toBe('/v1/youtube/search');
			expect(call?.parsed.searchParams.get('type')).toBe('channels');
			expect(call?.parsed.searchParams.get('query')).toBe('tech reviews');
			expect(result.cursor).toBe('next-token');
		} finally {
			testDb.cleanup();
		}
	});

	it("finds a creator's emails and linked accounts by platform and handle", async () => {
		const net = mockNetwork({
			emails: [{ email: 'team@example.com', sources: [] }],
			partial: false,
		});
		const { corsair, testDb } = await createClient();
		try {
			const emails = await corsair.corsairsocial.api.creators.findEmails({
				platform: 'youtube',
				handle: 'mkbhd',
			});
			await corsair.corsairsocial.api.creators.findSocialProfiles({
				platform: 'twitter',
				handle: 'mkbhd',
			});
			const [first, second] = net.toProvider();
			expect(first?.parsed.pathname).toBe('/v1/find-creator-emails');
			expect(Object.fromEntries(first?.parsed.searchParams ?? [])).toEqual({
				platform: 'youtube',
				handle: 'mkbhd',
			});
			expect(second?.parsed.pathname).toBe('/v1/find-social-profiles');
			expect(emails.result).toEqual(
				expect.objectContaining({
					emails: [{ email: 'team@example.com', sources: [] }],
				}),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('reads a post by its link, from the route for its platform', async () => {
		const net = mockNetwork({ success: true, tweet: { id: '1' } });
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.corsairsocial.api.posts.get({
				url: 'https://x.com/someone/status/1',
			});
			expect(result.platform).toBe('twitter');
			expect(net.toProvider()[0]?.parsed.pathname).toBe('/v1/twitter/tweet');
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses a link on another site without calling the provider', async () => {
		const net = mockNetwork({});
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.corsairsocial.api.posts.get({
					url: 'https://example.com/post/1',
				}),
			).rejects.toThrow(/TikTok, Instagram, YouTube, X or Threads/);
			expect(net.toProvider()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it("speaks as Corsair Social in errors, without the provider's name or host", async () => {
		mockNetwork(
			{ success: false, message: 'ScrapeCreators: not enough credits' },
			402,
		);
		const { corsair, testDb } = await createClient();
		try {
			const error = (await corsair.corsairsocial.api.creators
				.profile({ platform: 'tiktok', handle: 'x' })
				.catch((e: unknown) => e)) as Error & { url?: string };
			expect(error.message).toMatch(/^Corsair Social HTTP 402/);
			expect(
				JSON.stringify({ message: error.message, url: error.url }),
			).not.toMatch(/scrape/i);
		} finally {
			testDb.cleanup();
		}
	});
});

describe('corsairsocial usage', () => {
	it('reports the provider credits a call used, so a costly lookup is billed for what it used', async () => {
		const net = mockNetwork(
			{ emails: [], credits_charged: 3, credits_remaining: 100 },
			200,
			{ usage_path: 'usage.units' },
		);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.corsairsocial.api.creators.findEmails({
				platform: 'tiktok',
				handle: 'a',
			});
			expect(result.usage).toEqual({ units: 3 });
			expect(result.result).not.toHaveProperty('credits_charged');
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ usage: { units: 3 } }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('counts one unit when the provider does not say', async () => {
		mockNetwork({ success: true });
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.corsairsocial.api.creators.profile({
				platform: 'twitch',
				handle: 'a',
			});
			expect(result.usage).toEqual({ units: 1 });
		} finally {
			testDb.cleanup();
		}
	});
});

describe('platformOfUrl', () => {
	it('knows each platform by its hosts', () => {
		expect(platformOfUrl('https://www.tiktok.com/@a/video/1')).toBe('tiktok');
		expect(platformOfUrl('https://vm.tiktok.com/abc')).toBe('tiktok');
		expect(platformOfUrl('https://youtu.be/abc')).toBe('youtube');
		expect(platformOfUrl('https://twitter.com/a/status/1')).toBe('twitter');
		expect(platformOfUrl('https://www.threads.net/@a/post/1')).toBe('threads');
		expect(platformOfUrl('https://eviltiktok.com/a')).toBeNull();
	});
});
