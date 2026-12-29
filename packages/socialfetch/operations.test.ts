import {
	socialfetchEndpointMeta,
	socialfetchEndpointSchemas,
	socialfetchEndpointsNested,
} from './endpoints/generated/catalog';
import {
	definition,
	operation,
	socialfetchOperationIds,
} from './endpoints/manifest';
import { inputSchema, outputSchema } from './endpoints/openapi-schema';
import {
	SocialfetchEndpointInputSchemas,
	SocialfetchEndpointOutputSchemas,
} from './endpoints/types';
import type { SocialfetchContext } from './index';
import type { Call } from './test-support';
import { examples, mockFetch } from './test-support';

const ctx = { key: 'sfk_test', db: {} } as SocialfetchContext;
// `unknown`: the table calls every operation, each with its own input and answer, through
// one signature. The assertions compare against the documented JSON.
type Run = (ctx: SocialfetchContext, input: unknown) => Promise<unknown>;
const run = (id: string, input: unknown) => {
	const [group = '', name = ''] = id.split('.');
	const tree = socialfetchEndpointsNested as unknown as Record<
		string,
		Record<string, Run>
	>;
	const call = tree[group]?.[name];
	if (!call) throw new Error(`No operation ${id}`);
	return call(ctx, input);
};
const meta = socialfetchEndpointMeta as Record<string, { riskLevel: string }>;

let http: ReturnType<typeof mockFetch>;
beforeEach(() => {
	http = mockFetch();
});
afterEach(() => jest.restoreAllMocks());

/** Query values as sent, lists split so `a,b` and a repeated name compare equal. */
function sent(url: string, lists: Set<string>) {
	const { origin, pathname, searchParams } = new URL(url);
	const query: Record<string, string[]> = {};
	for (const [name, value] of searchParams)
		(query[name] ??= []).push(
			...(lists.has(name) ? value.split(/[,|]/) : [value]),
		);
	return { origin, path: decodeURIComponent(pathname), query };
}
const header = (call: Call | undefined, name: string) =>
	new Headers(call?.init.headers).get(name);

describe('catalog', () => {
	it('has an endpoint, schemas and a risk level for every operation', () => {
		const nested = Object.entries(socialfetchEndpointsNested).flatMap(
			([group, entries]) =>
				Object.keys(entries).map((name) => `${group}.${name}`),
		);
		const ids = [...socialfetchOperationIds].sort();
		expect(nested.sort()).toEqual(ids);
		expect(Object.keys(socialfetchEndpointSchemas).sort()).toEqual(ids);
		expect(Object.keys(meta).sort()).toEqual(ids);
		expect(examples.map(({ id }) => id).sort()).toEqual(ids);
		expect(ids.length).toBeGreaterThan(1200);
	});

	it('maps each path segment and each input field once', () => {
		for (const id of socialfetchOperationIds) {
			const { path, fields, input } = operation(id);
			const segments = [...path.matchAll(/{(\w+)}/g)].map(([, name]) => name);
			expect(
				fields.filter(([, at]) => at === 'path').map(([, , wire]) => wire),
			).toEqual(expect.arrayContaining(segments));
			const names = fields.map(([field]) => field).sort();
			expect(new Set(names).size).toBe(names.length);
			expect(Object.keys(input.properties ?? {}).sort()).toEqual(names);
		}
	});

	it('marks what spends on a schedule, deletes or reaches people as destructive', () => {
		for (const id of [
			'jobs.create',
			'monitors.create',
			'monitors.update',
			'monitors.delete',
			'savedQueries.create',
			'savedQueries.run',
			'savedQueries.delete',
			'savedQueries.updateRecipients',
			'webhookEndpoints.create',
			'webhookEndpoints.rotateSecret',
		])
			expect(meta[id]?.riskLevel).toBe('destructive');
		expect(meta['savedQueries.addMatchNote']?.riskLevel).toBe('write');
		for (const id of socialfetchOperationIds)
			if (operation(id).method === 'GET')
				expect(meta[id]?.riskLevel).toBe('read');
	});

	it('offers every schema by name', () => {
		expect(Object.keys(SocialfetchEndpointInputSchemas)).toEqual(
			socialfetchOperationIds,
		);
		expect(
			SocialfetchEndpointInputSchemas['tiktok.getProfile'].safeParse({
				handle: 'nasa',
			}).success,
		).toBe(true);
		expect(
			SocialfetchEndpointOutputSchemas['tiktok.getProfile'].safeParse({})
				.success,
		).toBe(false);
	});

	it('refuses unknown operations and schemas', () => {
		expect(() => operation('constructor')).toThrow('Unknown');
		expect(() => definition('nope')).toThrow('Unknown');
	});
});

describe("Social Fetch's documented examples", () => {
	it.each(examples.filter(({ request }) => request))(
		'$id sends the documented request and returns the documented answers whole',
		async ({ id, args, request, responses }) => {
			const answers = responses.length
				? responses
				: [{ data: {}, meta: { requestId: 'req_1', creditsCharged: 0 } }];
			for (const answer of answers) {
				http.reply(200, answer);
				expect(outputSchema(id).safeParse(answer).error).toBeUndefined();
				expect(await run(id, args)).toEqual(answer);
			}
			const [call] = http.calls;
			const lists = new Set(
				operation(id)
					.fields.filter(([, , , list]) => list)
					.map(([, , wire]) => wire),
			);
			expect(sent(call?.url ?? '', lists)).toEqual(
				sent(request?.url ?? '', lists),
			);
			expect(call?.init.method).toBe(request?.method);
			expect(header(call, 'x-api-key')).toBe('sfk_test');
			expect(header(call, 'authorization')).toBeNull();
			if (request?.body) {
				expect(JSON.parse(String(call?.init.body))).toEqual(request.body);
				expect(header(call, 'content-type')).toContain('application/json');
			}
		},
	);

	// Social Fetch documents these with no curl, or with one its own rules refuse
	// (`"schedule": null`), so their arguments are ours.
	it.each(examples.filter(({ request }) => !request))(
		'$id sends its fields where the route takes them',
		async ({ id, args, responses }) => {
			const { method, path, fields } = operation(id);
			const answer = responses[0] ?? { data: {}, meta: { requestId: 'req_1' } };
			http.reply(200, answer);
			expect(await run(id, args)).toEqual(answer);
			const [call] = http.calls;
			const { id: named, ...rest } = args;
			const url = new URL(call?.url ?? '');
			expect(url.pathname).toBe(path.replace('{id}', String(named)));
			expect(call?.init.method).toBe(method);
			if (method === 'GET') {
				expect([...url.searchParams]).toEqual(
					Object.entries(rest).flatMap(([name, value]) =>
						[value].flat().map((one) => [name, String(one)]),
					),
				);
				return;
			}
			const body = JSON.parse(String(call?.init.body ?? '{}'));
			// The test below covers how this name is translated.
			const { operationId: _ours, ...kept } = rest;
			const { operationId: _theirs, ...got } = body;
			expect(got).toEqual(kept);
			expect(fields.length).toBeGreaterThan(0);
		},
	);
});

describe('requests', () => {
	const ok = { data: {}, meta: { requestId: 'req_1', creditsCharged: 1 } };

	it('sends each kind of list the way its route documents it', async () => {
		http.reply(200, ok);
		await run('wikipedia.getPages', { titles: ['Paris, Texas', 'Rome'] });
		http.reply(200, ok);
		await run('steam.getAppsBatch', { ids: [570, 730] });
		http.reply(200, ok);
		await run('twitter.getTweetsBatch', { url: ['20', '21'] });
		const queries = http.calls.map(({ url }) =>
			decodeURIComponent(new URL(url).search),
		);
		expect(queries[0]).toBe('?titles=Paris, Texas|Rome');
		expect(queries[1]).toBe('?ids=570,730');
		expect(queries[2]).toBe('?url=20&url=21');
	});

	it('encodes path values and refuses ones that change the route', async () => {
		http.reply(200, ok);
		await run('wikipedia.getPage', { title: 'AC/DC?x=1' });
		expect(http.calls[0]?.url).toBe(
			'https://api.socialfetch.dev/v1/wikipedia/pages/AC%2FDC%3Fx%3D1',
		);
		await expect(run('wikipedia.getPage', { title: '..' })).rejects.toThrow(
			'Invalid Social Fetch path value: title',
		);
		// `$&` is a pattern to String.replace, not to us.
		http.reply(200, ok);
		await run('wikipedia.getPage', { title: '$&' });
		expect(http.calls[1]?.url).toContain('/pages/%24%26');
	});

	it('sends the idempotency key as a header', async () => {
		http.reply(200, ok);
		await run('query.search', {
			idempotencyKey: 'search-1',
			query: 'nasa',
			maxCredits: 5,
		});
		expect(header(http.calls[0], 'idempotency-key')).toBe('search-1');
		expect(JSON.parse(String(http.calls[0]?.init.body))).toEqual({
			query: 'nasa',
			maxCredits: 5,
		});
	});

	it("takes this plugin's operation names in jobs and monitors", async () => {
		http.reply(202, ok);
		await run('jobs.create', {
			endpoint: 'tiktok.getProfile',
			items: [{ handle: 'nasa' }],
			dryRun: true,
		});
		http.reply(201, ok);
		await run('monitors.create', {
			operationId: 'twitter.getProfileTweets',
			params: { handle: 'nasa' },
			schedule: { type: 'interval', minutes: 60 },
		});
		http.reply(202, ok);
		await run('jobs.create', {
			endpoint: 'tiktok.profile.get',
			items: [{ handle: 'nasa' }],
		});
		const bodies = http.calls.map(({ init }) => JSON.parse(String(init.body)));
		expect(bodies[0].endpoint).toBe('tiktok.profile.get');
		expect(bodies[1].operationId).toBe('twitter.profile.tweets.list');
		expect(bodies[2].endpoint).toBe('tiktok.profile.get');
	});

	it('names the wrong field and what the operation takes, never the value', async () => {
		const failed = run('tiktok.getProfile', { user: 'private-person' });
		await expect(failed).rejects.toThrow(/handle.*It takes: handle/s);
		await expect(failed).rejects.not.toThrow('private-person');
		expect(http.calls).toHaveLength(0);
	});

	it('takes the forms the API takes: links, slugs, other cases, one string for a list', async () => {
		const book = 'https://www.goodreads.com/book/show/2767052-the-hunger-games';
		http.reply(200, ok);
		await run('goodreads.getBook', { bookId: book });
		http.reply(200, ok);
		await run('googleTrends.listTrending', { geo: 'us' });
		http.reply(200, ok);
		await run('economy.getConsumerSpend', { country: ['UK', 'EL'] });
		http.reply(200, ok);
		await run('steam.getAppsBatch', { ids: '570,730' });
		expect(
			http.calls.map(({ url }) =>
				decodeURIComponent(url.replace('https://api.socialfetch.dev', '')),
			),
		).toEqual([
			`/v1/goodreads/books/${book}`,
			'/v1/google-trends/trending?geo=us',
			'/v1/economy/consumer-spend?country=UK,EL',
			'/v1/steam/apps?ids=570,730',
		]);
	});

	it('describes plain values, not URL encoding or HTTP routes', () => {
		for (const id of socialfetchOperationIds) {
			const text =
				JSON.stringify(operation(id).input) + JSON.stringify(meta[id]);
			expect(text).not.toMatch(/percent-encod|URL-encode|%2B|%23/i);
			expect(text).not.toMatch(/(?:GET|POST|PATCH|DELETE) \/v[12]\//);
		}
	});

	it('takes ids as numbers', () => {
		expect(
			inputSchema('hackerNews.getStory').safeParse({ id: 8863 }).success,
		).toBe(true);
	});
});

describe('answers', () => {
	it('keeps fields and values Social Fetch adds later', async () => {
		const answer = {
			data: { lookupStatus: 'brand_new', profile: null, added: { a: 1 } },
			meta: { requestId: 'r', creditsCharged: 1, added: true },
		};
		http.reply(200, answer);
		expect(await run('tiktok.getProfile', { handle: 'nasa' })).toEqual(answer);
	});

	it('returns a paid answer as sent when its shape moved, with a warning', async () => {
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		const answer = {
			data: { lookupStatus: 5 },
			meta: { creditsCharged: 1 },
		};
		http.reply(200, answer);
		expect(await run('tiktok.getProfile', { handle: 'nasa' })).toEqual(answer);
		expect(warn).toHaveBeenCalledWith(
			expect.stringContaining('data.lookupStatus'),
		);
	});

	it('keeps paid data of another kind', async () => {
		jest.spyOn(console, 'warn').mockImplementation(() => {});
		const answer = { data: [{ handle: 'nasa' }], meta: { creditsCharged: 1 } };
		http.reply(200, answer);
		expect(await run('tiktok.getProfile', { handle: 'nasa' })).toEqual(answer);
	});

	it.each([{}, { data: null }, []])(
		'refuses an answer without data: %j',
		async (answer) => {
			http.reply(200, answer);
			await expect(
				run('tiktok.getProfile', { handle: 'nasa' }),
			).rejects.toThrow('without its data');
		},
	);
});
