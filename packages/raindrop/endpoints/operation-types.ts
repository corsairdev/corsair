// Generated from Raindrop's API documentation (https://developer.raindrop.io,
// fetched 2026-12-08); raindrop-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. The generator is kept outside this repository:
// to change an operation, edit its entry in raindrop-manifest.json (the runtime
// contract) and its types here to match; schema.test.ts checks both list the
// same operations, not their fields.

import type { FileInput, FileOutput } from 'corsair/http';

export type RaindropJsonValue =
	| null
	| boolean
	| number
	| string
	| RaindropJsonValue[]
	| { [key: string]: RaindropJsonValue | undefined };

export const RAINDROP_OPERATION_IDS = [
	'backups.create',
	'backups.download',
	'backups.list',
	'collections.acceptInvitation',
	'collections.create',
	'collections.delete',
	'collections.deleteMany',
	'collections.emptyTrash',
	'collections.get',
	'collections.getSystemCounts',
	'collections.listChildren',
	'collections.listCollaborators',
	'collections.listFeaturedCovers',
	'collections.listRoot',
	'collections.merge',
	'collections.removeCollaborator',
	'collections.removeEmpty',
	'collections.searchCovers',
	'collections.share',
	'collections.unshare',
	'collections.update',
	'collections.updateAll',
	'collections.updateCollaboratorRole',
	'collections.uploadCover',
	'filters.get',
	'highlights.list',
	'highlights.listInCollection',
	'import.checkUrls',
	'import.parseFile',
	'import.parseUrl',
	'raindrops.create',
	'raindrops.createMany',
	'raindrops.delete',
	'raindrops.deleteMany',
	'raindrops.export',
	'raindrops.get',
	'raindrops.list',
	'raindrops.suggest',
	'raindrops.suggestForLink',
	'raindrops.update',
	'raindrops.updateMany',
	'raindrops.uploadCover',
	'raindrops.uploadFile',
	'tags.deleteMany',
	'tags.list',
	'tags.rename',
	'user.get',
	'user.getById',
	'user.update',
] as const;

export type RaindropOperationId = (typeof RAINDROP_OPERATION_IDS)[number];

export type RaindropCollaborator = {
	/** User id of the collaborator. */
	_id?: number | null;
	/** Empty when the signed-in user has read-only access. */
	email?: string | null;
	email_MD5?: string | null;
	fullName?: string | null;
	registered?: string | null;
	/** `member` (write access, can invite) or `viewer` (read only). */
	role?: string | null;
};

export type RaindropCollection = {
	/** The id of the collection. */
	_id?: number | null;
	/** `level`: 1 read only (public), 2 collaborator with read access, 3 collaborator with write access, 4 owner; `draggable`: whether its parent can change. */
	access?: Record<string, RaindropJsonValue> | null;
	/** Present when the collection is shared. */
	collaborators?: Record<string, RaindropJsonValue> | null;
	/** Primary color of the cover, as HEX. */
	color?: string | null;
	/** Number of raindrops in the collection. */
	count?: number | null;
	/** Cover URL (always one item). */
	cover?: Array<string> | null;
	created?: string | null;
	/** Whether its sub-collections are expanded. */
	expanded?: boolean | null;
	lastUpdate?: string | null;
	parent?: {
		/** The id of the parent collection (left out for root collections). */
		$id?: number | null;
	} | null;
	/** Readable without signing in, by its public link. */
	public?: boolean | null;
	/** Position among the collections with the same parent (descending). */
	sort?: number | null;
	title?: string | null;
	user?: {
		/** The id of the owner. */
		$id?: number | null;
	} | null;
	/** `list`, `simple`, `grid` or `masonry`. */
	view?: string | null;
};

export type RaindropCount = {
	count?: number | null;
};

export type RaindropCoverGroup = {
	title?: string | null;
	icons?: Array<{
		png?: string | null;
		svg?: string | null;
	}> | null;
};

export type RaindropHighlight = {
	/** Unique id of the highlight. */
	_id?: string | null;
	/** Text of the highlight. */
	text?: string | null;
	/** Title of the bookmark (in highlights.list). */
	title?: string | null;
	/** Color of the highlight (`yellow` by default). */
	color?: string | null;
	/** Note on the highlight. */
	note?: string | null;
	/** Creation date. */
	created?: string | null;
	/** Update date. */
	lastUpdate?: string | null;
	tags?: Array<string> | null;
	/** Highlighted page URL (in highlights.list). */
	link?: string | null;
	/** The raindrop the highlight belongs to (in highlights.list). */
	raindropRef?: number | null;
};

/** A bookmark of the parsed file (the fields of raindrops.create it can fill). */
export type RaindropImportBookmark = {
	/** URL. */
	link?: string | null;
	title?: string | null;
	/** Description. */
	excerpt?: string | null;
	note?: string | null;
	tags?: Array<string> | null;
	/** Update date. */
	lastUpdate?: string | null;
};

/** A folder of the parsed file, with its own folders nested the same way. */
export type RaindropImportFolder = {
	/** Name of the folder. */
	title?: string | null;
	/** Folders inside this one. */
	folders?: Array<RaindropImportFolder> | null;
	bookmarks?: Array<RaindropImportBookmark> | null;
};

/** A bookmark ("raindrop"). */
export type RaindropRaindrop = {
	/** Unique identifier. */
	_id?: number | null;
	collection?: {
		/** The id of the collection the raindrop is in. */
		$id?: number | null;
	} | null;
	collectionId?: number | null;
	/** Cover URL. */
	cover?: string | null;
	/** Creation date. */
	created?: string | null;
	/** Hostname of the link; files always have `raindrop.io`. */
	domain?: string | null;
	/** Description. */
	excerpt?: string | null;
	/** Note. */
	note?: string | null;
	/** Update date. */
	lastUpdate?: string | null;
	/** URL. */
	link?: string | null;
	media?: Array<{
		link?: string | null;
		type?: string | null;
	}> | null;
	tags?: Array<string> | null;
	title?: string | null;
	/** `link`, `article`, `image`, `video`, `document` or `audio`. */
	type?: string | null;
	user?: {
		/** The id of the owner. */
		$id?: number | null;
	} | null;
	/** The link is no longer reachable. */
	broken?: boolean | null;
	/** The permanent copy: `status` (`ready`, `retry`, `failed`, `invalid-origin`, `invalid-timeout` or `invalid-size`), `size`, `created`. */
	cache?: Record<string, RaindropJsonValue> | null;
	/** The original author: `{ _id, fullName }`, or just the user id in raindrops.createMany answers. */
	creatorRef?: (Record<string, RaindropJsonValue> | number) | null;
	/** An uploaded file: `name`, `size`, `type`. */
	file?: Record<string, RaindropJsonValue> | null;
	/** Marked as favorite. */
	important?: boolean | null;
	highlights?: Array<RaindropHighlight> | null;
	reminder?: Record<string, RaindropJsonValue> | null;
};

export type RaindropUser = {
	_id?: number | null;
	config?: Record<string, RaindropJsonValue> | null;
	/** Visible only to the user. */
	email?: string | null;
	email_MD5?: string | null;
	/** `used` and `size` (bytes) of this month's file uploads, `lastCheckPoint`. */
	files?: Record<string, RaindropJsonValue> | null;
	fullName?: string | null;
	groups?: Array<Record<string, RaindropJsonValue>> | null;
	/** Whether the user has a password. */
	password?: boolean | null;
	pro?: boolean | null;
	proExpire?: string | null;
	registered?: string | null;
};

export type RaindropOperationInputs = {
	'backups.create': Record<string, never>;
	'backups.download': {
		/** The backup id, from backups.list. */
		id: string;
		/** `html` or `csv`. */
		format: 'html' | 'csv';
	};
	'backups.list': Record<string, never>;
	'collections.acceptInvitation': {
		/** The collection id. */
		id: number;
		/** The secret token from the invitation email. */
		token: string;
	};
	'collections.create': {
		/** Name of the collection. */
		title?: string;
		/** `list` (default), `simple`, `grid` or `masonry` (a Pinterest-like grid). */
		view?: 'list' | 'simple' | 'grid' | 'masonry';
		/** Position among the collections with the same parent (descending). */
		sort?: number;
		/** The parent, as `{ "$id": collectionId }`; leave it out for a root collection. */
		parent?: {
			/** The id of the parent collection. */
			$id: number;
		};
		/** Cover URL, as a one-item list. */
		cover?: Array<string>;
	};
	'collections.delete': {
		/** The collection id. */
		id: number;
	};
	'collections.deleteMany': {
		/** The collection ids. */
		ids: Array<number>;
	};
	'collections.emptyTrash': Record<string, never>;
	'collections.get': {
		/** The collection id. */
		id: number;
	};
	'collections.getSystemCounts': Record<string, never>;
	'collections.listChildren': Record<string, never>;
	'collections.listCollaborators': {
		/** The collection id. */
		id: number;
	};
	'collections.listFeaturedCovers': Record<string, never>;
	'collections.listRoot': Record<string, never>;
	'collections.merge': {
		/** The collection to merge into. */
		to: number;
		/** The collections to merge. */
		ids: Array<number>;
	};
	'collections.removeCollaborator': {
		/** The collection id. */
		id: number;
		/** User id of the collaborator. */
		userId: number;
	};
	'collections.removeEmpty': Record<string, never>;
	'collections.searchCovers': {
		/** The word to search for. */
		text: string;
	};
	'collections.share': {
		/** The collection id. */
		id: number;
		/** `member`: write access, can invite more people; `viewer`: read only. */
		role: 'member' | 'viewer';
		/** The email addresses to invite, 10 at most. */
		emails: Array<string>;
	};
	'collections.unshare': {
		/** The collection id. */
		id: number;
	};
	'collections.update': {
		/** The collection id. */
		id: number;
		/** Name of the collection. */
		title?: string;
		/** `list` (default), `simple`, `grid` or `masonry` (a Pinterest-like grid). */
		view?: 'list' | 'simple' | 'grid' | 'masonry';
		/** Position among the collections with the same parent (descending). */
		sort?: number;
		/** The parent, as `{ "$id": collectionId }`; leave it out for a root collection. */
		parent?: {
			/** The id of the parent collection. */
			$id: number;
		};
		/** Cover URL, as a one-item list. */
		cover?: Array<string>;
		/** Whether its sub-collections are expanded. */
		expanded?: boolean;
		/** Make the collection and its raindrops readable by anyone with the link. */
		public?: boolean;
	};
	'collections.updateAll': {
		/** New order of all collections. */
		sort?: 'title' | '-title' | '-count';
		/** `true` expands all, `false` collapses all. */
		expanded?: boolean;
	} & ({ sort: 'title' | '-title' | '-count' } | { expanded: boolean });
	'collections.updateCollaboratorRole': {
		/** The collection id. */
		id: number;
		/** User id of the collaborator. */
		userId: number;
		/** `member`: write access, can invite more people; `viewer`: read only. */
		role: 'member' | 'viewer';
	};
	'collections.uploadCover': {
		/** The collection id. */
		id: number;
		/** The image (PNG, GIF or JPEG). */
		cover: FileInput;
	};
	'filters.get': {
		/** The collection id, or `0` for all. */
		collectionId: number;
		/** Sort tags by count (`-count`, default) or by name (`_id`). */
		tagsSort?: '-count' | '_id';
		/** A search, written as in the Raindrop app's search field (operators such as `#tag`, `type:article`, `created:2026-01`; see help.raindrop.io/using-search). */
		search?: string;
	};
	'highlights.list': {
		/** Page number: 0, 1, 2, ... */
		page?: number;
		/** Items per page, 50 at most (25 by default). */
		perpage?: number;
	};
	'highlights.listInCollection': {
		/** The collection id. */
		collectionId: number;
		/** Page number: 0, 1, 2, ... */
		page?: number;
		/** Items per page, 50 at most (25 by default). */
		perpage?: number;
	};
	'import.checkUrls': {
		/** The URLs. */
		urls: Array<string>;
	};
	'import.parseFile': {
		/** The HTML bookmarks file. */
		import: FileInput;
	};
	'import.parseUrl': {
		/** The URL. */
		url: string;
	};
	'raindrops.create': {
		/** URL. */
		link: string;
		/** Title (at most 1,000 characters). */
		title?: string;
		/** Description (at most 10,000 characters). */
		excerpt?: string;
		/** Note (at most 10,000 characters). */
		note?: string;
		/** Tags. */
		tags?: Array<string>;
		/** Mark as favorite. */
		important?: boolean;
		/** The collection, as `{ "$id": collectionId }` (`-1` is Unsorted). */
		collection?: {
			/** The id of the collection. */
			$id: number;
		};
		/** Cover URL. */
		cover?: string;
		/** Covers, as `[{ "link": "url" }]`. */
		media?: Array<{
			link: string;
		}>;
		type?: 'link' | 'article' | 'image' | 'video' | 'document' | 'audio';
		/** Creation date (ISO 8601). */
		created?: string;
		/** Update date (ISO 8601). */
		lastUpdate?: string;
		/** Sort order (ascending): `0` moves the raindrop to the first place. */
		order?: number;
		/** `{}` to parse the link's metadata (cover, description, html) in the background. */
		pleaseParse?: Record<string, RaindropJsonValue>;
		/** Highlights to add. */
		highlights?: Array<{
			/** Text of the highlight. */
			text: string;
			/** Color (`yellow` by default). */
			color?:
				| 'blue'
				| 'brown'
				| 'cyan'
				| 'gray'
				| 'green'
				| 'indigo'
				| 'orange'
				| 'pink'
				| 'purple'
				| 'red'
				| 'teal'
				| 'yellow';
			/** Optional note. */
			note?: string;
		}>;
		/** A reminder for the raindrop. */
		reminder?: {
			/** When, as `YYYY-MM-DDTHH:mm:ss.sssZ`. */
			data: string;
		};
	};
	'raindrops.createMany': {
		/** The raindrops to create, 100 at most. */
		items: Array<{
			/** URL. */
			link: string;
			/** Title (at most 1,000 characters). */
			title?: string;
			/** Description (at most 10,000 characters). */
			excerpt?: string;
			/** Note (at most 10,000 characters). */
			note?: string;
			/** Tags. */
			tags?: Array<string>;
			/** Mark as favorite. */
			important?: boolean;
			/** The collection, as `{ "$id": collectionId }` (`-1` is Unsorted). */
			collection?: {
				/** The id of the collection. */
				$id: number;
			};
			/** Cover URL. */
			cover?: string;
			/** Covers, as `[{ "link": "url" }]`. */
			media?: Array<{
				link: string;
			}>;
			type?: 'link' | 'article' | 'image' | 'video' | 'document' | 'audio';
			/** Creation date (ISO 8601). */
			created?: string;
			/** Update date (ISO 8601). */
			lastUpdate?: string;
			/** Sort order (ascending): `0` moves the raindrop to the first place. */
			order?: number;
			/** `{}` to parse the link's metadata (cover, description, html) in the background. */
			pleaseParse?: Record<string, RaindropJsonValue>;
			/** Highlights to add. */
			highlights?: Array<{
				/** Text of the highlight. */
				text: string;
				/** Color (`yellow` by default). */
				color?:
					| 'blue'
					| 'brown'
					| 'cyan'
					| 'gray'
					| 'green'
					| 'indigo'
					| 'orange'
					| 'pink'
					| 'purple'
					| 'red'
					| 'teal'
					| 'yellow';
				/** Optional note. */
				note?: string;
			}>;
			/** A reminder for the raindrop. */
			reminder?: {
				/** When, as `YYYY-MM-DDTHH:mm:ss.sssZ`. */
				data: string;
			};
		}>;
	};
	'raindrops.delete': {
		/** The raindrop id. */
		id: number;
	};
	'raindrops.deleteMany': {
		/** The collection id, `-1` (Unsorted) or `-99` (Trash). Not `0`: "update or remove methods not support `0` yet". */
		collectionId: number | -1 | -99;
		/** A search, written as in the Raindrop app's search field (operators such as `#tag`, `type:article`, `created:2026-01`; see help.raindrop.io/using-search). */
		search?: string;
		/** Include the raindrops of nested collections. */
		nested?: boolean;
		/** Only these raindrops. */
		ids?: Array<number>;
	};
	'raindrops.export': {
		/** The collection id, or a system collection: `0` all (except Trash), `-1` Unsorted, `-99` Trash. */
		collectionId: number;
		/** `csv`, `html` or `zip`. */
		format: 'csv' | 'html' | 'zip';
		/** `-created` newest first (default), `created`, `score` by relevance (with `search`), `-sort` by order, `title`, `-title`, `domain`, `-domain`. */
		sort?:
			| '-created'
			| 'created'
			| 'score'
			| '-sort'
			| 'title'
			| '-title'
			| 'domain'
			| '-domain';
		/** A search, written as in the Raindrop app's search field (operators such as `#tag`, `type:article`, `created:2026-01`; see help.raindrop.io/using-search). */
		search?: string;
	};
	'raindrops.get': {
		/** The raindrop id. */
		id: number;
	};
	'raindrops.list': {
		/** The collection id, or a system collection: `0` all (except Trash), `-1` Unsorted, `-99` Trash. */
		collectionId: number;
		/** `-created` newest first (default), `created`, `score` by relevance (with `search`), `-sort` by order, `title`, `-title`, `domain`, `-domain`. */
		sort?:
			| '-created'
			| 'created'
			| 'score'
			| '-sort'
			| 'title'
			| '-title'
			| 'domain'
			| '-domain';
		/** Items per page, 50 at most. */
		perpage?: number;
		/** Page number: 0, 1, 2, ... */
		page?: number;
		/** A search, written as in the Raindrop app's search field (operators such as `#tag`, `type:article`, `created:2026-01`; see help.raindrop.io/using-search). */
		search?: string;
		/** Include the raindrops of nested collections. */
		nested?: boolean;
	};
	'raindrops.suggest': {
		/** The raindrop id. */
		id: number;
	};
	'raindrops.suggestForLink': {
		/** The URL. */
		link: string;
	};
	'raindrops.update': {
		/** The raindrop id. */
		id: number;
		/** URL. */
		link?: string;
		/** Title (at most 1,000 characters). */
		title?: string;
		/** Description (at most 10,000 characters). */
		excerpt?: string;
		/** Note (at most 10,000 characters). */
		note?: string;
		/** Tags. */
		tags?: Array<string>;
		/** Mark as favorite. */
		important?: boolean;
		/** The collection, as `{ "$id": collectionId }` (`-1` is Unsorted). */
		collection?: {
			/** The id of the collection. */
			$id: number;
		};
		/** Cover URL. */
		cover?: string;
		/** Covers, as `[{ "link": "url" }]`. */
		media?: Array<{
			link: string;
		}>;
		type?: 'link' | 'article' | 'image' | 'video' | 'document' | 'audio';
		/** Creation date (ISO 8601). */
		created?: string;
		/** Update date (ISO 8601). */
		lastUpdate?: string;
		/** Sort order (ascending): `0` moves the raindrop to the first place. */
		order?: number;
		/** `{}` to parse the link's metadata (cover, type, html) again in the background. */
		pleaseParse?: Record<string, RaindropJsonValue>;
		/** Highlights to add, change or remove; the ones left out stay as they are. */
		highlights?: Array<
			{
				/** The highlight to change or remove; leave it out to add one. */
				_id?: string;
				/** Text of a new highlight, or `""` to remove the highlight `_id`. */
				text?: string;
				/** Color (`yellow` by default). */
				color?:
					| 'blue'
					| 'brown'
					| 'cyan'
					| 'gray'
					| 'green'
					| 'indigo'
					| 'orange'
					| 'pink'
					| 'purple'
					| 'red'
					| 'teal'
					| 'yellow';
				/** Note. */
				note?: string;
			} & (
				| { text: string }
				| {
						_id: string;
						color:
							| 'blue'
							| 'brown'
							| 'cyan'
							| 'gray'
							| 'green'
							| 'indigo'
							| 'orange'
							| 'pink'
							| 'purple'
							| 'red'
							| 'teal'
							| 'yellow';
				  }
				| { _id: string; note: string }
			)
		>;
		/** A reminder for the raindrop. */
		reminder?: {
			/** When, as `YYYY-MM-DDTHH:mm:ss.sssZ`. */
			data: string;
		};
	};
	'raindrops.updateMany': {
		/** The collection id, `-1` (Unsorted) or `-99` (Trash). Not `0`: "update or remove methods not support `0` yet". */
		collectionId: number | -1 | -99;
		/** A search, written as in the Raindrop app's search field (operators such as `#tag`, `type:article`, `created:2026-01`; see help.raindrop.io/using-search). */
		search?: string;
		/** Include the raindrops of nested collections. */
		nested?: boolean;
		/** Only these raindrops. */
		ids?: Array<number>;
		/** `true` marks as favorite, `false` unmarks. */
		important?: boolean;
		/** Tags to append; `[]` removes every tag from the raindrops. */
		tags?: Array<string>;
		/** Media items to append, as `[{ "link": "url" }]`; `[]` removes all media. */
		media?: Array<{
			link: string;
		}>;
		/** Cover URL; `<screenshot>` sets screenshots. */
		cover?: string;
		/** Move the raindrops to this collection. */
		collection?: {
			/** The id of the collection. */
			$id: number;
		};
	};
	'raindrops.uploadCover': {
		/** The raindrop id. */
		id: number;
		/** The image (PNG, GIF or JPEG). */
		cover: FileInput;
	};
	'raindrops.uploadFile': {
		/** The file. */
		file: FileInput;
		/** The collection to put it in. */
		collectionId?: string;
	};
	'tags.deleteMany': {
		/** A collection id, or `0` for every collection. */
		collectionId: number;
		/** The tags to remove. */
		tags: Array<string>;
	};
	'tags.list': {
		/** A collection id, or `0` for every collection. */
		collectionId: number;
	};
	'tags.rename': {
		/** A collection id, or `0` for every collection. */
		collectionId: number;
		/** The new name. */
		replace: string;
		/** The tag to rename, or the tags to merge. */
		tags: Array<string>;
	};
	'user.get': Record<string, never>;
	'user.getById': {
		/** The user id. */
		id: number;
	};
	'user.update': {
		/** Full name (1,000 characters at most). */
		fullName?: string;
		/** Settings to change. */
		config?: {
			/** Broken links finder. */
			broken_level?: 'basic' | 'default' | 'strict' | 'off';
			/** Bookmark preview style. */
			font_color?: 'sunset' | 'night' | '';
			/** Bookmark preview font size. */
			font_size?: number;
			/** Interface language. */
			lang?: string;
			/** Last viewed collection id. */
			last_collection?: number;
			/** Default bookmark sort. */
			raindrops_sort?:
				| 'title'
				| '-title'
				| '-sort'
				| 'domain'
				| '-domain'
				| '+lastUpdate'
				| '-lastUpdate';
			/** Default bookmark view. */
			raindrops_view?: 'grid' | 'list' | 'simple' | 'masonry';
		};
		/** The sidebar groups, in full. */
		groups?: Array<{
			/** Name of the group. */
			title: string;
			/** Whether the group is collapsed. */
			hidden?: boolean;
			/** Position (ascending). */
			sort?: number;
			/** Root collection ids, in order. */
			collections: Array<number>;
		}>;
	} & (
		| { fullName: string }
		| {
				config: {
					/** Broken links finder. */
					broken_level?: 'basic' | 'default' | 'strict' | 'off';
					/** Bookmark preview style. */
					font_color?: 'sunset' | 'night' | '';
					/** Bookmark preview font size. */
					font_size?: number;
					/** Interface language. */
					lang?: string;
					/** Last viewed collection id. */
					last_collection?: number;
					/** Default bookmark sort. */
					raindrops_sort?:
						| 'title'
						| '-title'
						| '-sort'
						| 'domain'
						| '-domain'
						| '+lastUpdate'
						| '-lastUpdate';
					/** Default bookmark view. */
					raindrops_view?: 'grid' | 'list' | 'simple' | 'masonry';
				};
		  }
		| {
				groups: Array<{
					/** Name of the group. */
					title: string;
					/** Whether the group is collapsed. */
					hidden?: boolean;
					/** Position (ascending). */
					sort?: number;
					/** Root collection ids, in order. */
					collections: Array<number>;
				}>;
		  }
	);
};

export type RaindropOperationOutputs = {
	'backups.create':
		| string
		| {
				result?: boolean | null;
				/** The acknowledgment (seen live). */
				message?: string | null;
		  };
	'backups.download': FileOutput;
	'backups.list': {
		result?: boolean | null;
		items?: Array<{
			_id?: string | null;
			created?: string | null;
		}> | null;
	};
	'collections.acceptInvitation': {
		result?: boolean | null;
		role?: string | null;
	};
	'collections.create': {
		result?: boolean | null;
		item?: RaindropCollection | null;
	};
	'collections.delete': {
		result?: boolean | null;
	};
	'collections.deleteMany': {
		result?: boolean | null;
	};
	'collections.emptyTrash': {
		result?: boolean | null;
	};
	'collections.get': {
		result?: boolean | null;
		item?: RaindropCollection | null;
	};
	'collections.getSystemCounts': {
		result?: boolean | null;
		items?: Array<{
			_id?: number | null;
			count?: number | null;
		}> | null;
		meta?: Record<string, RaindropJsonValue> | null;
	};
	'collections.listChildren': {
		result?: boolean | null;
		items?: Array<RaindropCollection> | null;
	};
	'collections.listCollaborators': {
		result?: boolean | null;
		items?: Array<RaindropCollaborator> | null;
	};
	'collections.listFeaturedCovers': {
		result?: boolean | null;
		items?: Array<RaindropCoverGroup> | null;
	};
	'collections.listRoot': {
		result?: boolean | null;
		items?: Array<RaindropCollection> | null;
	};
	'collections.merge': {
		result?: boolean | null;
	};
	'collections.removeCollaborator': {
		result?: boolean | null;
	};
	'collections.removeEmpty': {
		result?: boolean | null;
		count?: number | null;
	};
	'collections.searchCovers': {
		result?: boolean | null;
		items?: Array<RaindropCoverGroup> | null;
	};
	'collections.share': {
		result?: boolean | null;
		emails?: Array<string> | null;
	};
	'collections.unshare': {
		result?: boolean | null;
	};
	'collections.update': {
		result?: boolean | null;
		item?: RaindropCollection | null;
	};
	'collections.updateAll': {
		result?: boolean | null;
	};
	'collections.updateCollaboratorRole': {
		result?: boolean | null;
	};
	'collections.uploadCover': {
		result?: boolean | null;
		item?: RaindropCollection | null;
	};
	'filters.get': {
		result?: boolean | null;
		broken?: RaindropCount | null;
		duplicates?: RaindropCount | null;
		important?: RaindropCount | null;
		notag?: RaindropCount | null;
		tags?: Array<{
			_id?: string | null;
			count?: number | null;
		}> | null;
		types?: Array<{
			_id?: string | null;
			count?: number | null;
		}> | null;
		domains?: Array<Record<string, RaindropJsonValue>> | null;
		created?: Array<Record<string, RaindropJsonValue>> | null;
	};
	'highlights.list': {
		result?: boolean | null;
		items?: Array<RaindropHighlight> | null;
	};
	'highlights.listInCollection': {
		result?: boolean | null;
		items?: Array<RaindropHighlight> | null;
	};
	'import.checkUrls': {
		result?: boolean | null;
		ids?: Array<number> | null;
	};
	'import.parseFile': {
		result?: boolean | null;
		/** The documented answer: the top folders. */
		items?: Array<RaindropImportFolder> | null;
		/** The import id (seen live). */
		_id?: string | null;
		/** What the file holds (seen live). */
		count?: {
			bookmarks?: number | null;
			duplicates?: number | null;
			folders?: number | null;
			tags?: number | null;
			highlights?: number | null;
		} | null;
		/** Every folder of the file, flat (seen live). */
		folders?: Array<{
			/** The folder's number in this import. */
			_id?: number | null;
			/** The folder it is in; `null` at the top. */
			parent?: number | null;
			title?: string | null;
			/** Bookmarks in the folder. */
			count?: number | null;
			type?: string | null;
			created?: string | null;
			lastUpdate?: string | null;
		}> | null;
	};
	'import.parseUrl': {
		result?: boolean | null;
		error?: string | null;
		errorMessage?: string | null;
		item?: Record<string, RaindropJsonValue> | null;
	};
	'raindrops.create': {
		result?: boolean | null;
		item?: RaindropRaindrop | null;
	};
	'raindrops.createMany': {
		result?: boolean | null;
		items?: Array<RaindropRaindrop> | null;
	};
	'raindrops.delete': {
		result?: boolean | null;
	};
	'raindrops.deleteMany': {
		result?: boolean | null;
		modified?: number | null;
	};
	'raindrops.export': FileOutput;
	'raindrops.get': {
		result?: boolean | null;
		item?: RaindropRaindrop | null;
	};
	'raindrops.list': {
		result?: boolean | null;
		items?: Array<RaindropRaindrop> | null;
		count?: number | null;
		collectionId?: number | null;
	};
	'raindrops.suggest': {
		result?: boolean | null;
		item?: {
			collections?: Array<{
				/** The id of the collection. */
				$id?: number | null;
			}> | null;
			tags?: Array<string> | null;
		} | null;
	};
	'raindrops.suggestForLink': {
		result?: boolean | null;
		item?: {
			collections?: Array<{
				/** The id of the collection. */
				$id?: number | null;
			}> | null;
			tags?: Array<string> | null;
		} | null;
	};
	'raindrops.update': {
		result?: boolean | null;
		item?: RaindropRaindrop | null;
	};
	'raindrops.updateMany': {
		result?: boolean | null;
		modified?: number | null;
	};
	'raindrops.uploadCover': {
		result?: boolean | null;
		item?: RaindropRaindrop | null;
	};
	'raindrops.uploadFile': {
		result?: boolean | null;
		item?: RaindropRaindrop | null;
	};
	'tags.deleteMany': {
		result?: boolean | null;
	};
	'tags.list': {
		result?: boolean | null;
		items?: Array<{
			_id?: string | null;
			count?: number | null;
		}> | null;
	};
	'tags.rename': {
		result?: boolean | null;
	};
	'user.get': {
		result?: boolean | null;
		user?: RaindropUser | null;
	};
	'user.getById': {
		result?: boolean | null;
		user?: RaindropUser | null;
	};
	'user.update': {
		result?: boolean | null;
		user?: RaindropUser | null;
	};
};
