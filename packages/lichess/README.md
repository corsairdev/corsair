# @corsair-dev/lichess

Read player profiles, ratings, teams, FIDE records, event calendars and standings. Manage follows, blocks and team membership.

## Install

```bash
pnpm add @corsair-dev/lichess
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.kidMode` | `lichess.api.account.kidMode` | `read` | Check whether child protection is enabled on your account. |
| `account.me` | `lichess.api.account.me` | `read` | Read the account connected to this token. |
| `account.preferences` | `lichess.api.account.preferences` | `read` | Read your display and interface preferences. |
| `arenas.byPlayer` | `lichess.api.arenas.byPlayer` | `read` | Read arenas a player organized, most recent first. |
| `arenas.get` | `lichess.api.arenas.get` | `read` | Read event details and a page of arena standings. |
| `arenas.played` | `lichess.api.arenas.played` | `read` | Read arena participation and player rank. |
| `arenas.results` | `lichess.api.arenas.results` | `read` | Read the arena ranking, scores and performance. |
| `arenas.schedule` | `lichess.api.arenas.schedule` | `read` | Read upcoming, active and recently finished arenas. |
| `arenas.teamStandings` | `lichess.api.arenas.teamStandings` | `read` | Read team battle standings. |
| `broadcasts.byPlayer` | `lichess.api.broadcasts.byPlayer` | `read` | Browse broadcasts organized by a player. |
| `broadcasts.search` | `lichess.api.broadcasts.search` | `read` | Search the broadcast directory for events. |
| `broadcasts.top` | `lichess.api.broadcasts.top` | `read` | Read the broadcast calendar and older tournament pages. |
| `events.simuls` | `lichess.api.events.simuls` | `read` | Read the calendar of simultaneous exhibitions. |
| `fide.get` | `lichess.api.fide.get` | `read` | Look up a FIDE record by federation ID. |
| `fide.ratings` | `lichess.api.fide.ratings` | `read` | Read monthly FIDE rating history encoded as year, month and rating. |
| `fide.search` | `lichess.api.fide.search` | `read` | Find FIDE records by a player name. |
| `players.activity` | `lichess.api.players.activity` | `read` | Read the recent public activity timeline of a player. |
| `players.autocomplete` | `lichess.api.players.autocomplete` | `read` | Suggest usernames, optionally with profile summaries or restricted to a team. |
| `players.get` | `lichess.api.players.get` | `read` | Read a public profile, ratings, counts and optional trophies. |
| `players.headToHead` | `lichess.api.players.headToHead` | `read` | Read the two players’ cumulative scores and number of completed games. |
| `players.leaderboards` | `lichess.api.players.leaderboards` | `read` | Read the top ten players by category. |
| `players.performance` | `lichess.api.players.performance` | `read` | Read rating, percentile and aggregate statistics for one category. |
| `players.ratings` | `lichess.api.players.ratings` | `read` | Read daily ratings by category. Months in the returned tuples are zero-based. |
| `players.status` | `lichess.api.players.status` | `read` | Check availability for up to 100 usernames. |
| `players.streamers` | `lichess.api.players.streamers` | `read` | List currently active streamers. |
| `players.top` | `lichess.api.players.top` | `read` | Read the top players for one category. |
| `relationships.block` | `lichess.api.relationships.block` | `destructive` | Block a player on your account. |
| `relationships.follow` | `lichess.api.relationships.follow` | `destructive` | Follow a player on your account. |
| `relationships.following` | `lichess.api.relationships.following` | `read` | Read the stream of players you follow. |
| `relationships.unblock` | `lichess.api.relationships.unblock` | `write` | Unblock a player on your account. |
| `relationships.unfollow` | `lichess.api.relationships.unfollow` | `destructive` | Unfollow a player on your account. |
| `swiss.get` | `lichess.api.swiss.get` | `read` | Read a Swiss tournament’s schedule, rounds and player count. |
| `swiss.results` | `lichess.api.swiss.results` | `read` | Read the swiss ranking, scores and performance. |
| `teams.accept` | `lichess.api.teams.accept` | `destructive` | Accept a membership request. |
| `teams.arenas` | `lichess.api.teams.arenas` | `read` | Read arena tournaments hosted by a team. |
| `teams.decline` | `lichess.api.teams.decline` | `destructive` | Decline a membership request. |
| `teams.forPlayer` | `lichess.api.teams.forPlayer` | `read` | Read the teams a player belongs to. |
| `teams.get` | `lichess.api.teams.get` | `read` | Read a team description, leaders and membership count. |
| `teams.join` | `lichess.api.teams.join` | `destructive` | Join an open team or submit a membership request. Password-protected teams must be joined on Lichess. |
| `teams.kick` | `lichess.api.teams.kick` | `destructive` | Remove one player from a team you lead. |
| `teams.leave` | `lichess.api.teams.leave` | `destructive` | Leave a team you belong to. |
| `teams.members` | `lichess.api.teams.members` | `read` | Read members in reverse join order. Large teams may exceed the response limit. |
| `teams.news` | `lichess.api.teams.news` | `read` | Read the updates of one team. |
| `teams.popular` | `lichess.api.teams.popular` | `read` | Page through popular teams. |
| `teams.requests` | `lichess.api.teams.requests` | `read` | Review pending or declined membership requests. |
| `teams.search` | `lichess.api.teams.search` | `read` | Find teams by keyword. |
| `teams.swiss` | `lichess.api.teams.swiss` | `read` | Read swiss tournaments hosted by a team. |
| `teams.updates` | `lichess.api.teams.updates` | `read` | Read updates from your teams. |

## Auth

Public reads can be anonymous. When configured, credentials also apply to public reads. Store a scoped access token for account operations. Store credentials for each tenant or account before its first authenticated call.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/lichess

## License

Apache-2.0
