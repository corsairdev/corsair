import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'blogs.get': endpointSchemas['blogs.get'].input,
	'blogs.getAvatar': endpointSchemas['blogs.getAvatar'].input,
	'blogs.listLikes': endpointSchemas['blogs.listLikes'].input,
	'blogs.listFollowing': endpointSchemas['blogs.listFollowing'].input,
	'blogs.listFollowers': endpointSchemas['blogs.listFollowers'].input,
	'blogs.isFollowedBy': endpointSchemas['blogs.isFollowedBy'].input,
	'blocks.list': endpointSchemas['blocks.list'].input,
	'blocks.create': endpointSchemas['blocks.create'].input,
	'blocks.createMany': endpointSchemas['blocks.createMany'].input,
	'blocks.delete': endpointSchemas['blocks.delete'].input,
	'posts.list': endpointSchemas['posts.list'].input,
	'posts.listQueued': endpointSchemas['posts.listQueued'].input,
	'posts.listDrafts': endpointSchemas['posts.listDrafts'].input,
	'posts.listSubmissions': endpointSchemas['posts.listSubmissions'].input,
	'posts.reorderQueue': endpointSchemas['posts.reorderQueue'].input,
	'posts.shuffleQueue': endpointSchemas['posts.shuffleQueue'].input,
	'posts.get': endpointSchemas['posts.get'].input,
	'posts.create': endpointSchemas['posts.create'].input,
	'posts.reblog': endpointSchemas['posts.reblog'].input,
	'posts.update': endpointSchemas['posts.update'].input,
	'posts.delete': endpointSchemas['posts.delete'].input,
	'posts.mute': endpointSchemas['posts.mute'].input,
	'posts.unmute': endpointSchemas['posts.unmute'].input,
	'posts.listNotes': endpointSchemas['posts.listNotes'].input,
	'blogs.listNotifications': endpointSchemas['blogs.listNotifications'].input,
	'users.getCurrent': endpointSchemas['users.getCurrent'].input,
	'users.getLimits': endpointSchemas['users.getLimits'].input,
	'users.listDashboard': endpointSchemas['users.listDashboard'].input,
	'users.listLikes': endpointSchemas['users.listLikes'].input,
	'users.listFollowing': endpointSchemas['users.listFollowing'].input,
	'users.follow': endpointSchemas['users.follow'].input,
	'users.unfollow': endpointSchemas['users.unfollow'].input,
	'posts.like': endpointSchemas['posts.like'].input,
	'posts.unlike': endpointSchemas['posts.unlike'].input,
	'filters.listTags': endpointSchemas['filters.listTags'].input,
	'filters.addTags': endpointSchemas['filters.addTags'].input,
	'filters.deleteTag': endpointSchemas['filters.deleteTag'].input,
	'filters.listContent': endpointSchemas['filters.listContent'].input,
	'filters.addContent': endpointSchemas['filters.addContent'].input,
	'filters.deleteContent': endpointSchemas['filters.deleteContent'].input,
	'tags.listPosts': endpointSchemas['tags.listPosts'].input,
	'communities.list': endpointSchemas['communities.list'].input,
	'communities.get': endpointSchemas['communities.get'].input,
	'communities.listTimeline': endpointSchemas['communities.listTimeline'].input,
	'communities.listMembers': endpointSchemas['communities.listMembers'].input,
	'communities.join': endpointSchemas['communities.join'].input,
	'communities.mute': endpointSchemas['communities.mute'].input,
	'communities.unmute': endpointSchemas['communities.unmute'].input,
	'communities.update': endpointSchemas['communities.update'].input,
	'communities.removeMember': endpointSchemas['communities.removeMember'].input,
	'communities.setMemberRole':
		endpointSchemas['communities.setMemberRole'].input,
	'communities.createInvitation':
		endpointSchemas['communities.createInvitation'].input,
	'communities.listInvitations':
		endpointSchemas['communities.listInvitations'].input,
	'communities.getInvitation':
		endpointSchemas['communities.getInvitation'].input,
	'communities.cancelInvitation':
		endpointSchemas['communities.cancelInvitation'].input,
	'communities.regenerateInviteLink':
		endpointSchemas['communities.regenerateInviteLink'].input,
	'communities.addReaction': endpointSchemas['communities.addReaction'].input,
	'communities.removeReaction':
		endpointSchemas['communities.removeReaction'].input,
};
export const EndpointOutputSchemas = {
	'blogs.get': endpointSchemas['blogs.get'].output,
	'blogs.getAvatar': endpointSchemas['blogs.getAvatar'].output,
	'blogs.listLikes': endpointSchemas['blogs.listLikes'].output,
	'blogs.listFollowing': endpointSchemas['blogs.listFollowing'].output,
	'blogs.listFollowers': endpointSchemas['blogs.listFollowers'].output,
	'blogs.isFollowedBy': endpointSchemas['blogs.isFollowedBy'].output,
	'blocks.list': endpointSchemas['blocks.list'].output,
	'blocks.create': endpointSchemas['blocks.create'].output,
	'blocks.createMany': endpointSchemas['blocks.createMany'].output,
	'blocks.delete': endpointSchemas['blocks.delete'].output,
	'posts.list': endpointSchemas['posts.list'].output,
	'posts.listQueued': endpointSchemas['posts.listQueued'].output,
	'posts.listDrafts': endpointSchemas['posts.listDrafts'].output,
	'posts.listSubmissions': endpointSchemas['posts.listSubmissions'].output,
	'posts.reorderQueue': endpointSchemas['posts.reorderQueue'].output,
	'posts.shuffleQueue': endpointSchemas['posts.shuffleQueue'].output,
	'posts.get': endpointSchemas['posts.get'].output,
	'posts.create': endpointSchemas['posts.create'].output,
	'posts.reblog': endpointSchemas['posts.reblog'].output,
	'posts.update': endpointSchemas['posts.update'].output,
	'posts.delete': endpointSchemas['posts.delete'].output,
	'posts.mute': endpointSchemas['posts.mute'].output,
	'posts.unmute': endpointSchemas['posts.unmute'].output,
	'posts.listNotes': endpointSchemas['posts.listNotes'].output,
	'blogs.listNotifications': endpointSchemas['blogs.listNotifications'].output,
	'users.getCurrent': endpointSchemas['users.getCurrent'].output,
	'users.getLimits': endpointSchemas['users.getLimits'].output,
	'users.listDashboard': endpointSchemas['users.listDashboard'].output,
	'users.listLikes': endpointSchemas['users.listLikes'].output,
	'users.listFollowing': endpointSchemas['users.listFollowing'].output,
	'users.follow': endpointSchemas['users.follow'].output,
	'users.unfollow': endpointSchemas['users.unfollow'].output,
	'posts.like': endpointSchemas['posts.like'].output,
	'posts.unlike': endpointSchemas['posts.unlike'].output,
	'filters.listTags': endpointSchemas['filters.listTags'].output,
	'filters.addTags': endpointSchemas['filters.addTags'].output,
	'filters.deleteTag': endpointSchemas['filters.deleteTag'].output,
	'filters.listContent': endpointSchemas['filters.listContent'].output,
	'filters.addContent': endpointSchemas['filters.addContent'].output,
	'filters.deleteContent': endpointSchemas['filters.deleteContent'].output,
	'tags.listPosts': endpointSchemas['tags.listPosts'].output,
	'communities.list': endpointSchemas['communities.list'].output,
	'communities.get': endpointSchemas['communities.get'].output,
	'communities.listTimeline':
		endpointSchemas['communities.listTimeline'].output,
	'communities.listMembers': endpointSchemas['communities.listMembers'].output,
	'communities.join': endpointSchemas['communities.join'].output,
	'communities.mute': endpointSchemas['communities.mute'].output,
	'communities.unmute': endpointSchemas['communities.unmute'].output,
	'communities.update': endpointSchemas['communities.update'].output,
	'communities.removeMember':
		endpointSchemas['communities.removeMember'].output,
	'communities.setMemberRole':
		endpointSchemas['communities.setMemberRole'].output,
	'communities.createInvitation':
		endpointSchemas['communities.createInvitation'].output,
	'communities.listInvitations':
		endpointSchemas['communities.listInvitations'].output,
	'communities.getInvitation':
		endpointSchemas['communities.getInvitation'].output,
	'communities.cancelInvitation':
		endpointSchemas['communities.cancelInvitation'].output,
	'communities.regenerateInviteLink':
		endpointSchemas['communities.regenerateInviteLink'].output,
	'communities.addReaction': endpointSchemas['communities.addReaction'].output,
	'communities.removeReaction':
		endpointSchemas['communities.removeReaction'].output,
};
export type TumblrOperationId = keyof typeof EndpointInputSchemas;
export type TumblrEndpointInputs = {
	[K in TumblrOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type TumblrEndpointOutputs = {
	[K in TumblrOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
