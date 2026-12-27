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
	/** An empty list is an answer here: there was nothing to change. */
	noneIsDone?: true;
	/** A field of a 200 that says that it went wrong, when it is filled or has this value. */
	fault?: Readonly<{
		field: string;
		is?: string | boolean;
		say: string;
		status?: number;
	}>;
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
		path: '/me',
		query: [],
		riskLevel: 'read',
		description: 'Read which user and account this connection belongs to.',
	},
	'tables.list': {
		method: 'GET',
		path: '/tables',
		query: [],
		riskLevel: 'read',
		description:
			'List the tables of the account, with where they come from: QuickBooks, Xero, Method or Custom. Tables where canCreate, canUpdate and canDelete are false can only be read.',
	},
	'tables.getFields': {
		method: 'GET',
		path: '/tables/{table}/fields',
		query: [],
		riskLevel: 'read',
		description:
			'List the fields of a table: their type, if they are required, and if they can be set or changed. Look here before you write.',
	},
	'records.query': {
		method: 'GET',
		path: '/tables/{table}',
		query: ['apply', 'select', 'filter', 'orderby', 'top', 'skip', 'skiptoken'],
		riskLevel: 'read',
		description:
			'Find records in a table, or count and sum them. nextLink is null on the last page. Otherwise it holds the skip or skiptoken for the next one.',
		csv: ['select'],
	},
	'records.get': {
		method: 'GET',
		path: '/tables/{table}/{recordId}',
		query: ['select', 'expand'],
		riskLevel: 'read',
		description:
			'Read one record. expand adds the lines of a table that belongs to it, such as InvoiceLine for an invoice, 50 at most.',
		csv: ['select'],
	},
	'records.count': {
		method: 'GET',
		path: '/tables/{table}/count',
		query: ['filter'],
		riskLevel: 'read',
		description: 'Count the records in a table that match a filter.',
	},
	'leads.create': {
		method: 'POST',
		path: '/tables/Customer',
		query: [],
		riskLevel: 'write',
		description:
			'Create a lead. Method makes its contact as well: find it with a filter on Entity_RecordID. Leads are not sent to QuickBooks or Xero. The account decides which fields are required. A field the table does not have is refused before anything is sent. The reply is the RecordID of the new one. Routines that are set up in the account may react to it.',
		fixed: { IsLeadStatusOnly: true },
	},
	'contacts.create': {
		method: 'POST',
		path: '/tables/Contacts',
		query: [],
		riskLevel: 'write',
		description:
			'Add another person to a customer, lead or vendor that is there already. Link them with Entity_RecordID. For a new lead use leads.create. The main contact of a customer may be sent to QuickBooks, and with QuickBooks Desktop a second one too. A field the table does not have is refused before anything is sent. The reply is the RecordID of the new one. Routines that are set up in the account may react to it.',
	},
	'contacts.update': {
		method: 'PATCH',
		path: '/tables/Contacts/{recordId}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a contact. Only the fields you send change. Consent, portal access and the company it belongs to are changed with records.update. The main contact of a customer may be sent to QuickBooks, and with QuickBooks Desktop a second one too. A field the table does not have is refused before anything is sent. Routines that are set up in the account may react to it.',
		empty: true,
	},
	'activities.create': {
		method: 'POST',
		path: '/tables/Activity',
		query: [],
		riskLevel: 'write',
		description:
			'Log a call, note or to-do. Send both Contacts_RecordID and Entity_RecordID, or it does not show in the history of the company. The text goes in Comments and the time in DueDateStart. Copy ActivityType_RecordID from an activity of the same kind. A field the table does not have is refused before anything is sent. The reply is the RecordID of the new one. Routines that are set up in the account may react to it.',
	},
	'activities.update': {
		method: 'PATCH',
		path: '/tables/Activity/{recordId}',
		query: [],
		riskLevel: 'write',
		description:
			'Change an activity. Only the fields you send change. A field the table does not have is refused before anything is sent. Routines that are set up in the account may react to it.',
		empty: true,
	},
	'records.create': {
		method: 'POST',
		path: '/tables/{table}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a record in any table, such as a customer, estimate, invoice or payment. Lines go along in a list named after their table with two underscores, such as __InvoiceLine, 50 at most. Records of QuickBooks and Xero tables are sent there by themselves. By its name, IsToBeEmailed puts an invoice or estimate in line to be emailed to the customer: set it only when the user asks for that. IsOptOutOfMarketing and IsOptOutOfBilling hold what a person agreed to: false means that they get those emails again. Tables of users, roles, permissions and API keys are refused. A field the table does not have is refused before anything is sent. The reply is the RecordID of the new one. Routines that are set up in the account may react to it.',
	},
	'records.update': {
		method: 'PATCH',
		path: '/tables/{table}/{recordId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a record in any table. Only the fields you send change. Lines in a list such as __InvoiceLine are changed when they have a RecordID and added when they have none. Lines you leave out stay. Records of QuickBooks and Xero tables are sent there by themselves. By its name, IsToBeEmailed puts an invoice or estimate in line to be emailed to the customer: set it only when the user asks for that. IsOptOutOfMarketing and IsOptOutOfBilling hold what a person agreed to: false means that they get those emails again. Tables of users, roles, permissions and API keys are refused. A field the table does not have is refused before anything is sent. Routines that are set up in the account may react to it.',
		empty: true,
	},
	'records.delete': {
		method: 'DELETE',
		path: '/tables/{table}/{recordId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a record from a table. It cannot be brought back. For customers Method says: with QuickBooks Online a delete only makes the customer inactive and adds "Deleted" to the name, and with QuickBooks Desktop one with transactions cannot be deleted. Invoices of a deleted customer and activities of a deleted contact stay, without their link. An invoice is probably deleted in QuickBooks too. Tables of users, roles, permissions and API keys are refused.',
		empty: true,
	},
	'records.sync': {
		method: 'POST',
		path: '/tables/{table}/{recordId}/Sync',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send a record to QuickBooks or Xero now. For invoices and estimates it also works out the total. Records are sent by themselves, so this is only for when it cannot wait.',
		empty: true,
	},
	'files.list': {
		method: 'GET',
		path: '/files',
		query: ['table', 'recordId'],
		riskLevel: 'read',
		description: 'List the files attached to a record.',
	},
	'files.getUrl': {
		method: 'GET',
		path: '/files/{fileId}/url',
		query: [],
		riskLevel: 'read',
		description:
			'Get a download link for a file. It works for 20 minutes, for anyone who has it.',
	},
	'files.setAttachToEmail': {
		method: 'PUT',
		path: '/files/{fileId}/link',
		query: [],
		riskLevel: 'destructive',
		description:
			'Say whether a file goes along when its record is emailed to someone.',
		empty: true,
	},
	'files.delete': {
		method: 'DELETE',
		path: '/files/{fileId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a file.',
		empty: true,
	},
} as const satisfies Record<string, Route>;
