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
	/** Input fields that travel as JSON text in the query. */
	json?: readonly string[];
	/** Input fields that hold filters by name, and what goes before each name. */
	maps?: Readonly<Record<string, string>>;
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
	'marketplace.get': {
		method: 'GET',
		path: '/marketplace/show',
		query: ['fields'],
		riskLevel: 'read',
		description: 'Read the name of the marketplace.',
		lists: 'csv',
		maps: { fields: 'fields.' },
	},
	'users.list': {
		method: 'GET',
		path: '/users/query',
		query: [
			'createdAtStart',
			'createdAtEnd',
			'sort',
			'page',
			'perPage',
			'include',
			'fields',
			'publicData',
			'protectedData',
			'privateData',
			'metadata',
		],
		riskLevel: 'read',
		description:
			'List users, newest first. Filter by sign-up time or by extended data. It returns 100 at a time: pass page for more.',
		lists: 'csv',
		maps: {
			publicData: 'pub_',
			protectedData: 'prot_',
			privateData: 'priv_',
			metadata: 'meta_',
			fields: 'fields.',
		},
	},
	'users.get': {
		method: 'GET',
		path: '/users/show',
		query: ['id', 'email', 'include', 'fields'],
		riskLevel: 'read',
		description: 'Read one user by ID or by email address.',
		lists: 'csv',
		maps: { fields: 'fields.' },
	},
	'users.updateProfile': {
		method: 'POST',
		path: '/users/update_profile?expand=true',
		query: ['include'],
		riskLevel: 'write',
		description: 'Change the name, bio or extended data of a user.',
		lists: 'csv',
	},
	'users.updateProfileFiles': {
		method: 'POST',
		path: '/users/update_profile?expand=true',
		query: ['include'],
		riskLevel: 'destructive',
		description:
			'Set the profile image or the attached files of a user. The old image is deleted, and the files you send replace the old list.',
		lists: 'csv',
	},
	'users.approve': {
		method: 'POST',
		path: '/users/approve?expand=true',
		query: [],
		riskLevel: 'destructive',
		description:
			'Approve a user who waits for approval, so they are active. What they may post, buy or read still follows their permissions, see users.updatePermissions. Sharetribe emails the user, unless that notification is switched off.',
		lists: 'csv',
	},
	'users.updatePermissions': {
		method: 'POST',
		path: '/users/update_permissions?expand=true',
		query: [],
		riskLevel: 'destructive',
		description:
			'Allow or deny a user to post listings, start transactions or read the marketplace. Permissions you leave out stay. Sharetribe emails the user, unless that notification is switched off.',
		lists: 'csv',
	},
	'users.verifyEmail': {
		method: 'POST',
		path: '/users/verify_email?expand=true',
		query: [],
		riskLevel: 'destructive',
		description:
			"Mark a user's email address as verified without the usual check. A pending new address becomes the one they sign in with, and they get no email about it. A live marketplace needs its own SendGrid account for this.",
		lists: 'csv',
	},
	'listings.list': {
		method: 'GET',
		path: '/listings/query',
		query: [
			'authorId',
			'ids',
			'states',
			'createdAtStart',
			'createdAtEnd',
			'keywords',
			'origin',
			'bounds',
			'price',
			'start',
			'end',
			'seats',
			'availability',
			'minDuration',
			'sort',
			'page',
			'perPage',
			'include',
			'fields',
			'publicData',
			'metadata',
		],
		riskLevel: 'read',
		description:
			'Search listings by author, state, words, place, price, free dates or extended data, newest first. It returns 100 at a time: pass page for more. Searches by time or with minDuration return one page only.',
		lists: 'csv',
		maps: { publicData: 'pub_', metadata: 'meta_', fields: 'fields.' },
	},
	'listings.get': {
		method: 'GET',
		path: '/listings/show',
		query: ['id', 'include', 'fields'],
		riskLevel: 'read',
		description: 'Read one listing.',
		lists: 'csv',
		maps: { fields: 'fields.' },
	},
	'listings.createPending': {
		method: 'POST',
		path: '/listings/create?expand=true',
		query: ['include'],
		riskLevel: 'write',
		description:
			'Create a listing that waits for approval. Nobody else sees it before listings.approve.',
		lists: 'csv',
		fixed: { state: 'pendingApproval' },
	},
	'listings.create': {
		method: 'POST',
		path: '/listings/create?expand=true',
		query: ['include'],
		riskLevel: 'destructive',
		description:
			'Create a listing. Published ones are on the marketplace at once.',
		lists: 'csv',
	},
	'listings.updateDetails': {
		method: 'POST',
		path: '/listings/update?expand=true',
		query: ['include'],
		riskLevel: 'write',
		description:
			'Change the title, description, place or extended data of a listing. A published listing shows the change at once.',
		lists: 'csv',
	},
	'listings.update': {
		method: 'POST',
		path: '/listings/update?expand=true',
		query: ['include'],
		riskLevel: 'destructive',
		description:
			'Change a listing with its price, availability, images and files. The plan, images and files you send replace the old ones, and images that are not in the list are deleted.',
		lists: 'csv',
	},
	'listings.close': {
		method: 'POST',
		path: '/listings/close?expand=true',
		query: [],
		riskLevel: 'destructive',
		description:
			'Close a listing, so people no longer find it. It can still be opened by its ID.',
		lists: 'csv',
	},
	'listings.open': {
		method: 'POST',
		path: '/listings/open?expand=true',
		query: [],
		riskLevel: 'destructive',
		description: 'Publish a closed listing again.',
		lists: 'csv',
	},
	'listings.approve': {
		method: 'POST',
		path: '/listings/approve?expand=true',
		query: [],
		riskLevel: 'destructive',
		description:
			'Approve a listing that waits for approval, which publishes it. Sharetribe emails the author, unless that notification is switched off.',
		lists: 'csv',
	},
	'availabilityExceptions.list': {
		method: 'GET',
		path: '/availability_exceptions/query',
		query: [
			'listingId',
			'start',
			'end',
			'page',
			'perPage',
			'include',
			'fields',
		],
		riskLevel: 'read',
		description:
			'List the dates on which a listing has other seats than its plan says.',
		lists: 'csv',
		maps: { fields: 'fields.' },
	},
	'availabilityExceptions.create': {
		method: 'POST',
		path: '/availability_exceptions/create?expand=true',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set the free seats of a listing for some dates. 0 seats blocks them. Exceptions of a listing may not overlap.',
		lists: 'csv',
	},
	'availabilityExceptions.delete': {
		method: 'POST',
		path: '/availability_exceptions/delete?expand=true',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an exception, so the plan of the listing counts again on those dates.',
		lists: 'csv',
	},
	'transactions.list': {
		method: 'GET',
		path: '/transactions/query',
		query: [
			'createdAtStart',
			'createdAtEnd',
			'userId',
			'customerId',
			'providerId',
			'listingId',
			'lastTransitions',
			'processNames',
			'states',
			'hasBooking',
			'hasStockReservation',
			'hasPayin',
			'hasMessage',
			'bookingStates',
			'stockReservationStates',
			'bookingStart',
			'bookingEnd',
			'sort',
			'page',
			'perPage',
			'include',
			'fields',
			'protectedData',
			'metadata',
		],
		riskLevel: 'read',
		description:
			'List transactions, newest first. Filter by user, listing, state, booking dates or extended data. It returns 100 at a time: pass page for more.',
		lists: 'csv',
		maps: { protectedData: 'prot_', metadata: 'meta_', fields: 'fields.' },
	},
	'transactions.get': {
		method: 'GET',
		path: '/transactions/show',
		query: ['id', 'include', 'fields'],
		riskLevel: 'read',
		description: 'Read one transaction with its price lines and transitions.',
		lists: 'csv',
		maps: { fields: 'fields.' },
	},
	'transactions.transition': {
		method: 'POST',
		path: '/transactions/transition?expand=true',
		query: ['include'],
		riskLevel: 'destructive',
		description:
			'Move a transaction on in its process, as the operator. Depending on your process this can charge, refund or pay out money, accept or cancel a booking, and email both sides.',
		lists: 'csv',
	},
	'transactions.simulateTransition': {
		method: 'POST',
		path: '/transactions/transition_speculative?expand=true',
		query: ['include'],
		riskLevel: 'read',
		description:
			'Try a transition without doing it, to check its parameters and see the new price lines.',
		lists: 'csv',
	},
	'transactions.updateMetadata': {
		method: 'POST',
		path: '/transactions/update_metadata?expand=true',
		query: [],
		riskLevel: 'write',
		description:
			'Change the metadata of a transaction. It is joined at the top level only: fields you leave out stay, null removes one, and a nested object or list you send replaces the stored one. Both sides can see it.',
		lists: 'csv',
	},
	'stock.compareAndSet': {
		method: 'POST',
		path: '/stock/compare_and_set?expand=true',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set how many items of a listing are in stock, only if the current number is oldTotal.',
		lists: 'csv',
	},
	'stockAdjustments.list': {
		method: 'GET',
		path: '/stock_adjustments/query',
		query: [
			'listingId',
			'start',
			'end',
			'page',
			'perPage',
			'include',
			'fields',
		],
		riskLevel: 'read',
		description: 'List the changes to the stock of a listing, oldest first.',
		lists: 'csv',
		maps: { fields: 'fields.' },
	},
	'stockAdjustments.create': {
		method: 'POST',
		path: '/stock_adjustments/create?expand=true',
		query: ['include'],
		riskLevel: 'destructive',
		description:
			'Add items to the stock of a listing, or take them off with a negative number. It counts at once and stays in the history.',
		lists: 'csv',
	},
	'stockReservations.get': {
		method: 'GET',
		path: '/stock_reservations/show',
		query: ['id', 'include', 'fields'],
		riskLevel: 'read',
		description: 'Read one stock reservation of a transaction.',
		lists: 'csv',
		maps: { fields: 'fields.' },
	},
	'messages.list': {
		method: 'GET',
		path: '/messages/query',
		query: ['transactionId', 'ids', 'page', 'perPage', 'include', 'fields'],
		riskLevel: 'read',
		description:
			'Read the messages of a transaction, newest first, or up to 100 messages by ID.',
		lists: 'csv',
		maps: { fields: 'fields.' },
	},
	'files.list': {
		method: 'GET',
		path: '/files/query',
		query: [
			'ids',
			'ownerId',
			'createdAtStart',
			'createdAtEnd',
			'page',
			'perPage',
			'include',
			'fields',
		],
		riskLevel: 'read',
		description: 'List files with the result of their malware check.',
		lists: 'csv',
		maps: { fields: 'fields.' },
	},
	'files.getDownloadUrl': {
		method: 'POST',
		path: '/file_downloads/create?expand=true',
		query: [],
		riskLevel: 'read',
		description: 'Get a link to download a file. It works for a short time.',
		lists: 'csv',
	},
	'fileAttachments.list': {
		method: 'GET',
		path: '/file_attachments/query',
		query: [
			'ids',
			'fileIds',
			'messageId',
			'listingId',
			'transactionId',
			'page',
			'perPage',
			'include',
			'fields',
		],
		riskLevel: 'read',
		description:
			'List where files are attached: to messages, listings or transactions.',
		lists: 'csv',
		maps: { fields: 'fields.' },
	},
	'events.list': {
		method: 'GET',
		path: '/events/query',
		query: [
			'startAfterSequenceId',
			'createdAtStart',
			'resourceId',
			'relatedResourceId',
			'eventTypes',
			'perPage',
			'fields',
		],
		riskLevel: 'read',
		description:
			'Read what happened on the marketplace, oldest first: new users, listings, transactions, messages and changes to them. Pass the last sequenceId as startAfterSequenceId for more. A live marketplace keeps 90 days, a test one 7.',
		lists: 'csv',
		maps: { fields: 'fields.' },
	},
} as const satisfies Record<string, Route>;
