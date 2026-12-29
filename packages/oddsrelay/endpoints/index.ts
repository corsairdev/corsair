import type { CorsairEndpoint } from 'corsair/core';
import { ApiError, toFileOutput } from 'corsair/http';
import type { z } from 'zod';
import type { OperationId as Id, Query, Raw } from '../client';
import { exchange, json, readBytes, refusal, send } from '../client';
import type { OddsRelayContext } from '../index';
import { account, coverage, prices, search } from './lookups';
import { meta } from './meta';
import {
	oddsrelayEndpointInputSchemas as inputs,
	oddsrelayEndpointOutputSchemas as outputs,
} from './types';

type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

const say = (tokens: number) => tokens.toLocaleString('en-US');

/** What brings the price of a call down. */
const CHEAPER: Partial<Record<Id, string>> = {
	'odds.getBoard': 'Name fewer markets or bookmakers.',
	'odds.getRaw': 'Name eventIds, or fewer markets or bookmakers.',
	'odds.getEvent':
		'odds.getRaw with this ID in eventIds and the markets you need costs less.',
};
function tooMuch(id: Id, cost: number, maxTokens: number) {
	return refusal(
		id,
		400,
		`this costs ${say(cost)} tokens and maxTokens is ${say(maxTokens)}, so nothing was read or spent. ${CHEAPER[id] ?? ''} Ask the person before raising it.`.replace(
			/ {2,}/g,
			' ',
		),
		{ code: 'over_max_tokens', cost },
	);
}

/** What an empty answer can mean. OddsRelay reports none of these as an error. */
function nothing(id: Id, cost: number): string {
	const past = id === 'historical.getOdds' || id === 'historical.getClosing';
	return [
		`Nothing matched${cost ? '' : ', so nothing was spent'}.`,
		'Market keys differ from board to board: a total is over_under in odds.getRaw and in the past, and totals on standard and dutching. coverage.get lists them.',
		// The Premier League is soccer_english_premier_league in sports.search, and most of its past prices are under soccer_premier_league.
		...(past
			? [
					"Past prices go by an event's sport_key, which can differ from the key that sports.search gives. To see it, call events.listStates with that key, the state started, and commenceTimeFrom and commenceTimeTo around the time the events started.",
				]
			: []),
	].join(' ');
}

const spent = (cost: number) =>
	`It may have cost ${say(cost)} tokens all the same: look at usage.get before you send it again.`;
/** A call that went out and got no whole answer can have been paid for. Whoever sends it again has to know. */
async function paying<T>(
	id: Id,
	cost: number,
	call: () => Promise<T>,
): Promise<T> {
	try {
		return await call();
	} catch (error) {
		// Below 500 OddsRelay refused it, which is free. 413 is ours, for an answer that is too long.
		if (
			!(error instanceof ApiError) ||
			!cost ||
			(error.status < 500 && error.status !== 413)
		)
			throw error;
		throw refusal(
			id,
			error.status,
			`${error.body?.message ?? 'the call failed.'} ${spent(cost)}`,
			{ code: error.body?.code, cost, wait: error.retryAfter },
		);
	}
}

/** Asks for the price first, which is free, and reads only when it is within the limit. */
async function priced(
	id: Id,
	key: string,
	path: string,
	args: Query & { maxTokens: number; quote?: true },
): Promise<Raw> {
	const { maxTokens, quote, ...query } = args;
	const price = await json({
		id,
		key,
		path,
		query: { ...query, quote: true },
	});
	const cost: Raw = Object(price).cost;
	// Without a price there is no limit to keep, so nothing is read.
	if (typeof cost !== 'number')
		throw refusal(
			id,
			502,
			'OddsRelay gave no price for this call, so nothing was read or spent.',
		);
	if (quote) return price;
	if (cost > maxTokens) throw tooMuch(id, cost, maxTokens);
	const { data, tokens } = await paying(id, cost, () =>
		exchange({ id, key, path, query }),
	);
	const empty = Array.isArray(Object(data).data) && !Object(data).data.length;
	// The quote stands in when the answer does not say what it cost.
	const spentNow = tokens.cost ?? cost;
	return {
		...Object(data),
		tokens: { ...tokens, cost: spentNow },
		...(empty && { note: nothing(id, spentNow) }),
	};
}

/** Large files take longer than a call may last, and a download that breaks off is paid for all the same. */
const FILE_LIMIT = 25_000_000;

const list =
	<K extends Id>(id: K, path: string) =>
	(key: string, query: Query) =>
		json({ id, key, path, query });

/** How each operation reaches OddsRelay. The arguments have passed the input schema, the answer has yet to pass its own. */
const handlers: {
	[K in Id]: (key: string, args: z.output<(typeof inputs)[K]>) => Promise<Raw>;
} = {
	'sports.search': search,
	'sports.list': list('sports.list', '/v2/sports'),
	'events.list': list('events.list', '/v2/events'),
	'events.listStates': list('events.listStates', '/v2/events/state'),
	'events.listChanges': list('events.listChanges', '/v2/events/changes'),
	'bookmakers.list': list('bookmakers.list', '/v2/bookmakers'),
	'regions.list': list('regions.list', '/v2/regions'),
	'coverage.get': (_, args) => coverage(args),
	'coverage.getForKey': account,
	'odds.getBoard': (key, { type, ...args }) =>
		priced('odds.getBoard', key, `/v2/odds/${type}`, args),
	'odds.getRaw': (key, args) =>
		priced('odds.getRaw', key, '/v2/odds/raw', {
			...args,
			// An event asked for by its ID is wanted whether or not it has started since.
			inPlay: args.inPlay ?? (args.eventIds ? 'include' : undefined),
		}),
	'odds.getEvent': (key, { id, ...args }) =>
		priced('odds.getEvent', key, `/v2/odds/event/${id}`, args),
	'historical.getOdds': (key, args) =>
		priced('historical.getOdds', key, '/v2/historical/odds/raw', args),
	'historical.getEventOdds': (key, { id, ...args }) =>
		priced(
			'historical.getEventOdds',
			key,
			`/v2/historical/events/${id}/odds`,
			args,
		),
	'historical.getClosing': (key, args) =>
		priced('historical.getClosing', key, '/v2/historical/closing', args),
	'historical.listFiles': list('historical.listFiles', '/v2/historical/files'),
	'historical.downloadFile': async (
		key,
		{ tier, sport, day, region, maxTokens },
	) => {
		const id = 'historical.downloadFile';
		// The list is free and has the size and the price of the file.
		const files = outputs['historical.listFiles'].safeParse(
			await json({
				id,
				key,
				path: '/v2/historical/files',
				query: { tier, sports: sport, from: day, to: day, region },
			}),
		);
		if (!files.success)
			throw refusal(
				id,
				502,
				'the list of files could not be read, so nothing was bought.',
			);
		const file = files.data.data.find(
			(one) => one.tier === tier && one.sport === sport && one.day === day,
		);
		if (!file)
			throw refusal(
				id,
				404,
				'there is no such file. historical.listFiles shows the ones there are.',
			);
		if (file.size > FILE_LIMIT)
			throw refusal(
				id,
				413,
				`this file has ${Math.ceil(file.size / 1e6)} MB and 25 MB is the most here, so nothing was spent. Download it from the OddsRelay API itself.`,
			);
		if (file.cost > maxTokens) throw tooMuch(id, file.cost, maxTokens);
		const [bytes, type] = await paying(id, file.cost, async () => {
			const response = await send({
				id,
				key,
				path: `/v2/historical/files/${tier}/${sport}/${day}.csv.gz`,
				query: { region },
				timeout: 170_000,
			});
			return [
				// The list can be wrong about the size.
				await readBytes(
					id,
					response,
					FILE_LIMIT,
					'this file is over 25 MB. Download it from the OddsRelay API itself.',
				),
				response.headers.get('Content-Type'),
			] as const;
		});
		return {
			...(await toFileOutput(bytes, type, {
				filename: `${tier}-${sport}-${day}.csv.gz`,
				maxBytes: FILE_LIMIT,
			})),
			tokens: { cost: file.cost },
		};
	},
	'usage.get': list('usage.get', '/v2/usage'),
	'pricing.get': prices,
	'status.get': (_, query) =>
		json({ id: 'status.get', path: '/v2/status', query }),
	'health.get': list('health.get', '/v2/health'),
};

const named = (path: readonly PropertyKey[]) =>
	path
		.map((key) => (/^[A-Za-z0-9_-]{1,40}$/.test(String(key)) ? key : '[name]'))
		.join('.') || 'the top';

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<OddsRelayContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			// Zod's own sentence for this one repeats the names as they came.
			const why =
				issue?.code === 'unrecognized_keys'
					? `there is no field ${issue.keys.map((key) => named([key])).join(', ')}`
					: (issue?.message ?? 'not accepted');
			throw refusal(
				id,
				400,
				`nothing was sent. At ${named(issue?.path ?? [])}: ${why}.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		const checked = input.data as z.output<(typeof inputs)[K]>;
		const answer = await handlers[id](ctx.key, checked);
		const output = outputs[id].safeParse(answer);
		if (!output.success) {
			const cost: Raw = Object(Object(answer).tokens).cost;
			throw refusal(
				id,
				502,
				`the answer has a shape this operation does not know, at ${named(output.error.issues[0]?.path ?? [])}.${typeof cost === 'number' && cost ? ` ${spent(cost)}` : ''}`,
			);
		}
		// The same as above.
		return output.data as Output<K>;
	};
}

export const endpoints = {
	sports: {
		search: operation('sports.search'),
		list: operation('sports.list'),
	},
	events: {
		list: operation('events.list'),
		listStates: operation('events.listStates'),
		listChanges: operation('events.listChanges'),
	},
	bookmakers: { list: operation('bookmakers.list') },
	regions: { list: operation('regions.list') },
	coverage: {
		get: operation('coverage.get'),
		getForKey: operation('coverage.getForKey'),
	},
	odds: {
		getBoard: operation('odds.getBoard'),
		getRaw: operation('odds.getRaw'),
		getEvent: operation('odds.getEvent'),
	},
	historical: {
		getOdds: operation('historical.getOdds'),
		getEventOdds: operation('historical.getEventOdds'),
		getClosing: operation('historical.getClosing'),
		listFiles: operation('historical.listFiles'),
		downloadFile: operation('historical.downloadFile'),
	},
	usage: { get: operation('usage.get') },
	pricing: { get: operation('pricing.get') },
	status: { get: operation('status.get') },
	health: { get: operation('health.get') },
};

export const endpointMeta = meta;
export const endpointSchemas = Object.fromEntries(
	(Object.keys(meta) as Id[]).map((id) => [
		id,
		{ input: inputs[id], output: outputs[id] },
	]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };
