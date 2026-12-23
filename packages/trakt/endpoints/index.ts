import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { TraktContext } from '../index';
import * as r from './resources';

type Risk = 'read' | 'write' | 'destructive';
type Route<I extends z.ZodType, O extends z.ZodType> = {
	input: I;
	output: r.Page<O>;
	description: string;
	riskLevel: Risk;
	endpoint: CorsairEndpoint<TraktContext, z.input<I>, z.output<r.Page<O>>>;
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
		if (!parsed.success)
			throw new Error('Invalid Trakt request. Check the operation parameters.');
		const options = route(parsed.data);
		const response = await request(ctx.key, options);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(
				'Invalid Trakt response. Verify the result before retrying a change.',
			);
		return result.data;
	};
	return { input, output, description, riskLevel, endpoint };
}

function segment(value: string | number) {
	return encodeURIComponent(String(value));
}

const text = z.string().trim().min(1);
const id = z.union([z.string().regex(/^[A-Za-z0-9_-]+$/), z.int().positive()]);
const nonnegative = z.int().nonnegative(),
	positive = z.int().positive(),
	score = positive.max(10),
	flag = z.boolean().optional(),
	time = z.iso.datetime({ offset: true });
const media = z.enum(['movies', 'shows']),
	historyType = z.enum(['movies', 'shows', 'episodes']),
	mediaType = z.enum(['movies', 'shows', 'seasons', 'episodes']);
const searchTypes = z
	.string()
	.regex(
		/^(movie|show|episode|person|list)(,(movie|show|episode|person|list))*$/,
	);
const extended = z.enum(['full', 'min', 'full,images', 'images']);
const sorting = {
	sort_by: z.enum([
		'rank',
		'added',
		'title',
		'released',
		'runtime',
		'popularity',
		'percentage',
		'votes',
		'my_rating',
	]),
	sort_how: z.enum(['asc', 'desc']),
};
const ids = z
	.strictObject({
		trakt: positive.optional(),
		imdb: z
			.string()
			.regex(/^tt[0-9]+$/)
			.optional(),
		tmdb: positive.optional(),
		tvdb: positive.optional(),
	})
	.refine((data) => Object.values(data).some(Boolean));
const batch = <S extends z.ZodType>(record: S) =>
	z
		.strictObject({
			movies: z.array(record).min(1).optional(),
			shows: z.array(record).min(1).optional(),
			seasons: z.array(record).min(1).optional(),
			episodes: z.array(record).min(1).optional(),
		})
		.refine((data) => Object.values(data).some(Boolean));
const item = z.strictObject({ ids });
const changes = batch(item);
const favorites = z
	.strictObject({
		movies: item.array().min(1).optional(),
		shows: item.array().min(1).optional(),
	})
	.refine((d) => !!(d.movies || d.shows));
const ratings = batch(
	item.extend({ rating: score, rated_at: time.optional() }),
);
const watched = batch(item.extend({ watched_at: time.optional() }));
const historyRemoval = z.union([
	changes,
	z.strictObject({ ids: positive.array().min(1) }),
]);
const collection = batch(
	item.extend({
		collected_at: z
			.union([time, z.enum(['released', 'unknown', 'now'])])
			.nullish(),
		resolution: z
			.enum([
				'uhd_4k',
				'hd_1080p',
				'hd_1080i',
				'hd_720p',
				'sd_480p',
				'sd_480i',
				'sd_576p',
				'sd_576i',
			])
			.nullish(),
		hdr: z.enum(['dolby_vision', 'hdr10', 'hdr10_plus', 'hlg']).nullish(),
		audio: z
			.enum([
				'lpcm',
				'mp3',
				'mp2',
				'aac',
				'ogg',
				'ogg_opus',
				'wma',
				'flac',
				'dts',
				'dts_ma',
				'dts_hr',
				'dts_x',
				'auro_3d',
				'dolby_digital',
				'dolby_digital_plus',
				'dolby_digital_plus_atmos',
				'dolby_atmos',
				'dolby_truehd',
				'dolby_prologic',
			])
			.nullish(),
		audio_channels: z
			.enum([
				'1.0',
				'2.0',
				'2.1',
				'3.0',
				'3.1',
				'4.0',
				'4.1',
				'5.0',
				'5.1',
				'5.1.2',
				'5.1.4',
				'6.1',
				'7.1',
				'7.1.2',
				'7.1.4',
				'9.1',
				'10.1',
			])
			.nullish(),
		'3d': z.boolean().nullish(),
		media_type: z
			.enum([
				'digital',
				'bluray',
				'hddvd',
				'dvd',
				'vcd',
				'vhs',
				'betamax',
				'laserdisc',
			])
			.nullish(),
	}),
);
const listBody = z.strictObject({
	name: text,
	description: z.string().optional(),
	privacy: z.enum(['private', 'friends', 'public', 'link']).optional(),
	display_numbers: flag,
	allow_comments: flag,
	sort_by: sorting.sort_by.optional(),
	sort_how: sorting.sort_how.optional(),
});

const operations = {
	'catalog.genres': operation(
		z.strictObject({ type: media, extended: extended.optional() }),
		r.genre.array(),
		'Read supported genres for movies or shows.',
		({ type, ...query }) => ({ path: `genres/${segment(type)}`, query }),
		'read',
	),
	'catalog.languages': operation(
		z.strictObject({ type: media }),
		r.code.array(),
		'Read supported languages for movies or shows.',
		({ type, ...query }) => ({ path: `languages/${segment(type)}`, query }),
		'read',
	),
	'catalog.countries': operation(
		z.strictObject({ type: media }),
		r.code.array(),
		'Read supported countries for movies or shows.',
		({ type, ...query }) => ({ path: `countries/${segment(type)}`, query }),
		'read',
	),
	'search.text': operation(
		z.strictObject({
			type: searchTypes,
			query: text,
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.match.array(),
		'Search one or more media types using free text.',
		({ type, ...query }) => ({ path: `search/${segment(type)}`, query }),
		'read',
	),
	'search.byId': operation(
		z.strictObject({
			id_type: z.enum(['trakt', 'imdb', 'tmdb', 'tvdb']),
			id,
			type: searchTypes.optional(),
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.match.array(),
		'Resolve an external or Trakt ID to titles and people.',
		({ id_type, id, ...query }) => ({
			path: `search/${segment(id_type)}/${segment(id)}`,
			query,
		}),
		'read',
	),
	'movies.get': operation(
		z.strictObject({ id, extended: extended.optional() }),
		r.title,
		'Look up a movie by Trakt ID or slug.',
		({ id, ...query }) => ({ path: `movies/${segment(id)}`, query }),
		'read',
	),
	'movies.ratings': operation(
		z.strictObject({ id, extended: extended.optional() }),
		r.rating,
		'Read the score, vote count and distribution.',
		({ id, ...query }) => ({ path: `movies/${segment(id)}/ratings`, query }),
		'read',
	),
	'movies.stats': operation(
		z.strictObject({ id }),
		r.stats,
		'Read watchers, plays and community activity counts.',
		({ id, ...query }) => ({ path: `movies/${segment(id)}/stats`, query }),
		'read',
	),
	'movies.aliases': operation(
		z.strictObject({ id }),
		r.alias.array(),
		'List alternative release titles.',
		({ id, ...query }) => ({ path: `movies/${segment(id)}/aliases`, query }),
		'read',
	),
	'movies.translations': operation(
		z.strictObject({ id }),
		r.translation.array(),
		'Read translated titles and overviews.',
		({ id, ...query }) => ({
			path: `movies/${segment(id)}/translations`,
			query,
		}),
		'read',
	),
	'movies.videos': operation(
		z.strictObject({ id }),
		r.video.array(),
		'Find trailers and related video links.',
		({ id, ...query }) => ({ path: `movies/${segment(id)}/videos`, query }),
		'read',
	),
	'movies.people': operation(
		z.strictObject({ id, extended: extended.optional() }),
		r.credits,
		'Read cast and crew credits.',
		({ id, ...query }) => ({ path: `movies/${segment(id)}/people`, query }),
		'read',
	),
	'movies.related': operation(
		z.strictObject({
			id,
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.title.array(),
		'Read similar movies.',
		({ id, ...query }) => ({ path: `movies/${segment(id)}/related`, query }),
		'read',
	),
	'movies.popular': operation(
		z.strictObject({
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
			years: text.optional(),
			genres: text.optional(),
			countries: text.optional(),
			ratings: text.optional(),
			runtimes: text.optional(),
			certifications: text.optional(),
			statuses: text.optional(),
		}),
		r.title.array(),
		'Discover popular movies.',
		({ ...query }) => ({ path: 'movies/popular', query }),
		'read',
	),
	'movies.trending': operation(
		z.strictObject({
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
			years: text.optional(),
			genres: text.optional(),
			countries: text.optional(),
			ratings: text.optional(),
			runtimes: text.optional(),
			certifications: text.optional(),
			statuses: text.optional(),
		}),
		r.trending.array(),
		'Discover trending movies.',
		({ ...query }) => ({ path: 'movies/trending', query }),
		'read',
	),
	'movies.anticipated': operation(
		z.strictObject({
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
			years: text.optional(),
			genres: text.optional(),
			countries: text.optional(),
			ratings: text.optional(),
			runtimes: text.optional(),
			certifications: text.optional(),
			statuses: text.optional(),
		}),
		r.anticipated.array(),
		'Discover most anticipated movies.',
		({ ...query }) => ({ path: 'movies/anticipated', query }),
		'read',
	),
	'movies.watched': operation(
		z.strictObject({
			period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']),
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.ranking.array(),
		'Rank movies by how often they are watched over a period.',
		({ period, ...query }) => ({
			path: `movies/watched/${segment(period)}`,
			query,
		}),
		'read',
	),
	'movies.played': operation(
		z.strictObject({
			period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']),
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.ranking.array(),
		'Rank movies by how often they are played over a period.',
		({ period, ...query }) => ({
			path: `movies/played/${segment(period)}`,
			query,
		}),
		'read',
	),
	'movies.collected': operation(
		z.strictObject({
			period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']),
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.ranking.array(),
		'Rank movies by how often they are collected over a period.',
		({ period, ...query }) => ({
			path: `movies/collected/${segment(period)}`,
			query,
		}),
		'read',
	),
	'movies.favorited': operation(
		z.strictObject({
			period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']),
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.favorited.array(),
		'Rank movies by how often they are favorited over a period.',
		({ period, ...query }) => ({
			path: `movies/favorited/${segment(period)}`,
			query,
		}),
		'read',
	),
	'recommendations.movies': operation(
		z.strictObject({
			ignore_watched: z.boolean().optional(),
			ignore_collected: z.boolean().optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.title.array(),
		'Get personal movie recommendations.',
		({ ...query }) => ({ path: 'recommendations/movies', query, auth: true }),
		'read',
	),
	'shows.get': operation(
		z.strictObject({ id, extended: extended.optional() }),
		r.title,
		'Look up a show by Trakt ID or slug.',
		({ id, ...query }) => ({ path: `shows/${segment(id)}`, query }),
		'read',
	),
	'shows.ratings': operation(
		z.strictObject({ id, extended: extended.optional() }),
		r.rating,
		'Read the score, vote count and distribution.',
		({ id, ...query }) => ({ path: `shows/${segment(id)}/ratings`, query }),
		'read',
	),
	'shows.stats': operation(
		z.strictObject({ id }),
		r.stats,
		'Read watchers, plays and community activity counts.',
		({ id, ...query }) => ({ path: `shows/${segment(id)}/stats`, query }),
		'read',
	),
	'shows.aliases': operation(
		z.strictObject({ id }),
		r.alias.array(),
		'List alternative release titles.',
		({ id, ...query }) => ({ path: `shows/${segment(id)}/aliases`, query }),
		'read',
	),
	'shows.translations': operation(
		z.strictObject({ id }),
		r.translation.array(),
		'Read translated titles and overviews.',
		({ id, ...query }) => ({
			path: `shows/${segment(id)}/translations`,
			query,
		}),
		'read',
	),
	'shows.videos': operation(
		z.strictObject({ id }),
		r.video.array(),
		'Find trailers and related video links.',
		({ id, ...query }) => ({ path: `shows/${segment(id)}/videos`, query }),
		'read',
	),
	'shows.people': operation(
		z.strictObject({ id, extended: extended.optional() }),
		r.credits,
		'Read cast and crew credits.',
		({ id, ...query }) => ({ path: `shows/${segment(id)}/people`, query }),
		'read',
	),
	'shows.related': operation(
		z.strictObject({
			id,
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.title.array(),
		'Read similar shows.',
		({ id, ...query }) => ({ path: `shows/${segment(id)}/related`, query }),
		'read',
	),
	'shows.popular': operation(
		z.strictObject({
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
			years: text.optional(),
			genres: text.optional(),
			countries: text.optional(),
			ratings: text.optional(),
			runtimes: text.optional(),
			certifications: text.optional(),
			statuses: text.optional(),
		}),
		r.title.array(),
		'Discover popular shows.',
		({ ...query }) => ({ path: 'shows/popular', query }),
		'read',
	),
	'shows.trending': operation(
		z.strictObject({
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
			years: text.optional(),
			genres: text.optional(),
			countries: text.optional(),
			ratings: text.optional(),
			runtimes: text.optional(),
			certifications: text.optional(),
			statuses: text.optional(),
		}),
		r.trending.array(),
		'Discover trending shows.',
		({ ...query }) => ({ path: 'shows/trending', query }),
		'read',
	),
	'shows.anticipated': operation(
		z.strictObject({
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
			years: text.optional(),
			genres: text.optional(),
			countries: text.optional(),
			ratings: text.optional(),
			runtimes: text.optional(),
			certifications: text.optional(),
			statuses: text.optional(),
		}),
		r.anticipated.array(),
		'Discover most anticipated shows.',
		({ ...query }) => ({ path: 'shows/anticipated', query }),
		'read',
	),
	'shows.watched': operation(
		z.strictObject({
			period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']),
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
			years: text.optional(),
			genres: text.optional(),
			countries: text.optional(),
			ratings: text.optional(),
			runtimes: text.optional(),
			certifications: text.optional(),
			statuses: text.optional(),
		}),
		r.ranking.array(),
		'Rank shows by how often they are watched over a period.',
		({ period, ...query }) => ({
			path: `shows/watched/${segment(period)}`,
			query,
		}),
		'read',
	),
	'shows.played': operation(
		z.strictObject({
			period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']),
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
			years: text.optional(),
			genres: text.optional(),
			countries: text.optional(),
			ratings: text.optional(),
			runtimes: text.optional(),
			certifications: text.optional(),
			statuses: text.optional(),
		}),
		r.ranking.array(),
		'Rank shows by how often they are played over a period.',
		({ period, ...query }) => ({
			path: `shows/played/${segment(period)}`,
			query,
		}),
		'read',
	),
	'shows.collected': operation(
		z.strictObject({
			period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']),
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
			years: text.optional(),
			genres: text.optional(),
			countries: text.optional(),
			ratings: text.optional(),
			runtimes: text.optional(),
			certifications: text.optional(),
			statuses: text.optional(),
		}),
		r.ranking.array(),
		'Rank shows by how often they are collected over a period.',
		({ period, ...query }) => ({
			path: `shows/collected/${segment(period)}`,
			query,
		}),
		'read',
	),
	'shows.favorited': operation(
		z.strictObject({
			period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']),
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
			years: text.optional(),
			genres: text.optional(),
			countries: text.optional(),
			ratings: text.optional(),
			runtimes: text.optional(),
			certifications: text.optional(),
			statuses: text.optional(),
		}),
		r.favorited.array(),
		'Rank shows by how often they are favorited over a period.',
		({ period, ...query }) => ({
			path: `shows/favorited/${segment(period)}`,
			query,
		}),
		'read',
	),
	'recommendations.shows': operation(
		z.strictObject({
			ignore_watched: z.boolean().optional(),
			ignore_collected: z.boolean().optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.title.array(),
		'Get personal show recommendations.',
		({ ...query }) => ({ path: 'recommendations/shows', query, auth: true }),
		'read',
	),
	'movies.boxOffice': operation(
		z.strictObject({ extended: extended.optional() }),
		r.office.array(),
		'Read the weekend box office ranking.',
		({ ...query }) => ({ path: 'movies/boxoffice', query }),
		'read',
	),
	'movies.releases': operation(
		z.strictObject({ id, country: z.string().regex(/^[a-z]{2}$/) }),
		r.release.array(),
		'List movie release dates and certifications for a country.',
		({ id, country, ...query }) => ({
			path: `movies/${segment(id)}/releases/${segment(country)}`,
			query,
		}),
		'read',
	),
	'shows.nextEpisode': operation(
		z.strictObject({ id, extended: extended.optional() }),
		r.episode.or(r.empty),
		'Get the next episode, or a 204 marker when none exists.',
		({ id, ...query }) => ({
			path: `shows/${segment(id)}/next_episode`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'shows.lastEpisode': operation(
		z.strictObject({ id, extended: extended.optional() }),
		r.episode.or(r.empty),
		'Get the last episode, or a 204 marker when none exists.',
		({ id, ...query }) => ({
			path: `shows/${segment(id)}/last_episode`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'shows.watchProgress': operation(
		z.strictObject({
			id,
			hidden: flag,
			specials: flag,
			count_specials: flag,
			extended: extended.optional(),
		}),
		r.progress,
		'Get your watched progress by season.',
		({ id, ...query }) => ({
			path: `shows/${segment(id)}/progress/watched`,
			query,
			auth: true,
		}),
		'read',
	),
	'shows.collectionProgress': operation(
		z.strictObject({
			id,
			hidden: flag,
			specials: flag,
			count_specials: flag,
			extended: extended.optional(),
		}),
		r.progress,
		'Get your collection progress by season.',
		({ id, ...query }) => ({
			path: `shows/${segment(id)}/progress/collection`,
			query,
			auth: true,
		}),
		'read',
	),
	'seasons.list': operation(
		z.strictObject({ id, extended: extended.optional() }),
		r.season.array(),
		'List all seasons of a show.',
		({ id, ...query }) => ({ path: `shows/${segment(id)}/seasons`, query }),
		'read',
	),
	'seasons.episodes': operation(
		z.strictObject({ id, season: nonnegative, extended: extended.optional() }),
		r.episode.array(),
		'List episodes in a season.',
		({ id, season, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}`,
			query,
		}),
		'read',
	),
	'seasons.get': operation(
		z.strictObject({ id, season: nonnegative, extended: extended.optional() }),
		r.season,
		'Get information about a single season.',
		({ id, season, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/info`,
			query,
		}),
		'read',
	),
	'seasons.ratings': operation(
		z.strictObject({ id, season: nonnegative, extended: extended.optional() }),
		r.seasonRating,
		'Read season ratings.',
		({ id, season, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/ratings`,
			query,
		}),
		'read',
	),
	'seasons.stats': operation(
		z.strictObject({ id, season: nonnegative }),
		r.stats,
		'Read season stats.',
		({ id, season, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/stats`,
			query,
		}),
		'read',
	),
	'seasons.translations': operation(
		z.strictObject({ id, season: nonnegative }),
		r.translation.array(),
		'Read season translations.',
		({ id, season, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/translations`,
			query,
		}),
		'read',
	),
	'seasons.people': operation(
		z.strictObject({ id, season: nonnegative, extended: extended.optional() }),
		r.credits,
		'Read season people.',
		({ id, season, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/people`,
			query,
		}),
		'read',
	),
	'episodes.get': operation(
		z.strictObject({
			id,
			season: nonnegative,
			episode: positive,
			extended: extended.optional(),
		}),
		r.episode,
		'Get information about a single episode.',
		({ id, season, episode, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/episodes/${segment(episode)}`,
			query,
		}),
		'read',
	),
	'episodes.ratings': operation(
		z.strictObject({
			id,
			season: nonnegative,
			episode: positive,
			extended: extended.optional(),
		}),
		r.rating,
		'Read episode ratings.',
		({ id, season, episode, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/episodes/${segment(episode)}/ratings`,
			query,
		}),
		'read',
	),
	'episodes.stats': operation(
		z.strictObject({ id, season: nonnegative, episode: positive }),
		r.stats,
		'Read episode stats.',
		({ id, season, episode, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/episodes/${segment(episode)}/stats`,
			query,
		}),
		'read',
	),
	'episodes.translations': operation(
		z.strictObject({ id, season: nonnegative, episode: positive }),
		r.translation.array(),
		'Read episode translations.',
		({ id, season, episode, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/episodes/${segment(episode)}/translations`,
			query,
		}),
		'read',
	),
	'episodes.people': operation(
		z.strictObject({
			id,
			season: nonnegative,
			episode: positive,
			extended: extended.optional(),
		}),
		r.credits,
		'Read episode people.',
		({ id, season, episode, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/episodes/${segment(episode)}/people`,
			query,
		}),
		'read',
	),
	'people.get': operation(
		z.strictObject({ id, extended: extended.optional() }),
		r.person,
		'Look up a person and their biography.',
		({ id, ...query }) => ({ path: `people/${segment(id)}`, query }),
		'read',
	),
	'people.shows': operation(
		z.strictObject({ id, extended: extended.optional() }),
		r.credits,
		'Find credits for shows.',
		({ id, ...query }) => ({ path: `people/${segment(id)}/shows`, query }),
		'read',
	),
	'people.movies': operation(
		z.strictObject({ id, extended: extended.optional() }),
		r.credits,
		'Find credits for movies.',
		({ id, ...query }) => ({ path: `people/${segment(id)}/movies`, query }),
		'read',
	),
	'calendars.movies': operation(
		z.strictObject({
			target: z.enum(['all', 'my']),
			start_date: z.iso.date(),
			days: positive.max(31),
			extended: extended.optional(),
		}),
		r.filmDate.array(),
		'Read movies release dates across all titles or your calendar.',
		({ target, start_date, days, ...query }) => ({
			path: `calendars/${segment(target)}/movies/${segment(start_date)}/${segment(days)}`,
			query,
		}),
		'read',
	),
	'calendars.dvd': operation(
		z.strictObject({
			target: z.enum(['all', 'my']),
			start_date: z.iso.date(),
			days: positive.max(31),
			extended: extended.optional(),
		}),
		r.filmDate.array(),
		'Read dvd release dates across all titles or your calendar.',
		({ target, start_date, days, ...query }) => ({
			path: `calendars/${segment(target)}/dvd/${segment(start_date)}/${segment(days)}`,
			query,
		}),
		'read',
	),
	'calendars.shows': operation(
		z.strictObject({
			target: z.enum(['all', 'my']),
			start_date: z.iso.date(),
			days: positive.max(31),
			extended: extended.optional(),
		}),
		r.showDate.array(),
		'Read shows release dates across all titles or your calendar.',
		({ target, start_date, days, ...query }) => ({
			path: `calendars/${segment(target)}/shows/${segment(start_date)}/${segment(days)}`,
			query,
		}),
		'read',
	),
	'calendars.newShows': operation(
		z.strictObject({
			target: z.enum(['all', 'my']),
			start_date: z.iso.date(),
			days: positive.max(31),
			extended: extended.optional(),
		}),
		r.showDate.array(),
		'Read shows new release dates across all titles or your calendar.',
		({ target, start_date, days, ...query }) => ({
			path: `calendars/${segment(target)}/shows/new/${segment(start_date)}/${segment(days)}`,
			query,
		}),
		'read',
	),
	'calendars.premieres': operation(
		z.strictObject({
			target: z.enum(['all', 'my']),
			start_date: z.iso.date(),
			days: positive.max(31),
			extended: extended.optional(),
		}),
		r.showDate.array(),
		'Read shows premieres release dates across all titles or your calendar.',
		({ target, start_date, days, ...query }) => ({
			path: `calendars/${segment(target)}/shows/premieres/${segment(start_date)}/${segment(days)}`,
			query,
		}),
		'read',
	),
	'calendars.finales': operation(
		z.strictObject({
			target: z.enum(['all', 'my']),
			start_date: z.iso.date(),
			days: positive.max(31),
			extended: extended.optional(),
		}),
		r.showDate.array(),
		'Read shows finales release dates across all titles or your calendar.',
		({ target, start_date, days, ...query }) => ({
			path: `calendars/${segment(target)}/shows/finales/${segment(start_date)}/${segment(days)}`,
			query,
		}),
		'read',
	),
	'users.me': operation(
		z.strictObject({ extended: extended.optional() }),
		r.settings,
		'Read your profile and account preferences without contact details.',
		({ ...query }) => ({ path: 'users/settings', query, auth: true }),
		'read',
	),
	'users.get': operation(
		z.strictObject({ id, extended: extended.optional() }),
		r.user,
		'Read a public profile by username or slug.',
		({ id, ...query }) => ({ path: `users/${segment(id)}`, query }),
		'read',
	),
	'users.stats': operation(
		z.strictObject({ id }),
		r.userStats,
		'Read a profile’s viewing statistics.',
		({ id, ...query }) => ({ path: `users/${segment(id)}/stats`, query }),
		'read',
	),
	'sync.activities': operation(
		z.strictObject({}),
		r.activity,
		'Get timestamps to detect activity since the last sync.',
		() => ({ path: 'sync/last_activities', auth: true }),
		'read',
	),
	'sync.history': operation(
		z.strictObject({
			type: historyType,
			id: positive,
			start_at: time.optional(),
			end_at: time.optional(),
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.history.array(),
		'Read viewing history for a specific title.',
		({ type, id, ...query }) => ({
			path: `sync/history/${segment(type)}/${segment(id)}`,
			query,
			auth: true,
		}),
		'read',
	),
	'sync.ratings': operation(
		z.strictObject({
			type: mediaType,
			rating: score,
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.rated.array(),
		'Read your ratings by category and score.',
		({ type, rating, ...query }) => ({
			path: `sync/ratings/${segment(type)}/${segment(rating)}`,
			query,
			auth: true,
		}),
		'read',
	),
	'sync.watchlist': operation(
		z.strictObject({
			type: mediaType,
			...sorting,
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.listed.array(),
		'Read your watchlist in the requested order.',
		({ type, sort_by, sort_how, ...query }) => ({
			path: `sync/watchlist/${segment(type)}/${segment(sort_by)}/${segment(sort_how)}`,
			query,
			auth: true,
		}),
		'read',
	),
	'sync.favorites': operation(
		z.strictObject({
			type: media,
			...sorting,
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.listed.array(),
		'Read your favorites in the requested order.',
		({ type, sort_by, sort_how, ...query }) => ({
			path: `sync/favorites/${segment(type)}/${segment(sort_by)}/${segment(sort_how)}`,
			query,
			auth: true,
		}),
		'read',
	),
	'sync.watched': operation(
		z.strictObject({ type: media, extended: extended.optional() }),
		r.watched.array(),
		'Read watched movies or shows and play counts.',
		({ type, ...query }) => ({
			path: `sync/watched/${segment(type)}`,
			query,
			auth: true,
		}),
		'read',
	),
	'sync.collection': operation(
		z.strictObject({
			type: media,
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended
				.or(z.enum(['metadata', 'full,metadata', 'metadata,full']))
				.optional(),
		}),
		r.collected.array(),
		'Read movies and shows in your collection.',
		({ type, ...query }) => ({
			path: `sync/collection/${segment(type)}`,
			query,
			auth: true,
		}),
		'read',
	),
	'sync.playback': operation(
		z.strictObject({
			start_at: time.optional(),
			end_at: time.optional(),
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.playback.array(),
		'Read paused playback positions.',
		({ ...query }) => ({ path: 'sync/playback', query, auth: true }),
		'read',
	),
	'sync.removePlayback': operation(
		z.strictObject({ id: positive }),
		r.empty,
		'Delete a saved playback position.',
		({ id, ...query }) => ({
			path: `sync/playback/${segment(id)}`,
			query,
			method: 'DELETE',
			allowEmpty: true,
		}),
		'destructive',
	),
	'sync.addWatchlist': operation(
		z.strictObject({ data: changes }),
		r.added,
		'Add entries to your watchlist. Inspect not_found before assuming success.',
		({ data, ...query }) => ({
			path: 'sync/watchlist',
			query,
			method: 'POST',
			body: data,
		}),
		'write',
	),
	'sync.removeWatchlist': operation(
		z.strictObject({ data: changes }),
		r.removed,
		'Remove entries from your watchlist. Inspect not_found before assuming success.',
		({ data, ...query }) => ({
			path: 'sync/watchlist/remove',
			query,
			method: 'POST',
			body: data,
		}),
		'destructive',
	),
	'sync.addFavorites': operation(
		z.strictObject({ data: favorites }),
		r.added,
		'Add entries to your favorites. Inspect not_found before assuming success.',
		({ data, ...query }) => ({
			path: 'sync/favorites',
			query,
			method: 'POST',
			body: data,
		}),
		'write',
	),
	'sync.removeFavorites': operation(
		z.strictObject({ data: favorites }),
		r.removed,
		'Remove entries from your favorites. Inspect not_found before assuming success.',
		({ data, ...query }) => ({
			path: 'sync/favorites/remove',
			query,
			method: 'POST',
			body: data,
		}),
		'destructive',
	),
	'sync.addHistory': operation(
		z.strictObject({ data: watched }),
		r.added,
		'Add entries to your history. Inspect not_found before assuming success.',
		({ data, ...query }) => ({
			path: 'sync/history',
			query,
			method: 'POST',
			body: data,
		}),
		'destructive',
	),
	'sync.removeHistory': operation(
		z.strictObject({ data: historyRemoval }),
		r.removed,
		'Remove entries from your history. Inspect not_found before assuming success.',
		({ data, ...query }) => ({
			path: 'sync/history/remove',
			query,
			method: 'POST',
			body: data,
		}),
		'destructive',
	),
	'sync.addCollection': operation(
		z.strictObject({ data: collection }),
		r.added,
		'Add entries to your collection. When updating metadata, include every value to keep because Trakt clears omitted fields. Inspect not_found before assuming success.',
		({ data, ...query }) => ({
			path: 'sync/collection',
			query,
			method: 'POST',
			body: data,
		}),
		'write',
	),
	'sync.removeCollection': operation(
		z.strictObject({ data: changes }),
		r.removed,
		'Remove entries from your collection. Inspect not_found before assuming success.',
		({ data, ...query }) => ({
			path: 'sync/collection/remove',
			query,
			method: 'POST',
			body: data,
		}),
		'destructive',
	),
	'sync.addRatings': operation(
		z.strictObject({ data: ratings }),
		r.added,
		'Add entries to your ratings. Inspect not_found before assuming success.',
		({ data, ...query }) => ({
			path: 'sync/ratings',
			query,
			method: 'POST',
			body: data,
		}),
		'write',
	),
	'sync.removeRatings': operation(
		z.strictObject({ data: changes }),
		r.removed,
		'Remove entries from your ratings. Inspect not_found before assuming success.',
		({ data, ...query }) => ({
			path: 'sync/ratings/remove',
			query,
			method: 'POST',
			body: data,
		}),
		'destructive',
	),
	'lists.mine': operation(
		z.strictObject({
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.list.array(),
		'Read your personal lists.',
		({ ...query }) => ({ path: 'users/me/lists', query, auth: true }),
		'read',
	),
	'lists.get': operation(
		z.strictObject({ list_id: id, extended: extended.optional() }),
		r.list.or(r.empty),
		'Read one of your personal lists, or a 204 marker when it does not exist.',
		({ list_id, ...query }) => ({
			path: `users/me/lists/${segment(list_id)}`,
			query,
			auth: true,
			allowEmpty: true,
		}),
		'read',
	),
	'lists.items': operation(
		z.strictObject({
			list_id: id,
			type: z.enum(['movie', 'show', 'episode', 'season', 'person']),
			...sorting,
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.listed.array(),
		'Read sorted entries in a personal list.',
		({ list_id, type, sort_by, sort_how, ...query }) => ({
			path: `users/me/lists/${segment(list_id)}/items/${segment(type)}/${segment(sort_by)}/${segment(sort_how)}`,
			query,
			auth: true,
		}),
		'read',
	),
	'lists.create': operation(
		z.strictObject({ data: listBody }),
		r.list,
		'Create a personal list.',
		({ data, ...query }) => ({
			path: 'users/me/lists',
			query,
			method: 'POST',
			body: data,
		}),
		'write',
	),
	'lists.update': operation(
		z.strictObject({ list_id: id, data: listBody }),
		r.list,
		'Update a personal list.',
		({ list_id, data, ...query }) => ({
			path: `users/me/lists/${segment(list_id)}`,
			query,
			method: 'PUT',
			body: data,
		}),
		'write',
	),
	'lists.delete': operation(
		z.strictObject({ list_id: id }),
		r.empty,
		'Delete a personal list.',
		({ list_id, ...query }) => ({
			path: `users/me/lists/${segment(list_id)}`,
			query,
			method: 'DELETE',
			allowEmpty: true,
		}),
		'destructive',
	),
	'lists.addItems': operation(
		z.strictObject({ list_id: id, data: changes }),
		r.added,
		'Add personal list entries using title IDs.',
		({ list_id, data, ...query }) => ({
			path: `users/me/lists/${segment(list_id)}/items`,
			query,
			method: 'POST',
			body: data,
		}),
		'write',
	),
	'lists.removeItems': operation(
		z.strictObject({ list_id: id, data: changes }),
		r.removed,
		'Remove personal list entries using title IDs.',
		({ list_id, data, ...query }) => ({
			path: `users/me/lists/${segment(list_id)}/items/remove`,
			query,
			method: 'POST',
			body: data,
		}),
		'destructive',
	),
	'sync.recent': operation(
		z.strictObject({
			start_at: time.optional(),
			end_at: time.optional(),
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.history.array(),
		'Page through recent plays across all titles.',
		({ ...query }) => ({ path: 'users/me/history', query, auth: true }),
		'read',
	),
	'sync.allRatings': operation(
		z.strictObject({
			page: positive.optional(),
			limit: positive.max(100).optional(),
			extended: extended.optional(),
		}),
		r.rated.array(),
		'Read your ratings across all titles.',
		({ ...query }) => ({ path: 'users/me/ratings', query, auth: true }),
		'read',
	),
};
export const traktEndpoints = {
	catalog: {
		genres: operations['catalog.genres'].endpoint,
		languages: operations['catalog.languages'].endpoint,
		countries: operations['catalog.countries'].endpoint,
	},
	search: {
		text: operations['search.text'].endpoint,
		byId: operations['search.byId'].endpoint,
	},
	movies: {
		get: operations['movies.get'].endpoint,
		ratings: operations['movies.ratings'].endpoint,
		stats: operations['movies.stats'].endpoint,
		aliases: operations['movies.aliases'].endpoint,
		translations: operations['movies.translations'].endpoint,
		videos: operations['movies.videos'].endpoint,
		people: operations['movies.people'].endpoint,
		related: operations['movies.related'].endpoint,
		popular: operations['movies.popular'].endpoint,
		trending: operations['movies.trending'].endpoint,
		anticipated: operations['movies.anticipated'].endpoint,
		watched: operations['movies.watched'].endpoint,
		played: operations['movies.played'].endpoint,
		collected: operations['movies.collected'].endpoint,
		favorited: operations['movies.favorited'].endpoint,
		boxOffice: operations['movies.boxOffice'].endpoint,
		releases: operations['movies.releases'].endpoint,
	},
	recommendations: {
		movies: operations['recommendations.movies'].endpoint,
		shows: operations['recommendations.shows'].endpoint,
	},
	shows: {
		get: operations['shows.get'].endpoint,
		ratings: operations['shows.ratings'].endpoint,
		stats: operations['shows.stats'].endpoint,
		aliases: operations['shows.aliases'].endpoint,
		translations: operations['shows.translations'].endpoint,
		videos: operations['shows.videos'].endpoint,
		people: operations['shows.people'].endpoint,
		related: operations['shows.related'].endpoint,
		popular: operations['shows.popular'].endpoint,
		trending: operations['shows.trending'].endpoint,
		anticipated: operations['shows.anticipated'].endpoint,
		watched: operations['shows.watched'].endpoint,
		played: operations['shows.played'].endpoint,
		collected: operations['shows.collected'].endpoint,
		favorited: operations['shows.favorited'].endpoint,
		nextEpisode: operations['shows.nextEpisode'].endpoint,
		lastEpisode: operations['shows.lastEpisode'].endpoint,
		watchProgress: operations['shows.watchProgress'].endpoint,
		collectionProgress: operations['shows.collectionProgress'].endpoint,
	},
	seasons: {
		list: operations['seasons.list'].endpoint,
		episodes: operations['seasons.episodes'].endpoint,
		get: operations['seasons.get'].endpoint,
		ratings: operations['seasons.ratings'].endpoint,
		stats: operations['seasons.stats'].endpoint,
		translations: operations['seasons.translations'].endpoint,
		people: operations['seasons.people'].endpoint,
	},
	episodes: {
		get: operations['episodes.get'].endpoint,
		ratings: operations['episodes.ratings'].endpoint,
		stats: operations['episodes.stats'].endpoint,
		translations: operations['episodes.translations'].endpoint,
		people: operations['episodes.people'].endpoint,
	},
	people: {
		get: operations['people.get'].endpoint,
		shows: operations['people.shows'].endpoint,
		movies: operations['people.movies'].endpoint,
	},
	calendars: {
		movies: operations['calendars.movies'].endpoint,
		dvd: operations['calendars.dvd'].endpoint,
		shows: operations['calendars.shows'].endpoint,
		newShows: operations['calendars.newShows'].endpoint,
		premieres: operations['calendars.premieres'].endpoint,
		finales: operations['calendars.finales'].endpoint,
	},
	users: {
		me: operations['users.me'].endpoint,
		get: operations['users.get'].endpoint,
		stats: operations['users.stats'].endpoint,
	},
	sync: {
		activities: operations['sync.activities'].endpoint,
		history: operations['sync.history'].endpoint,
		ratings: operations['sync.ratings'].endpoint,
		watchlist: operations['sync.watchlist'].endpoint,
		favorites: operations['sync.favorites'].endpoint,
		watched: operations['sync.watched'].endpoint,
		collection: operations['sync.collection'].endpoint,
		playback: operations['sync.playback'].endpoint,
		removePlayback: operations['sync.removePlayback'].endpoint,
		addWatchlist: operations['sync.addWatchlist'].endpoint,
		removeWatchlist: operations['sync.removeWatchlist'].endpoint,
		addFavorites: operations['sync.addFavorites'].endpoint,
		removeFavorites: operations['sync.removeFavorites'].endpoint,
		addHistory: operations['sync.addHistory'].endpoint,
		removeHistory: operations['sync.removeHistory'].endpoint,
		addCollection: operations['sync.addCollection'].endpoint,
		removeCollection: operations['sync.removeCollection'].endpoint,
		addRatings: operations['sync.addRatings'].endpoint,
		removeRatings: operations['sync.removeRatings'].endpoint,
		recent: operations['sync.recent'].endpoint,
		allRatings: operations['sync.allRatings'].endpoint,
	},
	lists: {
		mine: operations['lists.mine'].endpoint,
		get: operations['lists.get'].endpoint,
		items: operations['lists.items'].endpoint,
		create: operations['lists.create'].endpoint,
		update: operations['lists.update'].endpoint,
		delete: operations['lists.delete'].endpoint,
		addItems: operations['lists.addItems'].endpoint,
		removeItems: operations['lists.removeItems'].endpoint,
	},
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
export const traktEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const traktEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const traktEndpointInputSchemas = project('input');
export const traktEndpointOutputSchemas = project('output');
