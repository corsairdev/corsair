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
	/** The input fields that go out as a form. The body is JSON without this. */
	form?: readonly string[];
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
	/** The other address the reference gives. Asked when the first does not exist. */
	alternate?: string;
	/** The record can come in a list of one. */
	single?: true;
	/** Input field, and the field of every row that has to agree with it. */
	matches?: Readonly<Record<string, string>>;
	/** The work goes on in the background. The reply only says that it was taken. */
	accepted?: true;
	/** The read whose record goes back whole with the change. */
	saved?: string;
	/** Email addresses this writes to, so they can not be placeholders. */
	mails?: readonly string[];
	/** Fields of the saved record without which it is not sent back. */
	links?: readonly string[];
	/** The reply is a file. It comes back as base64 with its type and size. */
	binary?: true;
};

export const routes = {
	'contacts.list': {
		method: 'POST',
		path: '/panel/subscribers',
		query: [],
		riskLevel: 'read',
		description:
			'List contacts. The last record of a page has the cursor of the next one.',
		form: ['page_size', 'sort_key', 'cursor'],
	},
	'contacts.get': {
		method: 'GET',
		path: '/panel/subscribers/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one contact.',
		single: true,
		matches: { id: 'id' },
	},
	'contacts.getByEmail': {
		method: 'GET',
		path: '/panel/subscribers/contact-by-email/{email}',
		query: [],
		riskLevel: 'read',
		description:
			'Find the contact with an email address. Capital letters count. The answer is null when EngageBay returns nobody.',
		single: true,
	},
	'contacts.search': {
		method: 'GET',
		path: '/search?type=Subscriber',
		query: ['q', 'page_size'],
		riskLevel: 'read',
		description:
			'Search contacts for a word in the fields EngageBay itself has, not in custom fields. At most 100 come back. There is no second page.',
	},
	'contacts.create': {
		method: 'POST',
		path: '/panel/subscribers/subscriber',
		query: [],
		riskLevel: 'write',
		description:
			'Create a contact. EngageBay tells contacts apart by their email address, so look with contacts.getByEmail first. The contact can then get broadcasts of the account. Automations of the account can start on this and message the contact. EngageBay can raise the fee of the plan when the account holds more data.',
		mayBeEmpty: true,
		tells: ['id', 'owner_id', 'name', 'email', 'score'],
	},
	'contacts.createBatch': {
		method: 'POST',
		path: '/panel/subscribers/subscriber-batch',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create up to 100 contacts in the background. Success means that EngageBay took the list, not that the contacts are there: look with contacts.getByEmail some minutes later. Only one batch can run at a time. Automations of the account can start on this and message the contact. EngageBay can raise the fee of the plan when the account holds more data.',
		accepted: true,
	},
	'contacts.update': {
		method: 'PUT',
		path: '/panel/subscribers/update-partial',
		query: [],
		riskLevel: 'write',
		description:
			'Change or add fields of a contact. Fields you leave out stay. A phone, website or email of the same subtype is replaced. Nothing can be removed here, and the score and tags have calls of their own. After a new primary email address, emails go there. Automations of the account can start on this and message the contact.',
		mayBeEmpty: true,
		matches: { 'body.id': 'id' },
		tells: ['id', 'owner_id', 'name', 'email', 'score'],
	},
	'contacts.delete': {
		method: 'DELETE',
		path: '/panel/subscribers/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a contact. It stays in the Trash of EngageBay for 30 days, where people can bring it back. Then it is gone for good.',
		empty: true,
	},
	'contacts.setOwner': {
		method: 'POST',
		path: '/panel/subscribers/update-owner-by-email',
		query: ['subscriberId', 'ownerEmail'],
		riskLevel: 'write',
		description:
			'Give a contact to another user of the account. Automations of the account can start on this and message the contact.',
		matches: { subscriberId: 'id' },
		tells: ['id', 'owner_id', 'name', 'email', 'score'],
	},
	'contacts.addScore': {
		method: 'POST',
		path: '/panel/subscribers/add-score/{email}/{score}',
		query: [],
		riskLevel: 'write',
		description:
			'Add to or change the lead score of a contact. EngageBay does not say if the number is added or replaces the score, so read the contact before and after, and do not send it twice. Automations of the account can start on this and message the contact.',
		empty: true,
		form: [],
	},
	'contacts.listTags': {
		method: 'GET',
		path: '/panel/subscribers/get-tags-by-id/{contactId}',
		query: [],
		riskLevel: 'read',
		description: 'List the tags of a contact.',
	},
	'contacts.listTagsByEmail': {
		method: 'POST',
		path: '/panel/subscribers/get-tags/{email}',
		query: [],
		riskLevel: 'read',
		description: 'List the tags of the contact with an email address.',
		form: [],
	},
	'contacts.addTags': {
		method: 'POST',
		path: '/panel/subscribers/contact/tags/add2/{contactId}',
		query: [],
		riskLevel: 'write',
		description:
			'Put tags on a contact. The tags it has stay. Automations of the account can start on this and message the contact.',
		empty: true,
	},
	'contacts.addTagsByEmail': {
		method: 'POST',
		path: '/panel/subscribers/email/tags/add',
		query: [],
		riskLevel: 'write',
		description:
			'Put tags on the contact with an email address. The tags it has stay. Automations of the account can start on this and message the contact.',
		empty: true,
		form: ['email', 'tags'],
	},
	'contacts.removeTags': {
		method: 'POST',
		path: '/panel/subscribers/contact/tags/delete/{contactId}',
		query: [],
		riskLevel: 'write',
		description:
			'Take tags off a contact. Automations of the account can start on this and message the contact.',
		empty: true,
	},
	'contacts.removeTagsByEmail': {
		method: 'POST',
		path: '/panel/subscribers/email/tags/delete',
		query: [],
		riskLevel: 'write',
		description:
			'Take tags off the contact with an email address. A tag it does not have is passed over. Automations of the account can start on this and message the contact.',
		empty: true,
		form: ['email', 'tags'],
	},
	'contacts.listNotes': {
		method: 'GET',
		path: '/panel/notes/{contactId}',
		query: ['page_size', 'sort_key', 'cursor'],
		riskLevel: 'read',
		description:
			'List the notes on a contact. The text of a note is HTML. The last record of a page has the cursor of the next one.',
		matches: { contactId: 'parentId' },
	},
	'contacts.listCalls': {
		method: 'GET',
		path: '/panel/call-logs',
		query: ['contact_id', 'page_size', 'sort_key', 'cursor'],
		riskLevel: 'read',
		description:
			'List the calls with a contact, with the address of the recording where there is one. The last record of a page has the cursor of the next one.',
		matches: { contact_id: 'contact_id' },
	},
	'companies.list': {
		method: 'POST',
		path: '/panel/companies',
		query: [],
		riskLevel: 'read',
		description:
			'List companies. The last record of a page has the cursor of the next one.',
		form: ['page_size', 'sort_key', 'cursor'],
	},
	'companies.get': {
		method: 'GET',
		path: '/panel/companies/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one company.',
		matches: { id: 'id' },
	},
	'companies.search': {
		method: 'GET',
		path: '/search?type=Company',
		query: ['q', 'page_size'],
		riskLevel: 'read',
		description:
			'Search companies for a word in the fields EngageBay itself has, not in custom fields. At most 100 come back. There is no second page.',
	},
	'companies.create': {
		method: 'POST',
		path: '/panel/companies/company',
		query: [],
		riskLevel: 'write',
		description:
			'Create a company. EngageBay does not say what happens when there is one with the same name or website, so search first. Automations of the account can start on this. EngageBay can raise the fee of the plan when the account holds more data.',
		mayBeEmpty: true,
		tells: ['id', 'owner_id', 'name', 'name_sort', 'url'],
	},
	'companies.update': {
		method: 'PUT',
		path: '/panel/companies/update-partial',
		query: [],
		riskLevel: 'write',
		description:
			'Change or add fields of a company. Fields you leave out stay. A phone or email of the same subtype is replaced. Nothing can be removed here. Automations of the account can start on this.',
		mayBeEmpty: true,
		matches: { 'body.id': 'id' },
		tells: ['id', 'owner_id', 'name', 'name_sort', 'url'],
	},
	'companies.delete': {
		method: 'DELETE',
		path: '/panel/companies/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a company. It stays in the Trash of EngageBay for 30 days, where people can bring it back. Then it is gone for good.',
		empty: true,
	},
	'companies.addContact': {
		method: 'POST',
		path: '/panel/companies/{companyId}/add-contact-by-contactId',
		query: [],
		riskLevel: 'write',
		description: 'Link a contact to a company.',
		empty: true,
		form: ['companyId', 'contactId'],
	},
	'companies.addContactByEmail': {
		method: 'POST',
		path: '/panel/companies/{companyId}/add-contact-by-contactEmail',
		query: [],
		riskLevel: 'write',
		description: 'Link the contact with an email address to a company.',
		empty: true,
		form: ['companyId', 'contactEmail'],
	},
	'deals.list': {
		method: 'POST',
		path: '/panel/deals',
		query: [],
		riskLevel: 'read',
		description:
			'List the deals of one track. Without track_id only those of the default track come back, so go through tracks.list for all deals. The last record of a page has the cursor of the next one.',
		matches: { track_id: 'track_id' },
		form: ['page_size', 'sort_key', 'cursor', 'track_id'],
	},
	'deals.get': {
		method: 'GET',
		path: '/panel/deals/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one deal. closed_date is in seconds.',
		matches: { id: 'id' },
	},
	'deals.search': {
		method: 'GET',
		path: '/search?type=Deal',
		query: ['q', 'page_size'],
		riskLevel: 'read',
		description:
			'Search deals for a word in their name or amount, in all tracks. At most 100 come back. There is no second page.',
	},
	'deals.create': {
		method: 'POST',
		path: '/panel/deals/deal',
		query: [],
		riskLevel: 'write',
		description:
			'Create a deal. To link it to a contact use deals.createForContact. Automations of the account can start on this and message the contact of the deal.',
		tells: ['id', 'track_id', 'contact_ids', 'company_ids', 'deal_ids'],
	},
	'deals.createForContact': {
		method: 'POST',
		path: '/panel/deals/create-deal/{email}',
		query: [],
		riskLevel: 'write',
		description:
			'Create a deal for the contact with an email address. Automations of the account can start on this and message the contact of the deal.',
		tells: ['id', 'track_id', 'contact_ids', 'company_ids', 'deal_ids'],
	},
	'deals.updateFields': {
		method: 'PUT',
		path: '/panel/deals/update-partial',
		query: [],
		riskLevel: 'write',
		description:
			'Change or add custom fields of a deal. Fields you leave out stay. Nothing can be removed here. For the name, amount or date use deals.update. Automations of the account can start on this and message the contact of the deal.',
		mayBeEmpty: true,
		matches: { 'body.id': 'id' },
		tells: ['id', 'track_id', 'contact_ids', 'company_ids', 'deal_ids'],
	},
	'deals.update': {
		method: 'POST',
		path: '/panel/deals/deal',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name, amount, description, currency, close date, owner or links of a deal. The plugin reads it first and sends it back whole, because EngageBay does not say what happens to fields that are left out. Use deals.moveToMilestone for another milestone. Automations of the account can start on this and message the contact of the deal.',
		matches: { 'body.id': 'id' },
		saved: 'deals.get',
		links: ['contact_ids', 'company_ids'],
		tells: ['id', 'track_id', 'contact_ids', 'company_ids', 'deal_ids'],
	},
	'deals.moveToMilestone': {
		method: 'PUT',
		path: '/panel/deals/change-track',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a deal to a milestone, in the same track or another one. Won and Lost are milestones too. Automations of the account can start on this and message the contact of the deal.',
		matches: {
			'body.id': 'id',
			'body.track_id': 'track_id',
			'body.milestoneLabelName': 'milestoneLabelName',
		},
		tells: ['id', 'track_id', 'contact_ids', 'company_ids', 'deal_ids'],
	},
	'deals.delete': {
		method: 'DELETE',
		path: '/panel/deals/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a deal. It stays in the Trash of EngageBay for 30 days, where people can bring it back. Then it is gone for good.',
		empty: true,
	},
	'tracks.list': {
		method: 'GET',
		path: '/panel/tracks',
		query: [],
		riskLevel: 'read',
		description:
			'List the deal tracks (pipelines) with their milestones. Two tracks can have a milestone of the same name.',
	},
	'tracks.get': {
		method: 'GET',
		path: '/panel/tracks/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one deal track with its milestones.',
		matches: { id: 'id' },
	},
	'tracks.create': {
		method: 'POST',
		path: '/panel/tracks/track',
		query: [],
		riskLevel: 'write',
		description:
			'Create a deal track with its milestones, in the order you give them.',
		single: true,
		tells: ['id', 'name', 'milestones', 'isDefault', 'created_time'],
	},
	'tracks.update': {
		method: 'PUT',
		path: '/panel/tracks/track',
		query: [],
		riskLevel: 'destructive',
		description:
			'Rename a deal track or change its milestones. A list of milestones replaces the saved one: take it from tracks.get and keep every milestone that has deals. EngageBay does not say what happens to the deals of one that is missing. The plugin reads it first and sends it back whole, because EngageBay does not say what happens to fields that are left out.',
		matches: { 'body.id': 'id' },
		saved: 'tracks.get',
		tells: ['id', 'name', 'milestones', 'isDefault', 'created_time'],
	},
	'tracks.delete': {
		method: 'DELETE',
		path: '/panel/tracks/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a deal track. EngageBay does not say what happens to its deals, and tracks are not in the Trash. Look with deals.list first and move the deals.',
		empty: true,
	},
	'events.list': {
		method: 'GET',
		path: '/panel/calendar/event/list?source_type=API',
		query: ['start_time', 'end_time'],
		riskLevel: 'read',
		description:
			'List the calendar events between two times. All times here are in milliseconds. created_time is in seconds.',
	},
	'events.listForContact': {
		method: 'POST',
		path: '/panel/calendar/event/contact/{contactId}/events',
		query: [],
		riskLevel: 'read',
		description:
			'List the calendar events of a contact, by date. Times are in milliseconds.',
		matches: { contactId: 'contact_ids' },
		form: [],
	},
	'events.create': {
		method: 'POST',
		path: '/panel/calendar/event/normal',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add an event to the calendar of a user. Times go in seconds here, although the lists show milliseconds. EngageBay does not say if a linked contact gets an email about it. Bookings through a calendar link do send confirmations and reminders. Automations of the account can start on this.',
		fixed: { source_type: 'API' },
		tells: ['id', 'owner_id', 'subscriber_id', 'contact_ids', 'company_ids'],
	},
	'events.update': {
		method: 'PUT',
		path: '/panel/calendar/event/normal',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a calendar event. EngageBay does not say if fields you leave out are kept, and there is no call to read one event. So take the event from events.list and send back all of it, with start_time and end_time divided by 1000. EngageBay does not say if a linked contact gets an email about it. Bookings through a calendar link do send confirmations and reminders.',
		matches: { 'body.id': 'id' },
		tells: ['id', 'owner_id', 'subscriber_id', 'contact_ids', 'company_ids'],
	},
	'tasks.list': {
		method: 'POST',
		path: '/panel/tasks',
		query: [],
		riskLevel: 'read',
		description:
			'List tasks. closed_date is when a task is due, in seconds. The last record of a page has the cursor of the next one.',
		matches: { taskStatus: 'task_milestone', taskType: 'type' },
		form: ['page_size', 'sort_key', 'cursor', 'taskStatus', 'taskType'],
	},
	'tasks.get': {
		method: 'GET',
		path: '/panel/tasks/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one task. closed_date is when it is due, in seconds.',
		matches: { id: 'id' },
	},
	'tasks.create': {
		method: 'POST',
		path: '/panel/tasks',
		query: [],
		riskLevel: 'write',
		description:
			'Create a task. The account can be set to email its owner about it. Automations of the account can start on this.',
		fixed: { entiy_group_name: 'task' },
		tells: ['id', 'owner_id', 'queue_id', 'contact_ids', 'company_ids'],
	},
	'tasks.update': {
		method: 'PUT',
		path: '/panel/tasks',
		query: [],
		riskLevel: 'write',
		description:
			'Change a task, or set its status. The plugin reads it first and sends it back whole, because EngageBay does not say what happens to fields that are left out. The account can be set to email a new owner. Automations of the account can start on this.',
		mayBeEmpty: true,
		matches: { 'body.id': 'id' },
		saved: 'tasks.get',
		links: ['contact_ids', 'company_ids', 'deal_ids'],
		tells: ['id', 'owner_id', 'queue_id', 'contact_ids', 'company_ids'],
	},
	'tasks.delete': {
		method: 'DELETE',
		path: '/panel/tasks/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a task. It stays in the Trash of EngageBay for 30 days, where people can bring it back. Then it is gone for good.',
		empty: true,
	},
	'notes.create': {
		method: 'POST',
		path: '/panel/notes',
		query: [],
		riskLevel: 'write',
		description:
			'Add a note to a contact, company or deal. The text can be HTML. A name after @ would email that user, so it is refused. Automations of the account can start on this.',
		matches: { 'body.parentId': 'parentId' },
		tells: ['id', 'parentId', 'owner_id', 'subject', 'content'],
	},
	'forms.list': {
		method: 'GET',
		path: '/panel/leadgrabbers/',
		query: [],
		riskLevel: 'read',
		description: 'List the web forms, with their HTML and settings.',
		alternate: '/panel/forms',
	},
	'forms.addContact': {
		method: 'POST',
		path: '/panel/subscribers/add-subscriber-to-form/{email}/{formId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Put a contact on a form, as if they had filled it in. A form can send an email to confirm the address and an automatic answer, and automations can start on it.',
		empty: true,
		form: [],
		mails: ['email'],
	},
	'sequences.addContact': {
		method: 'POST',
		path: '/panel/subscribers/add-subscriber-to-sequence/{email}/{sequenceId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Put a contact into an email sequence. EngageBay then sends them the emails of the sequence by itself. No call takes them out again: that is done in EngageBay.',
		empty: true,
		form: [],
		mails: ['email'],
	},
	'lists.list': {
		method: 'GET',
		path: '/panel/contactlist',
		query: [],
		riskLevel: 'read',
		description:
			'List the contact lists. A list with rules is a smart list, which EngageBay fills by itself.',
	},
	'lists.addContact': {
		method: 'POST',
		path: '/panel/contactlist/add-subscriber/{email}/{listId}',
		query: [],
		riskLevel: 'write',
		description:
			'Add a contact to a static list. Emails that are planned for the list go to them too. No call takes them out again: that is done in EngageBay. Automations of the account can start on this and message the contact.',
		empty: true,
	},
	'users.list': {
		method: 'GET',
		path: '/panel/users',
		query: [],
		riskLevel: 'read',
		description:
			'List the users of the account. Records and tasks belong to one of them.',
	},
	'users.getProfile': {
		method: 'GET',
		path: '/panel/users/profile/user-info',
		query: [],
		riskLevel: 'read',
		description: 'Read whose key this connection uses.',
	},
	'customFields.list': {
		method: 'GET',
		path: '/panel/customfields/list/{type}',
		query: [],
		riskLevel: 'read',
		description:
			'List the fields that people added to contacts, companies, deals or tickets.',
		matches: { type: 'scope' },
	},
	'customFields.create': {
		method: 'POST',
		path: '/panel/customfields/',
		query: [],
		riskLevel: 'write',
		description:
			'Add a field to contacts, companies, deals or tickets. The reference does not show how to give the choices of a LIST or MULTICHECKBOX, so people add those in EngageBay.',
		matches: { 'body.scope': 'scope' },
		tells: [
			'id',
			'field_type',
			'version',
			'field_label',
			'field_label_case_sensitive',
		],
	},
	'customFields.update': {
		method: 'POST',
		path: '/panel/customfields/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a custom field. The plugin reads it first and sends it back whole, because EngageBay does not say what happens to fields that are left out. EngageBay does not say what happens to the values that are saved, for example after a new type. The choices of a LIST or MULTICHECKBOX stay as they are: people change those in EngageBay.',
		matches: { 'body.id': 'id', 'body.scope': 'scope' },
		saved: 'customFields.list',
		tells: [
			'id',
			'field_type',
			'version',
			'field_label',
			'field_label_case_sensitive',
		],
	},
	'customFields.delete': {
		method: 'DELETE',
		path: '/panel/customfields/{scope}/{fieldId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a custom field. EngageBay does not say what happens to the values in it, so count on losing them for every record.',
		empty: true,
	},
	'tickets.list': {
		method: 'POST',
		path: '/panel/tickets',
		query: [],
		riskLevel: 'read',
		description:
			'List tickets. The numbers of status, priority and type are not explained in the reference: read a ticket whose state you know. The last record of a page has the cursor of the next one.',
		form: ['page_size', 'sort_key', 'cursor', 'filter_id'],
	},
	'tickets.get': {
		method: 'GET',
		path: '/panel/tickets/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one ticket.',
		matches: { id: 'id' },
		alternate: '/panel/tickets/ticket/{id}',
	},
	'tickets.create': {
		method: 'POST',
		path: '/panel/tickets/ticket',
		query: [],
		riskLevel: 'destructive',
		description:
			'Open a ticket for a customer. EngageBay and the automations of the account can email the requester about it.',
		mails: ['requester_email'],
		tells: [
			'id',
			'subscriber_id',
			'group_id',
			'last_note_id',
			'requester_name',
		],
	},
	'tickets.delete': {
		method: 'DELETE',
		path: '/panel/tickets/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a ticket. Tickets are not among the records that EngageBay keeps in the Trash, so count on losing it for good.',
		empty: true,
	},
	'tags.list': {
		method: 'GET',
		path: '/panel/tags',
		query: [],
		riskLevel: 'read',
		description: 'List the tags of the account.',
	},
	'tags.create': {
		method: 'POST',
		path: '/panel/tags',
		query: [],
		riskLevel: 'write',
		description:
			'Add a tag to the account. One that is there already is not added twice.',
		empty: true,
	},
	'products.list': {
		method: 'POST',
		path: '/panel/products',
		query: [],
		riskLevel: 'read',
		description:
			'List products. The last record of a page has the cursor of the next one.',
		form: ['page_size', 'sort_key', 'cursor'],
	},
	'products.get': {
		method: 'GET',
		path: '/panel/products/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one product.',
		matches: { id: 'id' },
	},
	'products.getByName': {
		method: 'GET',
		path: '/panel/products/getByName/{productName}',
		query: [],
		riskLevel: 'read',
		description: 'Read the product with a name.',
	},
	'products.create': {
		method: 'POST',
		path: '/panel/products/product',
		query: [],
		riskLevel: 'write',
		description: 'Create a product.',
		mayBeEmpty: true,
		tells: ['id', 'owner_id', 'name', 'description', 'image_url'],
	},
	'products.update': {
		method: 'PUT',
		path: '/panel/products/update-partial',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name, price, quantity or custom fields of a product. Fields you leave out stay. Nothing can be removed here. For the discount, currency, picture or description use products.replace.',
		mayBeEmpty: true,
		matches: { 'body.id': 'id' },
		tells: ['id', 'owner_id', 'name', 'description', 'image_url'],
	},
	'products.replace': {
		method: 'PUT',
		path: '/panel/products/product/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a product. EngageBay empties every field that is left out, so all of them are required: read the product first and send back what stays.',
		mayBeEmpty: true,
		matches: { id: 'id' },
		tells: ['id', 'owner_id', 'name', 'description', 'image_url'],
	},
	'products.delete': {
		method: 'DELETE',
		path: '/panel/products/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a product. Products are not among the records that EngageBay keeps in the Trash, so count on losing it for good.',
		empty: true,
	},
	'products.addToContact': {
		method: 'POST',
		path: '/panel/products/add-product-to-contact/{contactId}',
		query: [],
		riskLevel: 'write',
		description:
			'Note on a contact that they have a product. Automations of the account can start on this.',
		empty: true,
	},
	'products.removeFromContact': {
		method: 'DELETE',
		path: '/panel/products/delete-product-to-contact/{contactId}/{productId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take a product off a contact. Its subscription date and interval go with it. The product itself stays.',
		empty: true,
	},
	'broadcasts.send': {
		method: 'POST',
		path: '/panel/bulk-actions/broadcast',
		query: [],
		riskLevel: 'destructive',
		description:
			'Email a template to a list of addresses. Sending it again emails everybody again. EngageBay does not say if people who unsubscribed are left out, so leave them out of the list yourself.',
		empty: true,
		mails: ['emailIds', 'from_email'],
	},
} as const satisfies Record<string, Route>;
