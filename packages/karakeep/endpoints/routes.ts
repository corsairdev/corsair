import type { Route } from '../transport';

// https://docs.karakeep.app/api/karakeep-api
export const routes = {
	'bookmarks.list': {
		method: 'GET',
		path: '/bookmarks',
		query: [
			'archived',
			'favourited',
			'sortOrder',
			'limit',
			'cursor',
			'includeContent',
		],
		riskLevel: 'read',
		description:
			'Lists your bookmarks, the newest first unless sortOrder says otherwise. Gives 20 at a time unless limit says otherwise.',
	},
	'bookmarks.saveLink': {
		method: 'POST',
		path: '/bookmarks',
		body: 'json',
		riskLevel: 'write',
		description:
			'Saves a link. When it is saved already, that bookmark goes to the top and out of the archive, and the title, note and summary you give replace its own. The AI of the server tags it, and the AI provider can charge for that. It can show up on a public smart list. Your rules in Karakeep may act on it.',
	},
	'bookmarks.saveText': {
		method: 'POST',
		path: '/bookmarks',
		body: 'json',
		riskLevel: 'write',
		description:
			'Saves a text as a bookmark. The AI of the server tags it, and the AI provider can charge for that. It can show up on a public smart list. Your rules in Karakeep may act on it.',
	},
	'bookmarks.saveFile': {
		method: 'POST',
		path: '/bookmarks',
		body: 'json',
		riskLevel: 'write',
		description:
			'Saves an image or PDF from files.upload as a bookmark. The AI of the server tags it, and the AI provider can charge for that. It can show up on a public smart list. Your rules in Karakeep may act on it.',
	},
	'bookmarks.search': {
		method: 'GET',
		path: '/bookmarks/search',
		query: [
			'q',
			'searchMode',
			'sortOrder',
			'limit',
			'cursor',
			'includeContent',
		],
		riskLevel: 'read',
		description:
			'Finds bookmarks by words, tags, lists, dates and more. Gives 20 at a time unless limit says otherwise.',
	},
	'bookmarks.findByUrl': {
		method: 'GET',
		path: '/bookmarks/check-url',
		query: ['url'],
		riskLevel: 'read',
		description: 'Tells whether a link is saved already, and under which id.',
	},
	'bookmarks.get': {
		method: 'GET',
		path: '/bookmarks/{bookmarkId}',
		query: ['includeContent'],
		riskLevel: 'read',
		description: 'Gives one bookmark with its tags and files.',
	},
	'bookmarks.update': {
		method: 'PATCH',
		path: '/bookmarks/{bookmarkId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes a bookmark. Fields left out stay. It can show up on a public smart list. Your rules in Karakeep may act on it.',
	},
	'bookmarks.delete': {
		method: 'DELETE',
		path: '/bookmarks/{bookmarkId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a bookmark for good, with its highlights and files.',
	},
	'bookmarks.getContent': {
		method: 'GET',
		path: '/bookmarks/{bookmarkId}/content',
		query: ['format', 'maxChars', 'cursor'],
		riskLevel: 'read',
		description:
			'Gives the readable text of a bookmark, in parts when it is long.',
	},
	'bookmarks.summarize': {
		method: 'POST',
		path: '/bookmarks/{bookmarkId}/summarize',
		riskLevel: 'destructive',
		description:
			'Has the AI of the server write a new summary. It replaces the one there, and the AI provider can charge for it.',
	},
	'bookmarks.addTags': {
		method: 'POST',
		path: '/bookmarks/{bookmarkId}/tags',
		body: 'json',
		riskLevel: 'write',
		description:
			'Puts tags on a bookmark. attached gives the ids of the tags that are on it now; an id that does not exist is missing there. The bookmark can show up on a public smart list. Your rules in Karakeep may act on it.',
	},
	'bookmarks.removeTags': {
		method: 'DELETE',
		path: '/bookmarks/{bookmarkId}/tags',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Takes tags off a bookmark. The tags stay. detached gives the ids of the tags it found by these names and ids.',
	},
	'bookmarks.listLists': {
		method: 'GET',
		path: '/bookmarks/{bookmarkId}/lists',
		riskLevel: 'read',
		description:
			'Gives the lists a bookmark was put on. Smart lists are not among them.',
	},
	'bookmarks.listHighlights': {
		method: 'GET',
		path: '/bookmarks/{bookmarkId}/highlights',
		riskLevel: 'read',
		description: 'Gives the highlights in a bookmark.',
	},
	'bookmarks.attachFile': {
		method: 'POST',
		path: '/bookmarks/{bookmarkId}/assets',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a file from files.upload to a bookmark. A file of another bookmark moves here: that one still opens it, but no longer lists it.',
	},
	'bookmarks.replaceFile': {
		method: 'PUT',
		path: '/bookmarks/{bookmarkId}/assets/{oldAssetId}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Puts a file from files.upload in place of a file of a bookmark. The old file is deleted. Refused when the old file does not belong to the bookmark, and when both are the same file.',
	},
	'bookmarks.deleteFile': {
		method: 'DELETE',
		path: '/bookmarks/{bookmarkId}/assets/{assetId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a file of a bookmark. The file that makes up an image or PDF bookmark cannot be deleted this way.',
	},
	'lists.list': {
		method: 'GET',
		path: '/lists',
		riskLevel: 'read',
		description: 'Gives all your lists, and the ones others share with you.',
	},
	'lists.create': {
		method: 'POST',
		path: '/lists',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a list. With query it is a smart list, which finds its bookmarks by itself. A new list is private.',
	},
	'lists.get': {
		method: 'GET',
		path: '/lists/{listId}',
		riskLevel: 'read',
		description:
			'Gives one list. For a list of someone else, public is false in any case.',
	},
	'lists.update': {
		method: 'PATCH',
		path: '/lists/{listId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes the name, description, icon or place of a list. Fields left out stay. A new name is refused when the search of a public list names the old or the new one.',
	},
	'lists.setSearch': {
		method: 'PATCH',
		path: '/lists/{listId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes what a smart list finds. When the list is public, anyone can see what it finds now.',
	},
	'lists.setPublic': {
		method: 'PATCH',
		path: '/lists/{listId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a list public or private. Anyone can open a public list, with the bookmarks on it, without an account. An RSS address made for the list in Karakeep is open to anyone who has it, public or not, until it is switched off there.',
	},
	'lists.delete': {
		method: 'DELETE',
		path: '/lists/{listId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a list. The bookmarks stay, and lists below it move to the top level. People it is shared with lose it, and rules in Karakeep that name it are deleted or changed.',
	},
	'lists.listBookmarks': {
		method: 'GET',
		path: '/lists/{listId}/bookmarks',
		query: ['sortOrder', 'limit', 'cursor', 'includeContent'],
		riskLevel: 'read',
		description:
			'Lists the bookmarks on a list, the newest first unless sortOrder says otherwise. Gives 20 at a time unless limit says otherwise.',
	},
	'lists.addBookmark': {
		method: 'PUT',
		path: '/lists/{listId}/bookmarks/{bookmarkId}',
		empty: true,
		riskLevel: 'write',
		description:
			'Puts a bookmark on a list. People the list is shared with see it there, and so does anyone who has an RSS address of the list. Your rules in Karakeep may act on it. A public list is refused, and so is one that the search of a public list names, and so is a list of someone else, because Karakeep does not say whether that one is public.',
	},
	'lists.addBookmarkToPublicList': {
		method: 'PUT',
		path: '/lists/{listId}/bookmarks/{bookmarkId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Puts a bookmark on a list, also on a public one, where anyone can see it, or on one of someone else.',
	},
	'lists.removeBookmark': {
		method: 'DELETE',
		path: '/lists/{listId}/bookmarks/{bookmarkId}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Takes a bookmark off a list. The bookmark stays.',
	},
	'tags.list': {
		method: 'GET',
		path: '/tags',
		query: ['nameContains', 'sort', 'attachedBy', 'cursor', 'limit'],
		riskLevel: 'read',
		description: 'Lists the tags with how many bookmarks have them.',
	},
	'tags.create': {
		method: 'POST',
		path: '/tags',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a tag.',
	},
	'tags.get': {
		method: 'GET',
		path: '/tags/{tagId}',
		riskLevel: 'read',
		description: 'Gives one tag with how many bookmarks have it.',
	},
	'tags.rename': {
		method: 'PATCH',
		path: '/tags/{tagId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes the name of a tag, on every bookmark that has it. Refused when the search of a public list names the old or the new one, because other bookmarks could become public.',
	},
	'tags.delete': {
		method: 'DELETE',
		path: '/tags/{tagId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a tag. Every bookmark loses it. Refused when the search of a public list names it, because other bookmarks could become public.',
	},
	'tags.listBookmarks': {
		method: 'GET',
		path: '/tags/{tagId}/bookmarks',
		query: ['sortOrder', 'limit', 'cursor', 'includeContent'],
		riskLevel: 'read',
		description:
			'Lists the bookmarks with a tag, the newest first unless sortOrder says otherwise. Gives 20 at a time unless limit says otherwise.',
	},
	'highlights.list': {
		method: 'GET',
		path: '/highlights',
		query: ['limit', 'cursor'],
		riskLevel: 'read',
		description:
			'Lists all your highlights with their bookmarks, the newest first. Gives 20 at a time unless limit says otherwise.',
	},
	'highlights.create': {
		method: 'POST',
		path: '/highlights',
		body: 'json',
		riskLevel: 'write',
		description: 'Marks words in the text of a bookmark.',
	},
	'highlights.get': {
		method: 'GET',
		path: '/highlights/{highlightId}',
		riskLevel: 'read',
		description: 'Gives one highlight.',
	},
	'highlights.update': {
		method: 'PATCH',
		path: '/highlights/{highlightId}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes the color or note of a highlight.',
	},
	'highlights.delete': {
		method: 'DELETE',
		path: '/highlights/{highlightId}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a highlight.',
	},
	'user.checkKey': {
		method: 'GET',
		path: '/users/me',
		riskLevel: 'read',
		description:
			'Tells whether the server takes the key, also a key that is limited to some areas. The user comes along when the key may read it (users:read).',
	},
	'user.get': {
		method: 'GET',
		path: '/users/me',
		riskLevel: 'read',
		description:
			'Gives the user the key belongs to. A limited key needs users:read for it.',
	},
	'user.getStats': {
		method: 'GET',
		path: '/users/me/stats',
		riskLevel: 'read',
		description:
			'Counts your bookmarks, tags, lists and highlights, with the sites you save most.',
	},
	'files.upload': {
		method: 'POST',
		path: '/assets',
		body: 'multipart',
		files: ['file'],
		riskLevel: 'write',
		description:
			'Uploads a file and gives its id, for bookmarks.saveFile, bookmarks.attachFile or bookmarks.saveLink.',
	},
	'files.download': {
		method: 'GET',
		path: '/assets/{assetId}',
		reply: 'file',
		accept: '*/*',
		empty: true,
		riskLevel: 'read',
		description:
			'Gives a file of a bookmark, or a finished backup by its assetId, up to 100 MB. Get a larger one in the settings of Karakeep.',
	},
	'backups.list': {
		method: 'GET',
		path: '/backups',
		riskLevel: 'read',
		description: 'Lists the backups of your bookmarks.',
	},
	'backups.create': {
		method: 'POST',
		path: '/backups',
		riskLevel: 'write',
		description:
			'Starts a backup of all your bookmarks. backups.get tells when it is done.',
	},
	'backups.get': {
		method: 'GET',
		path: '/backups/{backupId}',
		riskLevel: 'read',
		description:
			'Gives the state of one backup. Once it succeeded, files.download with its assetId gives the file.',
	},
	'backups.delete': {
		method: 'DELETE',
		path: '/backups/{backupId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a backup with its file.',
	},
	'feeds.list': {
		method: 'GET',
		path: '/feeds',
		riskLevel: 'read',
		description:
			'Lists the RSS feeds that are read into your bookmarks. A login and what follows ? in an address are not shown.',
	},
	'feeds.create': {
		method: 'POST',
		path: '/feeds',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a feed. While it is enabled, its new items become bookmarks every hour. The AI of the server tags each new one, and the AI provider can charge for that. They can show up on a public smart list.',
	},
	'feeds.get': {
		method: 'GET',
		path: '/feeds/{feedId}',
		riskLevel: 'read',
		description: 'Gives one feed with when it was last loaded.',
	},
	'feeds.update': {
		method: 'PATCH',
		path: '/feeds/{feedId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes a feed, or switches it off. feeds.enable switches it on. Fields left out stay. A new address of a feed that is on brings new bookmarks, and the AI provider can charge for tagging them. A new name is refused when the search of a public list names the old or the new one.',
	},
	'feeds.enable': {
		method: 'PATCH',
		path: '/feeds/{feedId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches a feed on. From then on, its new items become bookmarks every hour. The AI of the server tags each new one, and the AI provider can charge for that. They can show up on a public smart list.',
	},
	'feeds.delete': {
		method: 'DELETE',
		path: '/feeds/{feedId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a feed. The bookmarks it made stay. Refused when the search of a public list names it, because other bookmarks could become public.',
	},
	'feeds.fetch': {
		method: 'POST',
		path: '/feeds/{feedId}/fetch',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Loads a feed now and saves its new items as bookmarks, also when it is not enabled. This goes on in the background. The AI of the server tags each new one, and the AI provider can charge for that. They can show up on a public smart list.',
	},
} as const satisfies Record<string, Route>;
