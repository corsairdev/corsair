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
	/** Daylite leaves an empty list of results out of its answer. */
	search?: true;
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
		path: '/info',
		query: [],
		riskLevel: 'read',
		description:
			'Read which user and account this connection belongs to, and what it may do.',
	},
	'contacts.list': {
		method: 'GET',
		path: '/contacts',
		query: ['include_trash'],
		riskLevel: 'read',
		description:
			'List all contacts with their address and name. In a big database contacts.search is faster.',
	},
	'contacts.get': {
		method: 'GET',
		path: '/contacts/{id}',
		query: ['short_mode'],
		riskLevel: 'read',
		description: 'Read one contact. Daylite leaves empty fields out.',
		rename: { short_mode: 'short-mode' },
	},
	'contacts.search': {
		method: 'POST',
		path: '/contacts/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find contacts by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'contacts.create': {
		method: 'POST',
		path: '/contacts',
		query: [],
		riskLevel: 'write',
		description:
			'Create a contact. Categories, keywords and labels that are not there yet are made. The reply is the address of the new record.',
		tells: ['location'],
	},
	'contacts.update': {
		method: 'PATCH',
		path: '/contacts/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a contact. Fields you leave out stay. Lists take add and remove.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'contacts.delete': {
		method: 'DELETE',
		path: '/contacts/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a contact to the trash. Called again on one that is in the trash, it deletes it for good.',
		empty: true,
	},
	'companies.list': {
		method: 'GET',
		path: '/companies',
		query: ['include_trash'],
		riskLevel: 'read',
		description:
			'List all companies with their address and name. In a big database companies.search is faster.',
	},
	'companies.get': {
		method: 'GET',
		path: '/companies/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one company. Daylite leaves empty fields out.',
	},
	'companies.search': {
		method: 'POST',
		path: '/companies/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find companies by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'companies.create': {
		method: 'POST',
		path: '/companies',
		query: [],
		riskLevel: 'write',
		description:
			'Create a company. Categories, keywords and labels that are not there yet are made. The reply is the address of the new record.',
		tells: ['location'],
	},
	'companies.update': {
		method: 'PATCH',
		path: '/companies/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a company. Fields you leave out stay. Lists take add and remove.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'companies.delete': {
		method: 'DELETE',
		path: '/companies/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a company to the trash. Called again on one that is in the trash, it deletes it for good.',
		empty: true,
	},
	'opportunities.list': {
		method: 'GET',
		path: '/opportunities',
		query: ['include_trash'],
		riskLevel: 'read',
		description:
			'List all opportunities with their address and name. In a big database opportunities.search is faster.',
	},
	'opportunities.get': {
		method: 'GET',
		path: '/opportunities/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one opportunity. Daylite leaves empty fields out.',
	},
	'opportunities.search': {
		method: 'POST',
		path: '/opportunities/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find opportunities by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'opportunities.create': {
		method: 'POST',
		path: '/opportunities',
		query: [],
		riskLevel: 'write',
		description:
			'Create an opportunity. Categories and keywords that are not there yet are made. The reply is the address of the new record.',
		tells: ['location'],
	},
	'opportunities.update': {
		method: 'PATCH',
		path: '/opportunities/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change an opportunity. Fields you leave out stay. Lists take add and remove.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'opportunities.delete': {
		method: 'DELETE',
		path: '/opportunities/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move an opportunity to the trash. Called again on one that is in the trash, it deletes it for good.',
		empty: true,
	},
	'projects.list': {
		method: 'GET',
		path: '/projects',
		query: ['include_trash'],
		riskLevel: 'read',
		description:
			'List all projects with their address and name. In a big database projects.search is faster.',
	},
	'projects.get': {
		method: 'GET',
		path: '/projects/{id}',
		query: ['include_trash'],
		riskLevel: 'read',
		description: 'Read one project. Daylite leaves empty fields out.',
	},
	'projects.search': {
		method: 'POST',
		path: '/projects/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find projects by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'projects.create': {
		method: 'POST',
		path: '/projects',
		query: [],
		riskLevel: 'write',
		description:
			'Create a project. Categories and keywords that are not there yet are made. The reply is the address of the new record.',
		tells: ['location'],
	},
	'projects.update': {
		method: 'PATCH',
		path: '/projects/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a project. Fields you leave out stay. Lists take add and remove.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'projects.delete': {
		method: 'DELETE',
		path: '/projects/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a project to the trash. Called again on one that is in the trash, it deletes it for good.',
		empty: true,
	},
	'tasks.list': {
		method: 'GET',
		path: '/tasks',
		query: ['include_trash'],
		riskLevel: 'read',
		description:
			'List all tasks with their address and name. In a big database tasks.search is faster.',
	},
	'tasks.get': {
		method: 'GET',
		path: '/tasks/{id}',
		query: ['short_mode'],
		riskLevel: 'read',
		description: 'Read one task. Daylite leaves empty fields out.',
		rename: { short_mode: 'short-mode' },
	},
	'tasks.search': {
		method: 'POST',
		path: '/tasks/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find tasks by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'tasks.create': {
		method: 'POST',
		path: '/tasks',
		query: [],
		riskLevel: 'write',
		description:
			'Create a task. Categories and keywords that are not there yet are made. The reply is the address of the new record.',
		tells: ['location'],
	},
	'tasks.update': {
		method: 'PATCH',
		path: '/tasks/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a task. Fields you leave out stay. Lists take add and remove.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'tasks.delete': {
		method: 'DELETE',
		path: '/tasks/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a task to the trash. Called again on one that is in the trash, it deletes it for good. Its subtasks go along.',
		empty: true,
	},
	'appointments.list': {
		method: 'GET',
		path: '/appointments',
		query: ['include_trash'],
		riskLevel: 'read',
		description:
			'List all appointments with their address and name. In a big database appointments.search is faster.',
	},
	'appointments.get': {
		method: 'GET',
		path: '/appointments/{id}',
		query: ['short_mode'],
		riskLevel: 'read',
		description: 'Read one appointment. Daylite leaves empty fields out.',
		rename: { short_mode: 'short-mode' },
	},
	'appointments.search': {
		method: 'POST',
		path: '/appointments/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find appointments by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'appointments.create': {
		method: 'POST',
		path: '/appointments',
		query: [],
		riskLevel: 'write',
		description:
			'Put an appointment in the calendar. Nobody is invited: use appointments.changeInvitations for that. Give utc_start and utc_end, or local_start and local_end with a timezone. Categories and keywords that are not there yet are made. The reply is the address of the new record.',
		tells: ['location'],
	},
	'appointments.update': {
		method: 'PATCH',
		path: '/appointments/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change an appointment. Fields you leave out stay. Lists take add and remove. The people who are invited are not changed. Guests from outside may not hear of a new time or place: Daylite only says that users are notified. Check in Daylite, or tell them.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'appointments.delete': {
		method: 'DELETE',
		path: '/appointments/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move an appointment to the trash. Called again on one that is in the trash, it deletes it for good. Guests from outside may not hear of the cancellation: Daylite only says that users are notified. Check in Daylite, or tell them.',
		empty: true,
	},
	'notes.list': {
		method: 'GET',
		path: '/notes',
		query: ['include_trash'],
		riskLevel: 'read',
		description:
			'List all notes with their address and name. In a big database notes.search is faster.',
	},
	'notes.get': {
		method: 'GET',
		path: '/notes/{id}',
		query: ['short_mode'],
		riskLevel: 'read',
		description: 'Read one note. Daylite leaves empty fields out.',
		rename: { short_mode: 'short-mode' },
	},
	'notes.search': {
		method: 'POST',
		path: '/notes/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find notes by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'notes.create': {
		method: 'POST',
		path: '/notes',
		query: [],
		riskLevel: 'write',
		description:
			'Create a note. Categories and keywords that are not there yet are made. The reply is the address of the new record.',
		tells: ['location'],
	},
	'notes.update': {
		method: 'PATCH',
		path: '/notes/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a note. Fields you leave out stay. Lists take add and remove.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'notes.delete': {
		method: 'DELETE',
		path: '/notes/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a note to the trash. Called again on one that is in the trash, it deletes it for good.',
		empty: true,
	},
	'groups.list': {
		method: 'GET',
		path: '/groups',
		query: ['include_trash'],
		riskLevel: 'read',
		description:
			'List all groups with their address and name. In a big database groups.search is faster.',
	},
	'groups.get': {
		method: 'GET',
		path: '/groups/{id}',
		query: ['short_mode'],
		riskLevel: 'read',
		description: 'Read one group. Daylite leaves empty fields out.',
		rename: { short_mode: 'short-mode' },
	},
	'groups.search': {
		method: 'POST',
		path: '/groups/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find groups by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'groups.create': {
		method: 'POST',
		path: '/groups',
		query: [],
		riskLevel: 'write',
		description:
			'Create a group. Categories and keywords that are not there yet are made. The reply is the address of the new record.',
		tells: ['location'],
	},
	'groups.update': {
		method: 'PATCH',
		path: '/groups/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a group. Fields you leave out stay. Lists take add and remove.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/groups/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a group to the trash. Called again on one that is in the trash, it deletes it for good, with its subgroups.',
		empty: true,
	},
	'forms.list': {
		method: 'GET',
		path: '/forms',
		query: ['include_trash'],
		riskLevel: 'read',
		description:
			'List all forms with their address and name. In a big database forms.search is faster.',
	},
	'forms.get': {
		method: 'GET',
		path: '/forms/{id}',
		query: ['short_mode'],
		riskLevel: 'read',
		description: 'Read one form. Daylite leaves empty fields out.',
		rename: { short_mode: 'short-mode' },
	},
	'forms.search': {
		method: 'POST',
		path: '/forms/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find forms by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'forms.create': {
		method: 'POST',
		path: '/forms',
		query: [],
		riskLevel: 'write',
		description:
			'Fill in a form, based on a form definition. Keywords that are not there yet are made. The reply is the address of the new record.',
		tells: ['location'],
	},
	'forms.update': {
		method: 'PATCH',
		path: '/forms/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a form. Fields you leave out stay. Lists take add and remove.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'forms.delete': {
		method: 'DELETE',
		path: '/forms/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a form to the trash. Called again on one that is in the trash, it deletes it for good.',
		empty: true,
	},
	'files.list': {
		method: 'GET',
		path: '/files',
		query: ['include_trash'],
		riskLevel: 'read',
		description:
			'List all files with their address and name. In a big database files.search is faster.',
	},
	'files.get': {
		method: 'GET',
		path: '/files/{id}',
		query: ['short_mode'],
		riskLevel: 'read',
		description: 'Read one file. Daylite leaves empty fields out.',
		rename: { short_mode: 'short-mode' },
	},
	'files.search': {
		method: 'POST',
		path: '/files/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find files by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'files.update': {
		method: 'PATCH',
		path: '/files/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name, the note or the links of a file. Its content cannot be changed: upload a new file for that.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'files.delete': {
		method: 'DELETE',
		path: '/files/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a file to the trash. Called again on one that is in the trash, it deletes it for good.',
		empty: true,
	},
	'emails.list': {
		method: 'GET',
		path: '/emails',
		query: ['include_trash'],
		riskLevel: 'read',
		description:
			'List all emails with their address and name. In a big database emails.search is faster.',
	},
	'emails.get': {
		method: 'GET',
		path: '/emails/{id}',
		query: ['short_mode'],
		riskLevel: 'read',
		description: 'Read one email. Daylite leaves empty fields out.',
		rename: { short_mode: 'short-mode' },
	},
	'emails.search': {
		method: 'POST',
		path: '/emails/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find emails by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'emails.create': {
		method: 'POST',
		path: '/emails',
		query: [],
		riskLevel: 'write',
		description:
			'File an email that was sent or received elsewhere. Nothing is sent. Add its text with emails.setBody. Daylite does not notice when the same email is filed twice. Categories and keywords that are not there yet are made. The reply is the address of the new record.',
		tells: ['location'],
	},
	'emails.update': {
		method: 'PATCH',
		path: '/emails/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change an email. Fields you leave out stay. Lists take add and remove. Subject and people of an email can only be changed when Daylite is set to allow it.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'emails.delete': {
		method: 'DELETE',
		path: '/emails/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move an email to the trash. Called again on one that is in the trash, it deletes it for good.',
		empty: true,
	},
	'appointments.changeInvitations': {
		method: 'PATCH',
		path: '/appointments/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Invite people to an appointment, or take them off it. Users who are invited are notified. Guests from outside may not hear of it: Daylite only says that users are notified. Check in Daylite, or tell them.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'groups.changeSubgroups': {
		method: 'PATCH',
		path: '/groups/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Put groups under a group, or take them out. 32 at most, 5 levels deep.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'tasks.changeSubtasks': {
		method: 'PATCH',
		path: '/tasks/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Put tasks under a task, or take them out. 32 at most, 5 levels deep. When the task is done, they are marked done too.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'records.count': {
		method: 'POST',
		path: '/{type}/_search/_count',
		query: [],
		riskLevel: 'read',
		description:
			'Count the records that match a filter, without those in the trash. The filter is the same as for the search of that type. An empty one counts all.',
	},
	'records.listEmails': {
		method: 'GET',
		path: '/{type}/{id}/emails',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'List the emails that are linked to a record. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'records.setOwner': {
		method: 'PATCH',
		path: '/{type}/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give a record to another user. The owner may change its rights and is told about changes.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'trash.list': {
		method: 'GET',
		path: '/{type}/trash',
		query: [],
		riskLevel: 'read',
		description: 'List what is in the trash.',
	},
	'trash.get': {
		method: 'GET',
		path: '/{type}/trash/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one record that is in the trash.',
	},
	'trash.restore': {
		method: 'PATCH',
		path: '/{type}/{id}',
		query: [],
		riskLevel: 'write',
		description: 'Take a record out of the trash.',
		fixed: { trashed: false },
		tells: ['location'],
		mayBeEmpty: true,
	},
	'extraFields.list': {
		method: 'GET',
		path: '/{type}/extra_fields',
		query: [],
		riskLevel: 'read',
		description:
			'List the extra fields of a type of record with the names people gave them.',
	},
	'extraFields.rename': {
		method: 'PATCH',
		path: '/{type}/extra_fields',
		query: [],
		riskLevel: 'write',
		description:
			'Rename extra fields for everyone in the account. What is saved in them stays.',
		empty: true,
	},
	'images.delete': {
		method: 'DELETE',
		path: '/{type}/{id}/image',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete the picture of a contact or company for good.',
		empty: true,
	},
	'emails.searchBodies': {
		method: 'POST',
		path: '/emails/search',
		query: [],
		riskLevel: 'read',
		description:
			'Find emails by words in their text. Similar spellings match too. The best 25 come back, without those in the trash. Texts count as English unless you name the languages.',
		headers: { 'Accept-Language': 'languages' },
	},
	'emails.getTotals': {
		method: 'GET',
		path: '/emails/_meta',
		query: [],
		riskLevel: 'read',
		description:
			'Read how many emails there are and how big their texts are together, in bytes.',
	},
	'roles.list': {
		method: 'GET',
		path: '/roles',
		query: [],
		riskLevel: 'read',
		description:
			'List the roles: what a contact or company does in a company, opportunity or project.',
	},
	'roles.get': {
		method: 'GET',
		path: '/roles/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one of the roles: what a contact or company does in a company, opportunity or project.',
	},
	'roles.search': {
		method: 'POST',
		path: '/roles/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find roles: what a contact or company does in a company, opportunity or project by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'roles.create': {
		method: 'POST',
		path: '/roles',
		query: [],
		riskLevel: 'write',
		description:
			'Link a contact or company to a company, opportunity or project, with a title. The user should choose the type, so leave it out unless they did.',
		tells: ['location'],
	},
	'roles.update': {
		method: 'PATCH',
		path: '/roles/{id}',
		query: [],
		riskLevel: 'write',
		description: 'Change the type, title or department of a role.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'roles.delete': {
		method: 'DELETE',
		path: '/roles/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a role to the trash. Called again on one that is in the trash, it deletes it for good.',
		empty: true,
	},
	'roleTypes.list': {
		method: 'GET',
		path: '/role_types',
		query: ['entity', 'is_active'],
		riskLevel: 'read',
		description: 'List the types a role can have.',
	},
	'roleTypes.get': {
		method: 'GET',
		path: '/role_types/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one of the types a role can have.',
	},
	'roleTypes.search': {
		method: 'POST',
		path: '/role_types/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find types a role can have by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'roleTypes.create': {
		method: 'POST',
		path: '/role_types',
		query: [],
		riskLevel: 'write',
		description:
			'Create a type of role. Ask the user first, since everyone sees it.',
		tells: ['location'],
	},
	'roleTypes.update': {
		method: 'PATCH',
		path: '/role_types/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a type of role for everyone. A list of entities replaces the one that is there, and the types of record you leave out are switched off.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'roleTypes.delete': {
		method: 'DELETE',
		path: '/role_types/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a type of role for good.',
		empty: true,
	},
	'relationships.list': {
		method: 'GET',
		path: '/relationships',
		query: [],
		riskLevel: 'read',
		description:
			'List the relationships between two contacts or two companies.',
	},
	'relationships.get': {
		method: 'GET',
		path: '/relationships/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one of the relationships between two contacts or two companies.',
	},
	'relationships.search': {
		method: 'POST',
		path: '/relationships/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find relationships between two contacts or two companies by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'relationships.create': {
		method: 'POST',
		path: '/relationships',
		query: [],
		riskLevel: 'write',
		description: 'Link two contacts or two companies with each other.',
		tells: ['location'],
	},
	'relationships.update': {
		method: 'PATCH',
		path: '/relationships/{id}',
		query: [],
		riskLevel: 'write',
		description: 'Change the type or the details of a relationship.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'relationships.delete': {
		method: 'DELETE',
		path: '/relationships/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a relationship for good. The records it links stay.',
		empty: true,
	},
	'relationshipTypes.list': {
		method: 'GET',
		path: '/relationship_types',
		query: ['entity', 'is_active'],
		riskLevel: 'read',
		description: 'List the types a relationship can have.',
	},
	'relationshipTypes.get': {
		method: 'GET',
		path: '/relationship_types/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one of the types a relationship can have.',
	},
	'relationshipTypes.search': {
		method: 'POST',
		path: '/relationship_types/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find types a relationship can have by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'relationshipTypes.create': {
		method: 'POST',
		path: '/relationship_types',
		query: [],
		riskLevel: 'write',
		description:
			'Create a type of relationship, named in both directions. Ask the user first, since everyone sees it.',
		tells: ['location'],
	},
	'relationshipTypes.update': {
		method: 'PATCH',
		path: '/relationship_types/{id}',
		query: [],
		riskLevel: 'write',
		description: 'Change a type of relationship for everyone.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'resources.list': {
		method: 'GET',
		path: '/resources',
		query: [],
		riskLevel: 'read',
		description:
			'List the resources that appointments can book, such as rooms.',
	},
	'resources.get': {
		method: 'GET',
		path: '/resources/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one of the resources that appointments can book, such as rooms.',
	},
	'resources.search': {
		method: 'POST',
		path: '/resources/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find resources that appointments can book, such as rooms by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'resources.create': {
		method: 'POST',
		path: '/resources',
		query: [],
		riskLevel: 'write',
		description: 'Create a resource that appointments can book.',
		tells: ['location'],
	},
	'resources.update': {
		method: 'PATCH',
		path: '/resources/{id}',
		query: [],
		riskLevel: 'write',
		description: 'Change a resource.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'resources.delete': {
		method: 'DELETE',
		path: '/resources/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a resource for good. It is taken out of every appointment.',
		empty: true,
	},
	'formDefinitions.list': {
		method: 'GET',
		path: '/form_definitions',
		query: ['include_trash', 'entity', 'is_active'],
		riskLevel: 'read',
		description: 'List the form definitions, which forms are based on.',
	},
	'formDefinitions.get': {
		method: 'GET',
		path: '/form_definitions/{id}',
		query: ['short_mode'],
		riskLevel: 'read',
		description: 'Read one of the form definitions, which forms are based on.',
		rename: { short_mode: 'short-mode' },
	},
	'formDefinitions.create': {
		method: 'POST',
		path: '/form_definitions',
		query: [],
		riskLevel: 'write',
		description: 'Create a form definition with its fields, 64 at most.',
		tells: ['location'],
	},
	'formDefinitions.update': {
		method: 'PATCH',
		path: '/form_definitions/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a form definition for everyone, or add fields to it. A field whose name is there already is skipped. A list of entities replaces the one that is there. formDefinitions.removeFields takes fields out.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'formDefinitions.delete': {
		method: 'DELETE',
		path: '/form_definitions/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a form definition to the trash. Called again on one that is in the trash, it deletes it for good.',
		empty: true,
	},
	'formDefinitions.removeFields': {
		method: 'PATCH',
		path: '/form_definitions/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take fields out of a form definition that everyone uses. Daylite does not say what happens to the answers that forms already hold in them, so read those forms with forms.search first.',
		tells: ['location'],
		mayBeEmpty: true,
	},
	'users.list': {
		method: 'GET',
		path: '/users',
		query: [],
		riskLevel: 'read',
		description: 'List the users.',
	},
	'users.get': {
		method: 'GET',
		path: '/users/{id}',
		query: ['short_mode'],
		riskLevel: 'read',
		description: 'Read one of the users.',
		rename: { short_mode: 'short-mode' },
	},
	'teams.list': {
		method: 'GET',
		path: '/teams',
		query: [],
		riskLevel: 'read',
		description: 'List the teams.',
	},
	'teams.get': {
		method: 'GET',
		path: '/teams/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one of the teams.',
	},
	'pipelines.list': {
		method: 'GET',
		path: '/pipelines',
		query: [],
		riskLevel: 'read',
		description: 'List the pipelines with their stages.',
	},
	'pipelines.get': {
		method: 'GET',
		path: '/pipelines/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one of the pipelines with their stages.',
	},
	'pipelineStages.list': {
		method: 'GET',
		path: '/pipeline_stages',
		query: [],
		riskLevel: 'read',
		description: 'List the stages of the pipelines.',
	},
	'pipelineStages.get': {
		method: 'GET',
		path: '/pipeline_stages/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one of the stages of the pipelines.',
	},
	'users.search': {
		method: 'POST',
		path: '/users/_search',
		query: ['full_records', 'limit', 'start'],
		riskLevel: 'read',
		description:
			'Find users by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page.',
		rename: { full_records: 'full-records' },
		search: true,
	},
	'categories.list': {
		method: 'GET',
		path: '/categories',
		query: ['entity', 'is_active'],
		riskLevel: 'read',
		description: 'List the categories of a type of record.',
	},
	'categories.get': {
		method: 'GET',
		path: '/categories/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one of the categories.',
	},
	'categories.delete': {
		method: 'DELETE',
		path: '/categories/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a category for good. Records that had it are left without one.',
		empty: true,
	},
	'keywords.list': {
		method: 'GET',
		path: '/keywords',
		query: ['entity', 'is_active'],
		riskLevel: 'read',
		description: 'List the keywords of a type of record.',
	},
	'keywords.get': {
		method: 'GET',
		path: '/keywords/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one of the keywords.',
	},
	'keywords.delete': {
		method: 'DELETE',
		path: '/keywords/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a keyword for good. It is taken off every record.',
		empty: true,
	},
	'labels.list': {
		method: 'GET',
		path: '/labels/{label_type}',
		query: [],
		riskLevel: 'read',
		description:
			'List the labels for emails, phone numbers, addresses and the like.',
	},
	'companyTypes.list': {
		method: 'GET',
		path: '/companies/types',
		query: [],
		riskLevel: 'read',
		description: 'List the types a company can have.',
	},
	'industries.list': {
		method: 'GET',
		path: '/companies/industries',
		query: [],
		riskLevel: 'read',
		description: 'List the industries a company can have.',
	},
	'regions.list': {
		method: 'GET',
		path: '/companies/regions',
		query: [],
		riskLevel: 'read',
		description: 'List the regions a company can have.',
	},
	'opportunityTypes.list': {
		method: 'GET',
		path: '/opportunities/types',
		query: [],
		riskLevel: 'read',
		description: 'List the types an opportunity can have.',
	},
	'webhookSubscriptions.list': {
		method: 'GET',
		path: '/subscriptions',
		query: [],
		riskLevel: 'read',
		description:
			'List the webhooks of the account. Only the host of each address shows.',
		maskUrls: ['*.target_url'],
	},
	'webhookSubscriptions.get': {
		method: 'GET',
		path: '/subscriptions/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one webhook. Only the host of its address shows.',
		maskUrls: ['target_url'],
	},
	'webhookSubscriptions.create': {
		method: 'POST',
		path: '/subscriptions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Let Daylite call an address of yours when a record is created, changed, moved to the trash or deleted. It sends only the address of the record, without a signature and without the kind of event: use an address for each event.',
		tells: ['self'],
	},
	'webhookSubscriptions.delete': {
		method: 'DELETE',
		path: '/subscriptions/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a webhook.',
		empty: true,
	},
} as const satisfies Record<string, Route>;
