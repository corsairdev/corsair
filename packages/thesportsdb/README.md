# @corsair-dev/thesportsdb

Look up sports leagues, teams, players and events, with live scores, schedules, results, line-ups and TV listings.

## Install

```bash
pnpm add @corsair-dev/thesportsdb
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `events.get` | `thesportsdb.api.events.get` | `read` | Read one event: teams, score, time, place, round and pictures. Days and times are in UTC, so a match on an evening in the Americas can be listed under the next day. dateEventLocal and strTimeLocal have the local ones where they are known. |
| `events.getHighlights` | `thesportsdb.api.events.getHighlights` | `read` | Read the link to the highlights video of an event. |
| `events.getLineup` | `thesportsdb.api.events.getLineup` | `read` | Read the line-ups of a match, with positions and substitutes. |
| `events.listByDay` | `thesportsdb.api.events.listByDay` | `read` | List the events of a day, for one sport or league, 1500 at most. Days and times are in UTC, so a match on an evening in the Americas can be listed under the next day. dateEventLocal and strTimeLocal have the local ones where they are known. For an evening in the Americas, read that day and the next one. |
| `events.listHighlights` | `thesportsdb.api.events.listHighlights` | `read` | List the events of a day that have a highlights video, 50 at most. The day is in UTC. |
| `events.listResults` | `thesportsdb.api.events.listResults` | `read` | List the result of each player or driver in an event, such as places and times of a race. |
| `events.listStats` | `thesportsdb.api.events.listStats` | `read` | List the statistics of a match, such as shots and possession. |
| `events.listTimeline` | `thesportsdb.api.events.listTimeline` | `read` | List what happened in a match: goals, cards and substitutions. |
| `events.listTv` | `thesportsdb.api.events.listTv` | `read` | List the TV channels that show an event. Times are in UTC. |
| `events.search` | `thesportsdb.api.events.search` | `read` | Search matches, races and other events by name. Returns 10 at most and has no next page, so two teams that often meet need the date in the name. Days and times are in UTC, so a match on an evening in the Americas can be listed under the next day. dateEventLocal and strTimeLocal have the local ones where they are known. |
| `leagues.get` | `thesportsdb.api.leagues.get` | `read` | Read one league: country, first season, description, website, TV rights and pictures. |
| `leagues.getTable` | `thesportsdb.api.leagues.getTable` | `read` | Read the standings of a league. Only the featured soccer leagues have a table. |
| `leagues.list` | `thesportsdb.api.leagues.list` | `read` | List every league, 3000 at most. |
| `leagues.listBySport` | `thesportsdb.api.leagues.listBySport` | `read` | List the leagues of one sport. |
| `leagues.listSeasons` | `thesportsdb.api.leagues.listSeasons` | `read` | List the seasons of a league, such as 2023-2024. |
| `leagues.search` | `thesportsdb.api.leagues.search` | `read` | Search leagues and competitions by name. Returns 10 at most. |
| `livescores.list` | `thesportsdb.api.livescores.list` | `read` | List the live scores of all sports, 500 at most. The list also has matches of today that have not started or are over: strStatus and strProgress say which, such as NS, 1H, HT or FT, and sometimes only one of the two is filled. Times are in UTC, except `updated`. Not every sport and league has live scores, so an empty list does not mean that nothing is on. |
| `livescores.listByLeague` | `thesportsdb.api.livescores.listByLeague` | `read` | List the live scores of one league, 100 at most. The list also has matches of today that have not started or are over: strStatus and strProgress say which, such as NS, 1H, HT or FT, and sometimes only one of the two is filled. Times are in UTC, except `updated`. Not every sport and league has live scores, so an empty list does not mean that nothing is on. |
| `livescores.listBySport` | `thesportsdb.api.livescores.listBySport` | `read` | List the live scores of one sport, 100 at most. The list also has matches of today that have not started or are over: strStatus and strProgress say which, such as NS, 1H, HT or FT, and sometimes only one of the two is filled. Times are in UTC, except `updated`. Not every sport and league has live scores, so an empty list does not mean that nothing is on. |
| `players.get` | `thesportsdb.api.players.get` | `read` | Read one player: team, position, nationality, birth, height, wage, description and pictures. Fans enter these data by hand, so check a figure such as strWage before you quote it. |
| `players.listByTeam` | `thesportsdb.api.players.listByTeam` | `read` | List the players of a team. |
| `players.listContracts` | `thesportsdb.api.players.listContracts` | `read` | List the contracts of a player, with team, years and wage. Fans enter these data by hand, so check a figure such as strWage before you quote it. |
| `players.listFormerTeams` | `thesportsdb.api.players.listFormerTeams` | `read` | List the teams a player was in before, with the transfers. Fans enter these data by hand, so check a figure such as strWage before you quote it. |
| `players.listHonours` | `thesportsdb.api.players.listHonours` | `read` | List the titles and awards of a player. |
| `players.listMilestones` | `thesportsdb.api.players.listMilestones` | `read` | List the milestones of a player, such as a hundredth match. |
| `players.listStats` | `thesportsdb.api.players.listStats` | `read` | List the statistics of a player, by season and competition. Fans enter these data by hand, so check a figure such as strWage before you quote it. |
| `players.search` | `thesportsdb.api.players.search` | `read` | Search players by name. Returns 10 at most. |
| `reference.listCountries` | `thesportsdb.api.reference.listCountries` | `read` | List the countries, with their codes. |
| `reference.listSports` | `thesportsdb.api.reference.listSports` | `read` | List the sports, with their IDs. |
| `schedule.listLeagueSeason` | `thesportsdb.api.schedule.listLeagueSeason` | `read` | List all events of a league in one season, 3000 at most. Days and times are in UTC, so a match on an evening in the Americas can be listed under the next day. dateEventLocal and strTimeLocal have the local ones where they are known. |
| `schedule.listNext` | `thesportsdb.api.schedule.listNext` | `read` | List the next events of a league, team or venue, about ten at most. Days and times are in UTC, so a match on an evening in the Americas can be listed under the next day. dateEventLocal and strTimeLocal have the local ones where they are known. |
| `schedule.listPrevious` | `thesportsdb.api.schedule.listPrevious` | `read` | List the last events of a league, team or venue, about ten at most, with scores. Days and times are in UTC, so a match on an evening in the Americas can be listed under the next day. dateEventLocal and strTimeLocal have the local ones where they are known. |
| `schedule.listTeamSeason` | `thesportsdb.api.schedule.listTeamSeason` | `read` | List all events of a team in this season, 250 at most. Days and times are in UTC, so a match on an evening in the Americas can be listed under the next day. dateEventLocal and strTimeLocal have the local ones where they are known. |
| `teams.get` | `thesportsdb.api.teams.get` | `read` | Read one team: stadium, league, year of foundation, description, colours, links and pictures. |
| `teams.listByLeague` | `thesportsdb.api.teams.listByLeague` | `read` | List the teams of a league. |
| `teams.listEquipment` | `thesportsdb.api.teams.listEquipment` | `read` | List the kits of a team, now and in past seasons, with pictures. |
| `teams.search` | `thesportsdb.api.teams.search` | `read` | Search teams by name. Returns 10 at most. |
| `tv.listByChannel` | `thesportsdb.api.tv.listByChannel` | `read` | List the TV broadcasts on one channel. The docs of TheSportsDB name a limit of 100, and some replies have more. Days and times are in UTC. |
| `tv.listByCountry` | `thesportsdb.api.tv.listByCountry` | `read` | List the TV broadcasts in one country. The docs of TheSportsDB name a limit of 100, and some replies have more. Days and times are in UTC. |
| `tv.listByDay` | `thesportsdb.api.tv.listByDay` | `read` | List the TV broadcasts on one day. The docs of TheSportsDB name a limit of 100, and some replies have more. Days and times are in UTC. |
| `tv.listBySport` | `thesportsdb.api.tv.listBySport` | `read` | List the TV broadcasts of one sport. The docs of TheSportsDB name a limit of 100, and some replies have more. Days and times are in UTC. |
| `venues.get` | `thesportsdb.api.venues.get` | `read` | Read one venue: place, capacity, cost, description and pictures. |
| `venues.search` | `thesportsdb.api.venues.search` | `read` | Search stadiums and other venues by name. Returns 10 at most. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/thesportsdb

## License

Apache-2.0
