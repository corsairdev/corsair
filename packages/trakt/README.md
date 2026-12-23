# @corsair-dev/trakt

Discover movies, series and people. Manage Trakt watchlists, ratings, viewing history, collections and personal lists.

## Install

```bash
pnpm add @corsair-dev/trakt
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `calendars.dvd` | `trakt.api.calendars.dvd` | `read` | Read dvd release dates across all titles or your calendar. |
| `calendars.finales` | `trakt.api.calendars.finales` | `read` | Read shows finales release dates across all titles or your calendar. |
| `calendars.movies` | `trakt.api.calendars.movies` | `read` | Read movies release dates across all titles or your calendar. |
| `calendars.newShows` | `trakt.api.calendars.newShows` | `read` | Read shows new release dates across all titles or your calendar. |
| `calendars.premieres` | `trakt.api.calendars.premieres` | `read` | Read shows premieres release dates across all titles or your calendar. |
| `calendars.shows` | `trakt.api.calendars.shows` | `read` | Read shows release dates across all titles or your calendar. |
| `catalog.countries` | `trakt.api.catalog.countries` | `read` | Read supported countries for movies or shows. |
| `catalog.genres` | `trakt.api.catalog.genres` | `read` | Read supported genres for movies or shows. |
| `catalog.languages` | `trakt.api.catalog.languages` | `read` | Read supported languages for movies or shows. |
| `episodes.get` | `trakt.api.episodes.get` | `read` | Get information about a single episode. |
| `episodes.people` | `trakt.api.episodes.people` | `read` | Read episode people. |
| `episodes.ratings` | `trakt.api.episodes.ratings` | `read` | Read episode ratings. |
| `episodes.stats` | `trakt.api.episodes.stats` | `read` | Read episode stats. |
| `episodes.translations` | `trakt.api.episodes.translations` | `read` | Read episode translations. |
| `lists.addItems` | `trakt.api.lists.addItems` | `write` | Add personal list entries using title IDs. |
| `lists.create` | `trakt.api.lists.create` | `write` | Create a personal list. |
| `lists.delete` | `trakt.api.lists.delete` | `destructive` | Delete a personal list. |
| `lists.get` | `trakt.api.lists.get` | `read` | Read one of your personal lists, or a 204 marker when it does not exist. |
| `lists.items` | `trakt.api.lists.items` | `read` | Read sorted entries in a personal list. |
| `lists.mine` | `trakt.api.lists.mine` | `read` | Read your personal lists. |
| `lists.removeItems` | `trakt.api.lists.removeItems` | `destructive` | Remove personal list entries using title IDs. |
| `lists.update` | `trakt.api.lists.update` | `write` | Update a personal list. |
| `movies.aliases` | `trakt.api.movies.aliases` | `read` | List alternative release titles. |
| `movies.anticipated` | `trakt.api.movies.anticipated` | `read` | Discover most anticipated movies. |
| `movies.boxOffice` | `trakt.api.movies.boxOffice` | `read` | Read the weekend box office ranking. |
| `movies.collected` | `trakt.api.movies.collected` | `read` | Rank movies by how often they are collected over a period. |
| `movies.favorited` | `trakt.api.movies.favorited` | `read` | Rank movies by how often they are favorited over a period. |
| `movies.get` | `trakt.api.movies.get` | `read` | Look up a movie by Trakt ID or slug. |
| `movies.people` | `trakt.api.movies.people` | `read` | Read cast and crew credits. |
| `movies.played` | `trakt.api.movies.played` | `read` | Rank movies by how often they are played over a period. |
| `movies.popular` | `trakt.api.movies.popular` | `read` | Discover popular movies. |
| `movies.ratings` | `trakt.api.movies.ratings` | `read` | Read the score, vote count and distribution. |
| `movies.related` | `trakt.api.movies.related` | `read` | Read similar movies. |
| `movies.releases` | `trakt.api.movies.releases` | `read` | List movie release dates and certifications for a country. |
| `movies.stats` | `trakt.api.movies.stats` | `read` | Read watchers, plays and community activity counts. |
| `movies.translations` | `trakt.api.movies.translations` | `read` | Read translated titles and overviews. |
| `movies.trending` | `trakt.api.movies.trending` | `read` | Discover trending movies. |
| `movies.videos` | `trakt.api.movies.videos` | `read` | Find trailers and related video links. |
| `movies.watched` | `trakt.api.movies.watched` | `read` | Rank movies by how often they are watched over a period. |
| `people.get` | `trakt.api.people.get` | `read` | Look up a person and their biography. |
| `people.movies` | `trakt.api.people.movies` | `read` | Find credits for movies. |
| `people.shows` | `trakt.api.people.shows` | `read` | Find credits for shows. |
| `recommendations.movies` | `trakt.api.recommendations.movies` | `read` | Get personal movie recommendations. |
| `recommendations.shows` | `trakt.api.recommendations.shows` | `read` | Get personal show recommendations. |
| `search.byId` | `trakt.api.search.byId` | `read` | Resolve an external or Trakt ID to titles and people. |
| `search.text` | `trakt.api.search.text` | `read` | Search one or more media types using free text. |
| `seasons.episodes` | `trakt.api.seasons.episodes` | `read` | List episodes in a season. |
| `seasons.get` | `trakt.api.seasons.get` | `read` | Get information about a single season. |
| `seasons.list` | `trakt.api.seasons.list` | `read` | List all seasons of a show. |
| `seasons.people` | `trakt.api.seasons.people` | `read` | Read season people. |
| `seasons.ratings` | `trakt.api.seasons.ratings` | `read` | Read season ratings. |
| `seasons.stats` | `trakt.api.seasons.stats` | `read` | Read season stats. |
| `seasons.translations` | `trakt.api.seasons.translations` | `read` | Read season translations. |
| `shows.aliases` | `trakt.api.shows.aliases` | `read` | List alternative release titles. |
| `shows.anticipated` | `trakt.api.shows.anticipated` | `read` | Discover most anticipated shows. |
| `shows.collected` | `trakt.api.shows.collected` | `read` | Rank shows by how often they are collected over a period. |
| `shows.collectionProgress` | `trakt.api.shows.collectionProgress` | `read` | Get your collection progress by season. |
| `shows.favorited` | `trakt.api.shows.favorited` | `read` | Rank shows by how often they are favorited over a period. |
| `shows.get` | `trakt.api.shows.get` | `read` | Look up a show by Trakt ID or slug. |
| `shows.lastEpisode` | `trakt.api.shows.lastEpisode` | `read` | Get the last episode, or a 204 marker when none exists. |
| `shows.nextEpisode` | `trakt.api.shows.nextEpisode` | `read` | Get the next episode, or a 204 marker when none exists. |
| `shows.people` | `trakt.api.shows.people` | `read` | Read cast and crew credits. |
| `shows.played` | `trakt.api.shows.played` | `read` | Rank shows by how often they are played over a period. |
| `shows.popular` | `trakt.api.shows.popular` | `read` | Discover popular shows. |
| `shows.ratings` | `trakt.api.shows.ratings` | `read` | Read the score, vote count and distribution. |
| `shows.related` | `trakt.api.shows.related` | `read` | Read similar shows. |
| `shows.stats` | `trakt.api.shows.stats` | `read` | Read watchers, plays and community activity counts. |
| `shows.translations` | `trakt.api.shows.translations` | `read` | Read translated titles and overviews. |
| `shows.trending` | `trakt.api.shows.trending` | `read` | Discover trending shows. |
| `shows.videos` | `trakt.api.shows.videos` | `read` | Find trailers and related video links. |
| `shows.watched` | `trakt.api.shows.watched` | `read` | Rank shows by how often they are watched over a period. |
| `shows.watchProgress` | `trakt.api.shows.watchProgress` | `read` | Get your watched progress by season. |
| `sync.activities` | `trakt.api.sync.activities` | `read` | Get timestamps to detect activity since the last sync. |
| `sync.addCollection` | `trakt.api.sync.addCollection` | `write` | Add entries to your collection. When updating metadata, include every value to keep because Trakt clears omitted fields. Inspect not_found before assuming success. |
| `sync.addFavorites` | `trakt.api.sync.addFavorites` | `write` | Add entries to your favorites. Inspect not_found before assuming success. |
| `sync.addHistory` | `trakt.api.sync.addHistory` | `destructive` | Add entries to your history. Inspect not_found before assuming success. |
| `sync.addRatings` | `trakt.api.sync.addRatings` | `write` | Add entries to your ratings. Inspect not_found before assuming success. |
| `sync.addWatchlist` | `trakt.api.sync.addWatchlist` | `write` | Add entries to your watchlist. Inspect not_found before assuming success. |
| `sync.allRatings` | `trakt.api.sync.allRatings` | `read` | Read your ratings across all titles. |
| `sync.collection` | `trakt.api.sync.collection` | `read` | Read movies and shows in your collection. |
| `sync.favorites` | `trakt.api.sync.favorites` | `read` | Read your favorites in the requested order. |
| `sync.history` | `trakt.api.sync.history` | `read` | Read viewing history for a specific title. |
| `sync.playback` | `trakt.api.sync.playback` | `read` | Read paused playback positions. |
| `sync.ratings` | `trakt.api.sync.ratings` | `read` | Read your ratings by category and score. |
| `sync.recent` | `trakt.api.sync.recent` | `read` | Page through recent plays across all titles. |
| `sync.removeCollection` | `trakt.api.sync.removeCollection` | `destructive` | Remove entries from your collection. Inspect not_found before assuming success. |
| `sync.removeFavorites` | `trakt.api.sync.removeFavorites` | `destructive` | Remove entries from your favorites. Inspect not_found before assuming success. |
| `sync.removeHistory` | `trakt.api.sync.removeHistory` | `destructive` | Remove entries from your history. Inspect not_found before assuming success. |
| `sync.removePlayback` | `trakt.api.sync.removePlayback` | `destructive` | Delete a saved playback position. |
| `sync.removeRatings` | `trakt.api.sync.removeRatings` | `destructive` | Remove entries from your ratings. Inspect not_found before assuming success. |
| `sync.removeWatchlist` | `trakt.api.sync.removeWatchlist` | `destructive` | Remove entries from your watchlist. Inspect not_found before assuming success. |
| `sync.watched` | `trakt.api.sync.watched` | `read` | Read watched movies or shows and play counts. |
| `sync.watchlist` | `trakt.api.sync.watchlist` | `read` | Read your watchlist in the requested order. |
| `users.get` | `trakt.api.users.get` | `read` | Read a public profile by username or slug. |
| `users.me` | `trakt.api.users.me` | `read` | Read your profile and account preferences without contact details. |
| `users.stats` | `trakt.api.users.stats` | `read` | Read a profile’s viewing statistics. |

## Auth

Auth: sign-in through Corsair Hub (`managed`), OAuth 2.0 with your own Trakt app (`oauth_2`), or an app's client ID (`api_key`, the default). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/trakt

## License

Apache-2.0
