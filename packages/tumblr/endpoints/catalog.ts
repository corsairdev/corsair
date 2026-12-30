// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';
import {
	blog,
	content,
	dateTime,
	envelope,
	exclusivePagination,
	filter,
	flag,
	limit,
	obj,
	offset,
	pathText,
	pos,
	postId,
	postList,
	postType,
	requireBlockTarget,
	required,
	requireFollowTarget,
	requireReaction,
	requireRemovalNote,
	requireUnblockTarget,
	rows,
	state,
	text,
	url,
} from './shapes';

const operations = {
	'blogs.get': define(
		'GET',
		'/v2/blog/{blog-identifier}/info',
		{
			'blog-identifier': blog,
			fields: z
				.strictObject({ blog: z.array(required).min(1).optional() })
				.optional(),
		},
		envelope(obj),
		{ query: ['fields'] },
	),
	'blogs.getAvatar': define(
		'GET',
		'/v2/blog/{blog-identifier}/avatar',
		{
			'blog-identifier': blog,
			size: z
				.union([16, 24, 30, 40, 48, 64, 96, 128, 512].map((n) => z.literal(n)))
				.optional(),
		},
		envelope(z.looseObject({ avatar_url: text })),
		{ suffix: 'size', redirects: true },
	),
	'blogs.listLikes': define(
		'GET',
		'/v2/blog/{blog-identifier}/likes',
		{
			'blog-identifier': blog,
			limit: limit,
			offset: offset,
			before: pos.optional(),
			after: pos.optional(),
		},
		envelope(obj),
		{ query: ['limit', 'offset', 'before', 'after'] },
	),
	'blogs.listFollowing': define(
		'GET',
		'/v2/blog/{blog-identifier}/following',
		{ 'blog-identifier': blog, limit: limit, offset: offset },
		envelope(obj),
		{ query: ['limit', 'offset'], oauth: true },
	),
	'blogs.listFollowers': define(
		'GET',
		'/v2/blog/{blog-identifier}/followers',
		{ 'blog-identifier': blog, limit: limit, offset: offset },
		envelope(obj),
		{ query: ['limit', 'offset'], oauth: true },
	),
	'blogs.isFollowedBy': define(
		'GET',
		'/v2/blog/{blog-identifier}/followed_by',
		{ 'blog-identifier': blog, query: blog },
		envelope(obj),
		{ query: ['query'], oauth: true },
	),
	'blocks.list': define(
		'GET',
		'/v2/blog/{blog-identifier}/blocks',
		{ 'blog-identifier': blog, limit: limit, offset: offset },
		envelope(obj),
		{ query: ['limit', 'offset'], oauth: true },
	),
	'blocks.create': define(
		'POST',
		'/v2/blog/{blog-identifier}/blocks',
		{
			'blog-identifier': blog,
			blocked_tumblelog: blog.optional(),
			post_id: postId.optional(),
		},
		envelope(obj),
		{
			body: ['blocked_tumblelog', 'post_id'],
			oauth: true,
			check: requireBlockTarget,
		},
	),
	'blocks.createMany': define(
		'POST',
		'/v2/blog/{blog-identifier}/blocks/bulk',
		{
			'blog-identifier': blog,
			blocked_tumblelogs: required,
			force: flag.optional(),
		},
		envelope(obj),
		{ body: ['blocked_tumblelogs', 'force'], oauth: true },
	),
	'blocks.delete': define(
		'DELETE',
		'/v2/blog/{blog-identifier}/blocks',
		{
			'blog-identifier': blog,
			blocked_tumblelog: blog.optional(),
			anonymous_only: flag.optional(),
		},
		envelope(obj),
		{
			body: ['blocked_tumblelog', 'anonymous_only'],
			oauth: true,
			check: requireUnblockTarget,
		},
	),
	'posts.list': define(
		'GET',
		'/v2/blog/{blog-identifier}/posts',
		{
			'blog-identifier': blog,
			type: postType.optional(),
			limit: limit,
			offset: offset,
			before: pos.optional(),
			after: pos.optional(),
			id: postId.optional(),
			tag: z.union([required, z.array(required).min(1).max(4)]).optional(),
			filter: filter,
			sort: z.enum(['desc', 'asc']).optional(),
			reblog_info: flag.optional(),
			notes_info: flag.optional(),
			npf: flag.optional(),
		},
		envelope(postList),
		{
			query: [
				'limit',
				'offset',
				'before',
				'after',
				'id',
				'tag',
				'filter',
				'sort',
				'reblog_info',
				'notes_info',
				'npf',
			],
			check: exclusivePagination,
			suffix: 'type',
		},
	),
	'posts.listQueued': define(
		'GET',
		'/v2/blog/{blog-identifier}/posts/queue',
		{ 'blog-identifier': blog, limit: limit, offset: offset, filter: filter },
		envelope(postList),
		{ query: ['limit', 'offset', 'filter'], oauth: true },
	),
	'posts.listDrafts': define(
		'GET',
		'/v2/blog/{blog-identifier}/posts/draft',
		{ 'blog-identifier': blog, before_id: postId.optional(), filter: filter },
		envelope(postList),
		{ query: ['before_id', 'filter'], oauth: true },
	),
	'posts.listSubmissions': define(
		'GET',
		'/v2/blog/{blog-identifier}/posts/submission',
		{ 'blog-identifier': blog, offset: offset, filter: filter },
		envelope(postList),
		{ query: ['offset', 'filter'], oauth: true },
	),
	'posts.reorderQueue': define(
		'POST',
		'/v2/blog/{blog-identifier}/posts/queue/reorder',
		{
			'blog-identifier': blog,
			post_id: postId,
			insert_after: postId.optional(),
		},
		envelope(obj),
		{ body: ['post_id', 'insert_after'], oauth: true },
	),
	'posts.shuffleQueue': define(
		'POST',
		'/v2/blog/{blog-identifier}/posts/queue/shuffle',
		{ 'blog-identifier': blog },
		envelope(obj),
		{ oauth: true },
	),
	'posts.get': define(
		'GET',
		'/v2/blog/{blog-identifier}/posts/{post-id}',
		{
			'blog-identifier': blog,
			'post-id': postId,
			post_format: z.enum(['npf', 'legacy']).optional(),
		},
		envelope(obj),
		{ query: ['post_format'], oauth: true },
	),
	'posts.create': define(
		'POST',
		'/v2/blog/{blog-identifier}/posts',
		{
			'blog-identifier': blog,
			content: content.min(1),
			layout: rows.optional(),
			state: state.optional(),
			publish_on: dateTime.optional(),
			date: dateTime.optional(),
			tags: text.optional(),
			source_url: url.optional(),
			send_to_twitter: flag.optional(),
			is_private: flag.optional(),
			slug: required.optional(),
			interactability_reblog: z.enum(['everyone', 'noone']).optional(),
		},
		envelope(obj),
		{
			body: [
				'content',
				'layout',
				'state',
				'publish_on',
				'date',
				'tags',
				'source_url',
				'send_to_twitter',
				'is_private',
				'slug',
				'interactability_reblog',
			],
			oauth: true,
			uploads: true,
		},
	),
	'posts.reblog': define(
		'POST',
		'/v2/blog/{blog-identifier}/posts',
		{
			'blog-identifier': blog,
			content: content.optional(),
			layout: rows.optional(),
			state: state.optional(),
			publish_on: dateTime.optional(),
			date: dateTime.optional(),
			tags: text.optional(),
			source_url: url.optional(),
			send_to_twitter: flag.optional(),
			is_private: flag.optional(),
			slug: required.optional(),
			interactability_reblog: z.enum(['everyone', 'noone']).optional(),
			parent_tumblelog_uuid: blog,
			parent_post_id: postId,
			reblog_key: required,
			hide_trail: flag.optional(),
			exclude_trail_items: z.array(pos).optional(),
		},
		envelope(obj),
		{
			body: [
				'content',
				'layout',
				'state',
				'publish_on',
				'date',
				'tags',
				'source_url',
				'send_to_twitter',
				'is_private',
				'slug',
				'interactability_reblog',
				'parent_tumblelog_uuid',
				'parent_post_id',
				'reblog_key',
				'hide_trail',
				'exclude_trail_items',
			],
			oauth: true,
			uploads: true,
		},
	),
	'posts.update': define(
		'PUT',
		'/v2/blog/{blog-identifier}/posts/{post-id}',
		{
			'blog-identifier': blog,
			'post-id': postId,
			content: content.optional(),
			layout: rows.optional(),
			state: state.optional(),
			publish_on: dateTime.optional(),
			date: dateTime.optional(),
			tags: text.optional(),
			source_url: url.optional(),
			send_to_twitter: flag.optional(),
			is_private: flag.optional(),
			slug: required.optional(),
			interactability_reblog: z.enum(['everyone', 'noone']).optional(),
		},
		envelope(obj),
		{
			body: [
				'content',
				'layout',
				'state',
				'publish_on',
				'date',
				'tags',
				'source_url',
				'send_to_twitter',
				'is_private',
				'slug',
				'interactability_reblog',
			],
			oauth: true,
			uploads: true,
		},
	),
	'posts.delete': define(
		'POST',
		'/v2/blog/{blog-identifier}/post/delete',
		{ 'blog-identifier': blog, id: postId },
		envelope(obj),
		{ body: ['id'], oauth: true },
	),
	'posts.mute': define(
		'POST',
		'/v2/blog/{blog-identifier}/posts/{post-id}/mute',
		{
			'blog-identifier': blog,
			'post-id': postId,
			mute_length_seconds: pos.optional(),
		},
		envelope(obj),
		{ body: ['mute_length_seconds'], oauth: true },
	),
	'posts.unmute': define(
		'DELETE',
		'/v2/blog/{blog-identifier}/posts/{post-id}/mute',
		{ 'blog-identifier': blog, 'post-id': postId },
		envelope(obj),
		{ oauth: true },
	),
	'posts.listNotes': define(
		'GET',
		'/v2/blog/{blog-identifier}/notes',
		{
			'blog-identifier': blog,
			id: postId,
			before_timestamp: pos.optional(),
			mode: z
				.enum(['all', 'likes', 'conversation', 'rollup', 'reblogs_with_tags'])
				.optional(),
		},
		envelope(obj),
		{ query: ['id', 'before_timestamp', 'mode'] },
	),
	'blogs.listNotifications': define(
		'GET',
		'/v2/blog/{blog-identifier}/notifications',
		{
			'blog-identifier': blog,
			before: pos.optional(),
			types: z.array(required).optional(),
			rollups: flag.optional(),
			omit_post_ids: z.array(postId).optional(),
		},
		envelope(obj),
		{ query: ['before', 'types', 'rollups', 'omit_post_ids'], oauth: true },
	),
	'users.getCurrent': define('GET', '/v2/user/info', {}, envelope(obj), {
		oauth: true,
	}),
	'users.getLimits': define('GET', '/v2/user/limits', {}, envelope(obj), {
		oauth: true,
	}),
	'users.listDashboard': define(
		'GET',
		'/v2/user/dashboard',
		{
			limit: limit,
			offset: offset,
			type: postType.optional(),
			since_id: postId.optional(),
			reblog_info: flag.optional(),
			notes_info: flag.optional(),
			npf: flag.optional(),
		},
		envelope(postList),
		{
			query: [
				'limit',
				'offset',
				'type',
				'since_id',
				'reblog_info',
				'notes_info',
				'npf',
			],
			oauth: true,
		},
	),
	'users.listLikes': define(
		'GET',
		'/v2/user/likes',
		{
			limit: limit,
			offset: offset,
			before: pos.optional(),
			after: pos.optional(),
		},
		envelope(obj),
		{ query: ['limit', 'offset', 'before', 'after'], oauth: true },
	),
	'users.listFollowing': define(
		'GET',
		'/v2/user/following',
		{ limit: limit, offset: offset },
		envelope(obj),
		{ query: ['limit', 'offset'], oauth: true },
	),
	'users.follow': define(
		'POST',
		'/v2/user/follow',
		{ url: url.optional(), email: z.email().optional() },
		envelope(obj),
		{ body: ['url', 'email'], oauth: true, check: requireFollowTarget },
	),
	'users.unfollow': define(
		'POST',
		'/v2/user/unfollow',
		{ url: url },
		envelope(obj),
		{ body: ['url'], oauth: true },
	),
	'posts.like': define(
		'POST',
		'/v2/user/like',
		{ id: postId, reblog_key: required },
		envelope(obj),
		{ body: ['id', 'reblog_key'], oauth: true },
	),
	'posts.unlike': define(
		'POST',
		'/v2/user/unlike',
		{ id: postId, reblog_key: required },
		envelope(obj),
		{ body: ['id', 'reblog_key'], oauth: true },
	),
	'filters.listTags': define(
		'GET',
		'/v2/user/filtered_tags',
		{},
		envelope(obj),
		{ oauth: true },
	),
	'filters.addTags': define(
		'POST',
		'/v2/user/filtered_tags',
		{ filtered_tags: z.array(required).min(1).max(1000) },
		envelope(obj),
		{ body: ['filtered_tags'], oauth: true },
	),
	'filters.deleteTag': define(
		'DELETE',
		'/v2/user/filtered_tags/{tag}',
		{ tag: pathText },
		envelope(obj),
		{ oauth: true },
	),
	'filters.listContent': define(
		'GET',
		'/v2/user/filtered_content',
		{},
		envelope(obj),
		{ oauth: true },
	),
	'filters.addContent': define(
		'POST',
		'/v2/user/filtered_content',
		{ filtered_content: z.union([required, z.array(required).min(1)]) },
		envelope(obj),
		{ body: ['filtered_content'], oauth: true },
	),
	'filters.deleteContent': define(
		'DELETE',
		'/v2/user/filtered_content',
		{ filtered_content: required },
		envelope(obj),
		{ query: ['filtered_content'], oauth: true },
	),
	'tags.listPosts': define(
		'GET',
		'/v2/tagged',
		{ tag: required, before: pos.optional(), limit: limit, filter: filter },
		envelope(z.array(obj)),
		{ query: ['tag', 'before', 'limit', 'filter'] },
	),
	'communities.list': define(
		'GET',
		'/v2/communities',
		{},
		envelope(z.array(obj)),
		{ oauth: true },
	),
	'communities.get': define(
		'GET',
		'/v2/communities/{community-handle}',
		{ 'community-handle': pathText, context: z.literal('edit').optional() },
		envelope(obj),
		{ query: ['context'], oauth: true },
	),
	'communities.listTimeline': define(
		'GET',
		'/v2/communities/{community-handle}/timeline',
		{
			'community-handle': pathText,
			type: z.enum(['recent', 'polls', 'discover']).optional(),
		},
		envelope(obj),
		{ query: ['type'], oauth: true },
	),
	'communities.listMembers': define(
		'GET',
		'/v2/communities/{community-handle}/members',
		{
			'community-handle': pathText,
			page: z.int().positive().optional(),
			filter: z
				.enum(['all', 'admin', 'moderator', 'following', 'mutual'])
				.optional(),
		},
		envelope(obj),
		{ query: ['page', 'filter'], oauth: true },
	),
	'communities.join': define(
		'PUT',
		'/v2/communities/{community-handle}/members',
		{ 'community-handle': pathText, invite_hash: required.optional() },
		envelope(obj),
		{ body: ['invite_hash'], oauth: true },
	),
	'communities.mute': define(
		'PUT',
		'/v2/communities/{community-handle}/mute',
		{ 'community-handle': pathText },
		envelope(obj),
		{ oauth: true },
	),
	'communities.unmute': define(
		'DELETE',
		'/v2/communities/{community-handle}/mute',
		{ 'community-handle': pathText },
		envelope(obj),
		{ oauth: true },
	),
	'communities.update': define(
		'PUT',
		'/v2/communities/{community-handle}',
		{
			'community-handle': pathText,
			title: required.optional(),
			description: text.optional(),
			handle: required.optional(),
			privacy: z.union([z.literal(0), z.literal(1)]).optional(),
			tags: z.array(required).optional(),
			about: text.optional(),
			guidelines: z.array(required).optional(),
			invite_links_enabled: flag.optional(),
			join_type: z.enum(['invite', 'free']).optional(),
		},
		envelope(obj),
		{
			body: [
				'title',
				'description',
				'handle',
				'privacy',
				'tags',
				'about',
				'guidelines',
				'invite_links_enabled',
				'join_type',
			],
			oauth: true,
		},
	),
	'communities.removeMember': define(
		'DELETE',
		'/v2/communities/{community-handle}/members/{blog-identifier}',
		{
			'community-handle': pathText,
			'blog-identifier': blog,
			reason: z.enum([
				'community_guidelines',
				'off_topic',
				'spam',
				'inappropriate_behavior',
				'tumblr_guidelines',
				'other',
			]),
			note: required.max(1000).optional(),
			ban_user: flag.optional(),
		},
		envelope(obj),
		{
			body: ['reason', 'note', 'ban_user'],
			oauth: true,
			check: requireRemovalNote,
		},
	),
	'communities.setMemberRole': define(
		'PUT',
		'/v2/communities/{community-handle}/members/{blog-identifier}',
		{
			'community-handle': pathText,
			'blog-identifier': blog,
			role: z.enum(['member', 'moderator', 'admin']),
		},
		envelope(obj),
		{ body: ['role'], oauth: true },
	),
	'communities.createInvitation': define(
		'PUT',
		'/v2/communities/{community-handle}/invitations',
		{
			'community-handle': pathText,
			recipient_blog: blog,
			message: required.max(100).optional(),
		},
		envelope(obj),
		{ body: ['recipient_blog', 'message'], oauth: true },
	),
	'communities.listInvitations': define(
		'GET',
		'/v2/communities/{community-handle}/invitations',
		{ 'community-handle': pathText, before: pos.optional() },
		envelope(obj),
		{ query: ['before'], oauth: true },
	),
	'communities.getInvitation': define(
		'GET',
		'/v2/communities/{community-handle}/invitations/{blog-identifier}',
		{ 'community-handle': pathText, 'blog-identifier': blog },
		envelope(obj),
		{ oauth: true },
	),
	'communities.cancelInvitation': define(
		'DELETE',
		'/v2/communities/{community-handle}/invitations/{blog-identifier}',
		{
			'community-handle': pathText,
			'blog-identifier': blog,
			do_not_invite: flag.optional(),
		},
		envelope(obj),
		{ query: ['do_not_invite'], oauth: true },
	),
	'communities.regenerateInviteLink': define(
		'POST',
		'/v2/communities/{community-handle}/invite_hash',
		{ 'community-handle': pathText },
		envelope(obj),
		{ oauth: true },
	),
	'communities.addReaction': define(
		'PUT',
		'/v2/communities/{community-handle}/posts/{post-id}/reactions',
		{
			'community-handle': pathText,
			'post-id': postId,
			slug: required.optional(),
			grapheme: required.optional(),
		},
		envelope(obj),
		{ body: ['slug', 'grapheme'], oauth: true, check: requireReaction },
	),
	'communities.removeReaction': define(
		'DELETE',
		'/v2/communities/{community-handle}/posts/{post-id}/reactions/{reaction-id}',
		{
			'community-handle': pathText,
			'post-id': postId,
			'reaction-id': pathText,
		},
		envelope(obj),
		{ oauth: true },
	),
} as const;
export const endpoints = {
	blogs: {
		get: operations['blogs.get'].endpoint,
		getAvatar: operations['blogs.getAvatar'].endpoint,
		listLikes: operations['blogs.listLikes'].endpoint,
		listFollowing: operations['blogs.listFollowing'].endpoint,
		listFollowers: operations['blogs.listFollowers'].endpoint,
		isFollowedBy: operations['blogs.isFollowedBy'].endpoint,
		listNotifications: operations['blogs.listNotifications'].endpoint,
	},
	blocks: {
		list: operations['blocks.list'].endpoint,
		create: operations['blocks.create'].endpoint,
		createMany: operations['blocks.createMany'].endpoint,
		delete: operations['blocks.delete'].endpoint,
	},
	posts: {
		list: operations['posts.list'].endpoint,
		listQueued: operations['posts.listQueued'].endpoint,
		listDrafts: operations['posts.listDrafts'].endpoint,
		listSubmissions: operations['posts.listSubmissions'].endpoint,
		reorderQueue: operations['posts.reorderQueue'].endpoint,
		shuffleQueue: operations['posts.shuffleQueue'].endpoint,
		get: operations['posts.get'].endpoint,
		create: operations['posts.create'].endpoint,
		reblog: operations['posts.reblog'].endpoint,
		update: operations['posts.update'].endpoint,
		delete: operations['posts.delete'].endpoint,
		mute: operations['posts.mute'].endpoint,
		unmute: operations['posts.unmute'].endpoint,
		listNotes: operations['posts.listNotes'].endpoint,
		like: operations['posts.like'].endpoint,
		unlike: operations['posts.unlike'].endpoint,
	},
	users: {
		getCurrent: operations['users.getCurrent'].endpoint,
		getLimits: operations['users.getLimits'].endpoint,
		listDashboard: operations['users.listDashboard'].endpoint,
		listLikes: operations['users.listLikes'].endpoint,
		listFollowing: operations['users.listFollowing'].endpoint,
		follow: operations['users.follow'].endpoint,
		unfollow: operations['users.unfollow'].endpoint,
	},
	filters: {
		listTags: operations['filters.listTags'].endpoint,
		addTags: operations['filters.addTags'].endpoint,
		deleteTag: operations['filters.deleteTag'].endpoint,
		listContent: operations['filters.listContent'].endpoint,
		addContent: operations['filters.addContent'].endpoint,
		deleteContent: operations['filters.deleteContent'].endpoint,
	},
	tags: {
		listPosts: operations['tags.listPosts'].endpoint,
	},
	communities: {
		list: operations['communities.list'].endpoint,
		get: operations['communities.get'].endpoint,
		listTimeline: operations['communities.listTimeline'].endpoint,
		listMembers: operations['communities.listMembers'].endpoint,
		join: operations['communities.join'].endpoint,
		mute: operations['communities.mute'].endpoint,
		unmute: operations['communities.unmute'].endpoint,
		update: operations['communities.update'].endpoint,
		removeMember: operations['communities.removeMember'].endpoint,
		setMemberRole: operations['communities.setMemberRole'].endpoint,
		createInvitation: operations['communities.createInvitation'].endpoint,
		listInvitations: operations['communities.listInvitations'].endpoint,
		getInvitation: operations['communities.getInvitation'].endpoint,
		cancelInvitation: operations['communities.cancelInvitation'].endpoint,
		regenerateInviteLink:
			operations['communities.regenerateInviteLink'].endpoint,
		addReaction: operations['communities.addReaction'].endpoint,
		removeReaction: operations['communities.removeReaction'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'blogs.get': {
		input: operations['blogs.get'].input,
		output: operations['blogs.get'].output,
	},
	'blogs.getAvatar': {
		input: operations['blogs.getAvatar'].input,
		output: operations['blogs.getAvatar'].output,
	},
	'blogs.listLikes': {
		input: operations['blogs.listLikes'].input,
		output: operations['blogs.listLikes'].output,
	},
	'blogs.listFollowing': {
		input: operations['blogs.listFollowing'].input,
		output: operations['blogs.listFollowing'].output,
	},
	'blogs.listFollowers': {
		input: operations['blogs.listFollowers'].input,
		output: operations['blogs.listFollowers'].output,
	},
	'blogs.isFollowedBy': {
		input: operations['blogs.isFollowedBy'].input,
		output: operations['blogs.isFollowedBy'].output,
	},
	'blocks.list': {
		input: operations['blocks.list'].input,
		output: operations['blocks.list'].output,
	},
	'blocks.create': {
		input: operations['blocks.create'].input,
		output: operations['blocks.create'].output,
	},
	'blocks.createMany': {
		input: operations['blocks.createMany'].input,
		output: operations['blocks.createMany'].output,
	},
	'blocks.delete': {
		input: operations['blocks.delete'].input,
		output: operations['blocks.delete'].output,
	},
	'posts.list': {
		input: operations['posts.list'].input,
		output: operations['posts.list'].output,
	},
	'posts.listQueued': {
		input: operations['posts.listQueued'].input,
		output: operations['posts.listQueued'].output,
	},
	'posts.listDrafts': {
		input: operations['posts.listDrafts'].input,
		output: operations['posts.listDrafts'].output,
	},
	'posts.listSubmissions': {
		input: operations['posts.listSubmissions'].input,
		output: operations['posts.listSubmissions'].output,
	},
	'posts.reorderQueue': {
		input: operations['posts.reorderQueue'].input,
		output: operations['posts.reorderQueue'].output,
	},
	'posts.shuffleQueue': {
		input: operations['posts.shuffleQueue'].input,
		output: operations['posts.shuffleQueue'].output,
	},
	'posts.get': {
		input: operations['posts.get'].input,
		output: operations['posts.get'].output,
	},
	'posts.create': {
		input: operations['posts.create'].input,
		output: operations['posts.create'].output,
	},
	'posts.reblog': {
		input: operations['posts.reblog'].input,
		output: operations['posts.reblog'].output,
	},
	'posts.update': {
		input: operations['posts.update'].input,
		output: operations['posts.update'].output,
	},
	'posts.delete': {
		input: operations['posts.delete'].input,
		output: operations['posts.delete'].output,
	},
	'posts.mute': {
		input: operations['posts.mute'].input,
		output: operations['posts.mute'].output,
	},
	'posts.unmute': {
		input: operations['posts.unmute'].input,
		output: operations['posts.unmute'].output,
	},
	'posts.listNotes': {
		input: operations['posts.listNotes'].input,
		output: operations['posts.listNotes'].output,
	},
	'blogs.listNotifications': {
		input: operations['blogs.listNotifications'].input,
		output: operations['blogs.listNotifications'].output,
	},
	'users.getCurrent': {
		input: operations['users.getCurrent'].input,
		output: operations['users.getCurrent'].output,
	},
	'users.getLimits': {
		input: operations['users.getLimits'].input,
		output: operations['users.getLimits'].output,
	},
	'users.listDashboard': {
		input: operations['users.listDashboard'].input,
		output: operations['users.listDashboard'].output,
	},
	'users.listLikes': {
		input: operations['users.listLikes'].input,
		output: operations['users.listLikes'].output,
	},
	'users.listFollowing': {
		input: operations['users.listFollowing'].input,
		output: operations['users.listFollowing'].output,
	},
	'users.follow': {
		input: operations['users.follow'].input,
		output: operations['users.follow'].output,
	},
	'users.unfollow': {
		input: operations['users.unfollow'].input,
		output: operations['users.unfollow'].output,
	},
	'posts.like': {
		input: operations['posts.like'].input,
		output: operations['posts.like'].output,
	},
	'posts.unlike': {
		input: operations['posts.unlike'].input,
		output: operations['posts.unlike'].output,
	},
	'filters.listTags': {
		input: operations['filters.listTags'].input,
		output: operations['filters.listTags'].output,
	},
	'filters.addTags': {
		input: operations['filters.addTags'].input,
		output: operations['filters.addTags'].output,
	},
	'filters.deleteTag': {
		input: operations['filters.deleteTag'].input,
		output: operations['filters.deleteTag'].output,
	},
	'filters.listContent': {
		input: operations['filters.listContent'].input,
		output: operations['filters.listContent'].output,
	},
	'filters.addContent': {
		input: operations['filters.addContent'].input,
		output: operations['filters.addContent'].output,
	},
	'filters.deleteContent': {
		input: operations['filters.deleteContent'].input,
		output: operations['filters.deleteContent'].output,
	},
	'tags.listPosts': {
		input: operations['tags.listPosts'].input,
		output: operations['tags.listPosts'].output,
	},
	'communities.list': {
		input: operations['communities.list'].input,
		output: operations['communities.list'].output,
	},
	'communities.get': {
		input: operations['communities.get'].input,
		output: operations['communities.get'].output,
	},
	'communities.listTimeline': {
		input: operations['communities.listTimeline'].input,
		output: operations['communities.listTimeline'].output,
	},
	'communities.listMembers': {
		input: operations['communities.listMembers'].input,
		output: operations['communities.listMembers'].output,
	},
	'communities.join': {
		input: operations['communities.join'].input,
		output: operations['communities.join'].output,
	},
	'communities.mute': {
		input: operations['communities.mute'].input,
		output: operations['communities.mute'].output,
	},
	'communities.unmute': {
		input: operations['communities.unmute'].input,
		output: operations['communities.unmute'].output,
	},
	'communities.update': {
		input: operations['communities.update'].input,
		output: operations['communities.update'].output,
	},
	'communities.removeMember': {
		input: operations['communities.removeMember'].input,
		output: operations['communities.removeMember'].output,
	},
	'communities.setMemberRole': {
		input: operations['communities.setMemberRole'].input,
		output: operations['communities.setMemberRole'].output,
	},
	'communities.createInvitation': {
		input: operations['communities.createInvitation'].input,
		output: operations['communities.createInvitation'].output,
	},
	'communities.listInvitations': {
		input: operations['communities.listInvitations'].input,
		output: operations['communities.listInvitations'].output,
	},
	'communities.getInvitation': {
		input: operations['communities.getInvitation'].input,
		output: operations['communities.getInvitation'].output,
	},
	'communities.cancelInvitation': {
		input: operations['communities.cancelInvitation'].input,
		output: operations['communities.cancelInvitation'].output,
	},
	'communities.regenerateInviteLink': {
		input: operations['communities.regenerateInviteLink'].input,
		output: operations['communities.regenerateInviteLink'].output,
	},
	'communities.addReaction': {
		input: operations['communities.addReaction'].input,
		output: operations['communities.addReaction'].output,
	},
	'communities.removeReaction': {
		input: operations['communities.removeReaction'].input,
		output: operations['communities.removeReaction'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'blogs.get': {
		riskLevel: 'read',
		description: 'Read public blog metadata and its theme.',
	},
	'blogs.getAvatar': {
		riskLevel: 'read',
		description:
			'Get the address of a blog’s avatar image, 64 pixels wide unless you pick a size.',
	},
	'blogs.listLikes': {
		riskLevel: 'read',
		description:
			'Page through a blog’s public likes. Use offset or a timestamp cursor.',
	},
	'blogs.listFollowing': {
		riskLevel: 'read',
		description: 'Page through the blogs the authenticated blog follows.',
	},
	'blogs.listFollowers': {
		riskLevel: 'read',
		description: 'Page through blogs that follow the authenticated blog.',
	},
	'blogs.isFollowedBy': {
		riskLevel: 'read',
		description: 'Check whether a named blog follows the authenticated blog.',
	},
	'blocks.list': {
		riskLevel: 'read',
		description: 'Page through the blogs a Tumblr blog blocks.',
	},
	'blocks.create': {
		riskLevel: 'destructive',
		description: 'Block a blog or an anonymous post.',
	},
	'blocks.createMany': {
		riskLevel: 'destructive',
		description:
			'Block comma-separated blog identifiers. The force flag can cancel existing Post+ subscriptions.',
	},
	'blocks.delete': {
		riskLevel: 'destructive',
		description: 'Remove a block from a blog or remove anonymous blocks.',
	},
	'posts.list': {
		riskLevel: 'read',
		description:
			'Read published blog posts. Use before for time-based pagination or offset for offsets. A list of up to four tags matches all supplied tags.',
	},
	'posts.listQueued': {
		riskLevel: 'read',
		description: 'List posts waiting in the publish queue.',
	},
	'posts.listDrafts': {
		riskLevel: 'read',
		description:
			'List posts in draft state. Use before_id to request an older page.',
	},
	'posts.listSubmissions': {
		riskLevel: 'read',
		description: 'List submitted posts for the blog.',
	},
	'posts.reorderQueue': {
		riskLevel: 'write',
		description:
			'Move a queued post after another post, or to the front when insert_after is omitted.',
	},
	'posts.shuffleQueue': {
		riskLevel: 'destructive',
		description: 'Randomize the whole publish queue.',
	},
	'posts.get': {
		riskLevel: 'read',
		description: 'Get the full content of one post in NPF or legacy format.',
	},
	'posts.create': {
		riskLevel: 'destructive',
		description:
			'Create a Tumblr post in Neue Post Format, with images or videos given as files or image links. The default state is published and publishing can notify followers. A post with an uploaded video reports the state transcoding until Tumblr has processed it.',
	},
	'posts.reblog': {
		riskLevel: 'destructive',
		description:
			'Reblog a post into the destination blog. The default state publishes the reblog.',
	},
	'posts.update': {
		riskLevel: 'destructive',
		description:
			'Edit Neue Post Format content, layout, or scheduling. This call can publish the post and replace content. Tumblr refuses some PNG files on an edit with error 8005; give that image as a link instead.',
	},
	'posts.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a post by its numeric ID or id_string.',
	},
	'posts.mute': {
		riskLevel: 'destructive',
		description:
			'Stop notifications for one post. Omit the duration to mute indefinitely.',
	},
	'posts.unmute': {
		riskLevel: 'destructive',
		description: 'Resume notifications for one post.',
	},
	'posts.listNotes': {
		riskLevel: 'read',
		description:
			'Read notes for a post. Continue with the before_timestamp in the response link.',
	},
	'blogs.listNotifications': {
		riskLevel: 'read',
		description:
			'Read the blog’s recent activity with optional categories and cursor.',
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description: 'Read the authenticated user profile and their blogs.',
	},
	'users.getLimits': {
		riskLevel: 'read',
		description: 'Read limits for the authenticated Tumblr user.',
	},
	'users.listDashboard': {
		riskLevel: 'read',
		description: 'Page through the current user’s dashboard posts.',
	},
	'users.listLikes': {
		riskLevel: 'read',
		description: 'Page through the current user’s likes.',
	},
	'users.listFollowing': {
		riskLevel: 'read',
		description: 'Page through blogs the current user follows.',
	},
	'users.follow': {
		riskLevel: 'destructive',
		description: 'Follow a blog by URL or by a discoverable email address.',
	},
	'users.unfollow': {
		riskLevel: 'destructive',
		description: 'Unfollow a blog by URL.',
	},
	'posts.like': {
		riskLevel: 'destructive',
		description:
			'Like a post. Use the ID and reblog_key from the referenced post.',
	},
	'posts.unlike': {
		riskLevel: 'destructive',
		description:
			'Unlike a post. Use the ID and reblog_key from the referenced post.',
	},
	'filters.listTags': { riskLevel: 'read', description: 'List filtered tags.' },
	'filters.addTags': {
		riskLevel: 'destructive',
		description: 'Add tags to the dashboard filter list.',
	},
	'filters.deleteTag': {
		riskLevel: 'destructive',
		description: 'Remove a tag from the dashboard filter list.',
	},
	'filters.listContent': {
		riskLevel: 'read',
		description: 'List content strings filtered on the dashboard.',
	},
	'filters.addContent': {
		riskLevel: 'destructive',
		description: 'Add one or more content strings to the dashboard filter.',
	},
	'filters.deleteContent': {
		riskLevel: 'destructive',
		description: 'Remove one content filter.',
	},
	'tags.listPosts': {
		riskLevel: 'read',
		description:
			'Browse posts for a tag. Supply the prior page’s oldest timestamp as before.',
	},
	'communities.list': {
		riskLevel: 'read',
		description: 'List the communities joined by the authenticated user.',
	},
	'communities.get': {
		riskLevel: 'read',
		description:
			'Read a community and its settings. The edit context adds settings available to edit.',
	},
	'communities.listTimeline': {
		riskLevel: 'read',
		description: 'Read recent, polls, or discover posts from a community.',
	},
	'communities.listMembers': {
		riskLevel: 'read',
		description:
			'Page through community members with an optional relationship or role filter.',
	},
	'communities.join': {
		riskLevel: 'destructive',
		description:
			'Join an open community, accept a pending invitation, or join with an invite hash.',
	},
	'communities.mute': {
		riskLevel: 'destructive',
		description: 'Mute notifications from a community.',
	},
	'communities.unmute': {
		riskLevel: 'destructive',
		description: 'Resume notifications from a community.',
	},
	'communities.update': {
		riskLevel: 'destructive',
		description:
			'Edit a community. Changing the handle frees the old one and is possible once every 7 days.',
	},
	'communities.removeMember': {
		riskLevel: 'destructive',
		description:
			'Remove a member from a community, or leave it with your own blog. Set ban_user to stop them rejoining.',
	},
	'communities.setMemberRole': {
		riskLevel: 'destructive',
		description: 'Make a community member a member, moderator or admin.',
	},
	'communities.createInvitation': {
		riskLevel: 'destructive',
		description:
			'Invite a blog to a community, with an optional message. Admins only, up to 250 a day.',
	},
	'communities.listInvitations': {
		riskLevel: 'read',
		description: 'List a community’s pending invitations, 20 at a time.',
	},
	'communities.getInvitation': {
		riskLevel: 'read',
		description:
			'Check whether one of your blogs has an invitation to a community, and who sent it.',
	},
	'communities.cancelInvitation': {
		riskLevel: 'destructive',
		description:
			'Cancel a pending invitation, or decline one sent to you. Set do_not_invite to block future ones.',
	},
	'communities.regenerateInviteLink': {
		riskLevel: 'destructive',
		description:
			'Make a new invite link for a community. The old link stops working.',
	},
	'communities.addReaction': {
		riskLevel: 'destructive',
		description:
			'React to a community post with an emoji, by slug or by the character.',
	},
	'communities.removeReaction': {
		riskLevel: 'destructive',
		description: 'Remove your own reaction from a community post.',
	},
} as const;
