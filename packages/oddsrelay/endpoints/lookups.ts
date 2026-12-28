import type { z } from 'zod';
import type { Raw } from '../client';
import { json, refusal } from '../client';
import { oddsrelayEndpointOutputSchemas as outputs } from './types';

/* OddsRelay answers these with whole tables of up to 240 KB. Here they come down to the part that was asked for. */

type Fields = Record<string, Raw>;
const fields = (value: Raw): Fields => Object(value);
const rows = (value: Raw): Fields[] => (Array.isArray(value) ? value : []);

const plain = (text: string) =>
	text
		.normalize('NFD')
		.replace(/\p{M}/gu, '')
		.toLowerCase()
		.split(/[^\p{L}\p{N}]+/u)
		.filter(Boolean);
/** One or two letters are a word of their own, as in serie a. A longer one may be the start of a word. */
const has = (name: string[], word: string) =>
	name.some((part) =>
		word.length < 3 ? part === word : part.startsWith(word),
	);

const MOST = 30;
type Sport = z.output<(typeof outputs)['sports.list']>['data'][number];

/** Finds competitions by name. Several names of one competition share its competition_key, and it is given once. */
export async function search(
	key: string,
	args: { search: string; region?: string },
): Promise<Raw> {
	const id = 'sports.search';
	const all: Sport[] = [];
	let cursor: string | undefined;
	// Six pages in uk today. The limit only keeps a wrong cursor from going round for ever.
	for (let page = 0; page < 40; page++) {
		const answer = outputs['sports.list'].safeParse(
			await json({
				id,
				key,
				path: '/v2/sports',
				query: { region: args.region, cursor },
			}),
		);
		if (!answer.success)
			throw refusal(id, 502, 'the list of sports could not be read.');
		all.push(...answer.data.data);
		cursor = answer.data.meta.next_cursor ?? undefined;
		if (!cursor) break;
	}
	// What was not read could be the one that was asked for.
	if (cursor)
		throw refusal(
			id,
			502,
			'the list of sports did not come to an end, so this search would miss some. Read it with sports.list.',
		);

	// OddsRelay says soccer, and so do its keys.
	const wanted = plain(args.search).map((word) =>
		word === 'football' && !/american|gaelic|\be\b/i.test(args.search)
			? 'soccer'
			: word,
	);
	const titles = new Map(all.map((row) => [row.key, row]));
	const found = new Map<
		string,
		{ rank: number; row: { key: string; title?: string | null } }
	>();
	const keep = (key: string, rank: number, row: (typeof all)[number]) => {
		const before = found.get(key);
		if (before && before.rank <= rank) return;
		found.set(key, {
			rank,
			row: {
				key,
				title: row.title,
				...(row.group && { group: row.group }),
				...(!row.competition_key && { shared: true }),
			},
		});
	};
	for (const row of all) {
		const name = plain(`${row.key} ${row.title ?? ''}`);
		// A whole sport is the start of its keys. No row of the list stands for it.
		const sport = plain(row.group ?? '').join('_');
		if (sport && sport === wanted.join('_') && row.key.startsWith(sport)) {
			found.set(sport, {
				rank: 0,
				row: { key: sport, title: `All ${row.group}` },
			});
			continue;
		}
		if (!wanted.length || !wanted.every((word) => has(name, word))) continue;
		const own = row.competition_key ?? row.key;
		const best = titles.get(own) ?? row;
		// First the competitions whose own name has the words, then those that some bookmaker calls so.
		const exact = plain(best.title ?? '').length === wanted.length ? 0 : 1;
		const ownName = wanted.every((word) =>
			has(plain(`${best.key} ${best.title ?? ''}`), word),
		);
		keep(own, row.competition_key ? (ownName ? 1 + exact : 3) : 4, best);
	}
	const matches = [...found.values()]
		.sort((a, b) => a.rank - b.rank)
		.map((one) => one.row);
	return {
		data: matches.slice(0, MOST),
		...(matches.length > MOST && { more: matches.length - MOST }),
	};
}

type Coverage = {
	product: string;
	sport?: string;
	bookmaker?: string;
	region?: string;
};
const none = (id: 'coverage.get' | 'coverage.getForKey', args: Coverage) =>
	refusal(
		id,
		404,
		`${args.product} is not served in region ${args.region ?? 'uk'}. regions.list shows what each region has.`,
	);

/** The view without a key, because only that one lists the market keys. */
export async function coverage(args: Coverage): Promise<Raw> {
	const id = 'coverage.get';
	const { region } = args;
	const all = fields(
		await json({ id, path: '/v2/coverage', query: { region } }),
	);
	const products = fields(all.products);
	if (!Object.hasOwn(products, args.product)) throw none(id, args);
	return {
		region: all.region,
		generated_at: all.generated_at,
		product: args.product,
		markets: fields(all.markets)[args.product],
		bookmakers: rows(products[args.product]).filter(
			(row) =>
				(!args.sport || row.sport === args.sport) &&
				(!args.bookmaker || row.bookmaker === args.bookmaker),
		),
	};
}

/** The view of the account, with the number of events and the time of the last read. */
export async function account(key: string, args: Coverage): Promise<Raw> {
	const id = 'coverage.getForKey';
	const { region } = args;
	const all = fields(
		await json({ id, key, path: '/v2/coverage', query: { region } }),
	);
	const products = fields(all.products);
	if (!Object.hasOwn(products, args.product)) throw none(id, args);
	const board = fields(products[args.product]);
	const pick = (venues: Raw) =>
		rows(venues)
			.filter((one) => !args.bookmaker || one.key === args.bookmaker)
			.map((one) => ({
				...one,
				sports: Object.fromEntries(
					Object.entries(fields(one.sports)).filter(
						([sport]) => !args.sport || sport === args.sport,
					),
				),
			}))
			.filter((one) => Object.keys(one.sports).length > 0);
	return {
		region: all.region,
		generated_at: all.generated_at,
		product: args.product,
		bookmakers: pick(board.bookmakers),
		exchanges: pick(board.exchanges),
	};
}

export async function prices(
	key: string,
	{ region, product }: { region: string; product?: string },
): Promise<Raw> {
	const id = 'pricing.get';
	const all = fields(await json({ id, key, path: '/v2/pricing' }));
	const regions = fields(all.regions);
	if (!Object.hasOwn(regions, region))
		throw refusal(
			id,
			404,
			`there are no prices for region ${region}. regions.list shows the regions.`,
		);
	const { points, ...prices } = fields(regions[region]);
	const board = product && fields(points)[product];
	return {
		rate_card: all.rate_card,
		region,
		...prices,
		...(board ? { points: board } : {}),
	};
}
