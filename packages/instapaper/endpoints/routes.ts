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
	'account.get': {
		method: 'GET',
		path: '/me',
		query: [],
		riskLevel: 'read',
		description: 'Read the signed-in account and whether it has Premium.',
	},
	'bookmarks.list': {
		method: 'GET',
		path: '/bookmarks',
		query: ['section', 'folder_id', 'tag', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'List saved articles in the home list, the archive, the liked list, a folder or a tag. total counts the whole section: raise offset until you have them all.',
	},
	'bookmarks.listChanges': {
		method: 'GET',
		path: '/bookmarks',
		query: ['since', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'List what was saved, changed or deleted anywhere in the account since a time. Raise offset by the bookmarks plus deleted_ids you got, until a page holds fewer than limit.',
	},
	'bookmarks.save': {
		method: 'POST',
		path: '/bookmarks',
		query: [],
		riskLevel: 'write',
		description:
			"Save an article by its address. One that is already saved is updated with what you send and moves to the top of the list. It refuses a public folder: bookmarks.publish does that. Automations the person set up, such as in IFTTT, can run on it. Save only what the person asked for: Instapaper's terms bar apps from adding articles on their own, such as from a feed.",
	},
	'bookmarks.savePrivate': {
		method: 'POST',
		path: '/bookmarks',
		query: [],
		riskLevel: 'write',
		description:
			"Save a text that has no public address, such as an email or a report, as HTML. It refuses a public folder: bookmarks.publish does that. Automations the person set up, such as in IFTTT, can run on it. Save only what the person asked for: Instapaper's terms bar apps from adding articles on their own, such as from a feed.",
	},
	'bookmarks.update': {
		method: 'POST',
		path: '/bookmarks/{bookmark_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the title, description or reading progress of a saved article. What you leave out stays as it is. An article in a public folder shows the change on the profile.',
	},
	'bookmarks.move': {
		method: 'POST',
		path: '/bookmarks/{bookmark_id}/move',
		query: [],
		riskLevel: 'write',
		description:
			'Move an article to the archive, back to the home list, or into a folder. It refuses a public folder: bookmarks.publish does that. Automations the person set up, such as in IFTTT, can run on it.',
	},
	'bookmarks.publish': {
		method: 'POST',
		path: '/bookmarks/{bookmark_id}/move',
		query: [],
		riskLevel: 'destructive',
		description:
			"Move an article into a public folder. Anyone can then see it on the person's public profile, a private text included. Automations the person set up, such as in IFTTT, can run on it.",
	},
	'bookmarks.like': {
		method: 'POST',
		path: '/bookmarks/{bookmark_id}/like',
		query: [],
		riskLevel: 'write',
		description:
			'Like an article. Instapaper does not say whether likes show on a public profile. Automations the person set up, such as in IFTTT, can run on it.',
	},
	'bookmarks.unlike': {
		method: 'DELETE',
		path: '/bookmarks/{bookmark_id}/like',
		query: [],
		riskLevel: 'write',
		description: 'Take the like off an article.',
	},
	'bookmarks.updateTags': {
		method: 'POST',
		path: '/bookmarks/{bookmark_id}/tags',
		query: [],
		riskLevel: 'write',
		description:
			'Add tags to an article or take them off. Tags you leave out stay. The reply lists all tags of the article. Automations the person set up, such as in IFTTT, can run on it.',
	},
	'bookmarks.delete': {
		method: 'DELETE',
		path: '/bookmarks/{bookmark_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a saved article for good. To only put it away, move it to the archive with bookmarks.move.',
		empty: true,
	},
	'bookmarks.getContent': {
		method: 'GET',
		path: '/bookmarks/{bookmark_id}/parse',
		query: ['use_cache', 'force'],
		riskLevel: 'read',
		description:
			'Read the text of a saved article as HTML, with its author and word count. For a sign-in to an app that someone else registered, it needs an Instaparser key on the connection and uses its credits. Instapaper licenses this text for the person who saved it, not for republishing.',
	},
	'bookmarks.parseHtml': {
		method: 'POST',
		path: '/bookmarks/{bookmark_id}/parse',
		query: [],
		riskLevel: 'write',
		description:
			'Turn HTML you have for a saved article into clean text. Instapaper does not say whether it keeps the result. For a sign-in to an app that someone else registered, it needs an Instaparser key on the connection and uses its credits.',
	},
	'folders.list': {
		method: 'GET',
		path: '/folders',
		query: [],
		riskLevel: 'read',
		description:
			"List the folders in the person's own order. Home, archive and liked are sections of bookmarks.list, not folders.",
	},
	'folders.create': {
		method: 'POST',
		path: '/folders',
		query: [],
		riskLevel: 'write',
		description: 'Create a folder. Its title must be new.',
	},
	'folders.reorder': {
		method: 'POST',
		path: '/folders/reorder',
		query: [],
		riskLevel: 'write',
		description:
			'Put folders in another order. Folders you leave out keep their position, and unknown ones are skipped.',
	},
	'folders.delete': {
		method: 'DELETE',
		path: '/folders/{folder_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a folder. Its articles move back to the home list.',
		empty: true,
	},
	'tags.list': {
		method: 'GET',
		path: '/tags',
		query: [],
		riskLevel: 'read',
		description: 'List the tags, with how many articles have each.',
	},
	'tags.create': {
		method: 'POST',
		path: '/tags',
		query: [],
		riskLevel: 'write',
		description: 'Create a tag. Its name must be new.',
	},
	'tags.rename': {
		method: 'POST',
		path: '/tags/{tag_id}',
		query: [],
		riskLevel: 'write',
		description: 'Rename a tag on every article that has it.',
	},
	'highlights.list': {
		method: 'GET',
		path: '/bookmarks/{bookmark_id}/highlights',
		query: [],
		riskLevel: 'read',
		description:
			'List the passages highlighted in an article, with their notes.',
	},
	'highlights.create': {
		method: 'POST',
		path: '/bookmarks/{bookmark_id}/highlights',
		query: [],
		riskLevel: 'write',
		description:
			'Highlight a passage in an article, with a note if you like. Accounts without Premium get five a month. Automations the person set up, such as in IFTTT, can run on it.',
	},
	'highlights.delete': {
		method: 'DELETE',
		path: '/highlights/{highlight_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a highlight and its note for good.',
		empty: true,
	},
} as const satisfies Record<string, Route>;
