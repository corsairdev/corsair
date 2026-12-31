import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { MastodonContext } from '../index';
import { inputError } from './input-error';
import * as r from './resources';

type Risk = 'read' | 'write' | 'destructive';
type Route<I extends z.ZodType, O extends z.ZodType> = {
	input: I;
	output: r.Page<O>;
	description: string;
	riskLevel: Risk;
	endpoint: CorsairEndpoint<MastodonContext, z.input<I>, z.output<r.Page<O>>>;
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
		if (!parsed.success) throw inputError('Mastodon', input, parsed.error);
		const options = route(parsed.data);
		const response = await request(ctx.key, options);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(
				'Invalid Mastodon response. Verify the result before retrying a change.',
			);
		return result.data;
	};
	return { input, output, description, riskLevel, endpoint };
}

function segment(value: string | number) {
	return encodeURIComponent(String(value));
}

const id = z.string().regex(/^\d+$/),
	text = z.string().trim().min(1),
	flag = z.boolean().optional(),
	offset = z.int().nonnegative().optional();
const ids = z.array(id).min(1).max(100);
const tagName = z.string().regex(/^[\p{L}\p{M}\p{N}_]+$/u);
const limit = (n: number) => z.int().min(1).max(n).optional();
const page = (n: number) => ({
	limit: limit(n),
	max_id: id.optional(),
	min_id: id.optional(),
	since_id: id.optional(),
});
const time = z.iso.datetime({ offset: true });
const content = {
	status: z.string().optional(),
	media_ids: z.array(id).min(1).optional(),
	sensitive: flag,
	spoiler_text: z.string().optional(),
	language: text.optional(),
	poll: z
		.strictObject({
			options: z.array(text).min(2),
			expires_in: z.int().positive(),
			multiple: flag,
			hide_totals: flag,
		})
		.optional(),
};
const valid = (data: z.infer<ReturnType<typeof contentSchema>>) =>
	Boolean(
		(data.status?.trim() || data.media_ids?.length) &&
			!(data.media_ids && data.poll),
	);
function contentSchema() {
	return z.strictObject(content);
}
const edit = contentSchema().refine(valid);
const create = {
	...content,
	in_reply_to_id: id.optional(),
	visibility: z.enum(['public', 'unlisted', 'private', 'direct']).optional(),
	quote_approval_policy: z.enum(['public', 'followers', 'nobody']).optional(),
};
const post = z.strictObject(create).refine(valid);
const scheduledPost = z
	.strictObject({ ...create, scheduled_at: time })
	.refine(valid);
const newKeyword = z.strictObject({ keyword: text, whole_word: flag });
const filterBody = z.strictObject({
	title: text,
	context: z
		.array(z.enum(['home', 'notifications', 'public', 'thread', 'account']))
		.min(1),
	filter_action: z.enum(['warn', 'hide', 'blur']).optional(),
	expires_in: z.int().nonnegative().optional(),
	keywords_attributes: z.array(newKeyword).optional(),
});
const filterUpdate = filterBody.partial().extend({
	keywords_attributes: z
		.array(
			z.union([
				newKeyword.extend({ _destroy: z.literal(false).optional() }),
				z.strictObject({
					id,
					keyword: text.optional(),
					whole_word: flag,
					_destroy: flag,
				}),
			]),
		)
		.optional(),
});

const operations = {
	'accounts.verify': operation(
		z.strictObject({}),
		r.account,
		'Verify the signed-in user and retrieve their profile.',
		() => ({ path: 'v1/accounts/verify_credentials', auth: true }),
		'read',
	),
	'accounts.get': operation(
		z.strictObject({ id }),
		r.account,
		'Read a profile by its local account ID.',
		({ id, ...query }) => ({ path: `v1/accounts/${segment(id)}`, query }),
		'read',
	),
	'accounts.lookup': operation(
		z.strictObject({ acct: text }),
		r.account,
		'Look up a local or federated handle known to the server.',
		({ ...query }) => ({ path: 'v1/accounts/lookup', query }),
		'read',
	),
	'accounts.search': operation(
		z.strictObject({
			q: text,
			limit: limit(80),
			offset: offset,
			resolve: flag,
			following: flag,
		}),
		r.account.array(),
		'Find matching accounts, optionally among accounts you follow.',
		({ ...query }) => ({ path: 'v1/accounts/search', query, auth: true }),
		'read',
	),
	'accounts.relationships': operation(
		z.strictObject({ id: ids }),
		r.relationship.array(),
		'Read your relationship to one or more accounts.',
		({ ...query }) => ({
			path: 'v1/accounts/relationships',
			query,
			auth: true,
		}),
		'read',
	),
	'accounts.statuses': operation(
		z.strictObject({
			id,
			only_media: flag,
			exclude_replies: flag,
			exclude_reblogs: flag,
			pinned: flag,
			tagged: text.optional(),
			...page(40),
		}),
		r.status.array(),
		'Read posts by one account, optionally filtering media, replies and boosts.',
		({ id, ...query }) => ({
			path: `v1/accounts/${segment(id)}/statuses`,
			query,
		}),
		'read',
	),
	'accounts.followers': operation(
		z.strictObject({ id, ...page(80) }),
		r.account.array(),
		'Read the followers list for an account.',
		({ id, ...query }) => ({
			path: `v1/accounts/${segment(id)}/followers`,
			query,
		}),
		'read',
	),
	'accounts.following': operation(
		z.strictObject({ id, ...page(80) }),
		r.account.array(),
		'Read the following list for an account.',
		({ id, ...query }) => ({
			path: `v1/accounts/${segment(id)}/following`,
			query,
		}),
		'read',
	),
	'accounts.follow': operation(
		z.strictObject({
			id,
			data: z
				.strictObject({
					reblogs: flag,
					notify: flag,
					languages: z.array(text).optional(),
				})
				.optional(),
		}),
		r.relationship,
		'Follow an account or send a follow request.',
		({ id, data, ...query }) => ({
			path: `v1/accounts/${segment(id)}/follow`,
			query,
			method: 'POST',
			body: data,
		}),
		'destructive',
	),
	'accounts.unfollow': operation(
		z.strictObject({ id }),
		r.relationship,
		'Stop following an account.',
		({ id, ...query }) => ({
			path: `v1/accounts/${segment(id)}/unfollow`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'accounts.block': operation(
		z.strictObject({ id }),
		r.relationship,
		'Block an account and sever follows.',
		({ id, ...query }) => ({
			path: `v1/accounts/${segment(id)}/block`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'accounts.unblock': operation(
		z.strictObject({ id }),
		r.relationship,
		'Unblock an account.',
		({ id, ...query }) => ({
			path: `v1/accounts/${segment(id)}/unblock`,
			query,
			method: 'POST',
		}),
		'write',
	),
	'accounts.mute': operation(
		z.strictObject({
			id,
			data: z
				.strictObject({
					notifications: flag,
					duration: z.int().nonnegative().optional(),
				})
				.optional(),
		}),
		r.relationship,
		'Hide posts from an account.',
		({ id, data, ...query }) => ({
			path: `v1/accounts/${segment(id)}/mute`,
			query,
			method: 'POST',
			body: data,
		}),
		'write',
	),
	'accounts.unmute': operation(
		z.strictObject({ id }),
		r.relationship,
		'Resume seeing posts from an account.',
		({ id, ...query }) => ({
			path: `v1/accounts/${segment(id)}/unmute`,
			query,
			method: 'POST',
		}),
		'write',
	),
	'accounts.removeFromFollowers': operation(
		z.strictObject({ id }),
		r.relationship,
		'Remove an account from your followers.',
		({ id, ...query }) => ({
			path: `v1/accounts/${segment(id)}/remove_from_followers`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'accounts.muted': operation(
		z.strictObject({ ...page(80) }),
		r.account.array(),
		'Read muted accounts.',
		({ ...query }) => ({ path: 'v1/mutes', query, auth: true }),
		'read',
	),
	'accounts.blocked': operation(
		z.strictObject({ ...page(80) }),
		r.account.array(),
		'Read blocked accounts.',
		({ ...query }) => ({ path: 'v1/blocks', query, auth: true }),
		'read',
	),
	'accounts.requests': operation(
		z.strictObject({ ...page(80) }),
		r.account.array(),
		'Read incoming follow requests.',
		({ ...query }) => ({ path: 'v1/follow_requests', query, auth: true }),
		'read',
	),
	'accounts.authorizeRequest': operation(
		z.strictObject({ id }),
		r.relationship,
		'Authorize an incoming follow request.',
		({ id, ...query }) => ({
			path: `v1/follow_requests/${segment(id)}/authorize`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'accounts.rejectRequest': operation(
		z.strictObject({ id }),
		r.relationship,
		'Reject an incoming follow request.',
		({ id, ...query }) => ({
			path: `v1/follow_requests/${segment(id)}/reject`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'accounts.update': operation(
		z.strictObject({
			data: z
				.strictObject({
					display_name: z.string().optional(),
					note: z.string().optional(),
					locked: flag,
					bot: flag,
					discoverable: flag,
					hide_collections: flag,
					indexable: flag,
				})
				.refine((data) => Object.keys(data).length > 0),
		}),
		r.account,
		'Update the display name, biography, privacy or discovery settings of your profile.',
		({ data, ...query }) => ({
			path: 'v1/accounts/update_credentials',
			query,
			method: 'PATCH',
			body: data,
		}),
		'write',
	),
	'search.all': operation(
		z.strictObject({
			q: text,
			type: z.enum(['accounts', 'statuses', 'hashtags']).optional(),
			limit: limit(40),
			offset,
			resolve: flag,
			following: flag,
			exclude_unreviewed: flag,
			account_id: id.optional(),
			max_id: id.optional(),
			min_id: id.optional(),
		}),
		r.search,
		'Search posts, hashtags and accounts on this server.',
		({ ...query }) => ({ path: 'v2/search', query, auth: true }),
		'read',
	),
	'timelines.home': operation(
		z.strictObject({ ...page(40) }),
		r.status.array(),
		'Read your home feed.',
		({ ...query }) => ({ path: 'v1/timelines/home', query, auth: true }),
		'read',
	),
	'timelines.public': operation(
		z.strictObject({
			local: flag,
			remote: flag,
			only_media: flag,
			...page(40),
		}),
		r.status.array(),
		'Read the public feed where the server permits it.',
		({ ...query }) => ({ path: 'v1/timelines/public', query }),
		'read',
	),
	'timelines.tag': operation(
		z.strictObject({
			tag: tagName,
			local: flag,
			remote: flag,
			only_media: flag,
			...page(40),
		}),
		r.status.array(),
		'Read posts containing a hashtag.',
		({ tag, ...query }) => ({
			path: `v1/timelines/tag/${segment(tag)}`,
			query,
		}),
		'read',
	),
	'timelines.list': operation(
		z.strictObject({ id, ...page(40) }),
		r.status.array(),
		'Read a list timeline.',
		({ id, ...query }) => ({
			path: `v1/timelines/list/${segment(id)}`,
			query,
			auth: true,
		}),
		'read',
	),
	'timelines.favourites': operation(
		z.strictObject({ ...page(40) }),
		r.status.array(),
		'Read your favourites.',
		({ ...query }) => ({ path: 'v1/favourites', query, auth: true }),
		'read',
	),
	'timelines.bookmarks': operation(
		z.strictObject({ ...page(40) }),
		r.status.array(),
		'Read your bookmarks.',
		({ ...query }) => ({ path: 'v1/bookmarks', query, auth: true }),
		'read',
	),
	'statuses.get': operation(
		z.strictObject({ id }),
		r.status,
		'Read one visible post by local status ID.',
		({ id, ...query }) => ({ path: `v1/statuses/${segment(id)}`, query }),
		'read',
	),
	'statuses.context': operation(
		z.strictObject({ id }),
		r.context,
		'Read a post’s ancestors and replies.',
		({ id, ...query }) => ({
			path: `v1/statuses/${segment(id)}/context`,
			query,
		}),
		'read',
	),
	'statuses.history': operation(
		z.strictObject({ id }),
		r.revision.array(),
		'Read the edit history of a post.',
		({ id, ...query }) => ({
			path: `v1/statuses/${segment(id)}/history`,
			query,
		}),
		'read',
	),
	'statuses.source': operation(
		z.strictObject({ id }),
		r.source,
		'Retrieve editable text for your own post.',
		({ id, ...query }) => ({
			path: `v1/statuses/${segment(id)}/source`,
			query,
			auth: true,
		}),
		'read',
	),
	'statuses.boostedBy': operation(
		z.strictObject({ id, ...page(80) }),
		r.account.array(),
		'Read accounts that boosted a post.',
		({ id, ...query }) => ({
			path: `v1/statuses/${segment(id)}/reblogged_by`,
			query,
		}),
		'read',
	),
	'statuses.favouritedBy': operation(
		z.strictObject({ id, ...page(80) }),
		r.account.array(),
		'Read accounts that favourited a post.',
		({ id, ...query }) => ({
			path: `v1/statuses/${segment(id)}/favourited_by`,
			query,
		}),
		'read',
	),
	'statuses.favourite': operation(
		z.strictObject({ id }),
		r.status,
		'Favourite a post.',
		({ id, ...query }) => ({
			path: `v1/statuses/${segment(id)}/favourite`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'statuses.unfavourite': operation(
		z.strictObject({ id }),
		r.status,
		'Remove your favourite from a post.',
		({ id, ...query }) => ({
			path: `v1/statuses/${segment(id)}/unfavourite`,
			query,
			method: 'POST',
		}),
		'write',
	),
	'statuses.boost': operation(
		z.strictObject({ id }),
		r.status,
		'Boost a post.',
		({ id, ...query }) => ({
			path: `v1/statuses/${segment(id)}/reblog`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'statuses.unboost': operation(
		z.strictObject({ id }),
		r.status,
		'Undo your boost of a post.',
		({ id, ...query }) => ({
			path: `v1/statuses/${segment(id)}/unreblog`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'statuses.bookmark': operation(
		z.strictObject({ id }),
		r.status,
		'Bookmark a post.',
		({ id, ...query }) => ({
			path: `v1/statuses/${segment(id)}/bookmark`,
			query,
			method: 'POST',
		}),
		'write',
	),
	'statuses.unbookmark': operation(
		z.strictObject({ id }),
		r.status,
		'Remove the bookmark for a post.',
		({ id, ...query }) => ({
			path: `v1/statuses/${segment(id)}/unbookmark`,
			query,
			method: 'POST',
		}),
		'write',
	),
	'statuses.mute': operation(
		z.strictObject({ id }),
		r.status,
		'Mute notifications for a post.',
		({ id, ...query }) => ({
			path: `v1/statuses/${segment(id)}/mute`,
			query,
			method: 'POST',
		}),
		'write',
	),
	'statuses.unmute': operation(
		z.strictObject({ id }),
		r.status,
		'Resume notifications for a post.',
		({ id, ...query }) => ({
			path: `v1/statuses/${segment(id)}/unmute`,
			query,
			method: 'POST',
		}),
		'write',
	),
	'statuses.pin': operation(
		z.strictObject({ id }),
		r.status,
		'Pin a post.',
		({ id, ...query }) => ({
			path: `v1/statuses/${segment(id)}/pin`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'statuses.unpin': operation(
		z.strictObject({ id }),
		r.status,
		'Unpin a post.',
		({ id, ...query }) => ({
			path: `v1/statuses/${segment(id)}/unpin`,
			query,
			method: 'POST',
		}),
		'write',
	),
	'statuses.delete': operation(
		z.strictObject({ id }),
		r.deletedStatus,
		'Delete your post and return its source text.',
		({ id, ...query }) => ({
			path: `v1/statuses/${segment(id)}`,
			query,
			method: 'DELETE',
		}),
		'destructive',
	),
	'statuses.create': operation(
		z.strictObject({
			idempotencyKey: z
				.string()
				.regex(/^[!-~]{1,255}$/)
				.optional(),
			data: post,
		}),
		r.status,
		'Publish a post, reply or poll. Reuse the idempotency key for the same submission.',
		({ data, idempotencyKey }) => ({
			path: 'v1/statuses',
			method: 'POST',
			body: data,
			idempotencyKey,
		}),
		'destructive',
	),
	'statuses.update': operation(
		z.strictObject({ id, data: edit }),
		r.status,
		'Edit a published post.',
		({ id, data, ...query }) => ({
			path: `v1/statuses/${segment(id)}`,
			query,
			method: 'PUT',
			body: data,
		}),
		'destructive',
	),
	'scheduled.create': operation(
		z.strictObject({ data: scheduledPost }),
		r.scheduled,
		'Schedule publication at least five minutes in the future.',
		({ data, ...query }) => ({
			path: 'v1/statuses',
			query,
			method: 'POST',
			body: data,
		}),
		'destructive',
	),
	'scheduled.list': operation(
		z.strictObject({ ...page(40) }),
		r.scheduled.array(),
		'Read your queue of scheduled posts.',
		({ ...query }) => ({ path: 'v1/scheduled_statuses', query, auth: true }),
		'read',
	),
	'scheduled.get': operation(
		z.strictObject({ id }),
		r.scheduled,
		'Read a scheduled post.',
		({ id, ...query }) => ({
			path: `v1/scheduled_statuses/${segment(id)}`,
			query,
			auth: true,
		}),
		'read',
	),
	'scheduled.reschedule': operation(
		z.strictObject({ id, data: z.strictObject({ scheduled_at: time }) }),
		r.scheduled,
		'Change a scheduled publication time.',
		({ id, data, ...query }) => ({
			path: `v1/scheduled_statuses/${segment(id)}`,
			query,
			method: 'PUT',
			body: data,
		}),
		'destructive',
	),
	'scheduled.delete': operation(
		z.strictObject({ id }),
		r.empty,
		'Cancel a scheduled post.',
		({ id, ...query }) => ({
			path: `v1/scheduled_statuses/${segment(id)}`,
			query,
			method: 'DELETE',
		}),
		'destructive',
	),
	'polls.get': operation(
		z.strictObject({ id }),
		r.poll,
		'Read poll options and available results.',
		({ id, ...query }) => ({ path: `v1/polls/${segment(id)}`, query }),
		'read',
	),
	'polls.vote': operation(
		z.strictObject({
			id,
			data: z.strictObject({ choices: z.array(z.int().nonnegative()).min(1) }),
		}),
		r.poll,
		'Submit zero-based option indices as your vote.',
		({ id, data, ...query }) => ({
			path: `v1/polls/${segment(id)}/votes`,
			query,
			method: 'POST',
			body: data,
		}),
		'destructive',
	),
	'notifications.list': operation(
		z.strictObject({
			...page(40),
			account_id: id.optional(),
			types: z.array(text).optional(),
			exclude_types: z.array(text).optional(),
		}),
		r.notification.array(),
		'Read individual notifications filtered by account or event types.',
		({ ...query }) => ({ path: 'v1/notifications', query, auth: true }),
		'read',
	),
	'notifications.get': operation(
		z.strictObject({ id }),
		r.notification,
		'Read one notification.',
		({ id, ...query }) => ({
			path: `v1/notifications/${segment(id)}`,
			query,
			auth: true,
		}),
		'read',
	),
	'notifications.unread': operation(
		z.strictObject({ limit: limit(1000) }),
		r.count,
		'Count unread notifications up to the requested limit.',
		({ ...query }) => ({
			path: 'v1/notifications/unread_count',
			query,
			auth: true,
		}),
		'read',
	),
	'notifications.dismiss': operation(
		z.strictObject({ id }),
		r.empty,
		'Permanently dismiss one notification.',
		({ id, ...query }) => ({
			path: `v1/notifications/${segment(id)}/dismiss`,
			query,
			method: 'POST',
		}),
		'destructive',
	),
	'notifications.clear': operation(
		z.strictObject({}),
		r.empty,
		'Clear all notifications from your account.',
		() => ({ path: 'v1/notifications/clear', method: 'POST' }),
		'destructive',
	),
	'lists.list': operation(
		z.strictObject({}),
		r.list.array(),
		'Read your lists.',
		() => ({ path: 'v1/lists', auth: true }),
		'read',
	),
	'lists.get': operation(
		z.strictObject({ id }),
		r.list,
		'Read one list.',
		({ id, ...query }) => ({
			path: `v1/lists/${segment(id)}`,
			query,
			auth: true,
		}),
		'read',
	),
	'lists.accounts': operation(
		z.strictObject({ id, ...page(80) }),
		r.account.array(),
		'Read members of a list.',
		({ id, ...query }) => ({
			path: `v1/lists/${segment(id)}/accounts`,
			query,
			auth: true,
		}),
		'read',
	),
	'lists.create': operation(
		z.strictObject({
			data: z.strictObject({
				title: text,
				replies_policy: z.enum(['followed', 'list', 'none']).optional(),
				exclusive: flag,
			}),
		}),
		r.list,
		'Create a list of accounts.',
		({ data, ...query }) => ({
			path: 'v1/lists',
			query,
			method: 'POST',
			body: data,
		}),
		'write',
	),
	'lists.update': operation(
		z.strictObject({
			id,
			data: z.strictObject({
				title: text,
				replies_policy: z.enum(['followed', 'list', 'none']).optional(),
				exclusive: flag,
			}),
		}),
		r.list,
		'Update a list of accounts.',
		({ id, data, ...query }) => ({
			path: `v1/lists/${segment(id)}`,
			query,
			method: 'PUT',
			body: data,
		}),
		'write',
	),
	'lists.addAccounts': operation(
		z.strictObject({ id, data: z.strictObject({ account_ids: ids }) }),
		r.empty,
		'Add list members by account ID.',
		({ id, data, ...query }) => ({
			path: `v1/lists/${segment(id)}/accounts`,
			query,
			method: 'POST',
			body: data,
		}),
		'write',
	),
	'lists.removeAccounts': operation(
		z.strictObject({ id, data: z.strictObject({ account_ids: ids }) }),
		r.empty,
		'Remove list members by account ID.',
		({ id, data, ...query }) => ({
			path: `v1/lists/${segment(id)}/accounts`,
			query,
			method: 'DELETE',
			body: data,
		}),
		'destructive',
	),
	'lists.delete': operation(
		z.strictObject({ id }),
		r.empty,
		'Permanently delete a list.',
		({ id, ...query }) => ({
			path: `v1/lists/${segment(id)}`,
			query,
			method: 'DELETE',
		}),
		'destructive',
	),
	'filters.list': operation(
		z.strictObject({}),
		r.filter.array(),
		'Read all active and expired filters.',
		() => ({ path: 'v2/filters', auth: true }),
		'read',
	),
	'filters.get': operation(
		z.strictObject({ id }),
		r.filter,
		'Read a filter with keywords and individual posts.',
		({ id, ...query }) => ({
			path: `v2/filters/${segment(id)}`,
			query,
			auth: true,
		}),
		'read',
	),
	'filters.create': operation(
		z.strictObject({ data: filterBody }),
		r.filter,
		'Create a content filter with contexts and keywords.',
		({ data, ...query }) => ({
			path: 'v2/filters',
			query,
			method: 'POST',
			body: data,
		}),
		'write',
	),
	'filters.update': operation(
		z.strictObject({ id, data: filterUpdate }),
		r.filter,
		'Update a content filter. A keyword marked _destroy removes that rule.',
		({ id, data, ...query }) => ({
			path: `v2/filters/${segment(id)}`,
			query,
			method: 'PUT',
			body: data,
		}),
		'destructive',
	),
	'filters.delete': operation(
		z.strictObject({ id }),
		r.empty,
		'Delete a content filter.',
		({ id, ...query }) => ({
			path: `v2/filters/${segment(id)}`,
			query,
			method: 'DELETE',
		}),
		'destructive',
	),
	'tags.get': operation(
		z.strictObject({ tag: tagName }),
		r.tag,
		'Read a hashtag and its usage history.',
		({ tag, ...query }) => ({ path: `v1/tags/${segment(tag)}`, query }),
		'read',
	),
	'tags.follow': operation(
		z.strictObject({ tag: tagName }),
		r.tag,
		'Follow a hashtag.',
		({ tag, ...query }) => ({
			path: `v1/tags/${segment(tag)}/follow`,
			query,
			method: 'POST',
		}),
		'write',
	),
	'tags.unfollow': operation(
		z.strictObject({ tag: tagName }),
		r.tag,
		'Unfollow a hashtag.',
		({ tag, ...query }) => ({
			path: `v1/tags/${segment(tag)}/unfollow`,
			query,
			method: 'POST',
		}),
		'write',
	),
	'tags.followed': operation(
		z.strictObject({ ...page(200) }),
		r.tag.array(),
		'Read hashtags you follow.',
		({ ...query }) => ({ path: 'v1/followed_tags', query, auth: true }),
		'read',
	),
	'trends.tags': operation(
		z.strictObject({ limit: limit(20), offset }),
		r.tag.array(),
		'Read trending tags.',
		({ ...query }) => ({ path: 'v1/trends/tags', query }),
		'read',
	),
	'trends.statuses': operation(
		z.strictObject({ limit: limit(40), offset }),
		r.status.array(),
		'Read trending statuses.',
		({ ...query }) => ({ path: 'v1/trends/statuses', query }),
		'read',
	),
	'trends.links': operation(
		z.strictObject({ limit: limit(20), offset }),
		r.link.array(),
		'Read trending links.',
		({ ...query }) => ({ path: 'v1/trends/links', query }),
		'read',
	),
	'server.instance': operation(
		z.strictObject({}),
		r.instance,
		'Inspect server version, capabilities and upload limits.',
		() => ({ path: 'v2/instance' }),
		'read',
	),
	'server.rules': operation(
		z.strictObject({}),
		r.rule.array(),
		'Read the server’s published rules.',
		() => ({ path: 'v1/instance/rules' }),
		'read',
	),
	'server.emojis': operation(
		z.strictObject({}),
		r.emoji.array(),
		'Read available custom emoji.',
		() => ({ path: 'v1/custom_emojis' }),
		'read',
	),
	'server.directory': operation(
		z.strictObject({
			limit: limit(80),
			offset,
			local: flag,
			order: z.enum(['active', 'new']).optional(),
		}),
		r.account.array(),
		'Browse accounts opted into discovery.',
		({ ...query }) => ({ path: 'v1/directory', query }),
		'read',
	),
};
export const mastodonEndpoints = {
	accounts: {
		verify: operations['accounts.verify'].endpoint,
		get: operations['accounts.get'].endpoint,
		lookup: operations['accounts.lookup'].endpoint,
		search: operations['accounts.search'].endpoint,
		relationships: operations['accounts.relationships'].endpoint,
		statuses: operations['accounts.statuses'].endpoint,
		followers: operations['accounts.followers'].endpoint,
		following: operations['accounts.following'].endpoint,
		follow: operations['accounts.follow'].endpoint,
		unfollow: operations['accounts.unfollow'].endpoint,
		block: operations['accounts.block'].endpoint,
		unblock: operations['accounts.unblock'].endpoint,
		mute: operations['accounts.mute'].endpoint,
		unmute: operations['accounts.unmute'].endpoint,
		removeFromFollowers: operations['accounts.removeFromFollowers'].endpoint,
		muted: operations['accounts.muted'].endpoint,
		blocked: operations['accounts.blocked'].endpoint,
		requests: operations['accounts.requests'].endpoint,
		authorizeRequest: operations['accounts.authorizeRequest'].endpoint,
		rejectRequest: operations['accounts.rejectRequest'].endpoint,
		update: operations['accounts.update'].endpoint,
	},
	search: { all: operations['search.all'].endpoint },
	timelines: {
		home: operations['timelines.home'].endpoint,
		public: operations['timelines.public'].endpoint,
		tag: operations['timelines.tag'].endpoint,
		list: operations['timelines.list'].endpoint,
		favourites: operations['timelines.favourites'].endpoint,
		bookmarks: operations['timelines.bookmarks'].endpoint,
	},
	statuses: {
		get: operations['statuses.get'].endpoint,
		context: operations['statuses.context'].endpoint,
		history: operations['statuses.history'].endpoint,
		source: operations['statuses.source'].endpoint,
		boostedBy: operations['statuses.boostedBy'].endpoint,
		favouritedBy: operations['statuses.favouritedBy'].endpoint,
		favourite: operations['statuses.favourite'].endpoint,
		unfavourite: operations['statuses.unfavourite'].endpoint,
		boost: operations['statuses.boost'].endpoint,
		unboost: operations['statuses.unboost'].endpoint,
		bookmark: operations['statuses.bookmark'].endpoint,
		unbookmark: operations['statuses.unbookmark'].endpoint,
		mute: operations['statuses.mute'].endpoint,
		unmute: operations['statuses.unmute'].endpoint,
		pin: operations['statuses.pin'].endpoint,
		unpin: operations['statuses.unpin'].endpoint,
		delete: operations['statuses.delete'].endpoint,
		create: operations['statuses.create'].endpoint,
		update: operations['statuses.update'].endpoint,
	},
	scheduled: {
		create: operations['scheduled.create'].endpoint,
		list: operations['scheduled.list'].endpoint,
		get: operations['scheduled.get'].endpoint,
		reschedule: operations['scheduled.reschedule'].endpoint,
		delete: operations['scheduled.delete'].endpoint,
	},
	polls: {
		get: operations['polls.get'].endpoint,
		vote: operations['polls.vote'].endpoint,
	},
	notifications: {
		list: operations['notifications.list'].endpoint,
		get: operations['notifications.get'].endpoint,
		unread: operations['notifications.unread'].endpoint,
		dismiss: operations['notifications.dismiss'].endpoint,
		clear: operations['notifications.clear'].endpoint,
	},
	lists: {
		list: operations['lists.list'].endpoint,
		get: operations['lists.get'].endpoint,
		accounts: operations['lists.accounts'].endpoint,
		create: operations['lists.create'].endpoint,
		update: operations['lists.update'].endpoint,
		addAccounts: operations['lists.addAccounts'].endpoint,
		removeAccounts: operations['lists.removeAccounts'].endpoint,
		delete: operations['lists.delete'].endpoint,
	},
	filters: {
		list: operations['filters.list'].endpoint,
		get: operations['filters.get'].endpoint,
		create: operations['filters.create'].endpoint,
		update: operations['filters.update'].endpoint,
		delete: operations['filters.delete'].endpoint,
	},
	tags: {
		get: operations['tags.get'].endpoint,
		follow: operations['tags.follow'].endpoint,
		unfollow: operations['tags.unfollow'].endpoint,
		followed: operations['tags.followed'].endpoint,
	},
	trends: {
		tags: operations['trends.tags'].endpoint,
		statuses: operations['trends.statuses'].endpoint,
		links: operations['trends.links'].endpoint,
	},
	server: {
		instance: operations['server.instance'].endpoint,
		rules: operations['server.rules'].endpoint,
		emojis: operations['server.emojis'].endpoint,
		directory: operations['server.directory'].endpoint,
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
export const mastodonEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const mastodonEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const mastodonEndpointInputSchemas = project('input');
export const mastodonEndpointOutputSchemas = project('output');
