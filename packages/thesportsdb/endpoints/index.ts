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
/** /livescore/ also takes the word all or the ID of a league, which are operations of their own. */
const sportName = name.refine(
	(text) => !/^(?:all|\d+)$/i.test(text),
	'give the name of a sport, such as Soccer',
);
/** Says why a list may be empty, or that it may be longer than the reply. */
const noted =
	<K extends string>(list: K, empty: string, limit = Infinity) =>
	<T extends Record<K, unknown[]> & { note?: string }>(reply: T): T => {
		if (reply.note) return reply;
		const rows = reply[list].length;
		if (!rows) return { ...reply, note: empty };
		return rows < limit
			? reply
			: {
					...reply,
					note: `TheSportsDB sends ${limit} rows here at most, so there may be more.`,
				};
	};
const season = z
	.string()
	.trim()
	.regex(/^\d{4}(?:-\d{4})?$/, 'use 2023-2024 or 2024');

const operations = {
	'leagues.search': operation(
		'Search leagues and competitions by name. Returns 10 at most.',
		z.strictObject({
			name: name.describe(
				'Name of the league, such as English Premier League.',
			),
		}),
		listOf('search', LeagueHit),
		({ name }) => ({ path: `/v2/json/search/league/${name}`, list: 'search' }),
		noted('search', 'Nothing has this name. Try the full name in English.', 10),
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
		'List every league, 3000 at most.',
		z.strictObject({}),
		listOf('all', LeagueHit),
		() => ({ path: '/v2/json/all/leagues', list: 'all' }),
		noted(
			'all',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
			3000,
		),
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
		noted(
			'list',
			'No league has this sport. reference.listSports has the IDs.',
			100,
		),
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
		noted(
			'list',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
			100,
		),
	),
	'leagues.getTable': operation(
		'Read the standings of a league. Only the featured soccer leagues have a table.',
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
			free: 5,
			blank: true,
		}),
		noted(
			'table',
			'There is no table. TheSportsDB has them only for its featured soccer leagues, and only for seasons that leagues.listSeasons names.',
			100,
		),
	),
	'teams.search': operation(
		'Search teams by name. Returns 10 at most.',
		z.strictObject({
			name: name.describe('Name of the team, such as Manchester United.'),
		}),
		listOf('search', TeamHit),
		({ name }) => ({ path: `/v2/json/search/team/${name}`, list: 'search' }),
		noted('search', 'Nothing has this name. Try the full name in English.', 10),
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
		noted(
			'list',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
			100,
		),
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
		noted(
			'lookup',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
		),
	),
	'players.search': operation(
		'Search players by name. Returns 10 at most.',
		z.strictObject({
			name: name.describe('Name of the player, such as Harry Kane.'),
		}),
		listOf('search', PlayerHit),
		({ name }) => ({ path: `/v2/json/search/player/${name}`, list: 'search' }),
		noted('search', 'Nothing has this name. Try the full name in English.', 10),
	),
	'players.get': operation(
		'Read one player: team, position, nationality, birth, height, wage, description and pictures. Fans enter these data by hand, so check a figure such as strWage before you quote it.',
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
		noted(
			'list',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
			100,
		),
	),
	'players.listStats': operation(
		'List the statistics of a player, by season and competition. Fans enter these data by hand, so check a figure such as strWage before you quote it.',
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
		noted(
			'lookup',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
		),
	),
	'players.listContracts': operation(
		'List the contracts of a player, with team, years and wage. Fans enter these data by hand, so check a figure such as strWage before you quote it.',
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
		noted(
			'lookup',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
		),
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
		noted(
			'lookup',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
		),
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
		noted(
			'lookup',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
		),
	),
	'players.listFormerTeams': operation(
		'List the teams a player was in before, with the transfers. Fans enter these data by hand, so check a figure such as strWage before you quote it.',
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
		noted(
			'lookup',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
		),
	),
	'events.search': operation(
		'Search matches, races and other events by name. Returns 10 at most and has no next page, so two teams that often meet need the date in the name. Days and times are in UTC, so a match on an evening in the Americas can be listed under the next day. dateEventLocal and strTimeLocal have the local ones where they are known.',
		z.strictObject({
			name: name.describe(
				'Name of the event. For a match, put _vs_ between the teams, such as Arsenal_vs_Chelsea. With competition and date it finds one match, such as fifa_world_cup_2022-12-18_argentina_vs_france.',
			),
		}),
		listOf('search', EventHit),
		({ name }) => ({ path: `/v2/json/search/event/${name}`, list: 'search' }),
		noted(
			'search',
			'No event has this name. For a match, write both teams with _vs_ between them.',
			10,
		),
	),
	'events.get': operation(
		'Read one event: teams, score, time, place, round and pictures. Days and times are in UTC, so a match on an evening in the Americas can be listed under the next day. dateEventLocal and strTimeLocal have the local ones where they are known.',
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
		noted(
			'lookup',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
		),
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
		noted(
			'lookup',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
		),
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
		noted(
			'lookup',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
		),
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
		noted(
			'lookup',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
		),
	),
	'events.listTv': operation(
		'List the TV channels that show an event. Times are in UTC.',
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
		noted(
			'lookup',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
		),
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
		noted(
			'lookup',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
		),
	),
	'events.listByDay': operation(
		'List the events of a day, for one sport or league, 1500 at most. Days and times are in UTC, so a match on an evening in the Americas can be listed under the next day. dateEventLocal and strTimeLocal have the local ones where they are known. For an evening in the Americas, read that day and the next one.',
		z.strictObject({
			date: z.iso.date().describe('Day, such as 2024-10-12.'),
			sport: words
				.optional()
				.describe(
					'Sport, such as Soccer or Ice Hockey. Sports have the names of reference.listSports: Soccer and American Football, not Football.',
				),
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
			free: 3,
		}),
		noted(
			'events',
			'No event is listed. The day is in UTC, and a sport or league that does not exist gives an empty list too. Sports have the names of reference.listSports: Soccer and American Football, not Football.',
			1500,
		),
	),
	'events.listHighlights': operation(
		'List the events of a day that have a highlights video, 50 at most. The day is in UTC.',
		z.strictObject({
			date: z.iso.date().describe('Day, such as 2024-07-07.'),
			sport: words
				.optional()
				.describe(
					'Sport, such as Motorsport. Sports have the names of reference.listSports: Soccer and American Football, not Football.',
				),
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
			free: 2,
		}),
		noted(
			'tvhighlights',
			'No event with a video is listed. A sport or league that does not exist gives an empty list too. Sports have the names of reference.listSports: Soccer and American Football, not Football.',
			50,
		),
	),
	'schedule.listNext': operation(
		'List the next events of a league, team or venue, about ten at most. Days and times are in UTC, so a match on an evening in the Americas can be listed under the next day. dateEventLocal and strTimeLocal have the local ones where they are known.',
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
		noted(
			'schedule',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
			10,
		),
	),
	'schedule.listPrevious': operation(
		'List the last events of a league, team or venue, about ten at most, with scores. Days and times are in UTC, so a match on an evening in the Americas can be listed under the next day. dateEventLocal and strTimeLocal have the local ones where they are known.',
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
		noted(
			'schedule',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
			10,
		),
	),
	'schedule.listTeamSeason': operation(
		'List all events of a team in this season, 250 at most. Days and times are in UTC, so a match on an evening in the Americas can be listed under the next day. dateEventLocal and strTimeLocal have the local ones where they are known.',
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
		noted(
			'schedule',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
			250,
		),
	),
	'schedule.listLeagueSeason': operation(
		'List all events of a league in one season, 3000 at most. Days and times are in UTC, so a match on an evening in the Americas can be listed under the next day. dateEventLocal and strTimeLocal have the local ones where they are known.',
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
		noted(
			'schedule',
			'No event is listed. leagues.listSeasons has the seasons of a league.',
			3000,
		),
	),
	'livescores.list': operation(
		'List the live scores of all sports, 500 at most. The list also has matches of today that have not started or are over: strStatus and strProgress say which, such as NS, 1H, HT or FT, and sometimes only one of the two is filled. Times are in UTC, except `updated`. Not every sport and league has live scores, so an empty list does not mean that nothing is on.',
		z.strictObject({}),
		listOf('livescore', LiveScore),
		() => ({ path: '/v2/json/livescore/all', list: 'livescore' }),
		noted('livescore', 'No live score now. Not every sport has them.', 500),
	),
	'livescores.listBySport': operation(
		'List the live scores of one sport, 100 at most. The list also has matches of today that have not started or are over: strStatus and strProgress say which, such as NS, 1H, HT or FT, and sometimes only one of the two is filled. Times are in UTC, except `updated`. Not every sport and league has live scores, so an empty list does not mean that nothing is on.',
		z.strictObject({
			sport: sportName.describe(
				'Sport, such as Soccer, Basketball or Ice Hockey. Sports have the names of reference.listSports: Soccer and American Football, not Football.',
			),
		}),
		listOf('livescore', LiveScore),
		({ sport }) => ({ path: `/v2/json/livescore/${sport}`, list: 'livescore' }),
		noted(
			'livescore',
			'No live score now. Not every sport has them, and a sport that does not exist gives an empty list too. Sports have the names of reference.listSports: Soccer and American Football, not Football.',
			100,
		),
	),
	'livescores.listByLeague': operation(
		'List the live scores of one league, 100 at most. The list also has matches of today that have not started or are over: strStatus and strProgress say which, such as NS, 1H, HT or FT, and sometimes only one of the two is filled. Times are in UTC, except `updated`. Not every sport and league has live scores, so an empty list does not mean that nothing is on.',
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
		noted('livescore', 'No live score now. Not every league has them.', 100),
	),
	'tv.listByDay': operation(
		'List the TV broadcasts on one day. The docs of TheSportsDB name a limit of 100, and some replies have more. Days and times are in UTC.',
		z.strictObject({ date: z.iso.date().describe('Day, such as 2024-06-22.') }),
		listOf('filter', TvEvent),
		({ date }) => ({ path: `/v2/json/filter/tv/day/${date}`, list: 'filter' }),
		noted(
			'filter',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
			100,
		),
	),
	'tv.listByCountry': operation(
		'List the TV broadcasts in one country. The docs of TheSportsDB name a limit of 100, and some replies have more. Days and times are in UTC.',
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
		noted(
			'filter',
			'No broadcast is listed. Write the full name of the country, such as United Kingdom.',
			100,
		),
	),
	'tv.listBySport': operation(
		'List the TV broadcasts of one sport. The docs of TheSportsDB name a limit of 100, and some replies have more. Days and times are in UTC.',
		z.strictObject({
			sport: name.describe(
				'Sport, such as Motorsport. Sports have the names of reference.listSports: Soccer and American Football, not Football.',
			),
		}),
		listOf('filter', TvEvent),
		({ sport }) => ({
			path: `/v2/json/filter/tv/sport/${sport}`,
			list: 'filter',
		}),
		noted(
			'filter',
			'No broadcast is listed. Sports have the names of reference.listSports: Soccer and American Football, not Football.',
			100,
		),
	),
	'tv.listByChannel': operation(
		'List the TV broadcasts on one channel. The docs of TheSportsDB name a limit of 100, and some replies have more. Days and times are in UTC.',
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
		noted(
			'filter',
			'No broadcast is listed. Write the name of the channel as TheSportsDB does: events.listTv shows the names.',
			100,
		),
	),
	'venues.search': operation(
		'Search stadiums and other venues by name. Returns 10 at most.',
		z.strictObject({
			name: name.describe('Name of the venue, such as Wembley.'),
		}),
		listOf('search', VenueHit),
		({ name }) => ({ path: `/v2/json/search/venue/${name}`, list: 'search' }),
		noted('search', 'Nothing has this name. Try the full name in English.', 10),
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
		noted(
			'all',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
		),
	),
	'reference.listCountries': operation(
		'List the countries, with their codes.',
		z.strictObject({}),
		listOf('all', Country),
		() => ({ path: '/v2/json/all/countries', list: 'all' }),
		noted(
			'all',
			'TheSportsDB has nothing here. Fans fill it in, so that does not mean that there is nothing.',
		),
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
// As above: each entry keeps its own ID.
export const theSportsDBEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
// As above: each entry keeps its own ID.
export const theSportsDBEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
// As above: each entry keeps its own ID.
export const theSportsDBEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };
