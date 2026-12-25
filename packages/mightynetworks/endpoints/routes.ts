export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: readonly string[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Header name, and the input field that fills it. */
	headers?: Readonly<Record<string, string>>;
	/** How the vendor reads a list in the query. Repeated keys unless set. */
	lists?: 'csv' | 'brackets';
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'me.get': {
		method: 'GET',
		path: '/me',
		query: [],
		riskLevel: 'read',
		description: 'Read the person and the Network this key belongs to.',
	},
	'network.get': {
		method: 'GET',
		path: '/',
		query: [],
		riskLevel: 'read',
		description: 'Read the title, purpose and description of the Network.',
	},
	'members.list': {
		method: 'GET',
		path: '/members',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the members of the Network. Emails are masked or empty when the plan or the member does not share them. Raise page while links.next is set.',
	},
	'members.get': {
		method: 'GET',
		path: '/members/{id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one member by their ID.',
	},
	'members.findByEmail': {
		method: 'GET',
		path: '/members/by_email',
		query: ['email'],
		riskLevel: 'read',
		description: 'Find one member by their exact email address.',
	},
	'members.create': {
		method: 'POST',
		path: '/members',
		query: [],
		riskLevel: 'destructive',
		description:
			"Add a member to the Network. Mighty emails them a sign-in link unless send_welcome_email is false. An account that already has this email is reused and gets the name you send. A host can manage everything in the Network. The community's automations may message the member.",
	},
	'members.updateName': {
		method: 'PATCH',
		path: '/members/{id}/',
		query: [],
		riskLevel: 'write',
		description: "Change a member's first or last name.",
	},
	'members.setRole': {
		method: 'PATCH',
		path: '/members/{id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			"Change a member's role in the Network: host, moderator or contributor. A host can manage everything in it.",
	},
	'members.setEmail': {
		method: 'PATCH',
		path: '/members/{id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the email address a member signs in with and gets messages at.',
	},
	'members.deleteAccount': {
		method: 'DELETE',
		path: '/members/{id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			"Delete a member's account in the Network. Mighty calls this a soft delete and has no call to undo it. To let them come back later, use members.remove.",
		empty: true,
	},
	'members.remove': {
		method: 'DELETE',
		path: '/members/{id}/network_membership',
		query: ['cancel_plans'],
		riskLevel: 'destructive',
		description:
			'Remove a member from the Network. They can join again. Set cancel_plans to also cancel the plans they bought.',
		empty: true,
	},
	'members.sendPasswordReset': {
		method: 'POST',
		path: '/members/{member_id}/password_resets',
		query: [],
		riskLevel: 'destructive',
		description: 'Email a member a link to reset their password.',
		empty: true,
	},
	'members.listSpaces': {
		method: 'GET',
		path: '/members/{member_id}/spaces',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the spaces a member belongs to. Raise page while links.next is set.',
	},
	'members.listPlans': {
		method: 'GET',
		path: '/members/{member_id}/plans',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the plans a member has access to. Raise page while links.next is set.',
	},
	'memberTags.list': {
		method: 'GET',
		path: '/members/{member_id}/tags',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the tags on a member. Raise page while links.next is set.',
	},
	'memberTags.get': {
		method: 'GET',
		path: '/members/{member_id}/tags/{tag_id}/',
		query: [],
		riskLevel: 'read',
		description:
			'Read one tag of a member. Not found means the member does not have it.',
	},
	'memberTags.add': {
		method: 'POST',
		path: '/members/{member_id}/tags',
		query: [],
		riskLevel: 'write',
		description:
			"Put a tag on a member. The community's automations may message the member.",
	},
	'memberTags.remove': {
		method: 'DELETE',
		path: '/members/{member_id}/tags/{tag_id}/',
		query: [],
		riskLevel: 'write',
		description:
			"Take a tag off a member. memberTags.add puts it back. The community's automations may message the member.",
		empty: true,
	},
	'memberBadges.list': {
		method: 'GET',
		path: '/members/{member_id}/badges',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the badges of a member. Raise page while links.next is set.',
	},
	'memberBadges.get': {
		method: 'GET',
		path: '/members/{member_id}/badges/{badge_id}/',
		query: [],
		riskLevel: 'read',
		description:
			'Read one badge of a member. Not found means the member does not have it.',
	},
	'memberBadges.add': {
		method: 'POST',
		path: '/members/{member_id}/badges',
		query: [],
		riskLevel: 'write',
		description:
			"Give a member a badge, which others see on their profile. The community's automations may message the member.",
	},
	'memberBadges.remove': {
		method: 'DELETE',
		path: '/members/{member_id}/badges/{badge_id}/',
		query: [],
		riskLevel: 'write',
		description:
			"Take a badge away from a member. memberBadges.add gives it back. The community's automations may message the member.",
		empty: true,
	},
	'spaces.list': {
		method: 'GET',
		path: '/spaces',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the spaces of the Network, courses included. Raise page while links.next is set.',
	},
	'spaces.get': {
		method: 'GET',
		path: '/spaces/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one space.',
	},
	'spaces.create': {
		method: 'POST',
		path: '/spaces',
		query: [],
		riskLevel: 'write',
		description:
			'Create a space with a name. Set who can see it and what it holds in Mighty itself.',
	},
	'spaces.rename': {
		method: 'PATCH',
		path: '/spaces/{id}',
		query: [],
		riskLevel: 'write',
		description: 'Rename a space.',
	},
	'spaces.moveToCollection': {
		method: 'PATCH',
		path: '/spaces/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a space to another collection. Whether members see the collection can differ.',
	},
	'spaces.delete': {
		method: 'DELETE',
		path: '/spaces/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a space with everything in it. For a course, this deletes the whole course.',
		empty: true,
	},
	'spaceMembers.list': {
		method: 'GET',
		path: '/spaces/{space_id}/members',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the members of a space. Raise page while links.next is set.',
	},
	'spaceMembers.get': {
		method: 'GET',
		path: '/spaces/{space_id}/members/{user_id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one member of a space.',
	},
	'spaceMembers.add': {
		method: 'POST',
		path: '/spaces/{space_id}/members',
		query: ['user_id'],
		riskLevel: 'destructive',
		description:
			"Add a member to a space, which opens its content to them. The community's automations may message the member.",
	},
	'spaceMembers.setRole': {
		method: 'PATCH',
		path: '/spaces/{space_id}/members/{user_id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			"Change a member's role in a space: host, moderator or contributor.",
	},
	'spaceMembers.remove': {
		method: 'DELETE',
		path: '/spaces/{space_id}/members/{user_id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove a member from a space. Mighty refuses while they hold a paid plan in it or are its only host.',
		empty: true,
	},
	'spaceMembers.banFromNetwork': {
		method: 'POST',
		path: '/spaces/{space_id}/members/{user_id}/ban',
		query: [],
		riskLevel: 'destructive',
		description:
			'Ban a member from the whole Network, not only from this space. The API has no call to lift a ban.',
		empty: true,
	},
	'collections.list': {
		method: 'GET',
		path: '/collections',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the collections that group spaces. Raise page while links.next is set.',
	},
	'collections.get': {
		method: 'GET',
		path: '/collections/{id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one collection.',
	},
	'collections.create': {
		method: 'POST',
		path: '/collections',
		query: [],
		riskLevel: 'write',
		description:
			'Create a collection that members do not see yet. collections.setVisibility shows it.',
		fixed: { visible_to_members: false },
	},
	'collections.update': {
		method: 'PATCH',
		path: '/collections/{id}/',
		query: [],
		riskLevel: 'write',
		description: 'Rename a collection or change its description.',
	},
	'collections.setVisibility': {
		method: 'PATCH',
		path: '/collections/{id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Show a collection to members, or hide it from them.',
	},
	'collections.reorderSpaces': {
		method: 'PUT',
		path: '/collections/{id}/order',
		query: ['page', 'per_page'],
		riskLevel: 'write',
		description:
			'Put the spaces of a collection in another order. Positions start at 1.',
	},
	'collections.delete': {
		method: 'DELETE',
		path: '/collections/{id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a collection. Mighty refuses while it still holds spaces.',
		empty: true,
	},
	'posts.list': {
		method: 'GET',
		path: '/posts',
		query: ['space_id', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List posts and articles, of the whole Network or of one space. Raise page while links.next is set.',
	},
	'posts.get': {
		method: 'GET',
		path: '/posts/{id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one post or article.',
	},
	'posts.create': {
		method: 'POST',
		path: '/posts',
		query: ['notify'],
		riskLevel: 'destructive',
		description:
			'Publish a post or an article in a space. Members see it at once. Set notify to also notify the Network. Mighty answers 429 when the last post was a few seconds ago.',
	},
	'posts.update': {
		method: 'PATCH',
		path: '/posts/{id}/?notify=false',
		query: [],
		riskLevel: 'write',
		description:
			'Edit the title or text of a post or article without notifying anyone. The text you send replaces the old text.',
	},
	'posts.updateAndNotify': {
		method: 'PATCH',
		path: '/posts/{id}/?notify=true',
		query: [],
		riskLevel: 'destructive',
		description:
			'Edit the title or text of a post or article and notify the members of the Network. The text you send replaces the old text.',
	},
	'posts.delete': {
		method: 'DELETE',
		path: '/posts/{id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a post or article for good.',
		empty: true,
	},
	'posts.mute': {
		method: 'POST',
		path: '/posts/{post_id}/mute',
		query: ['user_id'],
		riskLevel: 'write',
		description:
			'Stop notifications about a post for one member. posts.unmute turns them on again.',
		empty: true,
	},
	'posts.unmute': {
		method: 'DELETE',
		path: '/posts/{post_id}/mute',
		query: ['user_id'],
		riskLevel: 'write',
		description: 'Turn notifications about a post on again for one member.',
		empty: true,
	},
	'comments.list': {
		method: 'GET',
		path: '/posts/{post_id}/comments',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the comments on a post. Raise page while links.next is set.',
	},
	'comments.get': {
		method: 'GET',
		path: '/posts/{post_id}/comments/{id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one comment on a post.',
	},
	'comments.create': {
		method: 'POST',
		path: '/posts/{post_id}/comments',
		query: [],
		riskLevel: 'destructive',
		description:
			'Comment on a post, or answer a comment with reply_to_id. It appears as the owner of the key and members can be notified.',
	},
	'comments.delete': {
		method: 'DELETE',
		path: '/posts/{post_id}/comments/{id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a comment for good.',
		empty: true,
	},
	'postReactions.list': {
		method: 'GET',
		path: '/posts/{post_id}/reactions',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the reactions to a post. Raise page while links.next is set.',
	},
	'postReactions.add': {
		method: 'POST',
		path: '/posts/{post_id}/reactions',
		query: [],
		riskLevel: 'write',
		description:
			'React to a post with an emoji as the owner of the key. In a space the owner has not joined, Mighty refuses.',
	},
	'postReactions.remove': {
		method: 'DELETE',
		path: '/posts/{post_id}/reactions',
		query: [],
		riskLevel: 'write',
		description: "Take back the key owner's own reaction to a post.",
		empty: true,
	},
	'commentReactions.list': {
		method: 'GET',
		path: '/comments/{comment_id}/reactions',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the reactions to a comment. Raise page while links.next is set.',
	},
	'commentReactions.add': {
		method: 'POST',
		path: '/comments/{comment_id}/reactions',
		query: [],
		riskLevel: 'write',
		description:
			'React to a comment with an emoji as the owner of the key. In a space the owner has not joined, Mighty refuses.',
	},
	'commentReactions.remove': {
		method: 'DELETE',
		path: '/comments/{comment_id}/reactions',
		query: [],
		riskLevel: 'write',
		description: "Take back the key owner's own reaction to a comment.",
		empty: true,
	},
	'polls.list': {
		method: 'GET',
		path: '/polls',
		query: ['space_id', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List polls and questions, of the whole Network or of one space. Raise page while links.next is set.',
	},
	'polls.get': {
		method: 'GET',
		path: '/polls/{id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one poll or question.',
	},
	'polls.create': {
		method: 'POST',
		path: '/polls',
		query: [],
		riskLevel: 'destructive',
		description:
			'Publish a poll or an open question in a space. Members see it at once. Set notify to also notify the Network. Every poll_type but question needs choices.',
	},
	'polls.update': {
		method: 'PATCH',
		path: '/polls/{id}/',
		query: [],
		riskLevel: 'write',
		description: 'Edit the title or text of a poll or question.',
	},
	'polls.delete': {
		method: 'DELETE',
		path: '/polls/{id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a poll or question with its answers.',
		empty: true,
	},
	'events.list': {
		method: 'GET',
		path: '/events',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the events of the Network. Raise page while links.next is set.',
	},
	'events.get': {
		method: 'GET',
		path: '/events/{id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one event.',
	},
	'events.create': {
		method: 'POST',
		path: '/events',
		query: [],
		riskLevel: 'destructive',
		description:
			'Schedule an event in a space. Members see it, and it appears in the feed unless post_in_feed is false.',
	},
	'events.update': {
		method: 'PATCH',
		path: '/events/{id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an event: its time, place, link, repeats or who can reply. Members see the change. Use events.updateDetails for the title and text.',
	},
	'events.updateDetails': {
		method: 'PATCH',
		path: '/events/{id}/',
		query: [],
		riskLevel: 'write',
		description: 'Edit the title or text of an event.',
	},
	'events.delete': {
		method: 'DELETE',
		path: '/events/{id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an event with its replies.',
		empty: true,
	},
	'rsvps.list': {
		method: 'GET',
		path: '/events/{event_id}/rsvps',
		query: ['instance_at', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List who replied to an event. For a repeating event, instance_at picks one date. Raise page while links.next is set.',
	},
	'rsvps.get': {
		method: 'GET',
		path: '/events/{event_id}/rsvps/{id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one reply to an event.',
	},
	'rsvps.set': {
		method: 'POST',
		path: '/events/{event_id}/rsvps',
		query: [],
		riskLevel: 'destructive',
		description:
			'Reply to an event for a member, or change the reply they gave. Mighty does not say whether the member is told.',
	},
	'rsvps.update': {
		method: 'PATCH',
		path: '/events/{event_id}/rsvps/{id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a reply to an event. Mighty does not say whether the member is told.',
	},
	'rsvps.delete': {
		method: 'DELETE',
		path: '/events/{event_id}/rsvps/{id}/',
		query: [],
		riskLevel: 'destructive',
		description: "Delete a member's reply to an event.",
		empty: true,
	},
	'courseworks.list': {
		method: 'GET',
		path: '/spaces/{space_id}/courseworks',
		query: ['type', 'parent_id', 'status', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the lessons, quizzes and sections of a course. The course is a space, so pass its space ID. Raise page while links.next is set.',
	},
	'courseworks.get': {
		method: 'GET',
		path: '/spaces/{space_id}/courseworks/{id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one lesson, quiz or section.',
	},
	'courseworks.createDraft': {
		method: 'POST',
		path: '/spaces/{space_id}/courseworks',
		query: [],
		riskLevel: 'write',
		description:
			'Add a lesson, quiz or section to a course, hidden from members. courseworks.updateSettings shows it.',
		fixed: { status: 'hidden' },
	},
	'courseworks.create': {
		method: 'POST',
		path: '/spaces/{space_id}/courseworks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a lesson, quiz or section to a course and choose whether members see it. Without a status it stays hidden.',
	},
	'courseworks.update': {
		method: 'PATCH',
		path: '/spaces/{space_id}/courseworks/{id}/',
		query: [],
		riskLevel: 'write',
		description:
			'Edit the title or text of a lesson, quiz or section. The text you send replaces the old text.',
	},
	'courseworks.updateSettings': {
		method: 'PATCH',
		path: '/spaces/{space_id}/courseworks/{id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Show or hide a lesson, quiz or section, move it, or change when it unlocks and when it counts as complete.',
	},
	'courseworks.delete': {
		method: 'DELETE',
		path: '/spaces/{space_id}/courseworks/{id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			"Delete a lesson, quiz or section. Mighty refuses for the course's Overview.",
		empty: true,
	},
	'plans.list': {
		method: 'GET',
		path: '/plans',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the plans people can join or buy. Raise page while links.next is set.',
	},
	'plans.get': {
		method: 'GET',
		path: '/plans/{id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one plan.',
	},
	'plans.archive': {
		method: 'DELETE',
		path: '/plans/{id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Archive a plan. Paid subscriptions usually cancel at the end of their current billing period, and members keep access until then. Some, such as free trials and past-due subscriptions, end immediately.',
		empty: true,
	},
	'planMembers.list': {
		method: 'GET',
		path: '/plans/{plan_id}/members',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the members on a plan. Raise page while links.next is set.',
	},
	'planMembers.get': {
		method: 'GET',
		path: '/plans/{plan_id}/members/{member_id}/',
		query: [],
		riskLevel: 'read',
		description:
			'Read one member on a plan. Not found means they are not on it.',
	},
	'planMembers.add': {
		method: 'POST',
		path: '/plans/{plan_id}/members',
		query: ['user_id'],
		riskLevel: 'destructive',
		description:
			"Put a member on a free plan. They get access at once and no invite is sent. The community's automations may message the member.",
	},
	'planMembers.remove': {
		method: 'DELETE',
		path: '/plans/{plan_id}/members/{id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take a member off a plan by canceling their subscription or purchase. The id is the member ID.',
		empty: true,
	},
	'planInvites.list': {
		method: 'GET',
		path: '/plans/{plan_id}/invites',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the invites to a plan. Raise page while links.next is set.',
	},
	'planInvites.get': {
		method: 'GET',
		path: '/plans/{plan_id}/invites/{id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one invite to a plan.',
	},
	'planInvites.send': {
		method: 'POST',
		path: '/plans/{plan_id}/invites',
		query: ['email', 'user_id', 'message', 'coupon_id'],
		riskLevel: 'destructive',
		description:
			'Invite someone to a plan by email address or by user ID, one of the two. coupon_id applies a promo code at checkout.',
	},
	'planInvites.resend': {
		method: 'PATCH',
		path: '/plans/{plan_id}/invites/{id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Send an invite to a plan again.',
	},
	'planInvites.revoke': {
		method: 'DELETE',
		path: '/plans/{plan_id}/invites/{id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Revoke an invite to a plan that nobody has accepted.',
		empty: true,
	},
	'subscriptions.list': {
		method: 'GET',
		path: '/subscriptions',
		query: ['status', 'member_id', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the subscriptions members pay for. Set status to canceled for ended ones. Raise page while links.next is set.',
	},
	'subscriptions.get': {
		method: 'GET',
		path: '/subscriptions/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one subscription.',
	},
	'subscriptions.cancel': {
		method: 'DELETE',
		path: '/subscriptions/{id}',
		query: ['when'],
		riskLevel: 'destructive',
		description:
			"Cancel a member's subscription at the end of the billing period, or at once with when set to now.",
	},
	'purchases.list': {
		method: 'GET',
		path: '/purchases',
		query: ['plan_id', 'member_id', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List purchases and subscriptions, for one plan or one member if you like. Raise page while links.next is set.',
	},
	'purchases.get': {
		method: 'GET',
		path: '/purchases/{id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one purchase.',
	},
	'purchases.revoke': {
		method: 'DELETE',
		path: '/purchases/{id}/',
		query: ['immediate'],
		riskLevel: 'destructive',
		description:
			'Take away the access a purchase gave. Set immediate to skip the grace period. Apple in-app purchases cannot be revoked.',
	},
	'invites.list': {
		method: 'GET',
		path: '/invites',
		query: ['email', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the invites to the Network, or those for one email address. Raise page while links.next is set.',
	},
	'invites.send': {
		method: 'POST',
		path: '/invites',
		query: [],
		riskLevel: 'destructive',
		description: 'Invite someone to the Network. Mighty emails them.',
	},
	'invites.update': {
		method: 'PATCH',
		path: '/invites/{id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the recipient or the sender of an invite. Mighty does not say whether it emails the new address.',
	},
	'invites.delete': {
		method: 'DELETE',
		path: '/invites/{id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an invite that nobody has accepted.',
		empty: true,
	},
	'tags.list': {
		method: 'GET',
		path: '/tags',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the tags of the Network. Raise page while links.next is set.',
	},
	'tags.get': {
		method: 'GET',
		path: '/tags/{id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one tag.',
	},
	'tags.create': {
		method: 'POST',
		path: '/tags',
		query: [],
		riskLevel: 'write',
		description: 'Create a tag.',
	},
	'tags.update': {
		method: 'PATCH',
		path: '/tags/{id}/',
		query: [],
		riskLevel: 'write',
		description: 'Edit a tag. Members who have it get the new look.',
	},
	'tags.delete': {
		method: 'DELETE',
		path: '/tags/{id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a tag. Every member who has it loses it.',
		empty: true,
	},
	'badges.list': {
		method: 'GET',
		path: '/badges',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the badges of the Network. Raise page while links.next is set.',
	},
	'badges.get': {
		method: 'GET',
		path: '/badges/{id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one badge.',
	},
	'badges.create': {
		method: 'POST',
		path: '/badges',
		query: [],
		riskLevel: 'write',
		description:
			'Create a badge. Upload its image with assets.upload and pass the ID as avatar_id.',
	},
	'badges.update': {
		method: 'PATCH',
		path: '/badges/{id}/',
		query: [],
		riskLevel: 'write',
		description: 'Edit a badge. Members who have it get the new look.',
	},
	'badges.delete': {
		method: 'DELETE',
		path: '/badges/{id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a badge. Every member who has it loses it.',
		empty: true,
	},
	'profileFields.list': {
		method: 'GET',
		path: '/custom_fields',
		query: ['response_type', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the custom profile fields. Mighty ignores a response_type it does not know. Raise page while links.next is set.',
	},
	'profileFields.get': {
		method: 'GET',
		path: '/custom_fields/{id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one custom profile field.',
	},
	'profileFields.create': {
		method: 'POST',
		path: '/custom_fields',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a field to member profiles. Mighty does not say whether members see it at once.',
	},
	'profileFields.update': {
		method: 'PATCH',
		path: '/custom_fields/{id}/',
		query: [],
		riskLevel: 'write',
		description: 'Edit the title or help text of a profile field.',
	},
	'profileFields.setVisibility': {
		method: 'PATCH',
		path: '/custom_fields/{id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Show or hide a profile field, or make it the primary one. notify_all_members notifies every member when you show it.',
	},
	'profileFields.delete': {
		method: 'DELETE',
		path: '/custom_fields/{id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a profile field with the answers members gave.',
		empty: true,
	},
	'profileFieldOptions.list': {
		method: 'GET',
		path: '/custom_fields/{custom_field_id}/options',
		query: ['term', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the options of a dropdown profile field. Raise page while links.next is set.',
	},
	'profileFieldOptions.get': {
		method: 'GET',
		path: '/custom_fields/{custom_field_id}/options/{id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one option of a dropdown profile field.',
	},
	'profileFieldOptions.create': {
		method: 'POST',
		path: '/custom_fields/{custom_field_id}/options',
		query: [],
		riskLevel: 'write',
		description: 'Add an option to a dropdown profile field.',
	},
	'profileFieldOptions.update': {
		method: 'PATCH',
		path: '/custom_fields/{custom_field_id}/options/{id}/',
		query: [],
		riskLevel: 'write',
		description:
			'Edit an option of a dropdown profile field. Members who chose it show the new title.',
	},
	'profileFieldOptions.delete': {
		method: 'DELETE',
		path: '/custom_fields/{custom_field_id}/options/{id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an option of a dropdown profile field. Members who chose it lose that answer.',
		empty: true,
	},
	'profileAnswers.list': {
		method: 'GET',
		path: '/custom_fields/{custom_field_id}/members/{member_id}/answers',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			"List a member's answers to a profile field. Raise page while links.next is set.",
	},
	'profileAnswers.get': {
		method: 'GET',
		path: '/custom_fields/{custom_field_id}/members/{member_id}/answers/{id}/',
		query: [],
		riskLevel: 'read',
		description: "Read one of a member's answers to a profile field.",
	},
	'profileAnswers.set': {
		method: 'POST',
		path: '/custom_fields/{custom_field_id}/members/{member_id}/answers',
		query: [],
		riskLevel: 'write',
		description:
			"Answer a profile field for a member. This replaces the answer they have, and members can see an answer to a public field on the profile. An empty value is refused: profileAnswers.delete clears an answer. Use the input that fits the field's response_type. The result is null when Mighty cleared the answer.",
	},
	'profileAnswers.delete': {
		method: 'DELETE',
		path: '/custom_fields/{custom_field_id}/members/{member_id}/answers',
		query: [],
		riskLevel: 'destructive',
		description: "Delete a member's answer to a profile field.",
		empty: true,
	},
	'abuseReports.list': {
		method: 'GET',
		path: '/abuse_reports',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the posts, comments and people that members reported, with the reason they gave. Raise page while links.next is set.',
	},
} as const satisfies Record<string, Route>;
