export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: readonly string[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Needs the two S3-like keys of an account. All other reads are open to everyone. */
	auth?: true;
	/** The access key goes into the query too. */
	accessKey?: true;
	/** How the vendor reads a list in the query. Repeated keys unless set. */
	lists?: 'csv' | 'brackets';
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** An empty record means that there is no such item. */
	emptyIsMissing?: true;
	/** A reply with the status error means that nothing was started. */
	saysError?: true;
};

export const routes = {
	'items.search': {
		method: 'GET',
		path: '/advancedsearch.php?output=json',
		query: ['q', 'fl', 'rows', 'page', 'sort'],
		riskLevel: 'read',
		description:
			'Search all items of the Internet Archive: books, films, music, software, images and collections. It searches titles and descriptions, not the text inside books. Results end at 10,000. Use items.scan for more.',
		lists: 'brackets',
	},
	'items.count': {
		method: 'GET',
		path: '/advancedsearch.php?output=json&rows=0',
		query: ['q'],
		riskLevel: 'read',
		description: 'Count the items that match a search, without reading them.',
	},
	'items.scan': {
		method: 'GET',
		path: '/services/search/v1/scrape',
		query: ['q', 'fields', 'sorts', 'count', 'cursor'],
		riskLevel: 'read',
		description:
			'Read a long list of matching items, 1,000 or more at a time and past result 10,000. Pass the cursor of a reply to get the next part, with the same query. The last part has no cursor. total counts what is left from that cursor on.',
		lists: 'csv',
	},
	'items.get': {
		method: 'GET',
		path: '/metadata/{identifier}?extended_err=1',
		query: [],
		riskLevel: 'read',
		description:
			'Read everything about one item: its description, files, reviews, size and pending changes. This can be long. uploader is the email address of the account that uploaded it, so repeat it only when asked. For the description alone use items.getMetadata, for files alone files.list.',
		emptyIsMissing: true,
	},
	'items.getMetadata': {
		method: 'GET',
		path: '/metadata/{identifier}/metadata',
		query: [],
		riskLevel: 'read',
		description:
			'Read the description of an item: title, creator, date, subjects, collections, language and licence. uploader is the email address of the account that uploaded it, so repeat it only when asked.',
	},
	'items.checkIdentifier': {
		method: 'GET',
		path: '/services/check_identifier.php?output=json',
		query: ['identifier'],
		riskLevel: 'read',
		description:
			'Check whether an identifier is free for a new item. code is available, not_available or invalid.',
	},
	'items.updateMetadata': {
		method: 'POST',
		path: '/metadata/{identifier}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the public description of your own item. Fields you name are replaced or deleted, all others stay. Everyone sees the change at once. Changing collection moves the item, and noindex hides it from search.',
		auth: true,
	},
	'files.list': {
		method: 'GET',
		path: '/metadata/{identifier}/files',
		query: ['start', 'count'],
		riskLevel: 'read',
		description:
			'List the files of an item with format, size and checksums. files.download takes the name. Without start and count it returns every file, which can be thousands.',
	},
	'files.updateMetadata': {
		method: 'POST',
		path: '/metadata/{identifier}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the public description of one file in your own item, such as its title or track. The file itself stays the same.',
		auth: true,
	},
	'items.derive': {
		method: 'POST',
		path: '/services/tasks.php',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make the other formats of your own item again, such as searchable text, thumbnails or smaller videos. It can run for a long time.',
		auth: true,
	},
	'items.hide': {
		method: 'POST',
		path: '/services/tasks.php',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take your own item offline. Nobody can open it, you included, and search and metadata no longer show it. items.unhide brings it back.',
		auth: true,
	},
	'items.unhide': {
		method: 'POST',
		path: '/services/tasks.php',
		query: [],
		riskLevel: 'destructive',
		description: 'Make a hidden item public again.',
		auth: true,
	},
	'items.rename': {
		method: 'POST',
		path: '/services/tasks.php',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give your own item another identifier. Its address changes, so old links stop working, and some features can break because file names keep the old one. The Archive advises to create a new item and delete the old one.',
		auth: true,
	},
	'items.delete': {
		method: 'POST',
		path: '/services/tasks.php',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete your own item with all its files. There is no way back. To take it offline and keep it, use items.hide.',
		auth: true,
	},
	'reviews.list': {
		method: 'GET',
		path: '/metadata/{identifier}/reviews',
		query: [],
		riskLevel: 'read',
		description:
			'List the public reviews of an item. 0 stars means that the reviewer gave none.',
	},
	'reviews.getMine': {
		method: 'GET',
		path: '/services/reviews.php',
		query: ['identifier'],
		riskLevel: 'read',
		description: 'Read your own review of an item.',
		auth: true,
	},
	'reviews.save': {
		method: 'POST',
		path: '/services/reviews.php',
		query: ['identifier'],
		riskLevel: 'destructive',
		description:
			'Publish your review of an item under your screen name. A review you wrote before is overwritten. User items and collections take no reviews.',
		auth: true,
	},
	'reviews.delete': {
		method: 'DELETE',
		path: '/services/reviews.php',
		query: ['identifier'],
		riskLevel: 'destructive',
		description: 'Delete your own review of an item.',
		auth: true,
	},
	'lists.listForItem': {
		method: 'GET',
		path: '/metadata/{identifier}/simplelists',
		query: [],
		riskLevel: 'read',
		description:
			'List the lists an item is on, such as favorites and library holdings. result is ordered by list name and then by the item that keeps the list.',
	},
	'lists.listItems': {
		method: 'GET',
		path: '/advancedsearch.php?output=json',
		query: ['q', 'fl', 'rows', 'page'],
		riskLevel: 'read',
		description:
			'List the items on a list, such as the holdings of a library. Results end at 10,000.',
		lists: 'brackets',
	},
	'lists.addItem': {
		method: 'POST',
		path: '/metadata/{identifier}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Put an item on a public list of a collection, or change its notes there. Notes that were there are replaced. The Archive gives write access to a list on request only.',
		auth: true,
	},
	'lists.removeItem': {
		method: 'POST',
		path: '/metadata/{identifier}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take an item off a public list of a collection. The item stays.',
		auth: true,
	},
	'views.getTotals': {
		method: 'GET',
		path: '/views/v1/short/{identifiers}',
		query: [],
		riskLevel: 'read',
		description:
			'Read how often items or collections were viewed: in all, in the last 30 days and in the last 7. A collection counts the views of all its items.',
		host: 'https://be-api.us.archive.org',
	},
	'views.getDaily': {
		method: 'GET',
		path: '/views/v1/long/{identifiers}',
		query: [],
		riskLevel: 'read',
		description:
			'Read views per day since 2017, split into people, robots and unknown. Each number in per_day belongs to the day at the same place in days. The reply is long: return only what you need.',
		host: 'https://be-api.us.archive.org',
	},
	'views.getItemRegions': {
		method: 'GET',
		path: '/views/v1/detail/item/{identifier}/{start}/{end}',
		query: [],
		riskLevel: 'read',
		description:
			'Read from which countries and regions the views of an item came in a period. The reply also has the pages that linked to it. An empty counts_geo is also the answer to a name that does not exist.',
		host: 'https://be-api.us.archive.org',
	},
	'views.getCollectionRegions': {
		method: 'GET',
		path: '/views/v1/detail/collection/{identifier}/{start}/{end}',
		query: [],
		riskLevel: 'read',
		description:
			'Read from which countries and regions the views of all items of a collection came in a period. A long period of a large collection gives a very long reply. An empty counts_geo is also the answer to a name that does not exist.',
		host: 'https://be-api.us.archive.org',
	},
	'views.getContributorRegions': {
		method: 'GET',
		path: '/views/v1/detail/contributor/{contributor}/{start}/{end}',
		query: [],
		riskLevel: 'read',
		description:
			'Read from which countries and regions the views of all items of a contributor, such as a library came in a period. A long period of a large collection gives a very long reply. An empty counts_geo is also the answer to a name that does not exist.',
		host: 'https://be-api.us.archive.org',
	},
	'wayback.findClosest': {
		method: 'GET',
		path: '/wayback/available',
		query: ['url', 'timestamp'],
		riskLevel: 'read',
		description:
			'Find the capture of a web page that is nearest to a time. Give a full time and check the timestamp that comes back: 2015 alone can return a capture of 2016. An empty archived_snapshots means that none was found.',
	},
	'wayback.listCaptures': {
		method: 'GET',
		path: '/cdx/search/cdx?output=json&showResumeKey=true',
		query: [
			'url',
			'matchType',
			'from',
			'to',
			'filter',
			'collapse',
			'limit',
			'resumeKey',
		],
		riskLevel: 'read',
		description:
			'List the captures of a page or a whole site in the Wayback Machine, oldest first, with time, status and checksum. A person can open one at https://web.archive.org/web/timestamp/original. The Archive does not let programs read the page itself. Two captures with the same digest have the same content.',
		host: 'https://web.archive.org',
	},
	'pages.save': {
		method: 'POST',
		path: '/save',
		query: [],
		riskLevel: 'destructive',
		description:
			'Save a web page to the Wayback Machine as it is now. The copy is public and this plugin cannot remove it, so never save an address that holds a private link or a token. When a job starts, the reply has its job_id: read the outcome with pages.getSave within an hour. A page saved less than an hour ago is not saved again: the reply then has no job_id, and a note that says so. Limits: 7 a minute, and 5 a day for one address.',
		host: 'https://web.archive.org',
		saysError: true,
		auth: true,
	},
	'pages.getSave': {
		method: 'GET',
		path: '/save/status/{job_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read whether a page was saved. It is saved when status is success: the copy is at https://web.archive.org/web/timestamp/original_url. pending means ask again in some seconds. error means nothing was saved, and status_ext says why.',
		host: 'https://web.archive.org',
		auth: true,
	},
	'pages.listSaves': {
		method: 'POST',
		path: '/save/status',
		query: [],
		riskLevel: 'read',
		description: 'Read the outcome of several saves at once.',
		host: 'https://web.archive.org',
		auth: true,
	},
	'pages.listOutlinkSaves': {
		method: 'POST',
		path: '/save/status',
		query: [],
		riskLevel: 'read',
		description:
			'Read the outcome for the linked pages of a save that had capture_outlinks.',
		host: 'https://web.archive.org',
		auth: true,
	},
	'pages.getLimits': {
		method: 'GET',
		path: '/save/status/user',
		query: [],
		riskLevel: 'read',
		description:
			'Read how many saves your account can start now and how many are running. The answer can be some seconds old.',
		host: 'https://web.archive.org',
		auth: true,
	},
	'pages.getServiceStatus': {
		method: 'GET',
		path: '/save/status/system',
		query: [],
		riskLevel: 'read',
		description:
			'Read whether Save Page Now is working or overloaded. status is ok when all is well.',
		host: 'https://web.archive.org',
		auth: true,
	},
	'account.get': {
		method: 'GET',
		path: '/?check_auth=1',
		query: [],
		riskLevel: 'read',
		description: 'Read the account the keys belong to.',
		host: 'https://s3.us.archive.org',
		auth: true,
	},
	'account.checkUploads': {
		method: 'GET',
		path: '/?check_limit=1',
		query: ['bucket'],
		riskLevel: 'read',
		description:
			'Check whether the Archive takes uploads and deletions now. over_limit 1 means they would be turned away as busy. detail may change its shape.',
		host: 'https://s3.us.archive.org',
		accessKey: true,
		auth: true,
	},
	'tasks.list': {
		method: 'GET',
		path: '/services/tasks.php',
		query: [
			'summary',
			'catalog',
			'history',
			'identifier',
			'task_id',
			'submitter',
			'cmd',
			'status',
			'submitted_after',
			'submitted_before',
			'limit',
			'cursor',
		],
		riskLevel: 'read',
		description:
			'List the running, waiting and finished work on items, such as uploads and edits. summary counts what is open, catalog lists it, and history lists what is finished. Pass the cursor of a reply to get the next part, with the same other fields.',
		rename: {
			submitted_after: 'submittime>=',
			submitted_before: 'submittime<',
		},
		auth: true,
	},
	'tasks.getLog': {
		method: 'GET',
		path: '/services/tasks.php',
		query: ['task_log'],
		riskLevel: 'read',
		description:
			'Read the log of a task on your own item, as text. A task that has not started has none.',
		accept: 'text/plain',
		auth: true,
	},
	'tasks.rerun': {
		method: 'PUT',
		path: '/services/tasks.php',
		query: [],
		riskLevel: 'destructive',
		description:
			'Run a failed task on your own item again. Only for a task with status error.',
		auth: true,
	},
	'tasks.getLimits': {
		method: 'GET',
		path: '/services/tasks.php?rate_limits=1',
		query: ['cmd'],
		riskLevel: 'read',
		description:
			'Read how many tasks of one kind your account may have open, and how many it has.',
		auth: true,
	},
} as const satisfies Record<string, Route>;
