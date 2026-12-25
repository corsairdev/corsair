import type { Route } from '../transport';

// https://docs.js.wiki/dev/api
export const routes = {
	'approvals.list': {
		method: 'GET',
		path: '/sites/{siteId}/approvals/submissions',
		riskLevel: 'read',
		description:
			'Lists the edit suggestions that wait for your review, the oldest first.',
	},
	'approvals.get': {
		method: 'GET',
		path: '/sites/{siteId}/approvals/submissions/{submissionId}',
		riskLevel: 'read',
		description:
			'Gives an edit suggestion with its text and the present text of the page.',
	},
	'approvals.approve': {
		method: 'POST',
		path: '/sites/{siteId}/approvals/submissions/{submissionId}/approve',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Writes an edit suggestion to the page. When isStale is true, this undoes what others changed since it was sent.',
	},
	'approvals.reject': {
		method: 'POST',
		path: '/sites/{siteId}/approvals/submissions/{submissionId}/reject',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Declines an edit suggestion and deletes it.',
	},
	'approvals.listForPage': {
		method: 'GET',
		path: '/sites/{siteId}/pages/{pageId}/submissions',
		riskLevel: 'read',
		description: 'Lists the edit suggestions for one page.',
	},
	'pages.getMySuggestion': {
		method: 'GET',
		path: '/sites/{siteId}/pages/{pageId}/suggestions/self',
		query: ['withContent'],
		riskLevel: 'read',
		description:
			'Tells whether you may suggest edits to a page, and gives the suggestion you have there.',
	},
	'pages.suggestEdit': {
		method: 'PUT',
		path: '/sites/{siteId}/pages/{pageId}/suggestions/self',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sends an edit of a page to its reviewers. It replaces the suggestion you have there.',
	},
	'files.get': {
		method: 'GET',
		path: '/sites/{siteId}/assets/{assetId}',
		riskLevel: 'read',
		description: 'Gives the name, type, size and place of a file.',
	},
	'files.update': {
		method: 'PATCH',
		path: '/sites/{siteId}/assets/{assetId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Renames a file or moves it to another folder. Its address changes, so pages that show it lose it.',
	},
	'files.delete': {
		method: 'DELETE',
		path: '/sites/{siteId}/assets/{assetId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a file. Pages that show it lose it.',
	},
	'files.download': {
		method: 'GET',
		path: '/sites/{siteId}/assets/{assetId}/content',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Gives a file itself.',
	},
	'files.editImage': {
		method: 'POST',
		path: '/sites/{siteId}/assets/{assetId}/edit',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Crops, turns, resizes or covers parts of a PNG, JPEG, WebP or GIF. With replace, the old picture is gone for good. An animation becomes its first picture.',
	},
	'files.upload': {
		method: 'POST',
		path: '/sites/{siteId}/assets',
		query: ['fileName', 'folderId', 'folderPath', 'locale'],
		body: 'raw',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Uploads a file. A file of the same name in that folder is replaced for good, unless the site is set to keep both or to refuse.',
	},
	'blogs.listPosts': {
		method: 'GET',
		path: '/sites/{siteId}/blogs/posts',
		query: ['path', 'locale', 'tag', 'year', 'month', 'page'],
		riskLevel: 'read',
		description: 'Lists the posts of a blog, with its tags and months.',
	},
	'comments.list': {
		method: 'GET',
		path: '/sites/{siteId}/pages/{pageId}/comments',
		riskLevel: 'read',
		description: 'Gives the comments on a page, the oldest first.',
	},
	'comments.create': {
		method: 'POST',
		path: '/sites/{siteId}/pages/{pageId}/comments',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Posts a comment on a page, or an answer to one. The people it concerns are told.',
	},
	'users.listComments': {
		method: 'GET',
		path: '/sites/{siteId}/users/{userId}/comments',
		query: ['offset', 'limit'],
		riskLevel: 'read',
		description: 'Lists the comments a user wrote, the newest first.',
	},
	'comments.update': {
		method: 'PUT',
		path: '/sites/{siteId}/comments/{commentId}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Changes the text of a comment.',
	},
	'comments.delete': {
		method: 'DELETE',
		path: '/sites/{siteId}/comments/{commentId}',
		query: ['withReplies'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a comment. When it has replies, they stay under an empty placeholder.',
	},
	'annotations.update': {
		method: 'PUT',
		path: '/sites/{siteId}/annotations/{annotationId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the note of an annotation, which is a comment on one passage of a page.',
	},
	'annotations.delete': {
		method: 'DELETE',
		path: '/sites/{siteId}/annotations/{annotationId}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an annotation. A comment that was only this annotation goes with it.',
	},
	'annotations.setResolved': {
		method: 'PUT',
		path: '/sites/{siteId}/annotations/{annotationId}/resolved',
		body: 'json',
		riskLevel: 'write',
		description: 'Marks an annotation as done, or opens it again.',
	},
	'comments.findUsers': {
		method: 'GET',
		path: '/sites/{siteId}/comments/mentions',
		query: ['q'],
		riskLevel: 'read',
		description: 'Finds people who can be mentioned in a comment.',
	},
	'feedback.listIdeas': {
		method: 'GET',
		path: '/sites/{siteId}/feedback/ideas',
		query: ['path', 'locale', 'q', 'sort', 'status', 'category', 'page'],
		comma: ['status'],
		riskLevel: 'read',
		description: 'Lists the ideas on a feedback board, with their votes.',
	},
	'feedback.setStatus': {
		method: 'PUT',
		path: '/sites/{siteId}/feedback/ideas/{pageId}/status',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Moves an idea to another state. Its author and the people who voted for it are told.',
	},
	'glossary.list': {
		method: 'GET',
		path: '/sites/{siteId}/glossary',
		query: ['locale'],
		riskLevel: 'read',
		description: 'Lists the terms of the glossary in one language.',
	},
	'glossary.create': {
		method: 'POST',
		path: '/sites/{siteId}/glossary',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a term to the glossary. Readers see it at once, also linked in the text of pages unless autoLink is false.',
	},
	'glossary.listCategories': {
		method: 'GET',
		path: '/sites/{siteId}/glossary/categories',
		query: ['locale'],
		riskLevel: 'read',
		description: 'Lists the categories of the glossary in one language.',
	},
	'glossary.findByName': {
		method: 'GET',
		path: '/sites/{siteId}/glossary/lookup',
		query: ['locale', 'name'],
		riskLevel: 'read',
		description: 'Gives the id of the term with a name or alias.',
	},
	'glossary.get': {
		method: 'GET',
		path: '/sites/{siteId}/glossary/{termId}',
		riskLevel: 'read',
		description: 'Gives a term with its definition.',
	},
	'glossary.update': {
		method: 'PUT',
		path: '/sites/{siteId}/glossary/{termId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replaces a term. Fields left out are emptied, so give every value to keep. glossary.get names three of them differently: documentation.path is documentationPath here, documentation.label is documentationLabel, and relatedTerms takes only the ids.',
	},
	'glossary.delete': {
		method: 'DELETE',
		path: '/sites/{siteId}/glossary/{termId}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a term.',
	},
	'navigation.getMenu': {
		method: 'GET',
		path: '/sites/{siteId}/navigation/{navId}',
		query: ['full'],
		riskLevel: 'read',
		description:
			'Gives the items of a menu. navigationId of a page says which one it shows.',
	},
	'notifications.list': {
		method: 'GET',
		path: '/sites/{siteId}/notifications',
		query: ['cursor', 'unread', 'limit'],
		riskLevel: 'read',
		description: 'Lists your notifications, the newest first.',
	},
	'notifications.countUnread': {
		method: 'GET',
		path: '/sites/{siteId}/notifications/summary',
		riskLevel: 'read',
		description: 'Counts your unread notifications, up to 100.',
	},
	'notifications.markRead': {
		method: 'PUT',
		path: '/sites/{siteId}/notifications/read',
		body: 'json',
		riskLevel: 'write',
		description:
			'Marks the notifications that fit every filter you give as read.',
	},
	'notifications.markAllRead': {
		method: 'PUT',
		path: '/sites/{siteId}/notifications/read',
		body: 'json',
		riskLevel: 'write',
		description: 'Marks all your notifications of a site as read.',
	},
	'notifications.dismiss': {
		method: 'DELETE',
		path: '/sites/{siteId}/notifications/{notificationId}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes one notification from your list.',
	},
	'pages.create': {
		method: 'POST',
		path: '/sites/{siteId}/pages',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Makes a page as a draft. The text stays hidden, but a site can show the title and address in its menu at once. navigation.addPagesToParentMenu in sites.getCurrent says whether it does. A copy also goes to the site's storage, such as Git. pages.publish shows the page to readers.",
	},
	'pages.search': {
		method: 'GET',
		path: '/sites/{siteId}/pages/search',
		query: [
			'query',
			'path',
			'locales',
			'tags',
			'tagsMatch',
			'editor',
			'publishState',
			'creatorId',
			'authorId',
			'orderBy',
			'orderByDirection',
			'offset',
			'limit',
		],
		comma: ['locales', 'tags'],
		riskLevel: 'read',
		description:
			'Finds pages by words, path, tags and more. Pages that are kept out of the search never come, so finding nothing does not prove there is none: folders.listContents lists them. Gives 25 at a time unless limit says otherwise.',
	},
	'pages.listTemplates': {
		method: 'GET',
		path: '/sites/{siteId}/pages/templates',
		query: ['locale'],
		riskLevel: 'read',
		description: 'Lists the pages that are templates.',
	},
	'pages.readByPath': {
		method: 'GET',
		path: '/sites/{siteId}/pages/include',
		query: ['path', 'locale'],
		riskLevel: 'read',
		description:
			'Gives the title and HTML of the page at a path. For its id, take the result of pages.search with this exact path and locale, because its path filter also gives the pages that begin with it. A page kept out of the search is in folders.listContents.',
	},
	'pages.listTranslations': {
		method: 'GET',
		path: '/sites/{siteId}/pages/locale-relations',
		query: ['path', 'locale'],
		riskLevel: 'read',
		description: 'Lists the versions of a page in other languages.',
	},
	'pages.get': {
		method: 'GET',
		path: '/sites/{siteId}/pages/{pageId}',
		query: ['withContent'],
		riskLevel: 'read',
		description:
			'Gives one page with its settings and its HTML, and with withContent its text.',
	},
	'pages.update': {
		method: 'PATCH',
		path: '/sites/{siteId}/pages/{pageId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a page. When it is published, readers see the change and people who watch it are told. A new title can show in the menu of the site at once, for a draft as well. Fields left out stay.',
	},
	'pages.updateDraft': {
		method: 'PATCH',
		path: '/sites/{siteId}/pages/{pageId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes the text and settings of a page that is a draft. A page in another state is refused, and warning tells when someone published it at the same moment. Its title can show in a menu, so only pages.update changes that. Fields left out stay.',
	},
	'pages.publish': {
		method: 'PATCH',
		path: '/sites/{siteId}/pages/{pageId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Shows a page to its readers, now or between the dates you give. A live page is hidden until the start date. People who watch it are told.',
	},
	'pages.unpublish': {
		method: 'PATCH',
		path: '/sites/{siteId}/pages/{pageId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Turns a page into a draft again, so its readers cannot open it any more.',
	},
	'pages.delete': {
		method: 'DELETE',
		path: '/sites/{siteId}/pages/{pageId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a page. pages.restore brings back its text and history. Comments, ratings, watchers and open suggestions are gone for good. People who watch it are told, by email as well.',
	},
	'pages.move': {
		method: 'PUT',
		path: '/sites/{siteId}/pages/{pageId}/path',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Moves a page to another path. Its old address stops working. People who watch it are told, by email as well.',
	},
	'pages.render': {
		method: 'POST',
		path: '/sites/{siteId}/pages/{pageId}/render',
		riskLevel: 'write',
		description: 'Has Wiki.js make the HTML of a page again from its text.',
	},
	'pages.lock': {
		method: 'PUT',
		path: '/sites/{siteId}/pages/{pageId}/edit-lock',
		body: 'json',
		riskLevel: 'write',
		description:
			'Locks a page so nobody can change, move or delete it until pages.unlock.',
	},
	'pages.unlock': {
		method: 'PUT',
		path: '/sites/{siteId}/pages/{pageId}/edit-lock',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Unlocks a page. This takes away a protection that someone may have set on purpose.',
	},
	'pages.listDeleted': {
		method: 'GET',
		path: '/sites/{siteId}/pages/deleted',
		query: ['locale'],
		riskLevel: 'read',
		description:
			'Lists the deleted pages of one language that can be restored.',
	},
	'pages.restore': {
		method: 'POST',
		path: '/sites/{siteId}/pages/{pageId}/restore',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Brings back a deleted page in the state it had, so one that was published is open to readers again. Wiki.js makes its HTML anew, without embeds and styles; when rendering says failed, readers get an empty page until pages.update gives content and html together.',
	},
	'pages.listVersions': {
		method: 'GET',
		path: '/sites/{siteId}/pages/{pageId}/history',
		riskLevel: 'read',
		description: 'Lists the versions of a page, the newest first.',
	},
	'pages.getVersion': {
		method: 'GET',
		path: '/sites/{siteId}/pages/{pageId}/history/{versionId}',
		riskLevel: 'read',
		description: 'Gives one version of a page with its text.',
	},
	'pages.findByAlias': {
		method: 'GET',
		path: '/sites/{siteId}/pages/alias/{alias}',
		riskLevel: 'read',
		description: 'Finds the page with a short name.',
	},
	'pages.getPath': {
		method: 'GET',
		path: '/sites/{siteId}/pages/id/{pageId}',
		riskLevel: 'read',
		description: 'Gives the path of a page.',
	},
	'pages.listBacklinks': {
		method: 'GET',
		path: '/sites/{siteId}/pages/{pageId}/backlinks',
		riskLevel: 'read',
		description: 'Lists the pages that link to a page.',
	},
	'pages.listLinks': {
		method: 'GET',
		path: '/sites/{siteId}/pages/{pageId}/links',
		riskLevel: 'read',
		description:
			'Lists the links on a page to other pages, and whether those exist.',
	},
	'pages.listBrokenLinks': {
		method: 'GET',
		path: '/sites/{siteId}/pages/brokenLinks',
		riskLevel: 'read',
		description:
			'Lists links to pages that do not exist, on the pages you may edit.',
	},
	'pages.markReviewed': {
		method: 'PUT',
		path: '/sites/{siteId}/pages/{pageId}/reviewed',
		riskLevel: 'write',
		description:
			'Says that a page was checked and is right. This also takes down the notice that asked for it.',
	},
	'pages.rate': {
		method: 'PUT',
		path: '/sites/{siteId}/pages/{pageId}/rating',
		body: 'json',
		riskLevel: 'write',
		description:
			'Rates a page, or votes for an idea. It replaces your last rating.',
	},
	'pages.removeRating': {
		method: 'DELETE',
		path: '/sites/{siteId}/pages/{pageId}/rating',
		riskLevel: 'write',
		description: 'Takes back your rating of a page.',
	},
	'sites.getCurrent': {
		method: 'GET',
		path: '/sites/current',
		riskLevel: 'read',
		description:
			'Gives the site at this address with its id, languages and features.',
	},
	'tags.list': {
		method: 'GET',
		path: '/sites/{siteId}/tags',
		query: ['limit'],
		riskLevel: 'read',
		description:
			'Lists the tags in use, the most used first. Gives 1000 at a time unless limit says otherwise.',
	},
	'folders.listContents': {
		method: 'GET',
		path: '/sites/{siteId}/tree',
		query: [
			'parentId',
			'parentPath',
			'locale',
			'types',
			'tags',
			'limit',
			'offset',
			'orderBy',
			'orderByDirection',
			'depth',
		],
		comma: ['types', 'tags'],
		riskLevel: 'read',
		description:
			'Lists the folders, pages and files in a folder. Gives 1000 at a time unless limit says otherwise.',
	},
	'pages.list': {
		method: 'GET',
		path: '/sites/{siteId}/tree/pages',
		query: [
			'path',
			'locale',
			'tags',
			'limit',
			'orderBy',
			'orderByDirection',
			'depth',
		],
		comma: ['tags'],
		riskLevel: 'read',
		description:
			'Lists the pages in a folder that readers can open. Gives 10 unless limit says otherwise, up to 1000.',
	},
	'folders.get': {
		method: 'GET',
		path: '/sites/{siteId}/tree/folders/{folderId}',
		riskLevel: 'read',
		description: 'Gives one folder.',
	},
	'folders.rename': {
		method: 'PATCH',
		path: '/sites/{siteId}/tree/folders/{folderId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Renames a folder. A new pathName changes the address of everything in it, and links to those pages break. The present one only changes the title, which the menu of the site can show.',
	},
	'folders.delete': {
		method: 'DELETE',
		path: '/sites/{siteId}/tree/folders/{folderId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a folder with everything in it. pages.restore brings back the text and history of its pages, one by one. Files, comments, ratings and watchers are gone for good. People who watch the pages are told, by email as well.',
	},
	'folders.create': {
		method: 'POST',
		path: '/sites/{siteId}/tree/folders',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a folder. A site can show its title and address in its menu at once. navigation.createFolderMenus in sites.getCurrent says whether it does.',
	},
	'folders.move': {
		method: 'PUT',
		path: '/sites/{siteId}/tree/folders/{folderId}/path',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Moves a folder with everything in it. All their addresses change, and links to those pages break.',
	},
	'folders.duplicate': {
		method: 'POST',
		path: '/sites/{siteId}/tree/folders/{folderId}/duplicate',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Copies a folder with everything in it. Copies of published pages are published as well.',
	},
	'profile.get': {
		method: 'GET',
		path: '/users/profile',
		riskLevel: 'read',
		description: 'Gives your own profile.',
	},
	'profile.listGroups': {
		method: 'GET',
		path: '/users/profile/groups',
		riskLevel: 'read',
		description: 'Lists the groups you are in.',
	},
	'users.getProfile': {
		method: 'GET',
		path: '/users/{userId}/profile',
		riskLevel: 'read',
		description: 'Gives the public profile of a user.',
	},
	'pages.watch': {
		method: 'PUT',
		path: '/sites/{siteId}/pages/{pageId}/watch',
		riskLevel: 'write',
		description: 'Tells you about changes to a page from now on.',
	},
	'pages.unwatch': {
		method: 'DELETE',
		path: '/sites/{siteId}/pages/{pageId}/watch',
		riskLevel: 'write',
		description: 'Stops telling you about changes to a page.',
	},
	'pages.listWatched': {
		method: 'GET',
		path: '/sites/{siteId}/watching',
		riskLevel: 'read',
		description: 'Lists the pages you watch.',
	},
} as const satisfies Record<string, Route>;
