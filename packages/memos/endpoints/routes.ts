import type { Route } from '../transport';

// https://usememos.com/docs/api
export const routes = {
	'attachments.list': {
		method: 'GET',
		path: '/api/attachments',
		query: ['pageSize', 'pageToken', 'filter'],
		riskLevel: 'read',
		description:
			'Lists the files you can see, those without a memo among them. Gives 50 at a time unless pageSize says otherwise.',
	},
	'attachments.upload': {
		method: 'POST',
		path: '/api/attachments',
		body: 'json',
		files: ['file'],
		riskLevel: 'write',
		description:
			'Uploads a file, for a memo or to use in one later. A public memo is refused.',
	},
	'attachments.get': {
		method: 'GET',
		path: '/api/{attachment}',
		riskLevel: 'read',
		description: 'Gives the details of a file.',
	},
	'attachments.rename': {
		method: 'PATCH',
		path: '/api/{attachment}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name of a file. On a public memo, anyone sees the new name at once.',
	},
	'attachments.delete': {
		method: 'DELETE',
		path: '/api/{attachment}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a file of yours for good.',
	},
	'attachments.deleteMany': {
		method: 'POST',
		path: '/api/attachments:batchDelete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes several files for good.',
	},
	'user.get': {
		method: 'GET',
		path: '/api/auth/me',
		riskLevel: 'read',
		description: 'Gives the user the token belongs to.',
	},
	'server.getInfo': {
		method: 'GET',
		path: '/api/instance/profile',
		riskLevel: 'read',
		description:
			'Gives the version of the server and whether visitors may read public memos.',
	},
	'memos.list': {
		method: 'GET',
		path: '/api/memos',
		query: ['pageSize', 'pageToken', 'filter', 'orderBy', 'state'],
		riskLevel: 'read',
		description:
			'Finds memos you can read, comments among them, by words, tags, dates and more. Gives 50 at a time unless pageSize says otherwise.',
	},
	'comments.list': {
		method: 'GET',
		path: '/api/memos',
		query: ['pageSize', 'pageToken', 'orderBy', 'state'],
		riskLevel: 'read',
		description:
			'Lists the comments on a memo that you can read. Gives 50 at a time unless pageSize says otherwise.',
	},
	'memos.create': {
		method: 'POST',
		path: '/api/memos',
		body: 'json',
		riskLevel: 'write',
		description:
			'Writes a memo, a private one unless visibility says otherwise. A text that mentions someone is refused.',
	},
	'memos.createWithMention': {
		method: 'POST',
		path: '/api/memos',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Writes a memo that can mention people with @ and their username. People it mentions are told if they can read it.',
	},
	'memos.createPublic': {
		method: 'POST',
		path: '/api/memos',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Publishes a memo, or a comment with parent. Anyone can read it at once. People it mentions are told if they can read it.',
	},
	'comments.create': {
		method: 'POST',
		path: '/api/memos',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Comments on a memo. The author is told, if the comment is not private. People it mentions are told if they can read it.',
	},
	'links.getMetadata': {
		method: 'GET',
		path: '/api/memos/-/linkMetadata',
		query: ['url'],
		riskLevel: 'read',
		description: 'Gives the title, description and picture of a web page.',
	},
	'links.getManyMetadata': {
		method: 'POST',
		path: '/api/memos/-/linkMetadata:batchGet',
		body: 'json',
		riskLevel: 'read',
		description:
			'Gives the title, description and picture of up to 10 web pages.',
	},
	'memos.get': {
		method: 'GET',
		path: '/api/{memo}',
		riskLevel: 'read',
		description: 'Gives one memo with its files, relations and reactions.',
	},
	'memos.update': {
		method: 'PATCH',
		path: '/api/{memo}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes a memo of yours. Fields left out stay. A public memo is refused, and so is a text that mentions someone. People with a share link see the change.',
	},
	'memos.updatePublic': {
		method: 'PATCH',
		path: '/api/{memo}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a memo of yours, also a public one, where anyone sees the change. Fields left out stay. People it mentions for the first time are told if they can read it.',
	},
	'memos.setVisibility': {
		method: 'PATCH',
		path: '/api/{memo}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes who can read a memo, and moves it into or out of a space. PRIVATE and PROTECTED are refused while the memo has a share link that works, because the link would still open it.',
	},
	'memos.delete': {
		method: 'DELETE',
		path: '/api/{memo}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a memo for good, with its files and all comments under it.',
	},
	'memos.listAttachments': {
		method: 'GET',
		path: '/api/{memo}/attachments',
		riskLevel: 'read',
		description: 'Lists the files of a memo.',
	},
	'memos.setAttachments': {
		method: 'PATCH',
		path: '/api/{memo}/attachments',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Gives a memo exactly these files. The ones left out are deleted for good.',
	},
	'reactions.list': {
		method: 'GET',
		path: '/api/{memo}/reactions',
		riskLevel: 'read',
		description: 'Lists the reactions to a memo.',
	},
	'reactions.add': {
		method: 'POST',
		path: '/api/{memo}/reactions',
		body: 'json',
		riskLevel: 'write',
		description: 'Reacts to a memo.',
	},
	'reactions.delete': {
		method: 'DELETE',
		path: '/api/{reaction}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Takes back a reaction of yours. An administrator can remove any.',
	},
	'memos.listRelations': {
		method: 'GET',
		path: '/api/{memo}/relations',
		query: ['pageSize', 'pageToken'],
		riskLevel: 'read',
		description:
			'Lists the memos a memo refers to and the ones that refer to it. Gives 50 at a time unless pageSize says otherwise.',
	},
	'memos.setRelations': {
		method: 'PATCH',
		path: '/api/{memo}/relations',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Makes a memo refer to exactly these memos. Links from other memos to it stay.',
	},
	'shares.list': {
		method: 'GET',
		path: '/api/{memo}/shares',
		riskLevel: 'destructive',
		description:
			'Shows the share links of a memo. Each one opens the memo for anyone, without an account: the last part of its name is the key.',
	},
	'shares.create': {
		method: 'POST',
		path: '/api/{memo}/shares',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a link that lets anyone read a memo without an account. The link is the server address, /memos/shares/, and the last part of the name.',
	},
	'shares.delete': {
		method: 'DELETE',
		path: '/api/{share}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a share link. It stops working at once.',
	},
	'shares.getMemo': {
		method: 'GET',
		path: '/api/shares/{shareToken}/memo',
		riskLevel: 'read',
		description: 'Gives the memo behind a share link.',
	},
	'spaces.list': {
		method: 'GET',
		path: '/api/spaces',
		query: ['pageSize', 'pageToken'],
		riskLevel: 'read',
		description:
			'Lists the spaces you are in. Gives 50 at a time unless pageSize says otherwise.',
	},
	'spaces.create': {
		method: 'POST',
		path: '/api/spaces',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a space with you as its administrator.',
	},
	'spaces.get': {
		method: 'GET',
		path: '/api/{space}',
		riskLevel: 'read',
		description: 'Gives one space.',
	},
	'spaces.update': {
		method: 'PATCH',
		path: '/api/{space}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes the name, description or icon of a space. Fields left out stay.',
	},
	'spaces.delete': {
		method: 'DELETE',
		path: '/api/{space}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a space for good, with every memo in it, also those of other people.',
	},
	'invitations.list': {
		method: 'GET',
		path: '/api/{space}/invitations',
		query: ['pageSize', 'pageToken'],
		riskLevel: 'read',
		description:
			'Lists the open invitations to a space. Gives 50 at a time unless pageSize says otherwise.',
	},
	'invitations.create': {
		method: 'POST',
		path: '/api/{space}/invitations',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Invites a person with an account on the server to a space. They are told, and can read it once they accept.',
	},
	'invitations.get': {
		method: 'GET',
		path: '/api/{invitation}',
		riskLevel: 'read',
		description: 'Gives one open invitation.',
	},
	'invitations.revoke': {
		method: 'DELETE',
		path: '/api/{invitation}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Takes back an open invitation.',
	},
	'invitations.accept': {
		method: 'POST',
		path: '/api/{invitation}:accept',
		riskLevel: 'write',
		description:
			'Accepts an invitation you got. You are in the space from then on.',
	},
	'invitations.decline': {
		method: 'POST',
		path: '/api/{invitation}:decline',
		empty: true,
		riskLevel: 'destructive',
		description: 'Turns down an invitation you got.',
	},
	'spaceMembers.list': {
		method: 'GET',
		path: '/api/{space}/members',
		query: ['pageSize', 'pageToken'],
		riskLevel: 'read',
		description:
			'Lists the people in a space. Gives 50 at a time unless pageSize says otherwise.',
	},
	'spaceMembers.get': {
		method: 'GET',
		path: '/api/{member}',
		riskLevel: 'read',
		description: 'Gives one member of a space with their role.',
	},
	'spaceMembers.setRole': {
		method: 'PATCH',
		path: '/api/{member}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Changes what a person may do in a space.',
	},
	'spaceMembers.remove': {
		method: 'DELETE',
		path: '/api/{member}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes a person out of a space. Their memos stay in it, and they can no longer read the ones for members only. With your own name you leave it.',
	},
	'users.get': {
		method: 'GET',
		path: '/api/{user}',
		riskLevel: 'read',
		description: 'Gives one person by name.',
	},
	'notifications.list': {
		method: 'GET',
		path: '/api/{user}/notifications',
		riskLevel: 'read',
		description:
			'Lists your notifications: comments, mentions and invitations.',
	},
	'notifications.setStatus': {
		method: 'PATCH',
		path: '/api/{notification}',
		body: 'json',
		riskLevel: 'write',
		description: 'Marks a notification as done or as new.',
	},
	'notifications.delete': {
		method: 'DELETE',
		path: '/api/{notification}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a notification.',
	},
	'invitations.listMine': {
		method: 'GET',
		path: '/api/{user}/spaceInvitations',
		query: ['pageSize', 'pageToken'],
		riskLevel: 'read',
		description:
			'Lists the open invitations you got. Gives 50 at a time unless pageSize says otherwise.',
	},
	'users.listStats': {
		method: 'GET',
		path: '/api/users/-/stats',
		query: ['filter', 'state'],
		riskLevel: 'read',
		description: 'Counts the memos you can read for each person who wrote one.',
	},
	'user.getUsage': {
		method: 'GET',
		path: '/api/{user}/usage',
		riskLevel: 'read',
		description:
			'Gives how many memos and how much storage you use, with your limits.',
	},
	'views.list': {
		method: 'GET',
		path: '/api/{user}/views',
		riskLevel: 'read',
		description:
			'Lists your views, which are saved filters. memos.list takes the filter of a view.',
	},
	'views.create': {
		method: 'POST',
		path: '/api/{user}/views',
		body: 'json',
		riskLevel: 'write',
		description: 'Saves a filter as a view.',
	},
	'views.get': {
		method: 'GET',
		path: '/api/{view}',
		riskLevel: 'read',
		description: 'Gives one view.',
	},
	'views.update': {
		method: 'PATCH',
		path: '/api/{view}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes a view. Fields left out stay.',
	},
	'views.delete': {
		method: 'DELETE',
		path: '/api/{view}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a view. The memos stay.',
	},
	'views.reorder': {
		method: 'POST',
		path: '/api/{user}/views:reorder',
		body: 'json',
		riskLevel: 'write',
		description: 'Puts your views in a new order.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/api/{user}/webhooks',
		riskLevel: 'read',
		description:
			'Lists your webhooks. Only the server of each address is shown, because the rest can hold a secret.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/api/{user}/webhooks',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sends every new, changed and deleted memo of yours, and every comment on them, to an address with the whole text.',
	},
	'webhooks.update': {
		method: 'PATCH',
		path: '/api/{webhook}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the address or the name of a webhook. Its secret stays.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/api/{webhook}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a webhook. The address gets no more events.',
	},
	'users.getStats': {
		method: 'GET',
		path: '/api/{user}:getStats',
		query: ['filter'],
		riskLevel: 'read',
		description:
			'Counts the memos of a person that you can read, with their tags, pinned memos and dates.',
	},
	'users.getMany': {
		method: 'POST',
		path: '/api/users:batchGet',
		body: 'json',
		riskLevel: 'read',
		description: 'Gives several people by name. A name nobody has is left out.',
	},
	'attachments.download': {
		method: 'GET',
		path: '/file/{attachment}',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Gives a file. One that is kept as a link to another site gets no answer: attachments.get has its externalLink.',
	},
} as const satisfies Record<string, Route>;
