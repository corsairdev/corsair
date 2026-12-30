import { z } from 'zod';
import {
	extended,
	flag,
	id,
	nonnegative,
	operation,
	paging,
	positive,
	segment,
	sorting,
	text,
	time,
} from './operation';
import * as r from './resources';

const titles = z.enum(['movies', 'shows']);
const historyType = z.enum(['movies', 'shows', 'episodes']);
const mediaType = z.enum(['movies', 'shows', 'seasons', 'episodes']);
const commentType = z.enum(['all', 'reviews', 'shouts']);
const commentedType = z.enum([
	'all',
	'movies',
	'shows',
	'seasons',
	'episodes',
	'lists',
]);
const noteType = z.enum([
	'all',
	'movies',
	'shows',
	'seasons',
	'episodes',
	'people',
	'history',
	'collection',
	'ratings',
]);
const commentSort = z.enum([
	'newest',
	'oldest',
	'likes',
	'replies',
	'highest',
	'lowest',
	'plays',
]);
const listType = z.enum([
	'all',
	'personal',
	'official',
	'watchlist',
	'favorites',
]);
const listSort = z.enum([
	'popular',
	'likes',
	'comments',
	'items',
	'added',
	'updated',
]);
const target = z.strictObject({ ids: z.strictObject({ trakt: positive }) });
const oneOf = (data: object, keys: string[]) =>
	keys.filter((key) => Reflect.get(data, key) !== undefined).length === 1;
const commentText = z.strictObject({
	comment: text,
	spoiler: z.boolean().default(false),
});
// Leaves the spoiler flag out unless it is given, so a text edit keeps the warning.
const commentChange = z.strictObject({ comment: text, spoiler: flag });
const newComment = commentText
	.extend({
		movie: target.optional(),
		show: target.optional(),
		season: target.optional(),
		episode: target.optional(),
		list: target.optional(),
	})
	.refine((data) =>
		oneOf(data, ['movie', 'show', 'season', 'episode', 'list']),
	);
const privacy = z.enum(['private', 'friends', 'public']);
const newNote = z
	.strictObject({
		notes: text,
		privacy: privacy.optional(),
		spoiler: flag,
		movie: target.optional(),
		show: target.optional(),
		season: target.optional(),
		episode: target.optional(),
		person: target.optional(),
	})
	.refine((data) =>
		oneOf(data, ['movie', 'show', 'season', 'episode', 'person']),
	);
const noteChange = z.strictObject({
	notes: text,
	privacy: privacy.optional(),
	spoiler: flag,
});

/** Comments, notes, other people's profiles and public lists. */
export const community = {
	'movies.comments': operation(
		z.strictObject({ id, sort: commentSort, ...paging }),
		r.comment.array(),
		'Read comments and reviews on a movie.',
		({ id, sort, ...query }) => ({
			path: `movies/${segment(id)}/comments/${segment(sort)}`,
			query,
		}),
		'read',
	),
	'movies.lists': operation(
		z.strictObject({ id, type: listType, sort: listSort, ...paging }),
		r.publicList.array(),
		'Find public lists that contain a movie.',
		({ id, type, sort, ...query }) => ({
			path: `movies/${segment(id)}/lists/${segment(type)}/${segment(sort)}`,
			query,
		}),
		'read',
	),
	'shows.comments': operation(
		z.strictObject({ id, sort: commentSort, ...paging }),
		r.comment.array(),
		'Read comments and reviews on a show.',
		({ id, sort, ...query }) => ({
			path: `shows/${segment(id)}/comments/${segment(sort)}`,
			query,
		}),
		'read',
	),
	'shows.lists': operation(
		z.strictObject({ id, type: listType, sort: listSort, ...paging }),
		r.publicList.array(),
		'Find public lists that contain a show.',
		({ id, type, sort, ...query }) => ({
			path: `shows/${segment(id)}/lists/${segment(type)}/${segment(sort)}`,
			query,
		}),
		'read',
	),
	'seasons.comments': operation(
		z.strictObject({ id, season: nonnegative, sort: commentSort, ...paging }),
		r.comment.array(),
		'Read comments and reviews on a season.',
		({ id, season, sort, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/comments/${segment(sort)}`,
			query,
		}),
		'read',
	),
	'seasons.lists': operation(
		z.strictObject({
			id,
			season: nonnegative,
			type: listType,
			sort: listSort,
			...paging,
		}),
		r.publicList.array(),
		'Find public lists that contain a season.',
		({ id, season, type, sort, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/lists/${segment(type)}/${segment(sort)}`,
			query,
		}),
		'read',
	),
	'episodes.comments': operation(
		z.strictObject({
			id,
			season: nonnegative,
			episode: positive,
			sort: commentSort,
			...paging,
		}),
		r.comment.array(),
		'Read comments and reviews on an episode.',
		({ id, season, episode, sort, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/episodes/${segment(episode)}/comments/${segment(sort)}`,
			query,
		}),
		'read',
	),
	'episodes.lists': operation(
		z.strictObject({
			id,
			season: nonnegative,
			episode: positive,
			type: listType,
			sort: listSort,
			...paging,
		}),
		r.publicList.array(),
		'Find public lists that contain an episode.',
		({ id, season, episode, type, sort, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/episodes/${segment(episode)}/lists/${segment(type)}/${segment(sort)}`,
			query,
		}),
		'read',
	),
	'people.lists': operation(
		z.strictObject({ id, type: listType, sort: listSort, ...paging }),
		r.publicList.array(),
		'Find public lists that contain a person.',
		({ id, type, sort, ...query }) => ({
			path: `people/${segment(id)}/lists/${segment(type)}/${segment(sort)}`,
			query,
		}),
		'read',
	),
	'comments.trending': operation(
		z.strictObject({
			comment_type: commentType,
			type: commentedType,
			include_replies: flag,
			...paging,
		}),
		r.commented.array(),
		'Read comments with the most activity in the last week across Trakt.',
		({ comment_type, type, ...query }) => ({
			path: `comments/trending/${segment(comment_type)}/${segment(type)}`,
			query,
		}),
		'read',
	),
	'comments.recent': operation(
		z.strictObject({
			comment_type: commentType,
			type: commentedType,
			include_replies: flag,
			...paging,
		}),
		r.commented.array(),
		'Read the newest comments across Trakt.',
		({ comment_type, type, ...query }) => ({
			path: `comments/recent/${segment(comment_type)}/${segment(type)}`,
			query,
		}),
		'read',
	),
	'comments.get': operation(
		z.strictObject({ id: positive }),
		r.comment,
		'Read a comment or reply.',
		({ id }) => ({ path: `comments/${segment(id)}` }),
		'read',
	),
	'comments.item': operation(
		z.strictObject({ id: positive, extended: extended.optional() }),
		r.attachment,
		'Read the title or list a comment is about.',
		({ id, ...query }) => ({ path: `comments/${segment(id)}/item`, query }),
		'read',
	),
	'comments.replies': operation(
		z.strictObject({ id: positive, ...paging }),
		r.comment.array(),
		'Read the replies to a comment.',
		({ id, ...query }) => ({ path: `comments/${segment(id)}/replies`, query }),
		'read',
	),
	'comments.create': operation(
		z.strictObject({ data: newComment }),
		r.comment,
		'Post a public comment on one title or list. Trakt requires at least five words.',
		({ data }) => ({
			path: `comments`,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'destructive',
	),
	'comments.reply': operation(
		z.strictObject({ id: positive, data: commentText }),
		r.comment,
		'Post a public reply to a comment.',
		({ id, data }) => ({
			path: `comments/${segment(id)}/replies`,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'destructive',
	),
	'comments.update': operation(
		z.strictObject({ id: positive, data: commentChange }),
		r.comment,
		'Edit one of your comments or replies.',
		({ id, data }) => ({
			path: `comments/${segment(id)}`,
			method: 'PUT',
			body: data,
			auth: true,
		}),
		'write',
	),
	'comments.delete': operation(
		z.strictObject({ id: positive }),
		r.empty,
		'Delete one of your comments. Its replies go with it.',
		({ id }) => ({
			path: `comments/${segment(id)}`,
			method: 'DELETE',
			auth: true,
			allowEmpty: true,
		}),
		'destructive',
	),
	'comments.like': operation(
		z.strictObject({ id: positive }),
		r.empty,
		'Like a comment.',
		({ id }) => ({
			path: `comments/${segment(id)}/like`,
			method: 'POST',
			auth: true,
			allowEmpty: true,
		}),
		'write',
	),
	'comments.unlike': operation(
		z.strictObject({ id: positive }),
		r.empty,
		'Remove your like from a comment.',
		({ id }) => ({
			path: `comments/${segment(id)}/like`,
			method: 'DELETE',
			auth: true,
			allowEmpty: true,
		}),
		'write',
	),
	'notes.create': operation(
		z.strictObject({ data: newNote }),
		r.note,
		'Add a note to one title or person. It is private unless privacy says otherwise.',
		({ data }) => ({
			path: `notes`,
			method: 'POST',
			body: { privacy: 'private', ...data },
			auth: true,
		}),
		'write',
	),
	'notes.get': operation(
		z.strictObject({ id: positive }),
		r.note,
		'Read one of your notes.',
		({ id }) => ({ path: `notes/${segment(id)}`, auth: true }),
		'read',
	),
	'notes.item': operation(
		z.strictObject({ id: positive, extended: extended.optional() }),
		r.attachment,
		'Read the title or person a note is about.',
		({ id, ...query }) => ({
			path: `notes/${segment(id)}/item`,
			query,
			auth: true,
		}),
		'read',
	),
	'notes.update': operation(
		z.strictObject({ id: positive, data: noteChange }),
		r.note,
		'Edit one of your notes.',
		({ id, data }) => ({
			path: `notes/${segment(id)}`,
			method: 'PUT',
			body: data,
			auth: true,
		}),
		'write',
	),
	'notes.delete': operation(
		z.strictObject({ id: positive }),
		r.empty,
		'Delete one of your notes.',
		({ id }) => ({
			path: `notes/${segment(id)}`,
			method: 'DELETE',
			auth: true,
			allowEmpty: true,
		}),
		'destructive',
	),
	'users.followers': operation(
		z.strictObject({ id, ...paging }),
		r.follower.array(),
		'Read the people who follow a user. Use `me` for yourself.',
		({ id, ...query }) => ({ path: `users/${segment(id)}/followers`, query }),
		'read',
	),
	'users.following': operation(
		z.strictObject({ id, ...paging }),
		r.follower.array(),
		'Read the people a user follows. Use `me` for yourself.',
		({ id, ...query }) => ({ path: `users/${segment(id)}/following`, query }),
		'read',
	),
	'users.friends': operation(
		z.strictObject({ id, ...paging }),
		r.friend.array(),
		'Read the people a user follows who follow back. Use `me` for yourself.',
		({ id, ...query }) => ({ path: `users/${segment(id)}/friends`, query }),
		'read',
	),
	'users.watching': operation(
		z.strictObject({ id, extended: extended.optional() }),
		r.watching.or(r.empty),
		'See what a user is watching now, or a 204 marker for nothing.',
		({ id, ...query }) => ({
			path: `users/${segment(id)}/watching`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'users.history': operation(
		z.strictObject({
			id,
			type: historyType,
			start_at: time.optional(),
			end_at: time.optional(),
			...paging,
		}),
		r.history.array(),
		"Page through a user's plays of one type.",
		({ id, type, ...query }) => ({
			path: `users/${segment(id)}/history/${segment(type)}`,
			query,
		}),
		'read',
	),
	'users.ratings': operation(
		z.strictObject({ id, type: mediaType, ...paging }),
		r.rated.array(),
		"Read a user's ratings of one type.",
		({ id, type, ...query }) => ({
			path: `users/${segment(id)}/ratings/${segment(type)}`,
			query,
		}),
		'read',
	),
	'users.watchlist': operation(
		z.strictObject({ id, type: mediaType, ...sorting, ...paging }),
		r.listed.array(),
		"Read a user's watchlist of one type.",
		({ id, type, sort_by, sort_how, ...query }) => ({
			path: `users/${segment(id)}/watchlist/${segment(type)}/${segment(sort_by)}/${segment(sort_how)}`,
			query,
		}),
		'read',
	),
	'users.favorites': operation(
		z.strictObject({ id, type: titles, ...sorting, ...paging }),
		r.listed.array(),
		"Read a user's favorite movies or shows.",
		({ id, type, sort_by, sort_how, ...query }) => ({
			path: `users/${segment(id)}/favorites/${segment(type)}/${segment(sort_by)}/${segment(sort_how)}`,
			query,
		}),
		'read',
	),
	'users.collection': operation(
		z.strictObject({ id, type: titles, ...paging }),
		r.collected.array(),
		"Read a user's collected movies or shows.",
		({ id, type, ...query }) => ({
			path: `users/${segment(id)}/collection/${segment(type)}`,
			query,
		}),
		'read',
	),
	'users.watched': operation(
		z.strictObject({ id, type: titles, ...paging }),
		r.watched.array(),
		'Read what a user has watched, with play counts.',
		({ id, type, ...query }) => ({
			path: `users/${segment(id)}/watched/${segment(type)}`,
			query,
		}),
		'read',
	),
	'users.comments': operation(
		z.strictObject({
			id,
			comment_type: commentType,
			type: commentedType,
			include_replies: z.enum(['true', 'false', 'only']).optional(),
			...paging,
		}),
		r.commented.array(),
		"Read a user's comments.",
		({ id, comment_type, type, ...query }) => ({
			path: `users/${segment(id)}/comments/${segment(comment_type)}/${segment(type)}`,
			query,
		}),
		'read',
	),
	'users.likes': operation(
		z.strictObject({ id, type: z.enum(['comments', 'lists']), ...paging }),
		r.liked.array(),
		'Read the comments or lists a user liked.',
		({ id, type, ...query }) => ({
			path: `users/${segment(id)}/likes/${segment(type)}`,
			query,
		}),
		'read',
	),
	'users.notes': operation(
		z.strictObject({ id, type: noteType, ...paging }),
		r.noted.array(),
		"Read a user's notes that you may see.",
		({ id, type, ...query }) => ({
			path: `users/${segment(id)}/notes/${segment(type)}`,
			query,
		}),
		'read',
	),
	'users.lists': operation(
		z.strictObject({ id, ...paging }),
		r.publicList.array(),
		"Read a user's lists that you may see.",
		({ id, ...query }) => ({ path: `users/${segment(id)}/lists`, query }),
		'read',
	),
	'users.collaborations': operation(
		z.strictObject({ id, ...paging }),
		r.publicList.array(),
		'Read the lists a user can add to as a collaborator.',
		({ id, ...query }) => ({
			path: `users/${segment(id)}/lists/collaborations`,
			query,
		}),
		'read',
	),
	'users.follow': operation(
		z.strictObject({ id }),
		r.followed,
		'Follow a user. A private account has to approve it first.',
		({ id }) => ({
			path: `users/${segment(id)}/follow`,
			method: 'POST',
			auth: true,
		}),
		'write',
	),
	'users.unfollow': operation(
		z.strictObject({ id }),
		r.empty,
		'Stop following a user.',
		({ id }) => ({
			path: `users/${segment(id)}/follow`,
			method: 'DELETE',
			auth: true,
			allowEmpty: true,
		}),
		'write',
	),
	'users.followRequests': operation(
		z.strictObject({ extended: extended.optional() }),
		r.followRequest.array(),
		'Read requests to follow you that wait for an answer.',
		({ ...query }) => ({ path: `users/requests`, query, auth: true }),
		'read',
	),
	'users.pendingFollows': operation(
		z.strictObject({ extended: extended.optional() }),
		r.followRequest.array(),
		'Read your own follow requests that others have not answered.',
		({ ...query }) => ({ path: `users/requests/following`, query, auth: true }),
		'read',
	),
	'users.approveFollow': operation(
		z.strictObject({ id: positive }),
		r.followed,
		'Let someone follow you, by follow request ID.',
		({ id }) => ({
			path: `users/requests/${segment(id)}`,
			method: 'POST',
			auth: true,
		}),
		'write',
	),
	'users.denyFollow': operation(
		z.strictObject({ id: positive }),
		r.empty,
		'Turn down a follow request by its ID.',
		({ id }) => ({
			path: `users/requests/${segment(id)}`,
			method: 'DELETE',
			auth: true,
			allowEmpty: true,
		}),
		'destructive',
	),
	'lists.trending': operation(
		z.strictObject({ ...paging }),
		r.rankedList.array(),
		'Discover lists with the most likes and comments this week.',
		({ ...query }) => ({ path: `lists/trending`, query }),
		'read',
	),
	'lists.popular': operation(
		z.strictObject({ ...paging }),
		r.rankedList.array(),
		'Discover the most liked lists of all time.',
		({ ...query }) => ({ path: `lists/popular`, query }),
		'read',
	),
	'lists.getPublic': operation(
		z.strictObject({ id: positive, extended: extended.optional() }),
		r.publicList,
		'Read any public list by its Trakt ID.',
		({ id, ...query }) => ({ path: `lists/${segment(id)}`, query }),
		'read',
	),
	'lists.publicItems': operation(
		z.strictObject({
			id: positive,
			type: z.enum(['movie', 'show', 'season', 'episode', 'person']),
			...sorting,
			...paging,
		}),
		r.listed.array(),
		'Read sorted entries in any public list.',
		({ id, type, sort_by, sort_how, ...query }) => ({
			path: `lists/${segment(id)}/items/${segment(type)}/${segment(sort_by)}/${segment(sort_how)}`,
			query,
		}),
		'read',
	),
	'lists.comments': operation(
		z.strictObject({
			id: positive,
			sort: z.enum(['newest', 'oldest', 'likes', 'replies']),
			...paging,
		}),
		r.comment.array(),
		'Read comments on a list.',
		({ id, sort, ...query }) => ({
			path: `lists/${segment(id)}/comments/${segment(sort)}`,
			query,
		}),
		'read',
	),
	'lists.like': operation(
		z.strictObject({ id: positive }),
		r.empty,
		'Like a list.',
		({ id }) => ({
			path: `lists/${segment(id)}/like`,
			method: 'POST',
			auth: true,
			allowEmpty: true,
		}),
		'write',
	),
	'lists.unlike': operation(
		z.strictObject({ id: positive }),
		r.empty,
		'Remove your like from a list.',
		({ id }) => ({
			path: `lists/${segment(id)}/like`,
			method: 'DELETE',
			auth: true,
			allowEmpty: true,
		}),
		'write',
	),
	'movies.watching': operation(
		z.strictObject({ id, extended: extended.optional() }),
		r.profile.array(),
		'See who is watching a movie right now.',
		({ id, ...query }) => ({ path: `movies/${segment(id)}/watching`, query }),
		'read',
	),
	'shows.watching': operation(
		z.strictObject({ id, extended: extended.optional() }),
		r.profile.array(),
		'See who is watching a show right now.',
		({ id, ...query }) => ({ path: `shows/${segment(id)}/watching`, query }),
		'read',
	),
	'seasons.watching': operation(
		z.strictObject({ id, season: nonnegative, extended: extended.optional() }),
		r.profile.array(),
		'See who is watching a season right now.',
		({ id, season, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/watching`,
			query,
		}),
		'read',
	),
	'episodes.watching': operation(
		z.strictObject({
			id,
			season: nonnegative,
			episode: positive,
			extended: extended.optional(),
		}),
		r.profile.array(),
		'See who is watching an episode right now.',
		({ id, season, episode, ...query }) => ({
			path: `shows/${segment(id)}/seasons/${segment(season)}/episodes/${segment(episode)}/watching`,
			query,
		}),
		'read',
	),
	'comments.updates': operation(
		z.strictObject({
			comment_type: commentType,
			type: commentedType,
			include_replies: flag,
			...paging,
		}),
		r.commented.array(),
		'Read recently edited comments across Trakt.',
		({ comment_type, type, ...query }) => ({
			path: `comments/updates/${segment(comment_type)}/${segment(type)}`,
			query,
		}),
		'read',
	),
	'comments.likes': operation(
		z.strictObject({ id: positive, ...paging }),
		r.liker.array(),
		'See who liked a comment.',
		({ id, ...query }) => ({ path: `comments/${segment(id)}/likes`, query }),
		'read',
	),
	'lists.likes': operation(
		z.strictObject({ id: positive, ...paging }),
		r.liker.array(),
		'See who liked a list.',
		({ id, ...query }) => ({ path: `lists/${segment(id)}/likes`, query }),
		'read',
	),
};
