import { z } from 'zod';
export function page<O extends z.ZodType>(result: O) {
	return z.object({
		result,
		page: z.int().optional(),
		limit: z.int().optional(),
		pageCount: z.int().optional(),
		itemCount: z.int().optional(),
	});
}
export type Page<O extends z.ZodType> = ReturnType<typeof page<O>>;

const str = z.string(),
	n = z.number(),
	b = z.boolean(),
	obj = z.looseObject;
export const empty = z.strictObject({ status: z.literal(204) });
const ids = obj({
	trakt: n,
	slug: str.nullish(),
	tmdb: n.nullish(),
	tvdb: n.nullish(),
	imdb: str.nullish(),
});
export const genre = obj({
	name: str,
	slug: str,
	subgenres: z.array(obj({ name: str, slug: str })).optional(),
});
export const code = obj({ name: str, code: str });
export const title = obj({
	ids,
	title: str,
	year: n.nullable(),
	released: str.nullish(),
	first_aired: str.nullish(),
	rating: n.nullish(),
	votes: n.nullish(),
	overview: str.nullish(),
	runtime: n.nullish(),
	genres: str.array().nullish(),
	status: str.nullish(),
	network: str.nullish(),
	trailer: str.nullish(),
});
export const person = obj({
	name: str,
	ids,
	biography: str.nullish(),
	birthday: str.nullish(),
	death: str.nullish(),
	birthplace: str.nullish(),
});
export const season = obj({
	number: n,
	ids,
	episode_count: n.nullish(),
	title: str.nullish(),
	aired_episodes: n.nullish(),
	overview: str.nullish(),
});
export const episode = obj({
	ids,
	season: n,
	number: n,
	title: str.nullable(),
	first_aired: str.nullish(),
	runtime: n.nullish(),
	overview: str.nullish(),
});
export const list = obj({
	name: str,
	ids,
	description: str.nullish(),
	privacy: str.optional(),
	item_count: n.optional(),
	sort_by: str.optional(),
	sort_how: str.optional(),
});
const media = {
	movie: title.optional(),
	show: title.optional(),
	episode: episode.optional(),
	person: person.optional(),
	season: season.optional(),
	list: list.optional(),
};
export const match = obj({ type: str, score: n.nullish(), ...media });
export const rating = obj({
	rating: n.nullable(),
	votes: n.nullable(),
	distribution: z.record(str, n).nullish(),
});
// Trakt answers a season with its own score under `trakt`, next to other sites' scores.
export const seasonRating = z.union([obj({ trakt: rating }), rating]);
export const stats = obj({
	watchers: n,
	plays: n,
	collectors: n.optional(),
	comments: n.optional(),
	lists: n.optional(),
	votes: n.optional(),
});
export const alias = obj({ title: str, country: str.nullish() });
export const translation = obj({
	language: str,
	country: str.nullish(),
	title: str.nullish(),
	overview: str.nullish(),
	tagline: str.nullish(),
});
export const video = obj({
	title: str.nullish(),
	url: str,
	type: str,
	site: str.optional(),
	official: b.optional(),
	published_at: str.nullish(),
});
const credit = obj({
	...media,
	characters: str.array().nullish(),
	jobs: str.array().nullish(),
	episode_count: n.nullish(),
});
export const credits = obj({
	cast: credit.array(),
	guest_stars: credit.array().nullish(),
	crew: z.record(str, credit.array()).nullish(),
});
const item = z.union([obj({ movie: title }), obj({ show: title })]);
export const trending = z.intersection(item, obj({ watchers: n }));
export const anticipated = z.intersection(item, obj({ list_count: n }));
export const ranking = z.intersection(
	item,
	obj({ watcher_count: n, play_count: n, collected_count: n }),
);
export const favorited = z.intersection(item, obj({ user_count: n }));
export const office = obj({ revenue: n, movie: title });
export const release = obj({
	country: str,
	release_date: str,
	release_type: str,
	certification: str.nullish(),
	note: str.nullish(),
});
export const progress = obj({
	aired: n,
	completed: n,
	seasons: z.array(obj({ number: n, completed: n, aired: n.optional() })),
	next_episode: episode.nullish(),
	last_episode: episode.nullish(),
	last_watched_at: str.nullish(),
	last_collected_at: str.nullish(),
});
export const filmDate = obj({ released: str, movie: title });
export const showDate = obj({ first_aired: str, show: title, episode });
export const user = z.object({
	username: str,
	private: b,
	name: str.nullish(),
	ids: z.object({ slug: str }),
	vip: b.optional(),
	joined_at: str.nullish(),
	about: str.nullish(),
});
export const settings = z.object({
	user,
	account: z
		.object({
			timezone: str.nullish(),
			time_24hr: b.optional(),
			date_format: str.nullish(),
			cover_image: str.nullish(),
		})
		.optional(),
	limits: z
		.record(str, z.record(str, z.union([n, b, str, z.null()])))
		.optional(),
});
export const userStats = obj({
	movies: obj({ plays: n.optional(), watched: n.optional() }),
	shows: obj({ watched: n.optional() }),
	episodes: z.record(str, n).optional(),
});
export const activity = obj({
	all: str,
	movies: z.record(str, str.nullable()).optional(),
	episodes: z.record(str, str.nullable()).optional(),
});
export const history = obj({
	id: n,
	watched_at: str,
	action: str,
	type: str,
	...media,
});
export const rated = obj({ rated_at: str, rating: n, type: str, ...media });
export const listed = obj({
	id: n,
	rank: n,
	listed_at: str,
	type: str,
	notes: str.nullish(),
	...media,
});
export const watched = obj({
	plays: n,
	last_watched_at: str.nullish(),
	last_updated_at: str.nullish(),
	...media,
});
const mediaMetadata = obj({
	media_type: str.nullish(),
	resolution: str.nullish(),
	hdr: str.nullish(),
	audio: str.nullish(),
	audio_channels: str.nullish(),
	'3d': b.nullish(),
});
const collectedEpisode = obj({
	number: n,
	collected_at: str.nullish(),
	metadata: mediaMetadata.nullish(),
});
export const collected = z.union([
	obj({
		movie: title,
		collected_at: str.nullish(),
		metadata: mediaMetadata.nullish(),
	}),
	obj({
		show: title,
		last_collected_at: str.nullish(),
		seasons: z
			.array(obj({ number: n, episodes: z.array(collectedEpisode).nullish() }))
			.nullish(),
	}),
]);
export const playback = obj({
	id: n,
	progress: n,
	paused_at: str,
	type: str,
	...media,
});
const counts = z.record(str, n);
const missing = z.record(
	str,
	z.array(
		z.union([
			n,
			str,
			obj({ ids: z.record(str, z.union([n, str, z.null()])).optional() }),
		]),
	),
);
export const added = obj({
	added: counts,
	not_found: missing,
	existing: counts.optional(),
	updated: counts.optional(),
});
export const removed = obj({ deleted: counts, not_found: missing });

/** Someone else's account, without the age, gender and location Trakt also sends. */
export const profile = z.object({
	username: str,
	private: b,
	name: str.nullish(),
	ids: z.object({ slug: str.nullable(), trakt: n.optional() }),
	vip: b.optional(),
	joined_at: str.nullish(),
	about: str.nullish(),
});
export const comment = obj({
	id: n,
	comment: str,
	spoiler: b,
	review: b,
	parent_id: n.nullish(),
	created_at: str,
	updated_at: str.nullish(),
	replies: n,
	likes: n,
	user: profile,
	user_rating: n.nullish(),
});
export const publicList = list.extend({ user: profile.nullish() });
const attached = { ...media, list: publicList.optional() };
export const commented = obj({ type: str, comment, ...attached });
export const attachment = obj({ type: str, ...attached });
export const note = obj({
	id: n,
	notes: str,
	privacy: str,
	spoiler: b,
	created_at: str,
	updated_at: str.nullish(),
	user: profile,
});
export const noted = obj({ type: str, note, ...media });
export const follower = obj({ followed_at: str, user: profile });
export const friend = obj({ friends_at: str, user: profile });
export const followRequest = obj({
	id: n,
	requested_at: str.nullish(),
	user: profile,
});
export const followed = obj({ approved_at: str.nullish(), user: profile });
export const watching = obj({
	started_at: str,
	expires_at: str,
	action: str,
	type: str,
	...media,
});
export const hidden = obj({
	hidden_at: str,
	type: str,
	user: profile.optional(),
	...media,
});
export const rankedList = obj({
	like_count: n,
	comment_count: n,
	list: publicList,
});
export const showProgress = obj({
	show: title,
	progress: obj({
		aired: n,
		completed: n,
		next_episode: episode.nullish(),
		last_episode: episode.nullish(),
		last_watched_at: str.nullish(),
	}),
});
export const reordered = obj({
	updated: n,
	skipped_ids: z.array(n),
});
export const liked = obj({
	liked_at: str,
	type: str,
	comment: comment.optional(),
	list: publicList.optional(),
});
/** An entry in a mixed release calendar, either a movie or an episode. */
export const upcoming = z.union([
	obj({ movie: title, released: str }),
	obj({ show: title, episode, first_aired: str }),
]);
export const checkin = obj({ id: n, watched_at: str, ...media });
export const scrobble = obj({ id: n, action: str, progress: n, ...media });
export const liker = obj({ liked_at: str, user: profile });
export const studio = obj({
	name: str,
	country: str.nullish(),
	ids: obj({ trakt: n, slug: str.nullish(), tmdb: n.nullish() }),
});
export const network = obj({
	name: str,
	country: str.nullish(),
	ids: obj({ trakt: n, tmdb: n.nullish() }),
});
export const certification = obj({ certification: str, country: str });
export const certifications = z.record(
	str,
	z.array(obj({ name: str, slug: str, description: str.nullish() })),
);
export const updated = obj({ updated_at: str, ...media });
