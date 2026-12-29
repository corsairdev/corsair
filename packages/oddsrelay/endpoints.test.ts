import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import type { Raw } from './client';
import { endpointMeta } from './endpoints';
import { errorHandlers } from './error-handlers';
import { oddsrelay, oddsrelayEndpointSchemas } from './index';
import type { Reply } from './mock';
import { answer, api, caught, failure, KEY, paid, quote, sent } from './mock';

type Id = keyof typeof oddsrelayEndpointSchemas;
type Example = { path: string; args: object };
// Jest reads the YAML. TypeScript has no types for it.
const docs = require('./plugin-docs.yaml') as {
	examples: { read: Example };
	apiExamples: Record<string, { args: object }>;
};
// The answers in OddsRelay's own OpenAPI file. They differ per route.
const examples: Record<string, object> = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const published = (name: string) => {
	const found = examples[name];
	if (!found) throw new Error(`No published answer called ${name}`);
	return found;
};
const EVENT = 'or_evt_da71d5873e85';
const ORIGIN = 'https://api.oddsrelay.io';
const TOKENS = { cost: 6, remaining: 39_994 };

describe('the free operations', () => {
	const cases = [
		{
			id: 'sports.list',
			run: () => api.sports.list({ region: 'us', cursor: 'abc' }),
			sends: '/v2/sports?region=us&cursor=abc',
			from: '/v2/sports page',
		},
		{
			id: 'events.list',
			run: () =>
				api.events.list({
					sport: 'soccer_taça_de_portugal',
					eventIds: [EVENT, 'or_evt_2'],
					commenceTimeFrom: '2026-12-29T18:00:00+01:00',
				}),
			sends: `/v2/events?sport=soccer_ta%C3%A7a_de_portugal&eventIds=${EVENT}%2Cor_evt_2&commenceTimeFrom=2026-12-29T18%3A00%3A00%2B01%3A00`,
			from: '/v2/events page',
		},
		{
			id: 'bookmakers.list',
			run: () => api.bookmakers.list({}),
			sends: '/v2/bookmakers',
			from: '/v2/bookmakers catalogue',
		},
		{
			id: 'regions.list',
			run: () => api.regions.list({}),
			sends: '/v2/regions',
			from: '/v2/regions regions',
		},
		{
			id: 'usage.get',
			run: () => api.usage.get({}),
			sends: '/v2/usage',
			from: '/v2/usage usage',
		},
		{
			id: 'health.get',
			run: () => api.health.get({}),
			sends: '/v2/health',
			from: '/v2/health health',
		},
		{
			id: 'historical.listFiles',
			run: () =>
				api.historical.listFiles({
					tier: 'closing',
					sports: ['soccer', 'tennis'],
					from: '2026-12-25',
				}),
			sends:
				'/v2/historical/files?tier=closing&sports=soccer%2Ctennis&from=2026-12-25',
			from: '/v2/historical/files list',
		},
	] satisfies { id: Id; run: () => Reply; sends: string; from: string }[];
	it.each(cases)('$id sends $sends', async ({ run, sends, from }) => {
		answer(Response.json(published(from)));
		expect(await run()).toEqual(published(from));
		const [request] = sent;
		expect(sent).toHaveLength(1);
		expect(`${request!.method} ${request!.url}`).toBe(`GET ${ORIGIN}${sends}`);
		expect(request!.headers.get('Authorization')).toBe(`Bearer ${KEY}`);
		expect(request!.redirect).toBe('error');
	});

	it('events.listStates and events.listChanges keep the position', async () => {
		const row = {
			id: EVENT,
			state: 'merged',
			reason: null,
			state_since: '2026-12-28T10:00:00Z',
			merged_into: 'or_evt_2',
			sport_key: 'tennis',
			seq: 7,
			regions: ['uk'],
		};
		const states = {
			meta: { since: '6a1b2c3d.7', next_cursor: null, unknown_ids: [] },
			data: [row],
		};
		const changes = {
			meta: { next_since: '6a1b2c3d.9', more: false },
			data: [{ seq: 8, at: '2026-12-28T10:00:00Z', change: 'new', event: row }],
		};
		answer(Response.json(states), Response.json(changes));
		expect(
			await api.events.listStates({
				states: ['started', 'merged'],
				leagues: [' Premier League '],
				limit: 5,
			}),
		).toEqual(states);
		expect(await api.events.listChanges({ since: '6a1b2c3d.7' })).toEqual(
			changes,
		);
		expect(sent.map((request) => request.url)).toEqual([
			`${ORIGIN}/v2/events/state?leagues=Premier+League&states=started%2Cmerged&limit=5`,
			`${ORIGIN}/v2/events/changes?since=6a1b2c3d.7`,
		]);
	});

	it('status.get needs no key, so it sends none', async () => {
		answer(Response.json(published('/v2/status status')));
		expect(await api.status.get({ region: 'uk' })).toEqual(
			published('/v2/status status'),
		);
		expect(sent[0]!.headers.has('Authorization')).toBe(false);
	});
});

describe('the operations that spend tokens', () => {
	const cases = [
		{
			id: 'odds.getBoard',
			run: (more: object) =>
				api.odds.getBoard({
					type: 'standard',
					sports: ['soccer'],
					markets: ['h2h'],
					bookmakers: ['bet365', 'sky_bet'],
					...more,
				}),
			path: '/v2/odds/standard?sports=soccer&markets=h2h&bookmakers=bet365%2Csky_bet',
			from: '/v2/odds/{type} standard_filtered',
		},
		{
			id: 'odds.getBoard',
			run: (more: object) =>
				api.odds.getBoard({
					type: 'each-way',
					sports: ['horse_racing'],
					...more,
				}),
			path: '/v2/odds/each-way?sports=horse_racing',
			from: '/v2/odds/{type} each_way',
		},
		{
			id: 'odds.getBoard',
			run: (more: object) =>
				api.odds.getBoard({
					type: 'dutching',
					sports: ['tennis'],
					markets: ['h2h'],
					inPlay: 'only',
					...more,
				}),
			path: '/v2/odds/dutching?sports=tennis&markets=h2h&inPlay=only',
			from: '/v2/odds/{type} dutching_filtered',
		},
		{
			id: 'odds.getRaw',
			run: (more: object) =>
				api.odds.getRaw({
					sports: ['soccer'],
					markets: ['h2h'],
					region: ['us', 'global'],
					includeLinks: true,
					includeLiquidity: false,
					...more,
				}),
			path: '/v2/odds/raw?sports=soccer&markets=h2h&region=us%2Cglobal&includeLinks=true&includeLiquidity=false&limit=25',
			from: '/v2/odds/raw page',
		},
		{
			id: 'odds.getRaw',
			run: (more: object) =>
				api.odds.getRaw({ eventIds: [EVENT], markets: ['h2h'], ...more }),
			// An event asked for by its ID comes in play as well.
			path: `/v2/odds/raw?eventIds=${EVENT}&markets=h2h&limit=25&inPlay=include`,
			from: '/v2/odds/raw exchange_with_link',
		},
		{
			id: 'odds.getEvent',
			run: (more: object) => api.odds.getEvent({ id: EVENT, ...more }),
			path: `/v2/odds/event/${EVENT}?inPlay=include`,
			from: '/v2/odds/event/{id} event',
		},
		{
			id: 'historical.getOdds',
			run: (more: object) =>
				api.historical.getOdds({
					date: '2026-12-26T12:00:00Z',
					sports: ['soccer'],
					markets: ['h2h'],
					bookmakersOnly: true,
					...more,
				}),
			path: '/v2/historical/odds/raw?date=2026-12-26T12%3A00%3A00Z&sports=soccer&markets=h2h&bookmakersOnly=true',
			from: '/v2/historical/odds/raw page',
		},
		{
			id: 'historical.getEventOdds',
			run: (more: object) =>
				api.historical.getEventOdds({
					id: EVENT,
					from: '2026-12-26T00:00:00Z',
					markets: ['h2h'],
					...more,
				}),
			path: `/v2/historical/events/${EVENT}/odds?from=2026-12-26T00%3A00%3A00Z&markets=h2h`,
			from: '/v2/historical/events/{id}/odds rows',
		},
		{
			id: 'historical.getClosing',
			run: (more: object) =>
				api.historical.getClosing({
					date: '2026-12-26',
					sports: ['soccer'],
					markets: ['h2h'],
					limit: 10,
					...more,
				}),
			path: '/v2/historical/closing?date=2026-12-26&sports=soccer&markets=h2h&limit=10',
			from: '/v2/historical/closing page',
		},
	] satisfies {
		id: Id;
		run: (more: object) => Reply;
		path: string;
		from: string;
	}[];

	const wrapped = (from: string) => {
		const body = published(from);
		// Some published answers show one event of a page.
		return 'data' in body || from.includes('/event/')
			? body
			: { meta: {}, data: [body] };
	};
	it.each(cases)(
		'$id asks for the price, then reads $path',
		async ({ run, path, from }) => {
			const body = wrapped(from);
			answer(quote(500), paid(body));
			expect(await run({})).toEqual({ ...body, tokens: TOKENS });
			expect(sent.map((request) => request.url)).toEqual([
				`${ORIGIN}${path}&quote=true`,
				ORIGIN + path,
			]);
			for (const request of sent) {
				expect(request.headers.get('Authorization')).toBe(`Bearer ${KEY}`);
				expect(request.url).not.toContain('maxTokens');
			}
		},
	);
	it.each(cases)('$id stops above maxTokens', async ({ run }) => {
		answer(quote(501));
		const error = await caught(run({}));
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			status: 400,
			body: { code: 'over_max_tokens', cost: 501 },
		});
		const { message } = (error as ApiError).body;
		expect(message).toContain('costs 501 tokens and maxTokens is 500');
		expect(message).toContain('nothing was read or spent');
		// Hub shows the first 200 characters.
		expect(message.length).toBeLessThan(200);
		expect(sent).toHaveLength(1);
	});
	it.each(cases)('$id gives the price only', async ({ run }) => {
		answer(quote(25_800));
		expect(await run({ quote: true })).toEqual({
			cost: 25_800,
			remaining: 40_000,
			rate_card: '2026-09',
		});
		expect(sent).toHaveLength(1);
		expect(sent[0]!.url).toContain('quote=true');
	});

	const raw = (more: object = {}) =>
		api.odds.getRaw({ sports: ['soccer'], markets: ['h2h'], ...more });
	it('goes as far as it is allowed to', async () => {
		answer(quote(0));
		expect(await caught(raw({ maxTokens: -1 }))).toMatchObject({ status: 400 });
		expect(sent).toHaveLength(0);
		await expect(raw({ quote: true })).resolves.toMatchObject({ cost: 0 });
		answer(quote(1), quote(1200), paid({ meta: {}, data: [] }, 0));
		expect(await caught(raw({ maxTokens: 0 }))).toMatchObject({
			body: { cost: 1 },
		});
		await raw({ maxTokens: 1200 });
		expect(sent).toHaveLength(4);
	});
	it('reads nothing when there is no price', async () => {
		answer(Response.json({ meta: {}, data: [] }));
		const error = await caught(raw());
		expect(error.message).toContain('gave no price');
		expect(sent).toHaveLength(1);
	});
	it.each([
		['no answer', () => new Error('closed'), 504],
		['a fault', () => new Response('', { status: 503 }), 503],
		['half an answer', () => new Response('{"meta":'), 502],
		['another shape', () => paid({ meta: {}, data: [{}] }, 24), 502],
		[
			'another shape without its cost',
			() => Response.json({ meta: {}, data: [{}] }),
			502,
		],
	])('says that tokens may be gone after %s', async (_, next, status) => {
		answer(quote(24), next());
		const error = await caught(raw());
		expect(error).toMatchObject({ status });
		const { message } = (error as ApiError).body;
		expect(message).toContain('may have cost 24 tokens');
		expect(message).toContain('usage.get before you send it again');
		expect(message.length).toBeLessThan(200);
		// Nothing goes out again by itself.
		expect(sent).toHaveLength(2);
	});
	it('keeps the wait that OddsRelay asks for', async () => {
		answer(
			quote(24),
			new Response('', { status: 503, headers: { 'Retry-After': '30' } }),
		);
		expect(await caught(raw())).toMatchObject({
			status: 503,
			retryAfter: 30_000,
		});
	});
	it('does not say so when it cannot have cost anything', async () => {
		answer(
			quote(24),
			failure(400, 'bad_request', 'No.'),
			new Response('', { status: 503 }),
			quote(0),
			new Response('', { status: 503 }),
		);
		for (let i = 0; i < 3; i++)
			expect((await caught(raw())).message).not.toContain('may have cost');
	});
	it('says what an empty answer can mean', async () => {
		answer(quote(0), paid({ meta: {}, data: [] }, 0, 'unlimited'));
		expect(await raw({ markets: ['totals'] })).toEqual({
			meta: {},
			data: [],
			tokens: { cost: 0, remaining: 'unlimited' },
			note: expect.stringContaining('over_under in odds.getRaw'),
		});
	});
	it.each([
		[
			'getOdds',
			() =>
				api.historical.getOdds({
					date: '2026-12-26T12:00:00Z',
					sports: ['soccer_english_premier_league'],
					markets: ['h2h'],
				}),
		],
		[
			'getClosing',
			() =>
				api.historical.getClosing({
					date: '2026-12-26',
					sports: ['soccer_english_premier_league'],
					markets: ['h2h'],
				}),
		],
	])(
		'historical.%s says that past prices can be under another name',
		async (_, call) => {
			answer(quote(0), paid({ meta: {}, data: [] }, 0, 'unlimited'));
			expect(await call()).toMatchObject({
				note: expect.stringContaining('events.listStates'),
			});
		},
	);
	it('does not call an empty answer free when it may not have been', async () => {
		answer(quote(24), Response.json({ meta: {}, data: [] }));
		const got = await raw();
		expect(got).toMatchObject({ tokens: { cost: 24 } });
		expect(got).toHaveProperty(
			'note',
			expect.not.stringContaining('nothing was spent'),
		);
	});
	it('lets fields through that OddsRelay adds later', async () => {
		const body = {
			meta: { region: 'uk', new_in_meta: 1 },
			data: [{ id: EVENT, new_on_event: { a: [1] }, bookmakers: [] }],
		};
		answer(quote(6), paid(body));
		expect(await raw()).toEqual({ ...body, tokens: TOKENS });
	});
});

describe('historical.downloadFile', () => {
	const file = {
		name: 'closing/tennis/2026-12-26.csv.gz',
		tier: 'closing',
		sport: 'tennis',
		day: '2026-12-26',
		size: 900_000,
		cost: 10,
	};
	const files = (more: object = {}) =>
		Response.json({ meta: { count: 1 }, data: [{ ...file, ...more }] });
	const download = (more: object = {}) =>
		api.historical.downloadFile({
			tier: 'closing',
			sport: 'tennis',
			day: '2026-12-26',
			region: 'uk',
			...more,
		});
	it('gives all bytes of a file, also of one over 700 KB', async () => {
		const bytes = Buffer.alloc(900_000, 7);
		answer(
			files(),
			new Response(bytes, { headers: { 'Content-Type': 'application/gzip' } }),
		);
		const got = await download();
		expect(got).toMatchObject({
			byteLength: 900_000,
			contentType: 'application/gzip',
			filename: 'closing-tennis-2026-12-26.csv.gz',
			tokens: { cost: 10 },
		});
		expect(Buffer.from(got.contentBase64 ?? '', 'base64')).toEqual(bytes);
		expect(sent.map((request) => request.url)).toEqual([
			`${ORIGIN}/v2/historical/files?tier=closing&sports=tennis&from=2026-12-26&to=2026-12-26&region=uk`,
			`${ORIGIN}/v2/historical/files/closing/tennis/2026-12-26.csv.gz?region=uk`,
		]);
	});
	it('does not call a file missing when the list cannot be read', async () => {
		answer(Response.json({ meta: { count: 1 }, data: null }));
		expect(await caught(download())).toMatchObject({
			status: 502,
			message: expect.stringContaining('could not be read'),
		});
	});
	it('stops at 25 MB when the list was wrong about the size', async () => {
		answer(files(), new Response(Buffer.alloc(25_000_001)));
		const error = await caught(download());
		expect(error).toMatchObject({ status: 413, body: { cost: 10 } });
		expect(error.message).toMatch(/over 25 MB.*It may have cost 10 tokens/);
	});
	it('says that a download that broke off is paid for', async () => {
		const broken = new ReadableStream({
			start: (controller) => controller.error(new Error('reset')),
		});
		answer(files(), new Response(broken));
		const error = await caught(download());
		expect(error).toMatchObject({ status: 502, body: { cost: 10 } });
		expect(error.message).toContain('broke off. It may have cost 10 tokens');
		expect(sent).toHaveLength(2);
	});
	it.each([
		['is too large', { size: 25_000_001 }, {}, 413, '26 MB and 25 MB is'],
		['costs too much', { cost: 501 }, {}, 400, 'costs 501 tokens'],
		['costs more than allowed', {}, { maxTokens: 9 }, 400, 'maxTokens is 9'],
		['is of another day', { day: '2026-12-25' }, {}, 404, 'no such file'],
	])('buys nothing when it %s', async (_, more, args, status, words) => {
		answer(files(more));
		const error = await caught(download(args));
		expect(error).toMatchObject({ status });
		expect(error.message).toContain(words);
		expect(sent).toHaveLength(1);
	});
});

describe('refuses before anything is sent', () => {
	// These are wrong on purpose, so the types have to let them through.
	const board = (more: object) => () =>
		api.odds.getBoard({
			type: 'standard',
			sports: ['soccer'],
			...more,
		} as never);
	const raw = (more: object) => () =>
		api.odds.getRaw({ markets: ['h2h'], ...more } as never);
	it.each<[string, () => Reply, string]>([
		[
			'the standard board without markets',
			board({}),
			'charge for every market',
		],
		['dutching without markets', board({ type: 'dutching' }), 'markets'],
		['a board without a sport', board({ sports: [] }), 'sports'],
		['a board that is not one', board({ type: 'raw' }), 'type'],
		[
			'raw odds without markets',
			() => api.odds.getRaw({ sports: ['soccer'] } as never),
			'markets',
		],
		['raw odds of everything', raw({}), 'name sports, or eventIds'],
		[
			'uk beside another region',
			raw({ sports: ['soccer'], region: ['uk', 'us'] }),
			'uk is asked in a call of its own',
		],
		[
			'a list inside one key',
			raw({ sports: ['soccer,tennis'] }),
			'one key without spaces or commas',
		],
		[
			'a region in capitals',
			raw({ sports: ['soccer'], region: 'US' }),
			'region',
		],
		[
			'a time without its zone',
			raw({ sports: ['soccer'], commenceTimeTo: '2026-12-29T18:00' }),
			'with its time zone',
		],
		[
			'a day in place of a time',
			raw({ sports: ['soccer'], commenceTimeTo: '2026-12-29' }),
			'commenceTimeTo',
		],
		[
			'51 events',
			raw({ eventIds: Array.from({ length: 51 }, () => EVENT) }),
			'eventIds',
		],
		[
			'an ID that leaves its place in the address',
			() => api.odds.getEvent({ id: '../usage' }),
			'an event ID',
		],
		[
			'an ID with an encoded slash',
			() => api.odds.getEvent({ id: 'a%2Fb' }),
			'an event ID',
		],
		[
			'a file outside its folder',
			() =>
				api.historical.downloadFile({
					tier: 'closing',
					sport: '../x',
					day: '2026-12-26',
				}),
			'a sport key',
		],
		[
			'no exchanges, but an exchange',
			() =>
				api.historical.getClosing({
					date: '2026-12-26',
					sports: ['soccer'],
					markets: ['h2h'],
					bookmakersOnly: true,
					exchanges: ['smarkets'],
				}),
			'leaves no exchange',
		],
		[
			'a cursor beside IDs',
			() => api.events.listStates({ eventIds: [EVENT], cursor: 'a' }),
			'always bring one page',
		],
		[
			'a position that is not one',
			() => api.events.listChanges({ since: 'yesterday' }),
			'a position such as',
		],
		[
			'a field that does not exist',
			raw({ sports: ['soccer'], apiKey: 'x', 'ana@example.org': 1 }),
			'there is no field apiKey, [name]',
		],
	])('%s', async (_, run, words) => {
		const error = await caught(run());
		expect(error).toMatchObject({ status: 400 });
		expect(error.message).toContain(words);
		expect(error.message).toContain('nothing was sent');
		expect(error.message).not.toContain('ana@');
		expect(sent).toHaveLength(0);
	});
});

describe('says what went wrong', () => {
	const usage = () => api.usage.get({});
	const message = (error: Error) => (error as ApiError).body.message as string;
	it('names the values that OddsRelay takes, whole ones only', async () => {
		const valid = Array.from({ length: 60 }, (_, i) => `bookmaker_${i}`);
		answer(
			failure(400, 'unknown_bookmaker', "Unknown bookmaker 'nobody'.", {
				valid,
			}),
		);
		const error = await caught(usage());
		expect(error).toMatchObject({
			status: 400,
			body: { code: 'unknown_bookmaker', valid },
		});
		expect(message(error)).toMatch(
			/^Unknown bookmaker 'nobody'\. Use one of: bookmaker_0, .*bookmaker_\d+ \.\.\.$/,
		);
		expect(message(error).length).toBeLessThan(200);
	});
	it('has the balance when the tokens are used up', async () => {
		const more = {
			cost: 900,
			remaining: 12,
			resets_at: '2027-01-01T00:00:00Z',
		};
		answer(
			failure(
				402,
				'insufficient_tokens',
				'This costs 900 tokens and 12 are left.',
				{ ...more, plan: 'free' },
			),
		);
		expect(await caught(usage())).toMatchObject({
			status: 402,
			body: { ...more, message: 'This costs 900 tokens and 12 are left.' },
		});
	});
	it.each([
		[401, 'invalid_api_key', 'did not accept the API key'],
		[403, 'origin_not_allowed', 'or_live_'],
		[404, 'unknown_event', 'no prices for this event now'],
		[410, 'since_expired', 'events.listStates'],
	])('%i %s in our own words', async (status, code, words) => {
		answer(failure(status, code, 'other words'));
		const error = await caught(usage());
		expect(error).toMatchObject({ status, body: { code } });
		expect(message(error)).toContain(words);
	});
	it('never repeats the key', async () => {
		answer(failure(400, 'bad_request', `The key ${KEY} is odd.`));
		const error = await caught(usage());
		expect(message(error)).toBe('The key [key] is odd.');
		expect(JSON.stringify(error)).not.toContain(KEY);
	});
	it('also when something in between answers', async () => {
		answer(
			new Response('<html>', { status: 502 }),
			new Response('', { status: 403 }),
			new Response('not json'),
			new Error(`socket closed ${KEY}`),
			Response.json({ plan: 'free' }),
		);
		const words = [
			'had a fault (502)',
			'may not read that',
			'could not be read',
			'did not answer',
			'has a shape',
		];
		for (const part of words) {
			const error = await caught(usage());
			expect(error).toBeInstanceOf(ApiError);
			expect(error.message).toContain(part);
			expect(error.message).not.toContain(KEY);
		}
	});
});

describe('too many requests', () => {
	const limited = (wait: string) =>
		failure(
			429,
			'too_many_requests',
			'Slow down.',
			{},
			{ 'Retry-After': wait },
		);
	it('waits as told and sends it again', async () => {
		answer(limited('0'), Response.json(published('/v2/usage usage')));
		await api.usage.get({});
		expect(sent).toHaveLength(2);
	});
	it('does not wait for more than a minute', async () => {
		answer(limited('61'));
		expect(await caught(api.usage.get({}))).toMatchObject({ status: 429 });
		expect(sent).toHaveLength(1);
	});
	it('sends nothing else again', async () => {
		answer(failure(503, 'temporarily_unavailable', 'Try later.'));
		await caught(api.usage.get({}));
		expect(sent).toHaveLength(1);
		expect(await errorHandlers.DEFAULT.handler()).toEqual({ maxRetries: 0 });
	});
});

describe('the plugin', () => {
	it('takes every example in its documentation', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			Object.keys(endpointMeta).sort(),
		);
		for (const [id, { args }] of [
			...Object.entries(docs.apiExamples),
			[docs.examples.read.path, docs.examples.read] as const,
		]) {
			// Read as plain schemas: the union of every operation is too large to infer.
			const input: z.ZodType = oddsrelayEndpointSchemas[id as Id].input;
			expect([id, input.safeParse(args).error]).toEqual([id, undefined]);
		}
	});
	it('only reads', () => {
		for (const meta of Object.values(endpointMeta))
			expect(meta.riskLevel).toBe('read');
	});
	it('says of each operation whether it costs tokens', () => {
		for (const [id, { description }] of Object.entries(endpointMeta))
			expect([id, /Costs no tokens|Spends tokens/.test(description)]).toEqual([
				id,
				true,
			]);
	});
	it('takes arguments that were checked before', () => {
		const args: Partial<Record<Id, Raw>> = {
			'odds.getRaw': { sports: ['soccer'], markets: ['h2h'] },
			'odds.getEvent': { id: EVENT },
			'pricing.get': {},
			'events.listStates': { leagues: [' a '] },
		};
		for (const [id, value] of Object.entries(args)) {
			// Read as plain schemas: the union of every operation is too large to infer.
			const input: z.ZodType = oddsrelayEndpointSchemas[id as Id].input;
			const once = input.parse(value);
			expect(input.parse(once)).toEqual(once);
		}
	});
	it('asks to connect when there is no key, or one that is not a key', async () => {
		for (const key of [undefined, 'two\nlines']) {
			const plugin = oddsrelay({ key });
			// The builder needs only these fields of its context.
			const ctx = { tenantId: 'default', hasExplicitAccount: false } as never;
			await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toThrow(
				/oddsrelay/i,
			);
		}
	});
});
