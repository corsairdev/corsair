# @corsair-dev/rawg

RAWG plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/rawg
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `creatorRoles.list` | `rawg.api.creatorRoles.list` | `read` | List the creator positions RAWG uses (writer, composer, director...). |
| `creators.get` | `rawg.api.creators.get` | `read` | Get one creator by id or slug, with description, rating and game count. |
| `creators.list` | `rawg.api.creators.list` | `read` | List game creators (people) with their positions and best-known games. |
| `developers.get` | `rawg.api.developers.get` | `read` | Get one developer by id or slug, with description and game count. |
| `developers.list` | `rawg.api.developers.list` | `read` | List game developers with game counts. |
| `games.achievements` | `rawg.api.games.achievements` | `read` | List a game's achievements with name, description, image and the percent of players who earned each. |
| `games.additions` | `rawg.api.games.additions` | `read` | List a game's DLCs, GOTY and other editions, and companion apps. |
| `games.developmentTeam` | `rawg.api.games.developmentTeam` | `read` | List the people credited on a game's development team, with their positions. |
| `games.get` | `rawg.api.games.get` | `read` | Get one game by id or slug: description, release date, ratings, Metacritic score and URL, website, platforms with requirements, developers, publishers, genres, tags and counts of screenshots, trailers and achievements. |
| `games.list` | `rawg.api.games.list` | `read` | Search and filter the game catalog (by name, platform, store, genre, tag, developer, publisher, creator, release date, Metacritic score), one page at a time. Returns each game with rating, release date, platforms, genres, tags and stores. |
| `games.movies` | `rawg.api.games.movies` | `read` | List a game's trailers with preview image and video URLs. |
| `games.parentGames` | `rawg.api.games.parentGames` | `read` | List the parent games of a DLC or edition. |
| `games.reddit` | `rawg.api.games.reddit` | `read` | List the newest posts from the game's subreddit. |
| `games.screenshots` | `rawg.api.games.screenshots` | `read` | List a game's screenshots (image URL, width, height). |
| `games.series` | `rawg.api.games.series` | `read` | List the other games in the same series. |
| `games.stores` | `rawg.api.games.stores` | `read` | List links to the stores that sell the game (store id and URL). |
| `games.suggested` | `rawg.api.games.suggested` | `read` | List games that look like this one. RAWG serves this to business and enterprise API plans only; other keys get an error. |
| `games.twitch` | `rawg.api.games.twitch` | `read` | List Twitch streams linked to the game. RAWG serves this to business and enterprise API plans only; other keys get an error. |
| `games.youtube` | `rawg.api.games.youtube` | `read` | List YouTube videos linked to the game. RAWG serves this to business and enterprise API plans only; other keys get an error. |
| `genres.get` | `rawg.api.genres.get` | `read` | Get one genre by id or slug, with description and game count. |
| `genres.list` | `rawg.api.genres.list` | `read` | List genres with game counts and a few top games each. |
| `platforms.get` | `rawg.api.platforms.get` | `read` | Get one platform by id or slug, with description, game count and release years. |
| `platforms.list` | `rawg.api.platforms.list` | `read` | List platforms (PC, PlayStation 5, Nintendo Switch...) with game counts and release years. |
| `platforms.parents` | `rawg.api.platforms.parents` | `read` | List parent platforms (PlayStation, Xbox, Nintendo...) with the platforms under each. |
| `publishers.get` | `rawg.api.publishers.get` | `read` | Get one publisher by id or slug, with description and game count. |
| `publishers.list` | `rawg.api.publishers.list` | `read` | List game publishers with game counts. |
| `stores.get` | `rawg.api.stores.get` | `read` | Get one store by id or slug, with description, domain and game count. |
| `stores.list` | `rawg.api.stores.list` | `read` | List storefronts (Steam, PlayStation Store, GOG...) with domains and game counts. |
| `tags.get` | `rawg.api.tags.get` | `read` | Get one tag by id or slug, with description and game count. |
| `tags.list` | `rawg.api.tags.list` | `read` | List tags (singleplayer, open world...) with game counts. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/rawg

## License

Apache-2.0
