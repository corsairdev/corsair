import { z } from 'zod';
import { operation } from './operation';
import {
	Contract,
	Country,
	Equipment,
	Event,
	EventHit,
	FormerTeam,
	Highlight,
	Honour,
	League,
	LeagueHit,
	Lineup,
	LiveScore,
	listOf,
	Milestone,
	Player,
	PlayerHit,
	PlayerStats,
	Result,
	Season,
	Sport,
	Standing,
	Statistic,
	Team,
	TeamHit,
	TimelineItem,
	TvEvent,
	Venue,
	VenueHit,
} from './schemas';

const words = z.string().trim().min(1).max(100);
/** The API writes names with underscores: English_Premier_League. */
const name = z
	.string()
	.trim()
	.min(2)
	.max(100)
	.regex(/^[^/\\?#%]+$/, 'leave / \\ ? # and % out')
	.refine((text) => !/^\.+$/.test(text), 'give a name')
	.transform((text) => encodeURIComponent(text.replace(/\s+/g, '_')));
const season = z
	.string()
	.trim()
	.regex(/^\d{4}(?:-\d{4})?$/, 'use 2023-2024 or 2024');

const operations = {
	'leagues.search': operation(
		'Search leagues and competitions by name.',
		z.strictObject({
			name: name.describe(
				'Name of the league, such as English Premier League.',
			),
		}),
		listOf('search', LeagueHit),
		({ name }) => ({ path: `/v2/json/search/league/${name}`, list: 'search' }),
	),
	'leagues.get': operation(
		'Read one league: country, first season, description, website, TV rights and pictures.',
		z.strictObject({
			league_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the league, from leagues.search.'),
		}),
		listOf('lookup', League),
		({ league_id }) => ({
			path: `/v2/json/lookup/league/${league_id}`,
			list: 'lookup',
			one: true,
		}),
	),
	'leagues.list': operation(
		'List every league.',
		z.strictObject({}),
		listOf('all', LeagueHit),
		() => ({ path: '/v2/json/all/leagues', list: 'all' }),
	),
	'leagues.listBySport': operation(
		'List the leagues of one sport.',
		z.strictObject({
			sport_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the sport, from reference.listSports. 102 is soccer.'),
		}),
		listOf('list', LeagueHit),
		({ sport_id }) => ({
			path: `/v2/json/list/leagues/${sport_id}`,
			list: 'list',
		}),
	),
	'leagues.listSeasons': operation(
		'List the seasons of a league, such as 2023-2024.',
		z.strictObject({
			league_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the league, from leagues.search.'),
		}),
		listOf('list', Season),
		({ league_id }) => ({
			path: `/v2/json/list/seasons/${league_id}`,
			list: 'list',
		}),
	),
	'leagues.getTable': operation(
		'Read the standings of a league. The large soccer leagues have one.',
		z.strictObject({
			league_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the league, from leagues.search.'),
			season: season
				.optional()
				.describe('Season, such as 2023-2024. Left out, the current one.'),
		}),
		listOf('table', Standing),
		({ league_id, season }) => ({
			v1: 'lookuptable.php',
			query: { l: league_id, s: season },
			list: 'table',
		}),
	),
	'teams.search': operation(
		'Search teams by name.',
		z.strictObject({
			name: name.describe('Name of the team, such as Manchester United.'),
		}),
		listOf('search', TeamHit),
		({ name }) => ({ path: `/v2/json/search/team/${name}`, list: 'search' }),
	),
	'teams.get': operation(
		'Read one team: stadium, league, year of foundation, description, colours, links and pictures.',
		z.strictObject({
			team_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the team, from teams.search.'),
		}),
		listOf('lookup', Team),
		({ team_id }) => ({
			path: `/v2/json/lookup/team/${team_id}`,
			list: 'lookup',
			one: true,
		}),
	),
	'teams.listByLeague': operation(
		'List the teams of a league.',
		z.strictObject({
			league_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the league, from leagues.search.'),
		}),
		listOf('list', TeamHit),
		({ league_id }) => ({
			path: `/v2/json/list/teams/${league_id}`,
			list: 'list',
		}),
	),
	'teams.listEquipment': operation(
		'List the kits of a team, now and in past seasons, with pictures.',
		z.strictObject({
			team_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the team, from teams.search.'),
		}),
		listOf('lookup', Equipment),
		({ team_id }) => ({
			path: `/v2/json/lookup/team_equipment/${team_id}`,
			list: 'lookup',
		}),
	),
	'players.search': operation(
		'Search players by name.',
		z.strictObject({
			name: name.describe('Name of the player, such as Harry Kane.'),
		}),
		listOf('search', PlayerHit),
		({ name }) => ({ path: `/v2/json/search/player/${name}`, list: 'search' }),
	),
	'players.get': operation(
		'Read one player: team, position, nationality, birth, height, description and pictures.',
		z.strictObject({
			player_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the player, from players.search.'),
		}),
		listOf('lookup', Player),
		({ player_id }) => ({
			path: `/v2/json/lookup/player/${player_id}`,
			list: 'lookup',
			one: true,
		}),
	),
	'players.listByTeam': operation(
		'List the players of a team.',
		z.strictObject({
			team_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the team, from teams.search.'),
		}),
		listOf('list', PlayerHit),
		({ team_id }) => ({
			path: `/v2/json/list/players/${team_id}`,
			list: 'list',
		}),
	),
	'players.listStats': operation(
		'List the statistics of a player, by season and competition.',
		z.strictObject({
			player_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the player, from players.search.'),
		}),
		listOf('lookup', PlayerStats),
		({ player_id }) => ({
			path: `/v2/json/lookup/player_stats/${player_id}`,
			list: 'lookup',
		}),
	),
	'players.listContracts': operation(
		'List the contracts of a player, with team and years.',
		z.strictObject({
			player_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the player, from players.search.'),
		}),
		listOf('lookup', Contract),
		({ player_id }) => ({
			path: `/v2/json/lookup/player_contracts/${player_id}`,
			list: 'lookup',
		}),
	),
	'players.listHonours': operation(
		'List the titles and awards of a player.',
		z.strictObject({
			player_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the player, from players.search.'),
		}),
		listOf('lookup', Honour),
		({ player_id }) => ({
			path: `/v2/json/lookup/player_honours/${player_id}`,
			list: 'lookup',
		}),
	),
	'players.listMilestones': operation(
		'List the milestones of a player, such as a hundredth match.',
		z.strictObject({
			player_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the player, from players.search.'),
		}),
		listOf('lookup', Milestone),
		({ player_id }) => ({
			path: `/v2/json/lookup/player_milestones/${player_id}`,
			list: 'lookup',
		}),
	),
	'players.listFormerTeams': operation(
		'List the teams a player was in before.',
		z.strictObject({
			player_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the player, from players.search.'),
		}),
		listOf('lookup', FormerTeam),
		({ player_id }) => ({
			path: `/v2/json/lookup/player_teams/${player_id}`,
			list: 'lookup',
		}),
	),
	'events.search': operation(
		'Search matches, races and other events by name.',
		z.strictObject({
			name: name.describe(
				'Name of the event. For a match, put _vs_ between the teams, such as Arsenal_vs_Chelsea.',
			),
		}),
		listOf('search', EventHit),
		({ name }) => ({ path: `/v2/json/search/event/${name}`, list: 'search' }),
	),
	'events.get': operation(
		'Read one event: teams, score, time, place, round and pictures.',
		z.strictObject({
			event_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the event, from events.search.'),
		}),
		listOf('lookup', Event),
		({ event_id }) => ({
			path: `/v2/json/lookup/event/${event_id}`,
			list: 'lookup',
			one: true,
		}),
	),
	'events.getLineup': operation(
		'Read the line-ups of a match, with positions and substitutes.',
		z.strictObject({
			event_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the event, from events.search.'),
		}),
		listOf('lookup', Lineup),
		({ event_id }) => ({
			path: `/v2/json/lookup/event_lineup/${event_id}`,
			list: 'lookup',
		}),
	),
	'events.listResults': operation(
		'List the result of each player or driver in an event, such as places and times of a race.',
		z.strictObject({
			event_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the event, from events.search.'),
		}),
		listOf('lookup', Result),
		({ event_id }) => ({
			path: `/v2/json/lookup/event_results/${event_id}`,
			list: 'lookup',
		}),
	),
	'events.listStats': operation(
		'List the statistics of a match, such as shots and possession.',
		z.strictObject({
			event_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the event, from events.search.'),
		}),
		listOf('lookup', Statistic),
		({ event_id }) => ({
			path: `/v2/json/lookup/event_stats/${event_id}`,
			list: 'lookup',
		}),
	),
	'events.listTimeline': operation(
		'List what happened in a match: goals, cards and substitutions.',
		z.strictObject({
			event_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the event, from events.search.'),
		}),
		listOf('lookup', TimelineItem),
		({ event_id }) => ({
			path: `/v2/json/lookup/event_timeline/${event_id}`,
			list: 'lookup',
		}),
	),
	'events.listTv': operation(
		'List the TV channels that show an event.',
		z.strictObject({
			event_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the event, from events.search.'),
		}),
		listOf('lookup', TvEvent),
		({ event_id }) => ({
			path: `/v2/json/lookup/event_tv/${event_id}`,
			list: 'lookup',
		}),
	),
	'events.getHighlights': operation(
		'Read the link to the highlights video of an event.',
		z.strictObject({
			event_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the event, from events.search.'),
		}),
		listOf('lookup', Event),
		({ event_id }) => ({
			path: `/v2/json/lookup/event_highlights/${event_id}`,
			list: 'lookup',
		}),
	),
	'events.listByDay': operation(
		'List the events of a day, for one sport or league.',
		z.strictObject({
			date: z.iso.date().describe('Day, such as 2024-10-12.'),
			sport: words.optional().describe('Sport, such as Soccer or Ice Hockey.'),
			league_id: z.coerce
				.number()
				.int()
				.positive()
				.optional()
				.describe('ID of the league, from leagues.search.'),
		}),
		listOf('events', Event),
		({ date, sport, league_id }) => ({
			v1: 'eventsday.php',
			query: { d: date, s: sport, l: league_id },
			list: 'events',
		}),
	),
	'events.listHighlights': operation(
		'List the events of a day that have a highlights video.',
		z.strictObject({
			date: z.iso.date().describe('Day, such as 2024-07-07.'),
			sport: words.optional().describe('Sport, such as Motorsport.'),
			league_id: z.coerce
				.number()
				.int()
				.positive()
				.optional()
				.describe('ID of the league, from leagues.search.'),
		}),
		listOf('tvhighlights', Highlight),
		({ date, sport, league_id }) => ({
			v1: 'eventshighlights.php',
			query: { d: date, s: sport, l: league_id },
			list: 'tvhighlights',
		}),
	),
	'schedule.listNext': operation(
		'List the next events of a league, team or venue, up to ten.',
		z.strictObject({
			of: z.enum(['league', 'team', 'venue']).describe('Whose events.'),
			id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the league, team or venue.'),
		}),
		listOf('schedule', Event),
		({ of, id }) => ({
			path: `/v2/json/schedule/next/${of}/${id}`,
			list: 'schedule',
		}),
	),
	'schedule.listPrevious': operation(
		'List the last events of a league, team or venue, up to ten, with scores.',
		z.strictObject({
			of: z.enum(['league', 'team', 'venue']).describe('Whose events.'),
			id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the league, team or venue.'),
		}),
		listOf('schedule', Event),
		({ of, id }) => ({
			path: `/v2/json/schedule/previous/${of}/${id}`,
			list: 'schedule',
		}),
	),
	'schedule.listTeamSeason': operation(
		'List all events of a team in this season.',
		z.strictObject({
			team_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the team, from teams.search.'),
		}),
		listOf('schedule', Event),
		({ team_id }) => ({
			path: `/v2/json/schedule/full/team/${team_id}`,
			list: 'schedule',
		}),
	),
	'schedule.listLeagueSeason': operation(
		'List all events of a league in one season.',
		z.strictObject({
			league_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the league, from leagues.search.'),
			season: season.describe(
				'Season, such as 2023-2024, or 2024 where it is one year. leagues.listSeasons has them.',
			),
		}),
		listOf('schedule', Event),
		({ league_id, season }) => ({
			path: `/v2/json/schedule/league/${league_id}/${season}`,
			list: 'schedule',
		}),
	),
	'livescores.list': operation(
		'List the live scores of all sports.',
		z.strictObject({}),
		listOf('livescore', LiveScore),
		() => ({ path: '/v2/json/livescore/all', list: 'livescore' }),
	),
	'livescores.listBySport': operation(
		'List the live scores of one sport.',
		z.strictObject({
			sport: name.describe('Sport, such as Soccer, Basketball or Ice Hockey.'),
		}),
		listOf('livescore', LiveScore),
		({ sport }) => ({ path: `/v2/json/livescore/${sport}`, list: 'livescore' }),
	),
	'livescores.listByLeague': operation(
		'List the live scores of one league.',
		z.strictObject({
			league_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the league, from leagues.search.'),
		}),
		listOf('livescore', LiveScore),
		({ league_id }) => ({
			path: `/v2/json/livescore/${league_id}`,
			list: 'livescore',
		}),
	),
	'tv.listByDay': operation(
		'List the TV broadcasts on one day.',
		z.strictObject({ date: z.iso.date().describe('Day, such as 2024-06-22.') }),
		listOf('filter', TvEvent),
		({ date }) => ({ path: `/v2/json/filter/tv/day/${date}`, list: 'filter' }),
	),
	'tv.listByCountry': operation(
		'List the TV broadcasts in one country.',
		z.strictObject({
			country: name.describe(
				'Country of the channels, such as United Kingdom.',
			),
		}),
		listOf('filter', TvEvent),
		({ country }) => ({
			path: `/v2/json/filter/tv/country/${country}`,
			list: 'filter',
		}),
	),
	'tv.listBySport': operation(
		'List the TV broadcasts of one sport.',
		z.strictObject({ sport: name.describe('Sport, such as Motorsport.') }),
		listOf('filter', TvEvent),
		({ sport }) => ({
			path: `/v2/json/filter/tv/sport/${sport}`,
			list: 'filter',
		}),
	),
	'tv.listByChannel': operation(
		'List the TV broadcasts on one channel.',
		z.strictObject({
			channel: name.describe(
				'Name of the channel, such as Sky Sports Main Event.',
			),
		}),
		listOf('filter', TvEvent),
		({ channel }) => ({
			path: `/v2/json/filter/tv/channel/${channel}`,
			list: 'filter',
		}),
	),
	'venues.search': operation(
		'Search stadiums and other venues by name.',
		z.strictObject({
			name: name.describe('Name of the venue, such as Wembley.'),
		}),
		listOf('search', VenueHit),
		({ name }) => ({ path: `/v2/json/search/venue/${name}`, list: 'search' }),
	),
	'venues.get': operation(
		'Read one venue: place, capacity, cost, description and pictures.',
		z.strictObject({
			venue_id: z.coerce
				.number()
				.int()
				.positive()
				.describe('ID of the venue, from venues.search.'),
		}),
		listOf('lookup', Venue),
		({ venue_id }) => ({
			path: `/v2/json/lookup/venue/${venue_id}`,
			list: 'lookup',
			one: true,
		}),
	),
	'reference.listSports': operation(
		'List the sports, with their IDs.',
		z.strictObject({}),
		listOf('all', Sport),
		() => ({ path: '/v2/json/all/sports', list: 'all' }),
	),
	'reference.listCountries': operation(
		'List the countries, with their codes.',
		z.strictObject({}),
		listOf('all', Country),
		() => ({ path: '/v2/json/all/countries', list: 'all' }),
	),
};

export const theSportsDBEndpoints = {
	leagues: {
		search: operations['leagues.search'].endpoint,
		get: operations['leagues.get'].endpoint,
		list: operations['leagues.list'].endpoint,
		listBySport: operations['leagues.listBySport'].endpoint,
		listSeasons: operations['leagues.listSeasons'].endpoint,
		getTable: operations['leagues.getTable'].endpoint,
	},
	teams: {
		search: operations['teams.search'].endpoint,
		get: operations['teams.get'].endpoint,
		listByLeague: operations['teams.listByLeague'].endpoint,
		listEquipment: operations['teams.listEquipment'].endpoint,
	},
	players: {
		search: operations['players.search'].endpoint,
		get: operations['players.get'].endpoint,
		listByTeam: operations['players.listByTeam'].endpoint,
		listStats: operations['players.listStats'].endpoint,
		listContracts: operations['players.listContracts'].endpoint,
		listHonours: operations['players.listHonours'].endpoint,
		listMilestones: operations['players.listMilestones'].endpoint,
		listFormerTeams: operations['players.listFormerTeams'].endpoint,
	},
	events: {
		search: operations['events.search'].endpoint,
		get: operations['events.get'].endpoint,
		getLineup: operations['events.getLineup'].endpoint,
		listResults: operations['events.listResults'].endpoint,
		listStats: operations['events.listStats'].endpoint,
		listTimeline: operations['events.listTimeline'].endpoint,
		listTv: operations['events.listTv'].endpoint,
		getHighlights: operations['events.getHighlights'].endpoint,
		listByDay: operations['events.listByDay'].endpoint,
		listHighlights: operations['events.listHighlights'].endpoint,
	},
	schedule: {
		listNext: operations['schedule.listNext'].endpoint,
		listPrevious: operations['schedule.listPrevious'].endpoint,
		listTeamSeason: operations['schedule.listTeamSeason'].endpoint,
		listLeagueSeason: operations['schedule.listLeagueSeason'].endpoint,
	},
	livescores: {
		list: operations['livescores.list'].endpoint,
		listBySport: operations['livescores.listBySport'].endpoint,
		listByLeague: operations['livescores.listByLeague'].endpoint,
	},
	tv: {
		listByDay: operations['tv.listByDay'].endpoint,
		listByCountry: operations['tv.listByCountry'].endpoint,
		listBySport: operations['tv.listBySport'].endpoint,
		listByChannel: operations['tv.listByChannel'].endpoint,
	},
	venues: {
		search: operations['venues.search'].endpoint,
		get: operations['venues.get'].endpoint,
	},
	reference: {
		listSports: operations['reference.listSports'].endpoint,
		listCountries: operations['reference.listCountries'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
export type TheSportsDBEndpointInputs = {
	[Id in OperationId]: z.input<Operations[Id]['input']>;
};
export type TheSportsDBEndpointOutputs = {
	[Id in OperationId]: z.output<Operations[Id]['output']>;
};

// Object.fromEntries loses which ID belongs to which schema. Each entry below keeps its own ID, so the types still hold.
export const theSportsDBEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input, output }]) => [
		id,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const theSportsDBEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
export const theSportsDBEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
export const theSportsDBEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };
