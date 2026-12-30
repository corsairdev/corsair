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
	/** Query lists the vendor reads as one text with commas. */
	csv?: readonly string[];
	/** The body goes out as a form instead of JSON. */
	form?: true;
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Milliseconds to wait for the answer. One minute unless set. */
	timeout?: number;
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** Credentials in the reply, left out by path. * stands for every item or key. */
	hide?: readonly string[];
	/** Webhook addresses in the reply. People put keys in them, so only the host shows. */
	maskUrls?: readonly string[];
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** A finished change answers with at least one of these fields, by path. */
	tells?: readonly string[];
	/** What a finished change answers: a field by its path, and its value, or several with | between them. One is enough. */
	says?: Readonly<Record<string, string>>;
	/** The list a finished delete answers with, empty or not. */
	emptied?: string;
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** Fields of the body that hold a file. The body goes out as a multipart form. */
	files?: readonly string[];
	/** The body goes out as application/x-www-form-urlencoded. Lists are joined by commas. */
	urlencoded?: true;
	/** Takes bbox, an area with four sides, which goes out as west,south,east,north. */
	box?: true;
	/** The body is XML: a new changeset, one element, or a list of changes. */
	xml?: 'changeset' | 'element' | 'changes';
	/** The reply is one number, or the result of an upload. It comes back under this name. */
	gives?: string;
	/** The reply is a file. */
	binary?: true;
	/** The name of that file when the vendor gives none. */
	filename?: string;
};

export const routes = {
	'map.getArea': {
		method: 'GET',
		path: '/api/0.6/map.json',
		query: [],
		riskLevel: 'read',
		description:
			'Read everything in a small area: points, lines, areas and what they are. At most 50,000 points. Take a smaller area when it is refused. Wherever you show the data, credit © OpenStreetMap contributors. Data you change or build on it may only be passed on under the same license (ODbL).',
		box: true,
	},
	'elements.get': {
		method: 'GET',
		path: '/api/0.6/{type}/{id}.json',
		query: [],
		riskLevel: 'read',
		description:
			'Read one element of the map with its tags, version and last editor.',
	},
	'elements.getFull': {
		method: 'GET',
		path: '/api/0.6/{type}/{id}/full.json',
		query: [],
		riskLevel: 'read',
		description:
			'Read a way or relation together with the elements in it, so that you have its shape.',
	},
	'elements.getNodes': {
		method: 'GET',
		path: '/api/0.6/nodes.json',
		query: ['nodes'],
		riskLevel: 'read',
		description:
			'Read up to 200 nodes by ID. A deleted one comes back with visible false. When one never existed, the whole call is refused.',
		csv: ['nodes'],
	},
	'elements.getWays': {
		method: 'GET',
		path: '/api/0.6/ways.json',
		query: ['ways'],
		riskLevel: 'read',
		description:
			'Read up to 200 ways by ID. A deleted one comes back with visible false. When one never existed, the whole call is refused.',
		csv: ['ways'],
	},
	'elements.getRelations': {
		method: 'GET',
		path: '/api/0.6/relations.json',
		query: ['relations'],
		riskLevel: 'read',
		description:
			'Read up to 200 relations by ID. A deleted one comes back with visible false. When one never existed, the whole call is refused.',
		csv: ['relations'],
	},
	'elements.getVersion': {
		method: 'GET',
		path: '/api/0.6/{type}/{id}/{version}.json',
		query: [],
		riskLevel: 'read',
		description: 'Read an old version of an element.',
	},
	'elements.getHistory': {
		method: 'GET',
		path: '/api/0.6/{type}/{id}/history.json',
		query: [],
		riskLevel: 'read',
		description: 'Read all versions of an element: who changed what and when.',
	},
	'elements.listRelations': {
		method: 'GET',
		path: '/api/0.6/{type}/{id}/relations.json',
		query: [],
		riskLevel: 'read',
		description:
			'List the relations an element belongs to, such as bus routes. Look here before you delete something.',
	},
	'elements.listWays': {
		method: 'GET',
		path: '/api/0.6/node/{id}/ways.json',
		query: [],
		riskLevel: 'read',
		description: 'List the ways that use a node.',
	},
	'changesets.list': {
		method: 'GET',
		path: '/api/0.6/changesets.json',
		query: [
			'user',
			'display_name',
			'from',
			'to',
			'open',
			'closed',
			'changesets',
			'order',
			'limit',
		],
		riskLevel: 'read',
		description:
			'Find changesets, newest first: by mapper, area or time. Each is a group of edits with a comment.',
		box: true,
		csv: ['changesets'],
	},
	'changesets.get': {
		method: 'GET',
		path: '/api/0.6/changeset/{changeset_id}.json',
		query: ['include_discussion'],
		riskLevel: 'read',
		description:
			'Read one changeset. include_discussion true adds the comments on it.',
	},
	'changesets.getChanges': {
		method: 'GET',
		path: '/api/0.6/changeset/{changeset_id}/download',
		query: [],
		riskLevel: 'read',
		description:
			'Read what a changeset changed, as an osmChange XML document with create, modify and delete.',
		accept: 'application/xml',
	},
	'changesets.listComments': {
		method: 'GET',
		path: '/api/0.6/changeset_comments.json',
		query: ['display_name', 'user', 'from', 'to'],
		riskLevel: 'read',
		description:
			'List comments on changesets, newest first, by their author or time.',
	},
	'changesets.open': {
		method: 'PUT',
		path: '/api/0.6/changeset/create',
		query: [],
		riskLevel: 'destructive',
		description:
			'Open a changeset, which every edit needs. Its comment is public and stays, so take the words of the person: what they change and why. source says how they know, such as survey. Close it when you are done.',
		xml: 'changeset',
		gives: 'changeset_id',
	},
	'changesets.close': {
		method: 'PUT',
		path: '/api/0.6/changeset/{changeset_id}/close',
		query: [],
		riskLevel: 'destructive',
		description:
			'Close your changeset. Nothing can be added to it after that. An open one closes by itself after an hour without edits.',
		empty: true,
	},
	'changesets.upload': {
		method: 'POST',
		path: '/api/0.6/changeset/{changeset_id}/upload',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create, change and delete up to 50 elements of the public map in one go: all of it works or nothing does, apart from deletes that skip_used leaves out. Best for a new way with its new nodes. Edit by hand only: changes to many places need the agreement of the community first.',
		xml: 'changes',
		gives: 'results',
		accept: 'application/xml',
	},
	'changesets.comment': {
		method: 'POST',
		path: '/api/0.6/changeset/{changeset_id}/comment.json',
		query: [],
		riskLevel: 'destructive',
		description:
			"Write a public comment on a closed changeset. The mapper gets it by email, and it can't be deleted.",
		urlencoded: true,
		tells: ['changeset.id'],
	},
	'changesets.subscribe': {
		method: 'POST',
		path: '/api/0.6/changeset/{changeset_id}/subscription.json',
		query: [],
		riskLevel: 'write',
		description: 'Get an email for new comments on a changeset.',
		tells: ['changeset.id'],
		mayBeEmpty: true,
	},
	'changesets.unsubscribe': {
		method: 'DELETE',
		path: '/api/0.6/changeset/{changeset_id}/subscription.json',
		query: [],
		riskLevel: 'write',
		description: 'Get no more emails for comments on a changeset.',
		tells: ['changeset.id'],
		mayBeEmpty: true,
	},
	'elements.create': {
		method: 'POST',
		path: '/api/0.6/:types',
		query: [],
		riskLevel: 'destructive',
		description:
			'Put a new point, line, area or group on the public map. Look with map.getArea first whether it is there already. Everybody sees it at once.',
		xml: 'element',
		gives: 'id',
	},
	'elements.update': {
		method: 'PUT',
		path: '/api/0.6/:type/:id',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an element of the public map. It replaces the whole element: read it with elements.get, change what is wrong, and send all of it with its version. Everybody sees it at once.',
		xml: 'element',
		gives: 'version',
	},
	'elements.delete': {
		method: 'DELETE',
		path: '/api/0.6/:type/:id',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an element from the public map, only when the thing is really gone. It is refused while others use it: elements.listWays and elements.listRelations show them. The history keeps it, and a new version can bring it back. Everybody sees it at once.',
		xml: 'element',
		gives: 'version',
	},
	'notes.list': {
		method: 'GET',
		path: '/api/0.6/notes.json',
		query: ['limit', 'closed'],
		riskLevel: 'read',
		description:
			'Read the notes in an area: what people report as wrong or missing on the map.',
		box: true,
	},
	'notes.get': {
		method: 'GET',
		path: '/api/0.6/notes/{note_id}.json',
		query: [],
		riskLevel: 'read',
		description: 'Read one note with its comments.',
	},
	'notes.search': {
		method: 'GET',
		path: '/api/0.6/notes/search.json',
		query: [
			'q',
			'display_name',
			'user',
			'from',
			'to',
			'sort',
			'order',
			'limit',
			'closed',
		],
		riskLevel: 'read',
		description: 'Search notes by words, author, area or time.',
		box: true,
	},
	'notes.create': {
		method: 'POST',
		path: '/api/0.6/notes.json',
		query: [],
		riskLevel: 'destructive',
		description:
			"Leave a public note on the map for mappers, when you know that something is wrong but can't fix it. Say what you saw and when, without personal data. It can't be deleted. One at a time and only when a person asks: OpenStreetMap bars notes written in masses by scripts or AI agents.",
		tells: ['properties.id'],
	},
	'notes.comment': {
		method: 'POST',
		path: '/api/0.6/notes/{note_id}/comment.json',
		query: ['text'],
		riskLevel: 'destructive',
		description:
			'Write a public comment on an open note. Everybody who follows it gets an email, its author included, and you follow it from then on. One at a time and only when a person asks: OpenStreetMap bars notes written in masses by scripts or AI agents.',
		tells: ['properties.id'],
	},
	'notes.close': {
		method: 'POST',
		path: '/api/0.6/notes/{note_id}/close.json',
		query: ['text'],
		riskLevel: 'destructive',
		description:
			'Close a note, once the map has been corrected or the note turned out to be wrong. Everybody who follows it gets an email, its author included, and you follow it from then on. One at a time and only when a person asks: OpenStreetMap bars notes written in masses by scripts or AI agents.',
		tells: ['properties.id'],
	},
	'notes.reopen': {
		method: 'POST',
		path: '/api/0.6/notes/{note_id}/reopen.json',
		query: ['text'],
		riskLevel: 'destructive',
		description:
			'Open a closed note again, when the map is still wrong. Everybody who follows it gets an email, its author included, and you follow it from then on. One at a time and only when a person asks: OpenStreetMap bars notes written in masses by scripts or AI agents.',
		tells: ['properties.id'],
	},
	'notes.subscribe': {
		method: 'POST',
		path: '/api/0.6/notes/{note_id}/subscription',
		query: [],
		riskLevel: 'write',
		description: 'Get an email for new comments on a note.',
		empty: true,
	},
	'notes.unsubscribe': {
		method: 'DELETE',
		path: '/api/0.6/notes/{note_id}/subscription',
		query: [],
		riskLevel: 'write',
		description: 'Get no more emails for comments on a note.',
		empty: true,
	},
	'traces.listPoints': {
		method: 'GET',
		path: '/api/0.6/trackpoints',
		query: ['page'],
		riskLevel: 'read',
		description:
			'Read the GPS points people recorded in a small area, 5,000 a page, as GPX.',
		box: true,
		accept: 'application/xml',
	},
	'traces.get': {
		method: 'GET',
		path: '/api/0.6/gpx/{trace_id}.json',
		query: [],
		riskLevel: 'read',
		description:
			'Read the name, description and visibility of a GPS trace: a public one, or one of yours.',
	},
	'traces.download': {
		method: 'GET',
		path: '/api/0.6/gpx/{trace_id}/data.gpx',
		query: [],
		riskLevel: 'read',
		description:
			'Download a GPS trace as a GPX file: a public one, or one of yours.',
		binary: true,
		filename: 'trace.gpx',
	},
	'traces.listMine': {
		method: 'GET',
		path: '/api/0.6/user/gpx_files.json',
		query: [],
		riskLevel: 'read',
		description: 'List the GPS traces you uploaded.',
	},
	'traces.upload': {
		method: 'POST',
		path: '/api/0.6/gpx',
		query: [],
		riskLevel: 'destructive',
		description:
			'Upload a GPS trace as a GPX file. Others can see where and when somebody was: ask the person first. identifiable shows your name with it, trackable only the points with their times. What you choose also becomes the default of the account for later uploads. The server reads the file afterwards: traces.get says pending until then, and a file without times has no points.',
		files: ['file'],
		gives: 'trace_id',
	},
	'traces.delete': {
		method: 'DELETE',
		path: '/api/0.6/gpx/{trace_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a GPS trace of yours. It cannot be undone.',
		empty: true,
	},
	'users.get': {
		method: 'GET',
		path: '/api/0.6/user/{user_id}.json',
		query: [],
		riskLevel: 'read',
		description:
			'Read the public profile of a mapper: since when, how many edits, and whether they are blocked.',
	},
	'users.list': {
		method: 'GET',
		path: '/api/0.6/users.json',
		query: ['users'],
		riskLevel: 'read',
		description:
			'Read the public profiles of up to 100 mappers. Those who left are missing.',
		csv: ['users'],
	},
	'users.getMe': {
		method: 'GET',
		path: '/api/0.6/user/details.json',
		query: [],
		riskLevel: 'read',
		description:
			'Read your own profile, with your home area, languages and unread messages.',
	},
	'users.listMyBlocks': {
		method: 'GET',
		path: '/api/0.6/user/blocks/active.json',
		query: [],
		riskLevel: 'read',
		description:
			"List blocks on your account. A blocked account can't edit until its owner reads the message on openstreetmap.org.",
	},
	'server.getPermissions': {
		method: 'GET',
		path: '/api/0.6/permissions.json',
		query: [],
		riskLevel: 'read',
		description:
			'List what this connection may do: allow_write_api for edits, allow_write_notes for notes.',
	},
	'server.getCapabilities': {
		method: 'GET',
		path: '/api/0.6/capabilities.json',
		query: [],
		riskLevel: 'read',
		description:
			'Read the limits of the server and whether reading and editing work now.',
	},
} as const satisfies Record<string, Route>;
