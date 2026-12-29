// Generated with endpoints/operation-types.ts from Raindrop's API documentation:
// one entry per operation in raindrop-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { raindropSchemaEntry } from './openapi-schema';
import { createRaindropOperation as op } from './operations';

export const raindropEndpointsNested = {
	backups: {
		create: op('backups.create'),
		download: op('backups.download'),
		list: op('backups.list'),
	},
	collections: {
		acceptInvitation: op('collections.acceptInvitation'),
		create: op('collections.create'),
		delete: op('collections.delete'),
		deleteMany: op('collections.deleteMany'),
		emptyTrash: op('collections.emptyTrash'),
		get: op('collections.get'),
		getSystemCounts: op('collections.getSystemCounts'),
		listChildren: op('collections.listChildren'),
		listCollaborators: op('collections.listCollaborators'),
		listFeaturedCovers: op('collections.listFeaturedCovers'),
		listRoot: op('collections.listRoot'),
		merge: op('collections.merge'),
		removeCollaborator: op('collections.removeCollaborator'),
		removeEmpty: op('collections.removeEmpty'),
		searchCovers: op('collections.searchCovers'),
		share: op('collections.share'),
		unshare: op('collections.unshare'),
		update: op('collections.update'),
		updateAll: op('collections.updateAll'),
		updateCollaboratorRole: op('collections.updateCollaboratorRole'),
		uploadCover: op('collections.uploadCover'),
	},
	filters: {
		get: op('filters.get'),
	},
	highlights: {
		list: op('highlights.list'),
		listInCollection: op('highlights.listInCollection'),
	},
	import: {
		checkUrls: op('import.checkUrls'),
		parseFile: op('import.parseFile'),
		parseUrl: op('import.parseUrl'),
	},
	raindrops: {
		create: op('raindrops.create'),
		createMany: op('raindrops.createMany'),
		delete: op('raindrops.delete'),
		deleteMany: op('raindrops.deleteMany'),
		export: op('raindrops.export'),
		get: op('raindrops.get'),
		list: op('raindrops.list'),
		suggest: op('raindrops.suggest'),
		suggestForLink: op('raindrops.suggestForLink'),
		update: op('raindrops.update'),
		updateMany: op('raindrops.updateMany'),
		uploadCover: op('raindrops.uploadCover'),
		uploadFile: op('raindrops.uploadFile'),
	},
	tags: {
		deleteMany: op('tags.deleteMany'),
		list: op('tags.list'),
		rename: op('tags.rename'),
	},
	user: {
		get: op('user.get'),
		getById: op('user.getById'),
		update: op('user.update'),
	},
} as const;

export const raindropEndpointSchemas = {
	'backups.create': raindropSchemaEntry('backups.create'),
	'backups.download': raindropSchemaEntry('backups.download'),
	'backups.list': raindropSchemaEntry('backups.list'),
	'collections.acceptInvitation': raindropSchemaEntry(
		'collections.acceptInvitation',
	),
	'collections.create': raindropSchemaEntry('collections.create'),
	'collections.delete': raindropSchemaEntry('collections.delete'),
	'collections.deleteMany': raindropSchemaEntry('collections.deleteMany'),
	'collections.emptyTrash': raindropSchemaEntry('collections.emptyTrash'),
	'collections.get': raindropSchemaEntry('collections.get'),
	'collections.getSystemCounts': raindropSchemaEntry(
		'collections.getSystemCounts',
	),
	'collections.listChildren': raindropSchemaEntry('collections.listChildren'),
	'collections.listCollaborators': raindropSchemaEntry(
		'collections.listCollaborators',
	),
	'collections.listFeaturedCovers': raindropSchemaEntry(
		'collections.listFeaturedCovers',
	),
	'collections.listRoot': raindropSchemaEntry('collections.listRoot'),
	'collections.merge': raindropSchemaEntry('collections.merge'),
	'collections.removeCollaborator': raindropSchemaEntry(
		'collections.removeCollaborator',
	),
	'collections.removeEmpty': raindropSchemaEntry('collections.removeEmpty'),
	'collections.searchCovers': raindropSchemaEntry('collections.searchCovers'),
	'collections.share': raindropSchemaEntry('collections.share'),
	'collections.unshare': raindropSchemaEntry('collections.unshare'),
	'collections.update': raindropSchemaEntry('collections.update'),
	'collections.updateAll': raindropSchemaEntry('collections.updateAll'),
	'collections.updateCollaboratorRole': raindropSchemaEntry(
		'collections.updateCollaboratorRole',
	),
	'collections.uploadCover': raindropSchemaEntry('collections.uploadCover'),
	'filters.get': raindropSchemaEntry('filters.get'),
	'highlights.list': raindropSchemaEntry('highlights.list'),
	'highlights.listInCollection': raindropSchemaEntry(
		'highlights.listInCollection',
	),
	'import.checkUrls': raindropSchemaEntry('import.checkUrls'),
	'import.parseFile': raindropSchemaEntry('import.parseFile'),
	'import.parseUrl': raindropSchemaEntry('import.parseUrl'),
	'raindrops.create': raindropSchemaEntry('raindrops.create'),
	'raindrops.createMany': raindropSchemaEntry('raindrops.createMany'),
	'raindrops.delete': raindropSchemaEntry('raindrops.delete'),
	'raindrops.deleteMany': raindropSchemaEntry('raindrops.deleteMany'),
	'raindrops.export': raindropSchemaEntry('raindrops.export'),
	'raindrops.get': raindropSchemaEntry('raindrops.get'),
	'raindrops.list': raindropSchemaEntry('raindrops.list'),
	'raindrops.suggest': raindropSchemaEntry('raindrops.suggest'),
	'raindrops.suggestForLink': raindropSchemaEntry('raindrops.suggestForLink'),
	'raindrops.update': raindropSchemaEntry('raindrops.update'),
	'raindrops.updateMany': raindropSchemaEntry('raindrops.updateMany'),
	'raindrops.uploadCover': raindropSchemaEntry('raindrops.uploadCover'),
	'raindrops.uploadFile': raindropSchemaEntry('raindrops.uploadFile'),
	'tags.deleteMany': raindropSchemaEntry('tags.deleteMany'),
	'tags.list': raindropSchemaEntry('tags.list'),
	'tags.rename': raindropSchemaEntry('tags.rename'),
	'user.get': raindropSchemaEntry('user.get'),
	'user.getById': raindropSchemaEntry('user.getById'),
	'user.update': raindropSchemaEntry('user.update'),
} satisfies RequiredPluginEndpointSchemas<typeof raindropEndpointsNested>;

export const raindropEndpointMeta = {
	'backups.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Starts a new backup; it takes some time and then appears in backups.list. Raindrop also emails the account owner the HTML export when it is ready. The docs show a text answer ("We will send you email with html export file when it\'s ready!"); live it answered JSON, `result: true` with that text in `message`. The output is either. Needs approval because it sends an email (R8); the backup can\'t be deleted through the API.',
	},
	'backups.download': {
		riskLevel: 'read',
		description: 'Downloads one backup as an HTML or CSV file.',
	},
	'backups.list': {
		riskLevel: 'read',
		description:
			"Returns the account's backups, newest first, each with its `_id` and `created` date (use the id with backups.download).",
	},
	'collections.acceptInvitation': {
		riskLevel: 'destructive',
		description:
			"Joins a shared collection with the secret token from the invitation email. Returns the `role` given. Needs approval because it joins the account to another person's collection (an access change).",
	},
	'collections.create': {
		riskLevel: 'write',
		description:
			'Creates a private collection, at the root or under `parent`. Returns it in `item`. Make it public with collections.update.',
	},
	'collections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes one collection and all its descendants; their raindrops move to Trash.',
	},
	'collections.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes several collections at once; their raindrops move to Trash. Nested collections are not included: list their ids too.',
	},
	'collections.emptyTrash': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently deletes every raindrop in Trash.',
	},
	'collections.get': {
		riskLevel: 'read',
		description:
			'Returns one collection: title, raindrop `count`, cover, parent, view, whether it is public or shared, and access.',
	},
	'collections.getSystemCounts': {
		riskLevel: 'read',
		description:
			'Returns the raindrop count of each system collection (`0` all, `-1` Unsorted, `-99` Trash) in `items`, and in `meta` whether the user is Pro, when bookmarks last changed and how many duplicates and broken links there are.',
	},
	'collections.listChildren': {
		riskLevel: 'read',
		description:
			'Returns all nested collections (the ones with a parent, `parent.$id`), ordered among siblings by `sort`.',
	},
	'collections.listCollaborators': {
		riskLevel: 'read',
		description:
			'Returns the people a collection is shared with: user id, name, email (empty for a read-only caller) and role.',
	},
	'collections.listFeaturedCovers': {
		riskLevel: 'read',
		description:
			"Returns Raindrop's featured cover icon sets, each with PNG URLs.",
	},
	'collections.listRoot': {
		riskLevel: 'read',
		description:
			"Returns all root collections (no parent). Their order in the sidebar is in the user's `groups` (user.get).",
	},
	'collections.merge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Merges the collections `ids` into the collection `to`: their raindrops move there and the merged collections are removed.',
	},
	'collections.removeCollaborator': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes one person from a shared collection.',
	},
	'collections.removeEmpty': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes every collection that holds no raindrops and returns how many were removed (`count`).',
	},
	'collections.searchCovers': {
		riskLevel: 'read',
		description:
			'Searches Raindrop\'s 10,000+ icons for collection covers by word (such as "pokemon"), grouped by source. Returns PNG (and sometimes SVG) URLs.',
	},
	'collections.share': {
		riskLevel: 'destructive',
		description:
			'Invites people to a collection: Raindrop emails each address a link to join it with `role`. Ten addresses per call; Raindrop refuses more than 100 pending invitations ("you will be banned if you continue send more").',
	},
	'collections.unshare': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'For the owner, stops sharing the collection and removes every collaborator. For a member or viewer, removes the signed-in user from the collaborators (leaves the collection).',
	},
	'collections.update': {
		riskLevel: 'destructive',
		description:
			'Changes the given fields of one collection: rename, move under another parent, change the view or cover, expand or collapse it, or make it public (`public: true`: the collection and its raindrops are "accessible without authentication by public link"). Returns it in `item`. Needs approval because `public: true` publishes the collection.',
	},
	'collections.updateAll': {
		riskLevel: 'write',
		description:
			'Changes every collection at once: `sort` reorders them all (`title` A to Z, `-title` Z to A, `-count` by number of raindrops), `expanded` expands (`true`) or collapses (`false`) them all.',
	},
	'collections.updateCollaboratorRole': {
		riskLevel: 'destructive',
		description:
			"Changes a collaborator's access to a shared collection to `member` (write, can invite) or `viewer` (read only).",
	},
	'collections.uploadCover': {
		riskLevel: 'write',
		description:
			'Uploads a PNG, GIF or JPEG as the cover of one collection and returns the collection.',
	},
	'filters.get': {
		riskLevel: 'read',
		description:
			'Returns counts to filter a collection by (`0` for all): broken links, duplicates, favorites (`important`), raindrops without tags (`notag`), and each tag, type, domain and creation month with its count. A count of zero is left out (seen live).',
	},
	'highlights.list': {
		riskLevel: 'read',
		description:
			"Returns the highlights of every raindrop, each with its text, color, note, tags and the raindrop's title, link and id (`raindropRef`). Add, change or remove highlights with raindrops.update.",
	},
	'highlights.listInCollection': {
		riskLevel: 'read',
		description:
			"Returns the highlights of the raindrops in one collection, each with its text, color, note, tags and the raindrop's title, link and id (`raindropRef`).",
	},
	'import.checkUrls': {
		riskLevel: 'read',
		description:
			'Tells whether the given URLs are already saved: `ids` lists the raindrops found (empty, with `result: false`, when none are).',
	},
	'import.parseFile': {
		riskLevel: 'read',
		description:
			'Converts an HTML bookmarks file (Netscape, Pocket or Instapaper format) to JSON folders and bookmarks. Saves nothing: create the raindrops with raindrops.createMany. The docs show `items`, nested folders with their bookmarks. Live (2026-12-08) it answered another shape: an import `_id`, `count` (bookmarks, duplicates, folders, tags, highlights) and `folders` as a flat list, each with its `_id`, `parent` (`null` at the top) and `count`, without the bookmarks. The output accepts both.',
	},
	'import.parseUrl': {
		riskLevel: 'read',
		description:
			'Fetches a URL and returns what Raindrop reads from it: title, excerpt, cover media, type and meta (canonical URL, site name, tags). For a URL that fails, `error` and `errorMessage` (such as `url_status_404`) come with a fallback item.',
	},
	'raindrops.create': {
		riskLevel: 'write',
		description:
			"Saves a new raindrop (bookmark) for `link`. Without `collection` it goes to Unsorted. Send `pleaseParse: {}` to have Raindrop fetch the page's title, description and cover in the background. Returns the new raindrop in `item`.",
	},
	'raindrops.createMany': {
		riskLevel: 'write',
		description:
			'Saves up to 100 raindrops (bookmarks) at once; each item takes the fields of raindrops.create (`link` required). Returns the new raindrops in `items`.',
	},
	'raindrops.delete': {
		riskLevel: 'destructive',
		description:
			'Moves one raindrop (bookmark) to Trash; a raindrop already in Trash is deleted permanently.',
	},
	'raindrops.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Moves every raindrop of a collection that matches `ids` and/or `search` (all of them when both are left out) to Trash. With collection `-99` (Trash) they are deleted permanently. Returns how many were `modified`. With neither `ids` nor `search` it moves every raindrop in the collection.',
	},
	'raindrops.export': {
		riskLevel: 'read',
		description:
			'Exports the raindrops of a collection (`0` for all) as a CSV, HTML (Netscape bookmarks) or ZIP file, optionally sorted and filtered with `sort` and `search`.',
	},
	'raindrops.get': {
		riskLevel: 'read',
		description:
			'Returns one raindrop (bookmark), with its highlights in `item.highlights`.',
	},
	'raindrops.list': {
		riskLevel: 'read',
		description:
			'Returns the raindrops (bookmarks) of a collection, newest first unless `sort` says otherwise, 50 per page at most. Use collection `0` for every raindrop except Trash, `-1` for Unsorted and `-99` for Trash, and `search` to filter. The answer carries `items`, the total `count` and `collectionId`.',
	},
	'raindrops.suggest': {
		riskLevel: 'read',
		description:
			'Suggests collections (`item.collections`, as `{ "$id" }`) and `item.tags` for a saved raindrop. Pro plan only: a free account gets 403 "pro only" (seen live).',
	},
	'raindrops.suggestForLink': {
		riskLevel: 'read',
		description:
			'Suggests collections (`item.collections`, as `{ "$id" }`) and `item.tags` for a link that is not saved yet. Saves nothing. Pro plan only: a free account gets 403 "pro only" (seen live).',
	},
	'raindrops.update': {
		riskLevel: 'write',
		description:
			'Changes the given fields of one raindrop (bookmark) and returns it in `item`. Highlights go through this call too: add one with `{ "highlights": [{ "text": "Some quote", "color": "red", "note": "Some note" }] }`, change one with its `_id` and the new fields, and remove one with its `_id` and `"text": ""`.',
	},
	'raindrops.updateMany': {
		riskLevel: 'destructive',
		description:
			'Changes every raindrop of a collection that matches `ids` and/or `search` (all of them when both are left out): mark or unmark as favorite, append tags or media (`[]` removes all), set the cover (`<screenshot>` for screenshots), or move them with `collection: { "$id": collectionId }`. Returns how many were `modified`. With neither `ids` nor `search` it changes every raindrop in the collection.',
	},
	'raindrops.uploadCover': {
		riskLevel: 'write',
		description:
			'Uploads a PNG, GIF or JPEG as the cover of one raindrop and returns it with the new `cover` and `media`.',
	},
	'raindrops.uploadFile': {
		riskLevel: 'write',
		description:
			"Uploads a file (an image, PDF or other supported format) as a new raindrop, in `collectionId` or Unsorted. Raindrop answers 400 `file_invalid` for an unsupported format and `file_size_limit` past the account's upload space (see `files` on user.get). The plugin sends `collectionId` ahead of the file: Raindrop ignores fields after it (seen live).",
	},
	'tags.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the given tags from every raindrop, or only in one collection.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'Returns the tags used in a collection, or in every collection with `0`, each with its raindrop count (`{ "_id": "tag name", "count": 1 }`).',
	},
	'tags.rename': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Renames tags on every raindrop: one tag in `tags` is renamed to `replace`; several are merged into `replace`. Use a collection id to change only that collection, or `0` for all. Merging into an existing tag cannot be undone.',
	},
	'user.get': {
		riskLevel: 'read',
		description:
			'Returns the signed-in user: name, email, Pro status and expiry, upload space used this month, settings (`config`) and the sidebar `groups`, which list the root collection ids in order.',
	},
	'user.getById': {
		riskLevel: 'read',
		description:
			"Returns the public details of a Raindrop user: id, full name, username (`name`), avatar, Pro status and registration date. The docs call the path value a name; it is the numeric user id (seen live: `/user/32` answers, a username answers 404), as in `creatorRef._id` or a collaborator's `_id`.",
	},
	'user.update': {
		riskLevel: 'write',
		description:
			"Changes the signed-in user's name, settings (`config`) or sidebar `groups`, and returns the user. `groups` replaces the whole list: send every group, each with its collection ids in order.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof raindropEndpointsNested>;
