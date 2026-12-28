import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { LichessContext } from '../index';
import { inputError } from './input-error';
import * as r from './resources';

type Risk = 'read' | 'write' | 'destructive';
type Route<I extends z.ZodType, O extends z.ZodType> = {
	input: I;
	output: r.Page<O>;
	description: string;
	riskLevel: Risk;
	endpoint: CorsairEndpoint<LichessContext, z.input<I>, z.output<r.Page<O>>>;
};

function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	schema: O,
	description: string,
	route: (input: z.output<I>) => Request,
	riskLevel: Risk = 'read',
): Route<I, O> {
	const output = r.page(schema);
	const endpoint: Route<I, O>['endpoint'] = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) throw inputError('Lichess', input, parsed.error);
		const options = route(parsed.data);
		const response = await request(ctx.key, options);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(
				'Invalid Lichess response. Verify the result before retrying a change.',
			);
		return result.data;
	};
	return { input, output, description, riskLevel, endpoint };
}

function segment(value: string | number) {
	return encodeURIComponent(String(value));
}

const text = z.string().trim().min(1),
	slug = text.regex(/^[a-zA-Z0-9_-]+$/),
	username = slug;
const flag = z.boolean().optional(),
	positive = z.int().positive(),
	page = positive.optional(),
	nb = positive.optional();
const leaderboard = z.enum([
	'ultraBullet',
	'bullet',
	'blitz',
	'rapid',
	'classical',
	'chess960',
	'crazyhouse',
	'antichess',
	'atomic',
	'horde',
	'kingOfTheHill',
	'racingKings',
	'threeCheck',
]);
const category = leaderboard.or(z.literal('correspondence'));
const teamEvents = {
	max: positive.optional(),
	status: z.enum(['created', 'started', 'finished']).optional(),
	createdBy: username.optional(),
	name: text.optional(),
};

const operations = {
	'account.me': operation(
		z.strictObject({}),
		r.user,
		'Read the account connected to this token.',
		() => ({ path: 'api/account', auth: true }),
		'read',
	),
	'account.preferences': operation(
		z.strictObject({}),
		r.preferences,
		'Read your display and interface preferences.',
		() => ({ path: 'api/account/preferences', auth: true }),
		'read',
	),
	'account.kidMode': operation(
		z.strictObject({}),
		r.kid,
		'Check whether child protection is enabled on your account.',
		() => ({ path: 'api/account/kid', auth: true }),
		'read',
	),
	'players.get': operation(
		z.strictObject({
			username,
			trophies: flag,
			profile: flag,
			rank: flag,
			fideId: flag,
		}),
		r.user,
		'Read a public profile, ratings, counts and optional trophies.',
		({ username, ...query }) => ({
			path: `api/user/${segment(username)}`,
			query,
		}),
		'read',
	),
	'players.status': operation(
		z.strictObject({
			ids: z.array(username).min(1).max(100),
			withSignal: flag,
		}),
		r.status.array(),
		'Check availability for up to 100 usernames.',
		({ ...query }) => ({ path: 'api/users/status', query }),
		'read',
	),
	'players.activity': operation(
		z.strictObject({ username }),
		r.activity.array(),
		'Read the recent public activity timeline of a player.',
		({ username, ...query }) => ({
			path: `api/user/${segment(username)}/activity`,
			query,
		}),
		'read',
	),
	'players.ratings': operation(
		z.strictObject({ username }),
		r.history.array(),
		'Read daily ratings by category. Months in the returned tuples are zero-based.',
		({ username, ...query }) => ({
			path: `api/user/${segment(username)}/rating-history`,
			query,
		}),
		'read',
	),
	'players.performance': operation(
		z.strictObject({ username, perf: category }),
		r.performance,
		'Read rating, percentile and aggregate statistics for one category.',
		({ username, perf, ...query }) => ({
			path: `api/user/${segment(username)}/perf/${segment(perf)}`,
			query,
		}),
		'read',
	),
	'players.autocomplete': operation(
		z.strictObject({
			term: text.min(2),
			object: flag,
			names: flag,
			team: slug.optional(),
		}),
		r.autocomplete,
		'Suggest usernames, optionally with profile summaries or restricted to a team.',
		({ ...query }) => ({ path: 'api/player/autocomplete', query }),
		'read',
	),
	'players.top': operation(
		z.strictObject({ nb: positive.max(100), perfType: leaderboard }),
		r.top,
		'Read the top players for one category.',
		({ nb, perfType, ...query }) => ({
			path: `api/player/top/${segment(nb)}/${segment(perfType)}`,
			query,
			v3: true,
		}),
		'read',
	),
	'players.leaderboards': operation(
		z.strictObject({}),
		r.boards,
		'Read the top ten players by category.',
		() => ({ path: 'api/player' }),
		'read',
	),
	'players.headToHead': operation(
		z.strictObject({ user1: username, user2: username }),
		r.headToHead,
		'Read the two players’ cumulative scores and number of completed games.',
		({ user1, user2, ...query }) => ({
			path: `api/crosstable/${segment(user1)}/${segment(user2)}`,
			query,
		}),
		'read',
	),
	'players.streamers': operation(
		z.strictObject({}),
		r.streamer.array(),
		'List currently active streamers.',
		() => ({ path: 'api/streamer/live' }),
		'read',
	),
	'relationships.follow': operation(
		z.strictObject({ username }),
		r.ok,
		'Follow a player on your account.',
		({ username, ...query }) => ({
			path: `api/rel/follow/${segment(username)}`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'relationships.unfollow': operation(
		z.strictObject({ username }),
		r.ok,
		'Unfollow a player on your account.',
		({ username, ...query }) => ({
			path: `api/rel/unfollow/${segment(username)}`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'relationships.block': operation(
		z.strictObject({ username }),
		r.ok,
		'Block a player on your account.',
		({ username, ...query }) => ({
			path: `api/rel/block/${segment(username)}`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'relationships.unblock': operation(
		z.strictObject({ username }),
		r.ok,
		'Unblock a player on your account.',
		({ username, ...query }) => ({
			path: `api/rel/unblock/${segment(username)}`,
			query,
			method: 'POST',
		}),
		'write',
	),
	'relationships.following': operation(
		z.strictObject({}),
		r.user.array(),
		'Read the stream of players you follow.',
		() => ({ path: 'api/rel/following', auth: true, ndjson: true }),
		'read',
	),
	'fide.get': operation(
		z.strictObject({ playerId: positive }),
		r.fide,
		'Look up a FIDE record by federation ID.',
		({ playerId, ...query }) => ({
			path: `api/fide/player/${segment(playerId)}`,
			query,
		}),
		'read',
	),
	'fide.search': operation(
		z.strictObject({ q: text.min(3) }),
		r.fide.array(),
		'Find FIDE records by a player name.',
		({ ...query }) => ({ path: 'api/fide/player', query }),
		'read',
	),
	'fide.ratings': operation(
		z.strictObject({ playerId: positive }),
		r.fideRatings,
		'Read monthly FIDE rating history encoded as year, month and rating.',
		({ playerId, ...query }) => ({
			path: `api/fide/player/${segment(playerId)}/ratings`,
			query,
		}),
		'read',
	),
	'teams.get': operation(
		z.strictObject({ teamId: slug }),
		r.team,
		'Read a team description, leaders and membership count.',
		({ teamId, ...query }) => ({ path: `api/team/${segment(teamId)}`, query }),
		'read',
	),
	'teams.popular': operation(
		z.strictObject({ page }),
		r.teams,
		'Page through popular teams.',
		({ ...query }) => ({ path: 'api/team/all', query }),
		'read',
	),
	'teams.search': operation(
		z.strictObject({ text, page }),
		r.teams,
		'Find teams by keyword.',
		({ ...query }) => ({ path: 'api/team/search', query }),
		'read',
	),
	'teams.forPlayer': operation(
		z.strictObject({ username }),
		r.team.array(),
		'Read the teams a player belongs to.',
		({ username, ...query }) => ({
			path: `api/team/of/${segment(username)}`,
			query,
			auth: true,
		}),
		'read',
	),
	'teams.members': operation(
		z.strictObject({ teamId: slug, full: flag }),
		r.member.array(),
		'Read members in reverse join order. Large teams may exceed the response limit.',
		({ teamId, ...query }) => ({
			path: `api/team/${segment(teamId)}/users`,
			query,
			ndjson: true,
		}),
		'read',
	),
	'teams.requests': operation(
		z.strictObject({ teamId: slug, declined: flag }),
		r.request.array(),
		'Review pending or declined membership requests.',
		({ teamId, ...query }) => ({
			path: `api/team/${segment(teamId)}/requests`,
			query,
			auth: true,
		}),
		'read',
	),
	'teams.join': operation(
		z.strictObject({
			teamId: slug,
			data: z.strictObject({ message: text.min(30).max(2000) }).optional(),
		}),
		r.ok,
		'Join an open team or submit a membership request. Password-protected teams must be joined on Lichess.',
		({ teamId, data, ...query }) => ({
			path: `team/${segment(teamId)}/join`,
			query,
			method: 'POST',
			body: data,
		}),
		'destructive',
	),
	'teams.leave': operation(
		z.strictObject({ teamId: slug }),
		r.ok,
		'Leave a team you belong to.',
		({ teamId, ...query }) => ({
			path: `team/${segment(teamId)}/quit`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'teams.accept': operation(
		z.strictObject({ teamId: slug, userId: username }),
		r.ok,
		'Accept a membership request.',
		({ teamId, userId, ...query }) => ({
			path: `api/team/${segment(teamId)}/request/${segment(userId)}/accept`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'teams.decline': operation(
		z.strictObject({ teamId: slug, userId: username }),
		r.ok,
		'Decline a membership request.',
		({ teamId, userId, ...query }) => ({
			path: `api/team/${segment(teamId)}/request/${segment(userId)}/decline`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'teams.kick': operation(
		z.strictObject({ teamId: slug, userId: username }),
		r.ok,
		'Remove one player from a team you lead.',
		({ teamId, userId, ...query }) => ({
			path: `api/team/${segment(teamId)}/kick/${segment(userId)}`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'teams.updates': operation(
		z.strictObject({ page }),
		r.updates,
		'Read updates from your teams.',
		({ ...query }) => ({ path: 'team/updates', query, auth: true }),
		'read',
	),
	'teams.news': operation(
		z.strictObject({ teamId: slug, page }),
		r.updates,
		'Read the updates of one team.',
		({ teamId, ...query }) => ({
			path: `team/updates/${segment(teamId)}`,
			query,
			auth: true,
		}),
		'read',
	),
	'arenas.schedule': operation(
		z.strictObject({}),
		r.schedule,
		'Read upcoming, active and recently finished arenas.',
		() => ({ path: 'api/tournament' }),
		'read',
	),
	'arenas.get': operation(
		z.strictObject({ id: slug, page }),
		r.arena,
		'Read event details and a page of arena standings.',
		({ id, ...query }) => ({ path: `api/tournament/${segment(id)}`, query }),
		'read',
	),
	'arenas.teamStandings': operation(
		z.strictObject({ id: slug }),
		r.teamScores,
		'Read team battle standings.',
		({ id, ...query }) => ({
			path: `api/tournament/${segment(id)}/teams`,
			query,
		}),
		'read',
	),
	'arenas.byPlayer': operation(
		z.strictObject({
			username,
			nb,
			status: z.union([z.literal(10), z.literal(20), z.literal(30)]).optional(),
		}),
		r.arena.array(),
		'Read arenas a player organized, most recent first.',
		({ username, ...query }) => ({
			path: `api/user/${segment(username)}/tournament/created`,
			query,
			ndjson: true,
		}),
		'read',
	),
	'arenas.played': operation(
		z.strictObject({ username, nb, performance: flag }),
		r.participation.array(),
		'Read arena participation and player rank.',
		({ username, ...query }) => ({
			path: `api/user/${segment(username)}/tournament/played`,
			query,
			ndjson: true,
		}),
		'read',
	),
	'swiss.get': operation(
		z.strictObject({ id: slug }),
		r.swiss,
		'Read a Swiss tournament’s schedule, rounds and player count.',
		({ id, ...query }) => ({ path: `api/swiss/${segment(id)}`, query }),
		'read',
	),
	'teams.arenas': operation(
		z.strictObject({ teamId: slug, ...teamEvents }),
		r.arena.array(),
		'Read arena tournaments hosted by a team.',
		({ teamId, ...query }) => ({
			path: `api/team/${segment(teamId)}/arena`,
			query,
			ndjson: true,
		}),
		'read',
	),
	'arenas.results': operation(
		z.strictObject({ id: slug, nb }),
		r.standing.array(),
		'Read the arena ranking, scores and performance.',
		({ id, ...query }) => ({
			path: `api/tournament/${segment(id)}/results`,
			query,
			ndjson: true,
		}),
		'read',
	),
	'teams.swiss': operation(
		z.strictObject({ teamId: slug, ...teamEvents }),
		r.swiss.array(),
		'Read swiss tournaments hosted by a team.',
		({ teamId, ...query }) => ({
			path: `api/team/${segment(teamId)}/swiss`,
			query,
			ndjson: true,
		}),
		'read',
	),
	'swiss.results': operation(
		z.strictObject({ id: slug, nb }),
		r.standing.array(),
		'Read the swiss ranking, scores and performance.',
		({ id, ...query }) => ({
			path: `api/swiss/${segment(id)}/results`,
			query,
			ndjson: true,
		}),
		'read',
	),
	'broadcasts.top': operation(
		z.strictObject({ page: positive.max(20).optional() }),
		r.broadcasts,
		'Read the broadcast calendar and older tournament pages.',
		({ ...query }) => ({ path: 'api/broadcast/top', query }),
		'read',
	),
	'broadcasts.byPlayer': operation(
		z.strictObject({ username, page }),
		r.tours,
		'Browse broadcasts organized by a player.',
		({ username, ...query }) => ({
			path: `api/broadcast/by/${segment(username)}`,
			query,
		}),
		'read',
	),
	'broadcasts.search': operation(
		z.strictObject({ q: text, page }),
		r.tours,
		'Search the broadcast directory for events.',
		({ ...query }) => ({ path: 'api/broadcast/search', query }),
		'read',
	),
	'events.simuls': operation(
		z.strictObject({}),
		r.simuls,
		'Read the calendar of simultaneous exhibitions.',
		() => ({ path: 'api/simul' }),
		'read',
	),
};
export const lichessEndpoints = {
	account: {
		me: operations['account.me'].endpoint,
		preferences: operations['account.preferences'].endpoint,
		kidMode: operations['account.kidMode'].endpoint,
	},
	players: {
		get: operations['players.get'].endpoint,
		status: operations['players.status'].endpoint,
		activity: operations['players.activity'].endpoint,
		ratings: operations['players.ratings'].endpoint,
		performance: operations['players.performance'].endpoint,
		autocomplete: operations['players.autocomplete'].endpoint,
		top: operations['players.top'].endpoint,
		leaderboards: operations['players.leaderboards'].endpoint,
		headToHead: operations['players.headToHead'].endpoint,
		streamers: operations['players.streamers'].endpoint,
	},
	relationships: {
		follow: operations['relationships.follow'].endpoint,
		unfollow: operations['relationships.unfollow'].endpoint,
		block: operations['relationships.block'].endpoint,
		unblock: operations['relationships.unblock'].endpoint,
		following: operations['relationships.following'].endpoint,
	},
	fide: {
		get: operations['fide.get'].endpoint,
		search: operations['fide.search'].endpoint,
		ratings: operations['fide.ratings'].endpoint,
	},
	teams: {
		get: operations['teams.get'].endpoint,
		popular: operations['teams.popular'].endpoint,
		search: operations['teams.search'].endpoint,
		forPlayer: operations['teams.forPlayer'].endpoint,
		members: operations['teams.members'].endpoint,
		requests: operations['teams.requests'].endpoint,
		join: operations['teams.join'].endpoint,
		leave: operations['teams.leave'].endpoint,
		accept: operations['teams.accept'].endpoint,
		decline: operations['teams.decline'].endpoint,
		kick: operations['teams.kick'].endpoint,
		updates: operations['teams.updates'].endpoint,
		news: operations['teams.news'].endpoint,
		arenas: operations['teams.arenas'].endpoint,
		swiss: operations['teams.swiss'].endpoint,
	},
	arenas: {
		schedule: operations['arenas.schedule'].endpoint,
		get: operations['arenas.get'].endpoint,
		teamStandings: operations['arenas.teamStandings'].endpoint,
		byPlayer: operations['arenas.byPlayer'].endpoint,
		played: operations['arenas.played'].endpoint,
		results: operations['arenas.results'].endpoint,
	},
	swiss: {
		get: operations['swiss.get'].endpoint,
		results: operations['swiss.results'].endpoint,
	},
	broadcasts: {
		top: operations['broadcasts.top'].endpoint,
		byPlayer: operations['broadcasts.byPlayer'].endpoint,
		search: operations['broadcasts.search'].endpoint,
	},
	events: { simuls: operations['events.simuls'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const lichessEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const lichessEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const lichessEndpointInputSchemas = project('input');
export const lichessEndpointOutputSchemas = project('output');
