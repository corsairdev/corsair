import { createCorsair } from 'corsair/core';
import { thesportsdb } from './index';

const wire: Record<
	string,
	{ args: object; reply: object }
> = require('./wire.json');
const { api } = createCorsair({
	plugins: [thesportsdb({ key: '4817263950', permissions: { mode: 'open' } })],
}).thesportsdb;
afterEach(() => jest.restoreAllMocks());

// The published examples of six addresses belong to another request. This keeps every reply next to its own one.
it.each([
	['leagues.search', { strLeague: 'English Premier League' }],
	['leagues.get', { idLeague: '4328', strLeague: 'English Premier League' }],
	['leagues.listBySport', { strSport: 'Basketball' }],
	['leagues.getTable', { idLeague: '4328', strSeason: '2020-2021' }],
	['teams.search', { idTeam: '133612', strTeam: 'Manchester United' }],
	['teams.get', { idTeam: '133597', strTeam: 'Birmingham' }],
	['teams.listByLeague', { idLeague: '4328' }],
	['teams.listEquipment', { idTeam: '133597' }],
	['players.search', { strPlayer: 'Harry Kane' }],
	['players.get', { idPlayer: '34172575', strPlayer: 'Junior Messias' }],
	['players.listByTeam', { idTeam: '133604', strTeam: 'Arsenal' }],
	['players.listStats', { strPlayer: 'Cristiano Ronaldo' }],
	['players.listContracts', { strPlayer: 'Cristiano Ronaldo' }],
	['players.listHonours', { strPlayer: 'Cristiano Ronaldo' }],
	['players.listMilestones', { strPlayer: 'Cristiano Ronaldo' }],
	['players.listFormerTeams', { strPlayer: 'Cristiano Ronaldo' }],
	['events.search', { strEvent: 'Argentina vs France' }],
	['events.get', { idEvent: '441613', strEvent: 'Liverpool vs Swansea' }],
	['events.getLineup', { idEvent: '1937584' }],
	['events.listResults', { idEvent: '652890' }],
	['events.listStats', { idEvent: '1937584' }],
	['events.listTimeline', { idEvent: '1937584' }],
	['events.listTv', { idEvent: '584911' }],
	['events.getHighlights', { idEvent: '2044892' }],
	['events.listByDay', { dateEvent: '2014-10-10', strSport: 'Soccer' }],
	['schedule.listNext', { idLeague: '4328' }],
	['schedule.listPrevious', { idLeague: '4328' }],
	['schedule.listTeamSeason', { strEvent: /Manchester United/ }],
	['livescores.listBySport', { strSport: 'Soccer' }],
	['livescores.listByLeague', { idLeague: '4626' }],
	['tv.listByDay', { dateEvent: '2024-06-22' }],
	['tv.listByCountry', { strCountry: 'United Kingdom' }],
	['tv.listBySport', { strSport: 'Motorsport' }],
	['tv.listByChannel', { strChannel: 'Sky Sports Main Event' }],
	['venues.search', { strVenue: /Wembley/ }],
	['venues.get', { idVenue: '15910', strVenue: 'Guldfågeln Arena' }],
])('%s returns the record that was asked for', async (id, record) => {
	const { args, reply } = wire[id] ?? { args: {}, reply: {} };
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(JSON.stringify(reply)));
	const [group = '', action = ''] = id.split('.');
	const found = await Reflect.get(Reflect.get(api, group), action)(args);
	const [rows] = Object.values(found).filter(Array.isArray);
	expect(rows?.length).toBeGreaterThan(0);
	for (const row of rows ?? []) {
		for (const [field, value] of Object.entries(record))
			expect(row[field]).toEqual(
				value instanceof RegExp ? expect.stringMatching(value) : value,
			);
	}
});
