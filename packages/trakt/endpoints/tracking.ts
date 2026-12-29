import { z } from 'zod';
import {
	extended,
	flag,
	id,
	item,
	nonnegative,
	operation,
	paging,
	positive,
	segment,
	text,
} from './operation';
import * as r from './resources';

const day = z.iso.date();
const order = positive.array().min(1);
const watchable = { movie: item.optional(), episode: item.optional() };
const one = (
	data: Partial<Record<keyof typeof watchable, z.output<typeof item>>>,
) => (data.movie === undefined) !== (data.episode === undefined);
const checkin = z
	.strictObject({ ...watchable, message: text.optional() })
	.refine(one);
const playing = z
	.strictObject({ ...watchable, progress: z.number().min(0).max(100) })
	.refine(one);
const hiddenSection = z.enum([
	'calendar',
	'progress_watched',
	'progress_collected',
	'recommendations',
	'comments',
	'dropped',
]);
const hiding = z
	.strictObject({
		movies: item.array().min(1).optional(),
		shows: item.array().min(1).optional(),
		seasons: item.array().min(1).optional(),
	})
	.refine((data) => Object.values(data).some(Boolean));

/** Check-ins, playback, what to watch next, and the discovery calls beside them. */
export const tracking = {
	'lists.reorder': operation(
		z.strictObject({ rank: order }),
		r.reordered,
		'Set the order of your lists. Send every list ID.',
		({ rank }) => ({
			path: `users/me/lists/reorder`,
			method: 'POST',
			body: { rank },
			auth: true,
		}),
		'write',
	),
	'lists.reorderItems': operation(
		z.strictObject({ list_id: id, rank: order }),
		r.reordered,
		'Set the order of a list. Send the list item IDs from lists.items.',
		({ list_id, rank }) => ({
			path: `users/me/lists/${segment(list_id)}/items/reorder`,
			method: 'POST',
			body: { rank },
			auth: true,
		}),
		'write',
	),
	'lists.updateItem': operation(
		z.strictObject({ list_id: id, item_id: positive, notes: z.string() }),
		r.empty,
		'Set the note on a list entry, by the list item ID from lists.items.',
		({ list_id, item_id, notes }) => ({
			path: `users/me/lists/${segment(list_id)}/items/${segment(item_id)}`,
			method: 'PUT',
			body: { notes },
			auth: true,
			allowEmpty: true,
		}),
		'write',
	),
	'sync.reorderWatchlist': operation(
		z.strictObject({ rank: order }),
		r.reordered,
		'Set the order of your watchlist. Send the item IDs from sync.watchlist.',
		({ rank }) => ({
			path: `sync/watchlist/reorder`,
			method: 'POST',
			body: { rank },
			auth: true,
		}),
		'write',
	),
	'sync.updateWatchlistItem': operation(
		z.strictObject({ item_id: positive, notes: z.string() }),
		r.empty,
		'Set the note on a watchlist entry, by its item ID from sync.watchlist.',
		({ item_id, notes }) => ({
			path: `sync/watchlist/${segment(item_id)}`,
			method: 'PUT',
			body: { notes },
			auth: true,
			allowEmpty: true,
		}),
		'write',
	),
	'sync.reorderFavorites': operation(
		z.strictObject({ rank: order }),
		r.reordered,
		'Set the order of your favorites. Send the item IDs from sync.favorites.',
		({ rank }) => ({
			path: `sync/favorites/reorder`,
			method: 'POST',
			body: { rank },
			auth: true,
		}),
		'write',
	),
	'sync.updateFavoritesItem': operation(
		z.strictObject({ item_id: positive, notes: z.string() }),
		r.empty,
		'Set the note on a favorites entry, by its item ID from sync.favorites.',
		({ item_id, notes }) => ({
			path: `sync/favorites/${segment(item_id)}`,
			method: 'PUT',
			body: { notes },
			auth: true,
			allowEmpty: true,
		}),
		'write',
	),
	'sync.upNext': operation(
		z.strictObject({ ...paging }),
		r.showProgress.array(),
		'Find the next episode to watch for each show in progress.',
		({ ...query }) => ({ path: `sync/progress/up_next`, query, auth: true }),
		'read',
	),
	'sync.watchedProgress': operation(
		z.strictObject({
			hide_completed: flag,
			hide_not_completed: flag,
			only_rewatching: flag,
			...paging,
		}),
		r.showProgress.array(),
		'Read how far you are in every show you started.',
		({ ...query }) => ({ path: `sync/progress/watched`, query, auth: true }),
		'read',
	),
	'checkin.start': operation(
		z.strictObject({ data: checkin }),
		r.checkin,
		'Mark a movie or episode as being watched now. It moves to history when it ends. Fails with 409 while another check-in is active.',
		({ data }) => ({ path: `checkin`, method: 'POST', body: data, auth: true }),
		'write',
	),
	'checkin.cancel': operation(
		z.strictObject({}),
		r.empty,
		'Cancel the active check-in.',
		() => ({ path: `checkin`, method: 'DELETE', auth: true, allowEmpty: true }),
		'write',
	),
	'scrobble.start': operation(
		z.strictObject({ data: playing }),
		r.scrobble,
		'Report that playback started or resumed.',
		({ data }) => ({
			path: `scrobble/start`,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'write',
	),
	'scrobble.pause': operation(
		z.strictObject({ data: playing }),
		r.scrobble,
		'Report paused playback and save the position.',
		({ data }) => ({
			path: `scrobble/pause`,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'write',
	),
	'scrobble.stop': operation(
		z.strictObject({ data: playing }),
		r.scrobble,
		'Report stopped playback. From 80% progress it counts as watched, below that Trakt saves the position.',
		({ data }) => ({
			path: `scrobble/stop`,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'write',
	),
	'hidden.list': operation(
		z.strictObject({
			section: hiddenSection,
			type: z.enum(['movie', 'show', 'season', 'user']).optional(),
			...paging,
		}),
		r.hidden.array(),
		'Read the titles you hid from one part of Trakt. Trakt lists a dropped show only if you had started it.',
		({ section, ...query }) => ({
			path: `users/hidden/${segment(section)}`,
			query,
			auth: true,
		}),
		'read',
	),
	'hidden.add': operation(
		z.strictObject({ section: hiddenSection, data: hiding }),
		r.added,
		'Hide titles from one part of Trakt. The `dropped` section marks shows as dropped.',
		({ section, data }) => ({
			path: `users/hidden/${segment(section)}`,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'write',
	),
	'hidden.remove': operation(
		z.strictObject({ section: hiddenSection, data: hiding }),
		r.removed,
		'Show hidden titles again.',
		({ section, data }) => ({
			path: `users/hidden/${segment(section)}/remove`,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'write',
	),
	'recommendations.hideMovie': operation(
		z.strictObject({ id }),
		r.empty,
		'Stop recommending a movie to you.',
		({ id }) => ({
			path: `recommendations/movies/${segment(id)}`,
			method: 'DELETE',
			auth: true,
			allowEmpty: true,
		}),
		'write',
	),
	'recommendations.hideShow': operation(
		z.strictObject({ id }),
		r.empty,
		'Stop recommending a show to you.',
		({ id }) => ({
			path: `recommendations/shows/${segment(id)}`,
			method: 'DELETE',
			auth: true,
			allowEmpty: true,
		}),
		'write',
	),
	'calendars.streaming': operation(
		z.strictObject({
			target: z.enum(['my', 'all']),
			start_date: day,
			days: positive.max(33),
			extended: extended.optional(),
		}),
		r.upcoming.array(),
		'Read streaming releases of movies across all titles or your calendar.',
		({ target, start_date, days, ...query }) => ({
			path: `calendars/${segment(target)}/streaming/${segment(start_date)}/${segment(days)}`,
			query,
		}),
		'read',
	),
	'calendars.media': operation(
		z.strictObject({
			target: z.enum(['my', 'all']),
			start_date: day,
			days: positive.max(33),
			extended: extended.optional(),
		}),
		r.upcoming.array(),
		'Read movie and episode releases across all titles or your calendar.',
		({ target, start_date, days, ...query }) => ({
			path: `calendars/${segment(target)}/media/${segment(start_date)}/${segment(days)}`,
			query,
		}),
		'read',
	),
	'media.trending': operation(
		z.strictObject({ ...paging }),
		r.trending.array(),
		'Discover movies and shows people are watching now, in one list.',
		({ ...query }) => ({ path: `media/trending`, query }),
		'read',
	),
	'media.popular': operation(
		z.strictObject({ ...paging }),
		r.title.array(),
		'Discover the most popular movies and shows, in one list.',
		({ ...query }) => ({ path: `media/popular`, query }),
		'read',
	),
	'media.anticipated': operation(
		z.strictObject({ ...paging }),
		r.anticipated.array(),
		'Discover the most anticipated movies and shows, in one list.',
		({ ...query }) => ({ path: `media/anticipated`, query }),
		'read',
	),
	'seasons.videos': operation(
		z.strictObject({ id, season: nonnegative }),
		r.video.array(),
		'Find trailers and clips for a season.',
		({ id, season }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/videos`,
		}),
		'read',
	),
	'episodes.videos': operation(
		z.strictObject({ id, season: nonnegative, episode: positive }),
		r.video.array(),
		'Find clips for an episode.',
		({ id, season, episode }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/episodes/${segment(episode)}/videos`,
		}),
		'read',
	),
	'search.exact': operation(
		z.strictObject({ type: z.enum(['movie', 'show']), query: text, ...paging }),
		r.match.array(),
		'Find movies or shows whose title matches exactly.',
		({ type, ...query }) => ({ path: `search/${segment(type)}/exact`, query }),
		'read',
	),
	'movies.studios': operation(
		z.strictObject({ id }),
		r.studio.array(),
		'Read the studios behind a movie.',
		({ id }) => ({ path: `movies/${segment(id)}/studios` }),
		'read',
	),
	'shows.studios': operation(
		z.strictObject({ id }),
		r.studio.array(),
		'Read the studios behind a show.',
		({ id }) => ({ path: `shows/${segment(id)}/studios` }),
		'read',
	),
	'shows.certifications': operation(
		z.strictObject({ id }),
		r.certification.array(),
		"Read a show's age ratings by country.",
		({ id }) => ({ path: `shows/${segment(id)}/certifications` }),
		'read',
	),
	'movies.updates': operation(
		z.strictObject({ start_date: day, ...paging }),
		r.updated.array(),
		'Find movies changed on Trakt since a date.',
		({ start_date, ...query }) => ({
			path: `movies/updates/${segment(start_date)}`,
			query,
		}),
		'read',
	),
	'shows.updates': operation(
		z.strictObject({ start_date: day, ...paging }),
		r.updated.array(),
		'Find shows changed on Trakt since a date.',
		({ start_date, ...query }) => ({
			path: `shows/updates/${segment(start_date)}`,
			query,
		}),
		'read',
	),
	'people.updates': operation(
		z.strictObject({ start_date: day, ...paging }),
		r.updated.array(),
		'Find people changed on Trakt since a date.',
		({ start_date, ...query }) => ({
			path: `people/updates/${segment(start_date)}`,
			query,
		}),
		'read',
	),
	'catalog.certifications': operation(
		z.strictObject({ type: z.enum(['movies', 'shows']) }),
		r.certifications,
		'Read the age ratings Trakt uses for movies or shows.',
		({ type }) => ({ path: `certifications/${segment(type)}` }),
		'read',
	),
	'catalog.networks': operation(
		z.strictObject({ ...paging }),
		r.network.array(),
		'Read TV networks and their IDs.',
		({ ...query }) => ({ path: `networks`, query }),
		'read',
	),
};
