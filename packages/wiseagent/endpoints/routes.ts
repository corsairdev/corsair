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
	/** A finished change answers with at least one of these fields. */
	tells?: readonly string[];
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** The reply is a file. It comes back as base64 with its type and size. */
	binary?: true;
};

export const routes = {
	'account.get': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getUser',
		query: [],
		riskLevel: 'read',
		description: 'Read who this connection acts for.',
	},
	'pipelines.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getPipelines',
		query: [],
		riskLevel: 'read',
		description: 'List the pipelines a contact can be on.',
	},
	'sources.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getSources',
		query: [],
		riskLevel: 'read',
		description: 'List the sources contacts come from.',
	},
	'team.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getTeam',
		query: [],
		riskLevel: 'read',
		description: 'List the team members of the account.',
	},
	'team.listOutside': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getOutsideTeam',
		query: [],
		riskLevel: 'read',
		description: 'List the people outside the team who can get leads.',
	},
	'contacts.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getContacts',
		query: [
			'email',
			'phone',
			'categories',
			'categoryAll',
			'firstName',
			'lastName',
			'nameQuery',
			'sources',
			'dtupdated',
			'DateUpdatedUTC',
			'page',
			'page_size',
		],
		riskLevel: 'read',
		description:
			'List the contacts, or find them by one of email, phone, categories, name or nameQuery. The page is full when there are more.',
		csv: ['categories', 'sources'],
	},
	'contacts.count': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getContactsCount',
		query: [
			'email',
			'phone',
			'categories',
			'categoryAll',
			'firstName',
			'lastName',
			'nameQuery',
			'sources',
			'dtupdated',
			'DateUpdatedUTC',
		],
		riskLevel: 'read',
		description:
			'Count the contacts that match, with the same filters as contacts.list.',
		csv: ['categories', 'sources'],
	},
	'contacts.get': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getSingleContact',
		query: ['clientID'],
		riskLevel: 'read',
		description: 'Read one contact or vendor.',
	},
	'contacts.create': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=webcontact',
		query: [],
		riskLevel: 'write',
		description:
			"Create a contact. One that is there already is not changed, but gets the new phone numbers and emails: NewContact is false then. The account's automations may message the contact.",
		tells: ['success'],
		form: true,
	},
	'contacts.update': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=updateContact',
		query: [],
		riskLevel: 'write',
		description:
			"Change a contact. Fields you leave out stay. The account's automations may message the contact.",
		tells: ['Success', 'success'],
		form: true,
	},
	'contacts.assign': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=updateContact',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give a contact to a team member, or to someone outside the team by email. Someone outside then sees the contact, and their own lead rules run. With Reassignment the other team members lose it.',
		tells: ['Success', 'success'],
		form: true,
	},
	'contacts.markDoNotCall': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=updateContact',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark a contact as do not call. The API cannot take the mark away again.',
		tells: ['Success', 'success'],
		form: true,
	},
	'contactAddresses.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getClientAddresses',
		query: ['ClientID'],
		riskLevel: 'read',
		description:
			'List the extra addresses of a contact. The main one is in contacts.get.',
	},
	'contactAddresses.create': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=addClientAddress',
		query: [],
		riskLevel: 'write',
		description:
			'Add an extra address to a contact, such as a home they liked.',
		tells: ['success'],
		form: true,
	},
	'contactCustomFields.create': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=addClientCustom',
		query: [],
		riskLevel: 'write',
		description:
			'Add a custom field with its value to a contact. A contact can have each name once.',
		tells: ['success'],
		form: true,
	},
	'contactNotes.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getContactNotes',
		query: [
			'ClientID',
			'NoteID',
			'categories',
			'subject',
			'date',
			'page',
			'page_size',
		],
		riskLevel: 'read',
		description:
			'List the notes of a contact or vendor. A note can contain HTML.',
		csv: ['categories'],
	},
	'contactNotes.create': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=addContactNote',
		query: [],
		riskLevel: 'write',
		description: 'Add the same note to one or more contacts or vendors.',
		tells: ['success'],
		form: true,
	},
	'contactNotes.update': {
		method: 'PUT',
		path: '/http/webconnect.asp?requestType=updateContactNote',
		query: [],
		riskLevel: 'write',
		description:
			'Replace the text and the subject of a note. A locked note cannot be changed.',
		tells: ['success'],
		form: true,
	},
	'contactNotes.setCategories': {
		method: 'PUT',
		path: '/http/webconnect.asp?requestType=updateContactNoteCategories',
		query: [],
		riskLevel: 'write',
		description:
			'Set the categories of a note. A locked note cannot be changed.',
		tells: ['success'],
		form: true,
	},
	'contactNotes.delete': {
		method: 'DELETE',
		path: '/http/webconnect.asp?requestType=removeContactNote',
		query: ['noteID', 'vendor'],
		riskLevel: 'destructive',
		description: 'Delete a note. A locked note cannot be deleted.',
		tells: ['success'],
	},
	'categories.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getAllCategoriesWithCount',
		query: [],
		riskLevel: 'read',
		description: 'List the categories with the number of contacts in each.',
	},
	'categories.count': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getCategoryClientCount',
		query: ['category'],
		riskLevel: 'read',
		description: 'Count the contacts in a category.',
	},
	'categories.create': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=addCategories',
		query: [],
		riskLevel: 'write',
		description: 'Create categories.',
		tells: ['success'],
		form: true,
	},
	'categories.addContacts': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=addClientsToCategory',
		query: [],
		riskLevel: 'write',
		description:
			"Put contacts in a category. The account's automations may message the contact.",
		tells: ['success'],
		form: true,
	},
	'categories.removeContacts': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=removeClientsFromCategory',
		query: [],
		riskLevel: 'write',
		description: 'Take contacts out of a category.',
		tells: ['success'],
		form: true,
	},
	'vendors.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getVendors',
		query: ['email', 'phone', 'types', 'nameQuery', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the vendors, such as lenders and inspectors, or find them by one of email, phone, types or nameQuery.',
		csv: ['types'],
	},
	'calls.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=calls',
		query: [
			'clientId',
			'callId',
			'page',
			'page_size',
			'orderByNextContactDate',
		],
		riskLevel: 'read',
		description: 'List the calls to make for a contact, or read one call.',
	},
	'calls.create': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=calls',
		query: [],
		riskLevel: 'write',
		description: 'Put a call to a contact on the call list.',
		tells: ['success'],
		form: true,
	},
	'calls.update': {
		method: 'PUT',
		path: '/http/webconnect.asp?requestType=calls',
		query: [],
		riskLevel: 'write',
		description: 'Change a call, or mark it as made.',
		tells: ['success'],
		form: true,
	},
	'calls.delete': {
		method: 'DELETE',
		path: '/http/webconnect.asp?requestType=calls',
		query: ['CallId'],
		riskLevel: 'destructive',
		description: 'Delete a call from the call list.',
		tells: ['success'],
	},
	'tasks.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=tasks',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the tasks. A CompletedDate in 1900 means that the task is not done.',
	},
	'tasks.create': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=tasks',
		query: [],
		riskLevel: 'write',
		description: 'Create a task.',
		tells: ['success'],
		form: true,
	},
	'tasks.update': {
		method: 'PUT',
		path: '/http/webconnect.asp?requestType=tasks',
		query: [],
		riskLevel: 'write',
		description: 'Change a task, or mark it as done.',
		tells: ['success'],
		form: true,
	},
	'tasks.delete': {
		method: 'DELETE',
		path: '/http/webconnect.asp?requestType=tasks',
		query: ['TaskID'],
		riskLevel: 'destructive',
		description: 'Delete a task.',
		tells: ['success'],
	},
	'calendar.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getCalendar',
		query: ['startDate', 'endDate'],
		riskLevel: 'read',
		description:
			'List the events between two times. Repeating events come as single ones. Attendees hold contacts with a C and vendors with a V in front.',
	},
	'calendar.createEvent': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=addPlannerEvent',
		query: [],
		riskLevel: 'write',
		description: 'Add an event to the calendar of the user.',
		tells: ['success'],
		form: true,
	},
	'properties.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getProperties',
		query: ['showArchived', 'page', 'page_size'],
		riskLevel: 'read',
		description: 'List the properties, newest first.',
	},
	'properties.get': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getProperty',
		query: ['propertyID', 'MLS', 'StreetNum', 'Street', 'State', 'PostalCode'],
		riskLevel: 'read',
		description: 'Read one property, by its ID, MLS number or address.',
	},
	'properties.create': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=addProperty',
		query: [],
		riskLevel: 'write',
		description: 'Create a property.',
		tells: ['data'],
		form: true,
	},
	'properties.update': {
		method: 'PUT',
		path: '/http/webconnect.asp?requestType=updateProperty',
		query: [],
		riskLevel: 'write',
		description:
			'Change a property. Only the fields you send change, but its street and number are always needed.',
		tells: ['data'],
		form: true,
	},
	'properties.delete': {
		method: 'DELETE',
		path: '/http/webconnect.asp?requestType=deleteProperty',
		query: ['propertyID'],
		riskLevel: 'destructive',
		description:
			'Delete a property. To put it away, set Archive with properties.update.',
		tells: ['success'],
	},
	'properties.addPhotos': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=addPropertyPhoto',
		query: [],
		riskLevel: 'write',
		description: 'Add photos to a property.',
		tells: ['data'],
		form: true,
	},
	'properties.connectContact': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=addPropertyConnection',
		query: [],
		riskLevel: 'write',
		description: 'Link a contact to a property.',
		tells: ['data'],
		form: true,
	},
	'searchProfiles.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getPropertySearchCriteriaList',
		query: ['clientID'],
		riskLevel: 'read',
		description: 'List what a contact is looking for in a property.',
	},
	'searchProfiles.get': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getPropertySearchCriteria',
		query: ['SearchID'],
		riskLevel: 'read',
		description:
			'Read one search profile. An empty answer means that it is not there.',
		mayBeEmpty: true,
	},
	'searchProfiles.create': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=addPropertySearchCriteria',
		query: [],
		riskLevel: 'write',
		description: 'Save what a contact is looking for in a property.',
		tells: ['success'],
		form: true,
		fixed: { propInfo: 1 },
	},
	'searchProfiles.update': {
		method: 'PUT',
		path: '/http/webconnect.asp?requestType=updatePropertySearchCriteria',
		query: [],
		riskLevel: 'write',
		description:
			'Change a search profile. Wise Agent does not say what happens to fields you leave out, so read it first and send them all, the empty ones too.',
		tells: ['success'],
		form: true,
		fixed: { propInfo: 1 },
	},
	'programs.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getPrograms',
		query: [],
		riskLevel: 'read',
		description:
			'List the marketing programs, which send emails and tasks over time.',
	},
	'programs.addContacts': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=addClientsToMarketingProgram',
		query: [],
		riskLevel: 'destructive',
		description:
			'Put contacts on a marketing program. It then sends them its emails and texts by itself. The API cannot take them off again.',
		tells: ['success'],
		form: true,
	},
	'contents.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=Content',
		query: ['Category'],
		riskLevel: 'read',
		description: 'List the email templates. The HTML comes with contents.get.',
	},
	'contents.get': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=Content',
		query: ['ContentId'],
		riskLevel: 'read',
		description: 'Read one email template with its HTML.',
	},
	'contents.listCategories': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=ContentCategories',
		query: [],
		riskLevel: 'read',
		description: 'List the categories of the email templates.',
	},
	'contents.create': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=content',
		query: [],
		riskLevel: 'write',
		description: 'Create an email template. Nothing is sent.',
		tells: ['success'],
		form: true,
	},
	'contents.replace': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=content',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace an email template. Later emails that use it have the new text. Send all of it.',
		tells: ['success'],
		form: true,
	},
	'transactions.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getTransactionNames',
		query: [],
		riskLevel: 'read',
		description:
			'List the transactions. A CompletedDate in 1900 means that it is not completed.',
	},
	'transactions.listNotes': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=getTransactionNotes',
		query: ['transactionID'],
		riskLevel: 'read',
		description: 'List the notes of a transaction.',
	},
	'files.attach': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=attachFile',
		query: [],
		riskLevel: 'write',
		description:
			'Attach a file of up to 20 MB to a contact or a transaction, from a public address. One with the same name gets a number behind it.',
		tells: ['data'],
		form: true,
	},
	'webhookSubscriptions.list': {
		method: 'GET',
		path: '/http/webconnect.asp?requestType=webhooks',
		query: [],
		riskLevel: 'read',
		description: 'List the webhooks. Only the host of each address shows.',
		maskUrls: ['Data.*.Url'],
	},
	'webhookSubscriptions.create': {
		method: 'POST',
		path: '/http/webconnect.asp?requestType=webhooks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Let Wise Agent call an address of yours for one kind of event. It sends the event and the IDs, without a signature.',
		tells: ['success'],
		form: true,
	},
	'webhookSubscriptions.replace': {
		method: 'PUT',
		path: '/http/webconnect.asp?requestType=webhooks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a webhook: its event, its address and if it is active.',
		tells: ['success'],
		form: true,
	},
	'webhookSubscriptions.delete': {
		method: 'DELETE',
		path: '/http/webconnect.asp?requestType=webhooks',
		query: ['WebhookID'],
		riskLevel: 'destructive',
		description: 'Delete a webhook.',
		tells: ['success'],
	},
} as const satisfies Record<string, Route>;
