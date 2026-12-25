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
	/** Text that goes before a value. */
	prefix?: Readonly<Record<string, string>>;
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
		path: '/user-info',
		query: [],
		riskLevel: 'read',
		description: 'Read the signed-in Inoreader user.',
	},
	'feeds.list': {
		method: 'GET',
		path: '/subscription/list',
		query: ['team_assets'],
		riskLevel: 'read',
		description:
			'List the feeds you follow with their folders. team_assets also lists team channels.',
	},
	'feeds.follow': {
		method: 'POST',
		path: '/subscription/quickadd',
		query: ['feed'],
		riskLevel: 'write',
		description:
			'Follow a feed by its address. numResults is 1 when you follow it, also when you already did, and 0 when Inoreader could not add it.',
		rename: { feed: 'quickadd' },
	},
	'feeds.followInFolder': {
		method: 'POST',
		path: '/subscription/edit?ac=subscribe',
		query: ['feed', 'title', 'add_folder'],
		riskLevel: 'write',
		description:
			'Follow a feed and give it a title or a folder in the same step.',
		rename: { feed: 's', title: 't', add_folder: 'a' },
		empty: true,
	},
	'feeds.update': {
		method: 'POST',
		path: '/subscription/edit?ac=edit',
		query: ['feed', 'title', 'add_folder', 'remove_folder'],
		riskLevel: 'write',
		description:
			'Rename a feed, put it in a folder or take it out of one. It stays in its other folders.',
		rename: { feed: 's', title: 't', add_folder: 'a', remove_folder: 'r' },
		empty: true,
	},
	'feeds.unfollow': {
		method: 'POST',
		path: '/subscription/edit?ac=unsubscribe',
		query: ['feed'],
		riskLevel: 'destructive',
		description:
			'Stop following a feed. It leaves your folders, and its articles leave your list.',
		rename: { feed: 's' },
		empty: true,
	},
	'articles.list': {
		method: 'GET',
		path: '/stream/contents/{stream}',
		query: [
			'count',
			'order',
			'since',
			'exclude',
			'include',
			'continuation',
			'includeAllDirectStreamIds',
			'annotations',
			'summaries',
		],
		riskLevel: 'read',
		description:
			'Read the articles of a feed, a folder, a tag or everything you follow, with their text as HTML. Pass continuation back for the next page, until it is missing. Counts against the daily limit of your Inoreader app, 100 reads by default.',
		rename: {
			count: 'n',
			order: 'r',
			since: 'ot',
			exclude: 'xt',
			include: 'it',
			continuation: 'c',
		},
	},
	'articles.listIds': {
		method: 'GET',
		path: '/stream/items/ids?output=json',
		query: [
			'stream',
			'count',
			'order',
			'since',
			'exclude',
			'include',
			'continuation',
			'includeAllDirectStreamIds',
		],
		riskLevel: 'read',
		description:
			'List only the IDs of articles, up to 1,000 at a time. Use it to compare or count, since it is much lighter than articles.list.',
		rename: {
			count: 'n',
			order: 'r',
			since: 'ot',
			exclude: 'xt',
			include: 'it',
			continuation: 'c',
			stream: 's',
		},
	},
	'unreadCounts.list': {
		method: 'GET',
		path: '/unread-count',
		query: [],
		riskLevel: 'read',
		description:
			'Count the unread articles of each feed, folder and tag. The reading-list stream is the total. A count equal to max means that many or more.',
	},
	'articles.updateTags': {
		method: 'POST',
		path: '/edit-tag',
		query: ['add', 'remove', 'articles'],
		riskLevel: 'write',
		description:
			'Add a tag to articles or take one off. The read, starred and like tags mark articles as read, star them or like them. Rules and automations that watch a tag, such as in IFTTT, can run, and a team tag is shared with the team.',
		rename: { articles: 'i', add: 'a', remove: 'r' },
		empty: true,
	},
	'articles.broadcast': {
		method: 'POST',
		path: '/edit-tag?a=user%2F-%2Fstate%2Fcom.google%2Fbroadcast',
		query: ['article'],
		riskLevel: 'destructive',
		description:
			'Broadcast an article from your Inoreader account, so that others can see it. articles.updateTags can remove the broadcast tag again.',
		rename: { article: 'i' },
		empty: true,
	},
	'articles.markAllRead': {
		method: 'POST',
		path: '/mark-all-as-read',
		query: ['before', 'stream'],
		riskLevel: 'destructive',
		description:
			'Mark every article of a feed, folder or tag as read, up to the time the list was last loaded. The API has no way back.',
		rename: { before: 'ts', stream: 's' },
		empty: true,
	},
	'tags.list': {
		method: 'GET',
		path: '/tag/list?types=1',
		query: ['counts', 'team_assets'],
		riskLevel: 'read',
		description:
			'List the folders, tags and active searches. counts adds how many unread articles each has.',
	},
	'tags.rename': {
		method: 'POST',
		path: '/rename-tag',
		query: ['tag', 'name'],
		riskLevel: 'write',
		description:
			'Rename a folder or tag. Choose a name you do not use yet: Inoreader does not say what happens to the other one.',
		rename: { tag: 's', name: 'dest' },
		prefix: { name: 'user/-/label/' },
		empty: true,
	},
	'tags.delete': {
		method: 'POST',
		path: '/disable-tag',
		query: ['tag'],
		riskLevel: 'destructive',
		description:
			'Delete a folder, a tag or an active search, shared ones of a team included. Inoreader does not say what happens to the feeds inside a folder.',
		rename: { tag: 's' },
		empty: true,
	},
	'feedOrder.list': {
		method: 'GET',
		path: '/preference/stream/list',
		query: [],
		riskLevel: 'read',
		description:
			'Read the order of feeds and folders. The value of subscription-ordering is a row of 8-character sort IDs, which feeds.list and tags.list explain. user/-/state/com.google/root is the top level.',
	},
	'feedOrder.set': {
		method: 'POST',
		path: '/preference/stream/set?k=subscription-ordering',
		query: ['folder', 'order'],
		riskLevel: 'write',
		description:
			'Save the order of the feeds and folders in a folder, or at the top level. The list replaces the saved order, so read it first with feedOrder.list and send every sort ID.',
		rename: { folder: 's', order: 'v' },
		empty: true,
	},
} as const satisfies Record<string, Route>;
