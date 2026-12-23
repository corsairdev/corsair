# @corsair-dev/trakt

Discover movies, series and people. Track what you watch, and manage Trakt watchlists, ratings, history, collections, lists, comments and notes.

## Install

```bash
pnpm add @corsair-dev/trakt
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `calendars.dvd` | `trakt.api.calendars.dvd` | `read` | Read dvd release dates across all titles or your calendar. |
| `calendars.finales` | `trakt.api.calendars.finales` | `read` | Read shows finales release dates across all titles or your calendar. |
| `calendars.media` | `trakt.api.calendars.media` | `read` | Read movie and episode releases across all titles or your calendar. |
| `calendars.movies` | `trakt.api.calendars.movies` | `read` | Read movies release dates across all titles or your calendar. |
| `calendars.newShows` | `trakt.api.calendars.newShows` | `read` | Read shows new release dates across all titles or your calendar. |
| `calendars.premieres` | `trakt.api.calendars.premieres` | `read` | Read shows premieres release dates across all titles or your calendar. |
| `calendars.shows` | `trakt.api.calendars.shows` | `read` | Read shows release dates across all titles or your calendar. |
| `calendars.streaming` | `trakt.api.calendars.streaming` | `read` | Read streaming releases of movies across all titles or your calendar. |
| `catalog.certifications` | `trakt.api.catalog.certifications` | `read` | Read the age ratings Trakt uses for movies or shows. |
| `catalog.countries` | `trakt.api.catalog.countries` | `read` | Read supported countries for movies or shows. |
| `catalog.genres` | `trakt.api.catalog.genres` | `read` | Read supported genres for movies or shows. |
| `catalog.languages` | `trakt.api.catalog.languages` | `read` | Read supported languages for movies or shows. |
| `catalog.networks` | `trakt.api.catalog.networks` | `read` | Read TV networks and their IDs. |
| `checkin.cancel` | `trakt.api.checkin.cancel` | `write` | Cancel the active check-in. |
| `checkin.start` | `trakt.api.checkin.start` | `write` | Mark a movie or episode as being watched now. It moves to history when it ends. Fails with 409 while another check-in is active. |
| `comments.create` | `trakt.api.comments.create` | `destructive` | Post a public comment on one title or list. Trakt requires at least five words. |
| `comments.delete` | `trakt.api.comments.delete` | `destructive` | Delete one of your comments. Its replies go with it. |
| `comments.get` | `trakt.api.comments.get` | `read` | Read a comment or reply. |
| `comments.item` | `trakt.api.comments.item` | `read` | Read the title or list a comment is about. |
| `comments.like` | `trakt.api.comments.like` | `write` | Like a comment. |
| `comments.likes` | `trakt.api.comments.likes` | `read` | See who liked a comment. |
| `comments.recent` | `trakt.api.comments.recent` | `read` | Read the newest comments across Trakt. |
| `comments.replies` | `trakt.api.comments.replies` | `read` | Read the replies to a comment. |
| `comments.reply` | `trakt.api.comments.reply` | `destructive` | Post a public reply to a comment. |
| `comments.trending` | `trakt.api.comments.trending` | `read` | Read comments with the most activity in the last week across Trakt. |
| `comments.unlike` | `trakt.api.comments.unlike` | `write` | Remove your like from a comment. |
| `comments.update` | `trakt.api.comments.update` | `write` | Edit one of your comments or replies. |
| `comments.updates` | `trakt.api.comments.updates` | `read` | Read recently edited comments across Trakt. |
| `episodes.comments` | `trakt.api.episodes.comments` | `read` | Read comments and reviews on an episode. |
| `episodes.get` | `trakt.api.episodes.get` | `read` | Get information about a single episode. |
| `episodes.lists` | `trakt.api.episodes.lists` | `read` | Find public lists that contain an episode. |
| `episodes.people` | `trakt.api.episodes.people` | `read` | Read episode people. |
| `episodes.ratings` | `trakt.api.episodes.ratings` | `read` | Read episode ratings. |
| `episodes.stats` | `trakt.api.episodes.stats` | `read` | Read episode stats. |
| `episodes.translations` | `trakt.api.episodes.translations` | `read` | Read episode translations. |
| `episodes.videos` | `trakt.api.episodes.videos` | `read` | Find clips for an episode. |
| `episodes.watching` | `trakt.api.episodes.watching` | `read` | See who is watching an episode right now. |
| `hidden.add` | `trakt.api.hidden.add` | `write` | Hide titles from one part of Trakt. The `dropped` section marks shows as dropped. |
| `hidden.list` | `trakt.api.hidden.list` | `read` | Read the titles you hid from one part of Trakt. Trakt lists a dropped show only if you had started it. |
| `hidden.remove` | `trakt.api.hidden.remove` | `write` | Show hidden titles again. |
| `lists.addItems` | `trakt.api.lists.addItems` | `write` | Add personal list entries using title IDs. |
| `lists.comments` | `trakt.api.lists.comments` | `read` | Read comments on a list. |
| `lists.create` | `trakt.api.lists.create` | `write` | Create a personal list. |
| `lists.delete` | `trakt.api.lists.delete` | `destructive` | Delete a personal list. |
| `lists.get` | `trakt.api.lists.get` | `read` | Read one of your personal lists, or a 204 marker when it does not exist. |
| `lists.getPublic` | `trakt.api.lists.getPublic` | `read` | Read any public list by its Trakt ID. |
| `lists.items` | `trakt.api.lists.items` | `read` | Read sorted entries in a personal list. |
| `lists.like` | `trakt.api.lists.like` | `write` | Like a list. |
| `lists.likes` | `trakt.api.lists.likes` | `read` | See who liked a list. |
| `lists.mine` | `trakt.api.lists.mine` | `read` | Read your personal lists. |
| `lists.popular` | `trakt.api.lists.popular` | `read` | Discover the most liked lists of all time. |
| `lists.publicItems` | `trakt.api.lists.publicItems` | `read` | Read sorted entries in any public list. |
| `lists.removeItems` | `trakt.api.lists.removeItems` | `destructive` | Remove personal list entries using title IDs. |
| `lists.reorder` | `trakt.api.lists.reorder` | `write` | Set the order of your lists. Send every list ID. |
| `lists.reorderItems` | `trakt.api.lists.reorderItems` | `write` | Set the order of a list. Send the list item IDs from lists.items. |
| `lists.trending` | `trakt.api.lists.trending` | `read` | Discover lists with the most likes and comments this week. |
| `lists.unlike` | `trakt.api.lists.unlike` | `write` | Remove your like from a list. |
| `lists.update` | `trakt.api.lists.update` | `write` | Update a personal list. |
| `lists.updateItem` | `trakt.api.lists.updateItem` | `write` | Set the note on a list entry, by the list item ID from lists.items. |
| `media.anticipated` | `trakt.api.media.anticipated` | `read` | Discover the most anticipated movies and shows, in one list. |
| `media.popular` | `trakt.api.media.popular` | `read` | Discover the most popular movies and shows, in one list. |
| `media.trending` | `trakt.api.media.trending` | `read` | Discover movies and shows people are watching now, in one list. |
| `movies.aliases` | `trakt.api.movies.aliases` | `read` | List alternative release titles. |
| `movies.anticipated` | `trakt.api.movies.anticipated` | `read` | Discover most anticipated movies. |
| `movies.boxOffice` | `trakt.api.movies.boxOffice` | `read` | Read the weekend box office ranking. |
| `movies.collected` | `trakt.api.movies.collected` | `read` | Rank movies by how often they are collected over a period. |
| `movies.comments` | `trakt.api.movies.comments` | `read` | Read comments and reviews on a movie. |
| `movies.favorited` | `trakt.api.movies.favorited` | `read` | Rank movies by how often they are favorited over a period. |
| `movies.get` | `trakt.api.movies.get` | `read` | Look up a movie by Trakt ID or slug. |
| `movies.lists` | `trakt.api.movies.lists` | `read` | Find public lists that contain a movie. |
| `movies.people` | `trakt.api.movies.people` | `read` | Read cast and crew credits. |
| `movies.played` | `trakt.api.movies.played` | `read` | Rank movies by how often they are played over a period. |
| `movies.popular` | `trakt.api.movies.popular` | `read` | Discover popular movies. |
| `movies.ratings` | `trakt.api.movies.ratings` | `read` | Read the score, vote count and distribution. |
| `movies.related` | `trakt.api.movies.related` | `read` | Read similar movies. |
| `movies.releases` | `trakt.api.movies.releases` | `read` | List movie release dates and certifications for a country. |
| `movies.stats` | `trakt.api.movies.stats` | `read` | Read watchers, plays and community activity counts. |
| `movies.studios` | `trakt.api.movies.studios` | `read` | Read the studios behind a movie. |
| `movies.translations` | `trakt.api.movies.translations` | `read` | Read translated titles and overviews. |
| `movies.trending` | `trakt.api.movies.trending` | `read` | Discover trending movies. |
| `movies.updates` | `trakt.api.movies.updates` | `read` | Find movies changed on Trakt since a date. |
| `movies.videos` | `trakt.api.movies.videos` | `read` | Find trailers and related video links. |
| `movies.watched` | `trakt.api.movies.watched` | `read` | Rank movies by how often they are watched over a period. |
| `movies.watching` | `trakt.api.movies.watching` | `read` | See who is watching a movie right now. |
| `notes.create` | `trakt.api.notes.create` | `write` | Add a note to one title or person. It is private unless privacy says otherwise. |
| `notes.delete` | `trakt.api.notes.delete` | `destructive` | Delete one of your notes. |
| `notes.get` | `trakt.api.notes.get` | `read` | Read one of your notes. |
| `notes.item` | `trakt.api.notes.item` | `read` | Read the title or person a note is about. |
| `notes.update` | `trakt.api.notes.update` | `write` | Edit one of your notes. |
| `people.get` | `trakt.api.people.get` | `read` | Look up a person and their biography. |
| `people.lists` | `trakt.api.people.lists` | `read` | Find public lists that contain a person. |
| `people.movies` | `trakt.api.people.movies` | `read` | Find credits for movies. |
| `people.shows` | `trakt.api.people.shows` | `read` | Find credits for shows. |
| `people.updates` | `trakt.api.people.updates` | `read` | Find people changed on Trakt since a date. |
| `recommendations.hideMovie` | `trakt.api.recommendations.hideMovie` | `write` | Stop recommending a movie to you. |
| `recommendations.hideShow` | `trakt.api.recommendations.hideShow` | `write` | Stop recommending a show to you. |
| `recommendations.movies` | `trakt.api.recommendations.movies` | `read` | Get personal movie recommendations. |
| `recommendations.shows` | `trakt.api.recommendations.shows` | `read` | Get personal show recommendations. |
| `scrobble.pause` | `trakt.api.scrobble.pause` | `write` | Report paused playback and save the position. |
| `scrobble.start` | `trakt.api.scrobble.start` | `write` | Report that playback started or resumed. |
| `scrobble.stop` | `trakt.api.scrobble.stop` | `write` | Report stopped playback. From 80% progress it counts as watched, below that Trakt saves the position. |
| `search.byId` | `trakt.api.search.byId` | `read` | Resolve an external or Trakt ID to titles and people. |
| `search.exact` | `trakt.api.search.exact` | `read` | Find movies or shows whose title matches exactly. |
| `search.text` | `trakt.api.search.text` | `read` | Search one or more media types using free text. |
| `seasons.comments` | `trakt.api.seasons.comments` | `read` | Read comments and reviews on a season. |
| `seasons.episodes` | `trakt.api.seasons.episodes` | `read` | List episodes in a season. |
| `seasons.get` | `trakt.api.seasons.get` | `read` | Get information about a single season. |
| `seasons.list` | `trakt.api.seasons.list` | `read` | List all seasons of a show. |
| `seasons.lists` | `trakt.api.seasons.lists` | `read` | Find public lists that contain a season. |
| `seasons.people` | `trakt.api.seasons.people` | `read` | Read season people. |
| `seasons.ratings` | `trakt.api.seasons.ratings` | `read` | Read season ratings. |
| `seasons.stats` | `trakt.api.seasons.stats` | `read` | Read season stats. |
| `seasons.translations` | `trakt.api.seasons.translations` | `read` | Read season translations. |
| `seasons.videos` | `trakt.api.seasons.videos` | `read` | Find trailers and clips for a season. |
| `seasons.watching` | `trakt.api.seasons.watching` | `read` | See who is watching a season right now. |
| `shows.aliases` | `trakt.api.shows.aliases` | `read` | List alternative release titles. |
| `shows.anticipated` | `trakt.api.shows.anticipated` | `read` | Discover most anticipated shows. |
| `shows.certifications` | `trakt.api.shows.certifications` | `read` | Read a show's age ratings by country. |
| `shows.collected` | `trakt.api.shows.collected` | `read` | Rank shows by how often they are collected over a period. |
| `shows.collectionProgress` | `trakt.api.shows.collectionProgress` | `read` | Get your collection progress by season. |
| `shows.comments` | `trakt.api.shows.comments` | `read` | Read comments and reviews on a show. |
| `shows.favorited` | `trakt.api.shows.favorited` | `read` | Rank shows by how often they are favorited over a period. |
| `shows.get` | `trakt.api.shows.get` | `read` | Look up a show by Trakt ID or slug. |
| `shows.lastEpisode` | `trakt.api.shows.lastEpisode` | `read` | Get the last episode, or a 204 marker when none exists. |
| `shows.lists` | `trakt.api.shows.lists` | `read` | Find public lists that contain a show. |
| `shows.nextEpisode` | `trakt.api.shows.nextEpisode` | `read` | Get the next episode, or a 204 marker when none exists. |
| `shows.people` | `trakt.api.shows.people` | `read` | Read cast and crew credits. |
| `shows.played` | `trakt.api.shows.played` | `read` | Rank shows by how often they are played over a period. |
| `shows.popular` | `trakt.api.shows.popular` | `read` | Discover popular shows. |
| `shows.ratings` | `trakt.api.shows.ratings` | `read` | Read the score, vote count and distribution. |
| `shows.related` | `trakt.api.shows.related` | `read` | Read similar shows. |
| `shows.stats` | `trakt.api.shows.stats` | `read` | Read watchers, plays and community activity counts. |
| `shows.studios` | `trakt.api.shows.studios` | `read` | Read the studios behind a show. |
| `shows.translations` | `trakt.api.shows.translations` | `read` | Read translated titles and overviews. |
| `shows.trending` | `trakt.api.shows.trending` | `read` | Discover trending shows. |
| `shows.updates` | `trakt.api.shows.updates` | `read` | Find shows changed on Trakt since a date. |
| `shows.videos` | `trakt.api.shows.videos` | `read` | Find trailers and related video links. |
| `shows.watched` | `trakt.api.shows.watched` | `read` | Rank shows by how often they are watched over a period. |
| `shows.watching` | `trakt.api.shows.watching` | `read` | See who is watching a show right now. |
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
| `sync.reorderFavorites` | `trakt.api.sync.reorderFavorites` | `write` | Set the order of your favorites. Send the item IDs from sync.favorites. |
| `sync.reorderWatchlist` | `trakt.api.sync.reorderWatchlist` | `write` | Set the order of your watchlist. Send the item IDs from sync.watchlist. |
| `sync.updateFavoritesItem` | `trakt.api.sync.updateFavoritesItem` | `write` | Set the note on a favorites entry, by its item ID from sync.favorites. |
| `sync.updateWatchlistItem` | `trakt.api.sync.updateWatchlistItem` | `write` | Set the note on a watchlist entry, by its item ID from sync.watchlist. |
| `sync.upNext` | `trakt.api.sync.upNext` | `read` | Find the next episode to watch for each show in progress. |
| `sync.watched` | `trakt.api.sync.watched` | `read` | Read watched movies or shows and play counts. |
| `sync.watchedProgress` | `trakt.api.sync.watchedProgress` | `read` | Read how far you are in every show you started. |
| `sync.watchlist` | `trakt.api.sync.watchlist` | `read` | Read your watchlist in the requested order. |
| `users.approveFollow` | `trakt.api.users.approveFollow` | `write` | Let someone follow you, by follow request ID. |
| `users.collaborations` | `trakt.api.users.collaborations` | `read` | Read the lists a user can add to as a collaborator. |
| `users.collection` | `trakt.api.users.collection` | `read` | Read a user's collected movies or shows. |
| `users.comments` | `trakt.api.users.comments` | `read` | Read a user's comments. |
| `users.denyFollow` | `trakt.api.users.denyFollow` | `destructive` | Turn down a follow request by its ID. |
| `users.favorites` | `trakt.api.users.favorites` | `read` | Read a user's favorite movies or shows. |
| `users.follow` | `trakt.api.users.follow` | `write` | Follow a user. A private account has to approve it first. |
| `users.followers` | `trakt.api.users.followers` | `read` | Read the people who follow a user. Use `me` for yourself. |
| `users.following` | `trakt.api.users.following` | `read` | Read the people a user follows. Use `me` for yourself. |
| `users.followRequests` | `trakt.api.users.followRequests` | `read` | Read requests to follow you that wait for an answer. |
| `users.friends` | `trakt.api.users.friends` | `read` | Read the people a user follows who follow back. Use `me` for yourself. |
| `users.get` | `trakt.api.users.get` | `read` | Read a public profile by username or slug. |
| `users.history` | `trakt.api.users.history` | `read` | Page through a user's plays of one type. |
| `users.likes` | `trakt.api.users.likes` | `read` | Read the comments or lists a user liked. |
| `users.lists` | `trakt.api.users.lists` | `read` | Read a user's lists that you may see. |
| `users.me` | `trakt.api.users.me` | `read` | Read your profile and account preferences without contact details. |
| `users.notes` | `trakt.api.users.notes` | `read` | Read a user's notes that you may see. |
| `users.pendingFollows` | `trakt.api.users.pendingFollows` | `read` | Read your own follow requests that others have not answered. |
| `users.ratings` | `trakt.api.users.ratings` | `read` | Read a user's ratings of one type. |
| `users.stats` | `trakt.api.users.stats` | `read` | Read a profile’s viewing statistics. |
| `users.unfollow` | `trakt.api.users.unfollow` | `write` | Stop following a user. |
| `users.watched` | `trakt.api.users.watched` | `read` | Read what a user has watched, with play counts. |
| `users.watching` | `trakt.api.users.watching` | `read` | See what a user is watching now, or a 204 marker for nothing. |
| `users.watchlist` | `trakt.api.users.watchlist` | `read` | Read a user's watchlist of one type. |

## Auth

Auth: sign-in through Corsair Hub (`managed`), OAuth 2.0 with your own Trakt app (`oauth_2`), or an app's client ID (`api_key`, the default). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/trakt

## License

Apache-2.0
