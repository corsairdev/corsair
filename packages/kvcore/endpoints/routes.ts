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
	/** The reference gives no shape for the reply, or only a sentence. A record, a list, a
	 * blank body or a sentence that says it worked is a finished change. With tells, the
	 * sentence has to be there. */
	open?: true;
	/** Only the status of the answer is documented. Any answer is a finished change, unless
	 * it names an error. */
	anyAnswer?: true;
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** A finished change answers with at least one of these fields, such as data.id. */
	tells?: readonly string[];
	/** A finished change answers with all of these fields. */
	shows?: readonly string[];
	/** Fields of the request, and where the reply repeats them. Another value there means
	 * that something else was saved. */
	repeats?: Readonly<Record<string, string>>;
	/** What a finished change leaves in these fields of the reply. */
	becomes?: Readonly<Record<string, readonly (string | number | boolean)[]>>;
	/** What to do when the reply shows something else than was asked for. */
	advice?: string;
	/** The field that holds the record in some replies. */
	frame?: string;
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
	'contacts.list': {
		method: 'GET',
		path: '/v2/public/contacts',
		query: [
			'email',
			'first_name',
			'last_name',
			'updated_since',
			'source',
			'system_source',
			'lead_type',
			'registered_after',
			'registered_before',
			'status',
			'assigned_agent_id',
			'hashtags',
			'include_archived',
			'page',
			'limit',
		],
		riskLevel: 'read',
		description:
			'List and search contacts. BoldTrail allows duplicates, so search by email or name here before you create one.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		rename: {
			email: 'filter[email]',
			first_name: 'filter[first_name]',
			last_name: 'filter[last_name]',
			source: 'filter[source]',
			system_source: 'filter[system_source]',
			registered_after: 'filter[registered_after]',
			registered_before: 'filter[registered_before]',
			status: 'filter[status]',
			assigned_agent_id: 'filter[assigned_agent_id]',
			hashtags: 'filter[hashtags]',
			updated_since: 'filter[updated_at]',
			lead_type: 'filter[leadtype]',
			include_archived: 'includeArchived',
		},
		lists: 'brackets',
	},
	'contacts.get': {
		method: 'GET',
		path: '/v2/public/contact/{contact_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one contact: details, status, agent, search interests and permissions for email, text and phone.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'contacts.create': {
		method: 'POST',
		path: '/v2/public/contact',
		query: [],
		riskLevel: 'write',
		description:
			'Add a contact quietly: nobody is notified, and the permissions for texts, emails and calls are switched off. With all three switched off, BoldTrail sends them nothing. Without assigned_agent_id the lead routing rules choose an agent. BoldTrail allows duplicates, so look with contacts.list first. It can take 30 seconds before notes can be added. Use contacts.createLead when the contact agreed to messages or the agent should hear about it.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		repeats: {
			text_on: 'text_on',
			email_optin: 'email_optin',
			phone_on: 'phone_on',
			status: 'status',
			assigned_agent_id: 'assigned_agent_id',
			is_private: 'is_private',
		},
		shows: ['text_on', 'email_optin', 'phone_on'],
		advice:
			'The contact was added, so do not add it again. Read the contact with contacts.get and correct it with contacts.updateSettings, because BoldTrail can message people whose permissions are on.',
		fixed: {
			text_on: 0,
			email_optin: 0,
			phone_on: 0,
			skip_new_notification: true,
		},
		tells: ['id'],
	},
	'contacts.createLead': {
		method: 'POST',
		path: '/v2/public/contact',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a contact and say which messages they agreed to. This can start automated texts, emails and campaigns to them, and tell the agent about the new lead. BoldTrail allows duplicates, so look with contacts.list first.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		repeats: {
			text_on: 'text_on',
			email_optin: 'email_optin',
			phone_on: 'phone_on',
			status: 'status',
			assigned_agent_id: 'assigned_agent_id',
			is_private: 'is_private',
		},
		shows: ['text_on', 'email_optin', 'phone_on'],
		advice:
			'The contact was added, so do not add it again. Read the contact with contacts.get and correct it with contacts.updateSettings, because BoldTrail can message people whose permissions are on.',
		tells: ['id'],
	},
	'contacts.update': {
		method: 'PUT',
		path: '/v2/public/contact/{contact_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the details of a contact, such as name, email, phone, address or property wishes. The agent is not notified. Status, agent, privacy and permissions for messages change with contacts.updateSettings. The permissions stay on for a new number or address, so switch them off there when the person did not agree to messages at it. It stops when the contact has no agent, because BoldTrail then gives the contact to one by its lead routing rules: name the agent with contacts.updateSettings first. The contact is read right before the change, and its saved permissions for texts, emails and calls go along, because BoldTrail switches automated texts on when an update says nothing about them. BoldTrail cannot refuse a change when somebody else saved in between, so do not change the permissions of the same contact at the same moment.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		repeats: {
			text_on: 'text_on',
			email_optin: 'email_optin',
			phone_on: 'phone_on',
		},
		shows: ['text_on', 'email_optin', 'phone_on'],
		advice:
			'Read the contact with contacts.get and correct it with contacts.updateSettings, because BoldTrail can message people whose permissions are on.',
		fixed: { skip_new_notification: true },
		tells: ['id'],
	},
	'contacts.updateSettings': {
		method: 'PUT',
		path: '/v2/public/contact/{contact_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the status, agent, privacy or message permissions of a contact. A new status can start or stop campaigns that message them, and a permission set to 1 lets BoldTrail send them automated messages. Status 6 archives the contact. An agent can only be set while there is none. A contact without an agent gets one by the lead routing rules of the account unless you name one here. The contact is read right before the change, and its saved permissions for texts, emails and calls go along, because BoldTrail switches automated texts on when an update says nothing about them. BoldTrail cannot refuse a change when somebody else saved in between, so do not change the permissions of the same contact at the same moment.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		repeats: {
			text_on: 'text_on',
			email_optin: 'email_optin',
			phone_on: 'phone_on',
			status: 'status',
			assigned_agent_id: 'assigned_agent_id',
			is_private: 'is_private',
		},
		shows: ['text_on', 'email_optin', 'phone_on'],
		advice:
			'Read the contact with contacts.get. BoldTrail can message people whose permissions are on, and it only sets an agent while there is none.',
		tells: ['id'],
	},
	'contacts.delete': {
		method: 'DELETE',
		path: '/v2/public/contact/{contact_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a contact. Nobody can see it in BoldTrail any more, and the API has no way to bring it back.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		empty: true,
	},
	'contacts.listListingViews': {
		method: 'GET',
		path: '/v2/public/contact/{contact_id}/listingviews',
		query: [],
		riskLevel: 'read',
		description:
			'List the listings a contact looked at or saved on the website.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'contacts.recordListingView': {
		method: 'POST',
		path: '/v2/public/views',
		query: [],
		riskLevel: 'destructive',
		description:
			'Record that a contact looked at a listing, or saved it. BoldTrail texts or emails contacts by itself when they save a listing or look at one several times, and does not say whether a view added through the API counts.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		repeats: { lead_id: 'lead_id' },
		tells: ['lead_id', 'mls_id'],
	},
	'contacts.listMarketReports': {
		method: 'GET',
		path: '/v2/public/contact/{contact_id}/marketreport',
		query: [],
		riskLevel: 'read',
		description:
			'List the market reports a contact gets, with their area and how often they go out.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'contacts.listTags': {
		method: 'GET',
		path: '/v2/public/contact/{contact_id}/tags',
		query: [],
		riskLevel: 'read',
		description: 'List the tags of a contact.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'contacts.addTags': {
		method: 'PUT',
		path: '/v2/public/contact/{contact_id}/tags',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add tags to a contact. This can start a campaign that sends them texts and emails. A tag can also start listing alerts by email. The other tags stay, and a tag that is new to BoldTrail is created.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		tells: ['contact_id'],
	},
	'contacts.removeTags': {
		method: 'DELETE',
		path: '/v2/public/contact/{contact_id}/tags',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take tags off a contact. This can start a campaign that sends them texts and emails. Campaigns can wait for a tag to be gone. The tags themselves stay in BoldTrail, and a locked tag needs an admin. An error says so when a tag is still there afterwards.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		tells: ['contact_id'],
	},
	'contacts.sendEmail': {
		method: 'PUT',
		path: '/v2/public/contact/{contact_id}/email',
		query: [],
		riskLevel: 'destructive',
		description: 'Send an email to a contact.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		tells: ['subject'],
	},
	'contacts.sendText': {
		method: 'PUT',
		path: '/v2/public/contact/{contact_id}/text',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send a text message to a contact. Check with contacts.get that text_on is 1.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		tells: ['message'],
	},
	'contacts.scheduleCall': {
		method: 'POST',
		path: '/v2/public/schedule-call',
		query: [],
		riskLevel: 'write',
		description:
			'Put a call with a contact on the task list, with a reminder. It does not call anybody.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		tells: ['leadId'],
	},
	'contacts.askQuestion': {
		method: 'POST',
		path: '/v2/public/{contact_id}/question',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send a question about a property to the agent, in the name of the contact. It does the same as Request Information on the website.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		tells: ['website_id', 'mls_id'],
	},
	'contacts.requestShowing': {
		method: 'POST',
		path: '/v2/public/contact/{contact_id}/appointment',
		query: [],
		riskLevel: 'destructive',
		description:
			'Ask the agent for a showing of a property, in the name of the contact. It does the same as Request Tour on the website.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		tells: ['mls_id'],
	},
	'notes.list': {
		method: 'GET',
		path: '/v2/public/contact/{contact_id}/action/note',
		query: [],
		riskLevel: 'read',
		description: 'List the notes on a contact.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'notes.get': {
		method: 'GET',
		path: '/v2/public/contact/{contact_id}/action/note/{action_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one note on a contact.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'notes.create': {
		method: 'PUT',
		path: '/v2/public/contact/{contact_id}/action/note',
		query: [],
		riskLevel: 'write',
		description:
			'Add a note to a contact. BoldTrail makes a tag of every #word in a note, and a tag can start a campaign, so a # before a word is refused. contacts.addTags adds tags.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		tells: ['action_id', 'action_owner_user_id'],
	},
	'notes.update': {
		method: 'PUT',
		path: '/v2/public/contact/{contact_id}/action/note/{action_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a note on a contact. Send the title, text and date it should have: BoldTrail puts the current time in when the date is left out. BoldTrail makes a tag of every #word in a note, and a tag can start a campaign, so a # before a word is refused. contacts.addTags adds tags.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		tells: ['action_id', 'action_owner_user_id'],
	},
	'calls.list': {
		method: 'GET',
		path: '/v2/public/contact/{contact_id}/action/call',
		query: [],
		riskLevel: 'read',
		description: 'List the calls with a contact.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'calls.get': {
		method: 'GET',
		path: '/v2/public/contact/{contact_id}/action/call/{action_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one call with a contact.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'calls.log': {
		method: 'PUT',
		path: '/v2/public/contact/{contact_id}/action/call',
		query: [],
		riskLevel: 'destructive',
		description:
			'Record a call that took place with a contact. It does not call anybody. An inbound call, or an outbound one with result 3, can move a new contact to the status Active, and a new status can start a campaign that texts or emails them. calls.logUnanswered records a call that nobody took.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		repeats: { result: 'result', direction: 'direction' },
		tells: ['action_id', 'action_owner_user_id'],
	},
	'calls.logUnanswered': {
		method: 'PUT',
		path: '/v2/public/contact/{contact_id}/action/call',
		query: [],
		riskLevel: 'write',
		description:
			'Record an outbound call that did not reach the contact. It does not call anybody. calls.log records all other calls.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		fixed: { direction: 'outbound' },
		repeats: { result: 'result', direction: 'direction' },
		tells: ['action_id', 'action_owner_user_id'],
	},
	'calls.update': {
		method: 'PUT',
		path: '/v2/public/contact/{contact_id}/action/call/{action_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a recorded call. Send its date, direction and result too: BoldTrail puts the current time, outbound and contacted in when they are left out. An inbound call, or an outbound one with result 3, can move a new contact to the status Active, and a new status can start a campaign that texts or emails them.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		repeats: { result: 'result', direction: 'direction' },
		tells: ['action_id', 'action_owner_user_id'],
	},
	'searchAlerts.list': {
		method: 'GET',
		path: '/v2/public/contact/{contact_id}/searchalert',
		query: [],
		riskLevel: 'read',
		description:
			'List the listing alerts of a contact. There can be two. BoldTrail returns areas, types and options as JSON text.',
	},
	'searchAlerts.listResults': {
		method: 'GET',
		path: '/v2/public/contact/{contact_id}/searchalert/{number}/results',
		query: [],
		riskLevel: 'read',
		description: 'List the listings that a search alert found lately.',
	},
	'searchAlerts.create': {
		method: 'POST',
		path: '/v2/public/contact/{contact_id}/searchalert',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set up a listing alert for a contact. While it is active, BoldTrail emails them new listings by itself. Look with searchAlerts.list first: BoldTrail does not say what happens to an alert that already has this number.',
		open: true,
	},
	'searchAlerts.update': {
		method: 'PUT',
		path: '/v2/public/contact/{contact_id}/searchalert/{number}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a listing alert of a contact. While it is active, BoldTrail emails them new listings by itself. Send every setting the alert should keep: BoldTrail does not say what happens to the ones left out.',
		open: true,
	},
	'searchAlerts.delete': {
		method: 'DELETE',
		path: '/v2/public/contact/{contact_id}/searchalert/{number}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a listing alert. The contact gets no more emails from it.',
		open: true,
	},
	'searchAlerts.send': {
		method: 'POST',
		path: '/v2/public/contact/{contact_id}/searchalert/{number}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Email the current results of a listing alert to the contact now.',
		open: true,
	},
	'listings.list': {
		method: 'GET',
		path: '/v2/public/manuallistings',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the listings that were typed in by hand. MLS listings are not in here. The reference shows 10 on a page, so look at last_page.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'listings.get': {
		method: 'GET',
		path: '/v2/public/manuallisting/{manual_listing_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one manual listing.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'listings.listPropertyTypes': {
		method: 'GET',
		path: '/v2/public/manuallisting/propertytypes',
		query: [],
		riskLevel: 'read',
		description: 'List the property types and their IDs.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'listings.create': {
		method: 'POST',
		path: '/v2/public/manuallisting',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a manual listing, such as a coming soon home. With status 1 it is on the market and visitors of the website can see it.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		repeats: { status: 'status', price: 'price' },
		tells: ['id'],
	},
	'listings.update': {
		method: 'PUT',
		path: '/v2/public/manuallisting/{manual_listing_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a manual listing, also on the website. Read it with listings.get first and send every value it should keep: BoldTrail does not say what happens to the ones left out, and names 0 as the default for basement. Photos are replaced as a whole.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		repeats: { status: 'status', price: 'price' },
		tells: ['id'],
	},
	'listings.delete': {
		method: 'DELETE',
		path: '/v2/public/manuallisting/{manual_listing_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Remove a manual listing, also from the website.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		empty: true,
	},
	'openHouses.list': {
		method: 'GET',
		path: '/v2/public/openhouse',
		query: ['from', 'to'],
		riskLevel: 'read',
		description:
			'List the open houses between two days, with the tag that their visitors get.',
	},
	'openHouses.listContacts': {
		method: 'GET',
		path: '/v2/public/openhouse/contacts',
		query: ['tag'],
		riskLevel: 'read',
		description: 'List the contacts who came to an open house.',
	},
	'offices.list': {
		method: 'GET',
		path: '/v2/public/offices',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description: 'List the offices of the company.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'offices.get': {
		method: 'GET',
		path: '/v2/public/office/{office_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one office.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'offices.create': {
		method: 'POST',
		path: '/v2/public/office',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create an office. With visibility 1 it is on the website at once.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		repeats: { visibility: 'visibility', status: 'status' },
		tells: ['id'],
	},
	'offices.update': {
		method: 'PUT',
		path: '/v2/public/office/{office_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Change an office, also on the website.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		repeats: { visibility: 'visibility', status: 'status' },
		tells: ['id'],
	},
	'offices.delete': {
		method: 'DELETE',
		path: '/v2/public/office/{office_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove an office. BoldTrail does not say what happens to its people and contacts.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		empty: true,
	},
	'offices.addUser': {
		method: 'POST',
		path: '/v2/public/office/{office_id}/user',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a user to an office. An office admin can manage its people and their contacts.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		empty: true,
	},
	'offices.updateUser': {
		method: 'PUT',
		path: '/v2/public/office/{office_id}/user',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change whether a user is admin of an office, and whether it is their primary office.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		empty: true,
	},
	'offices.removeUser': {
		method: 'DELETE',
		path: '/v2/public/office/{office_id}/user/{user_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Take a user out of an office. The user stays in the account.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		empty: true,
	},
	'teams.list': {
		method: 'GET',
		path: '/v2/public/teams',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the teams of the company.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'teams.get': {
		method: 'GET',
		path: '/v2/public/team/{team_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one team.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'teams.create': {
		method: 'POST',
		path: '/v2/public/team',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a team. With visibility 1 it is on the website at once.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		repeats: { visibility: 'visibility', status: 'status' },
		tells: ['id'],
	},
	'teams.update': {
		method: 'PUT',
		path: '/v2/public/team/{team_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Change a team, also on the website.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		repeats: { visibility: 'visibility', status: 'status' },
		tells: ['id'],
	},
	'teams.delete': {
		method: 'DELETE',
		path: '/v2/public/team/{team_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove a team. BoldTrail does not say what happens to its people and contacts.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		empty: true,
	},
	'teams.addUser': {
		method: 'POST',
		path: '/v2/public/team/{team_id}/user',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a user to a team. A team admin can manage its people and their contacts.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		empty: true,
	},
	'teams.removeUser': {
		method: 'DELETE',
		path: '/v2/public/team/{team_id}/user/{user_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Take a user out of a team.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		empty: true,
	},
	'users.list': {
		method: 'GET',
		path: '/v2/public/users',
		query: [
			'offices',
			'lenders',
			'teams',
			'since',
			'before',
			'status',
			'mls_id',
			'page',
		],
		riskLevel: 'read',
		description:
			'List the agents, lenders and staff of the company. The reference shows 10 on a page, so look at last_page.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		lists: 'brackets',
	},
	'users.get': {
		method: 'GET',
		path: '/v2/public/user/{user_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one user: contact details, role, status, license and website settings.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'users.create': {
		method: 'POST',
		path: '/v2/public/user',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a user in the company, with a website of their own. The welcome email with the link to set a password is a step of its own: an admin sends it in BoldTrail.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		repeats: {
			role: 'role',
			company_admin: 'company_admin',
			status: 'status',
			visibility: 'visibility',
			show_cell_phone: 'show_cell_phone',
			show_work_phone: 'show_work_phone',
			show_direct_phone: 'show_direct_phone',
		},
		advice: 'Read the user with users.get and correct it with users.update.',
		tells: ['id'],
	},
	'users.updateProfile': {
		method: 'PUT',
		path: '/v2/public/user/{user_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name, phone numbers, photo, social links or external ID of a user. The website shows them where the user allows it. Fields you leave out stay.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		tells: ['id'],
	},
	'users.update': {
		method: 'PUT',
		path: '/v2/public/user/{user_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the email, role, admin rights, status or visibility of a user, or which phone numbers the website shows. The email has to be unique. Fields you leave out stay.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		repeats: {
			role: 'role',
			company_admin: 'company_admin',
			status: 'status',
			visibility: 'visibility',
			show_cell_phone: 'show_cell_phone',
			show_work_phone: 'show_work_phone',
			show_direct_phone: 'show_direct_phone',
		},
		advice: 'Read the user with users.get before you change anything again.',
		tells: ['id'],
	},
	'users.delete': {
		method: 'DELETE',
		path: '/v2/public/user/{user_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove a user from BoldTrail for good. Their contacts go to the agent, or through the routing rules of the office, team or company you name, and get a tag with the name of the old agent, which can start a campaign that texts or emails them.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		tells: ['message'],
		open: true,
	},
	'users.listScheduledDeletions': {
		method: 'GET',
		path: '/v2/public/user/upcoming-deleted',
		query: [],
		riskLevel: 'read',
		description:
			'List the users who will be deleted on a set date, in this account and its child accounts. BoldTrail answers 404 when there are none.',
	},
	'users.scheduleDeletion': {
		method: 'POST',
		path: '/v2/public/user/upcoming-deleted',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set the day on which users are deleted. The API has no way to take it back, so check the IDs with users.get. On that day their contacts go to the company admin account and get the tag from{DeletedUsersName}, which can start a campaign that texts or emails them.',
		tells: ['user_id', 'deletion_date'],
	},
	'users.getVacation': {
		method: 'GET',
		path: '/v2/public/user/{user_id}/vacation',
		query: [],
		riskLevel: 'read',
		description: 'Read whether a user is on vacation, and until when.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'users.setVacation': {
		method: 'PUT',
		path: '/v2/public/user/{user_id}/vacation',
		query: [],
		riskLevel: 'destructive',
		description:
			'Start or end the vacation of a user. New leads can go to others meanwhile. Without vacation_end_date it lasts until you send vacation 0. A start in the future begins by itself, and the reply says vacation 0 until then.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		tells: ['vacation', 'vacation_start_date', 'vacation_end_date'],
	},
	'users.getDetails': {
		method: 'GET',
		path: '/v2/public/user/{user_id}/ext',
		query: [],
		riskLevel: 'read',
		description:
			'Read the extended details of a user, such as signature, license status and sender address.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'users.updateDetails': {
		method: 'PUT',
		path: '/v2/public/user/{user_id}/ext',
		query: [],
		riskLevel: 'write',
		description:
			'Change the extended details of a user, such as license status, emergency contact or experience. These are personal data. users.setSender changes the name and address on their emails.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		tells: ['first_name', 'last_name', 'email'],
	},
	'users.setSender': {
		method: 'PUT',
		path: '/v2/public/user/{user_id}/ext',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the name and address that contacts see on the emails of a user, or the address for commission mail.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
		tells: ['first_name', 'last_name', 'email'],
	},
	'users.listEntities': {
		method: 'GET',
		path: '/v2/public/user/{user_id}/entities',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the offices, teams and company a user belongs to, and where they are admin.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'users.getWebsite': {
		method: 'GET',
		path: '/v2/public/user/{user_id}/website',
		query: [],
		riskLevel: 'read',
		description:
			'Read the website domain and website ID of a user. testimonials.list takes that ID.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'users.listTasks': {
		method: 'GET',
		path: '/v2/public/user/{user_id}/tasks',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the tasks of a user.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'users.listCalls': {
		method: 'GET',
		path: '/v2/public/user/{user_id}/calls',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the calls of a user.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'users.getPipeline': {
		method: 'GET',
		path: '/v2/public/user/{user_id}/pipeline',
		query: [],
		riskLevel: 'read',
		description: 'Count the contacts of a user by status.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'users.getCourseStatus': {
		method: 'GET',
		path: '/v2/public/user/{user_id}/agent-success',
		query: [],
		riskLevel: 'read',
		description: 'Read how far a user is with the Agent Success course.',
		headers: {
			'X-Account-ID': 'child_account_id',
			'X-External-ID-2': 'child_user_external_id',
		},
	},
	'languages.list': {
		method: 'GET',
		path: '/v2/public/languages',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description:
			'List the languages that a user profile can have, with their IDs.',
	},
	'users.listLanguages': {
		method: 'GET',
		path: '/v2/public/user-languages/{user_id}',
		query: [],
		riskLevel: 'read',
		description: 'List the languages a user speaks.',
	},
	'users.addLanguage': {
		method: 'POST',
		path: '/v2/public/user-languages',
		query: [],
		riskLevel: 'write',
		description: 'Add a language to the profile of a user.',
		open: true,
	},
	'users.removeLanguage': {
		method: 'DELETE',
		path: '/v2/public/user-languages',
		query: [],
		riskLevel: 'write',
		description: 'Take a language off the profile of a user.',
		open: true,
	},
	'websites.getForOffice': {
		method: 'GET',
		path: '/v2/public/website/office/{office_id}',
		query: [],
		riskLevel: 'read',
		description: 'Find the website of an office, with its website ID.',
	},
	'websites.getForTeam': {
		method: 'GET',
		path: '/v2/public/website/team/{team_id}',
		query: [],
		riskLevel: 'read',
		description: 'Find the website of a team, with its website ID.',
	},
	'testimonials.list': {
		method: 'GET',
		path: '/v2/public/website/{website_id}/testimonials',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the reviews on a website.',
	},
	'testimonials.get': {
		method: 'GET',
		path: '/v2/public/testimonial/{testimonial_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one review.',
	},
	'testimonials.create': {
		method: 'POST',
		path: '/v2/public/testimonial',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a review of an agent. With status 1 it is on the website at once. Only publish what a client really wrote.',
		open: true,
	},
	'testimonials.update': {
		method: 'PUT',
		path: '/v2/public/testimonial/{testimonial_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Change a review, also on the website. Send the whole review.',
		open: true,
	},
	'testimonials.delete': {
		method: 'DELETE',
		path: '/v2/public/testimonial/{testimonial_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a review, also from the website.',
		open: true,
	},
	'transactions.list': {
		method: 'GET',
		path: '/v2/public/transactions',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the transactions.',
	},
	'transactions.get': {
		method: 'GET',
		path: '/v2/public/transaction/{transaction_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one transaction: property, prices, commission rates and dates.',
	},
	'transactions.create': {
		method: 'POST',
		path: '/v2/public/transaction',
		query: [],
		riskLevel: 'write',
		description:
			'Record a transaction for a property that is being bought or sold. It is a record in BoldTrail and moves no money. When a transaction system is connected, BoldTrail moves matching contacts to the status Contract or Closed, and a new status can start a campaign that texts or emails them. It does not say whether a change through the API does the same.',
		open: true,
	},
	'transactions.update': {
		method: 'PUT',
		path: '/v2/public/transaction/{transaction_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a transaction. BoldTrail does not say what happens to fields you leave out, so read it first and send back what it should keep. When a transaction system is connected, BoldTrail moves matching contacts to the status Contract or Closed, and a new status can start a campaign that texts or emails them. It does not say whether a change through the API does the same.',
		open: true,
	},
	'transactions.delete': {
		method: 'DELETE',
		path: '/v2/public/transaction/{transaction_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a transaction.',
		open: true,
	},
	'transactions.listUsers': {
		method: 'GET',
		path: '/v2/public/transaction/users',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List which users belong to which transactions, with the ID of each link.',
	},
	'transactions.getUser': {
		method: 'GET',
		path: '/v2/public/transaction/user/{transaction_user_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one link between a user, such as the agent, and a transaction.',
	},
	'transactions.addUser': {
		method: 'POST',
		path: '/v2/public/transaction/user',
		query: [],
		riskLevel: 'write',
		description: 'Add a user, such as the agent, to a transaction with a role.',
		open: true,
	},
	'transactions.updateUser': {
		method: 'PUT',
		path: '/v2/public/transaction/user/{transaction_user_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Put another user, such as the agent, in the place of the one in this link.',
		open: true,
	},
	'transactions.removeUser': {
		method: 'DELETE',
		path: '/v2/public/transaction/user/{transaction_user_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take a user, such as the agent, off a transaction. The user stays in BoldTrail.',
		open: true,
	},
	'transactions.listContacts': {
		method: 'GET',
		path: '/v2/public/transaction/contacts',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List which contacts belong to which transactions, with the ID of each link.',
	},
	'transactions.getContact': {
		method: 'GET',
		path: '/v2/public/transaction/contact/{transaction_contact_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one link between a contact and a transaction.',
	},
	'transactions.addContact': {
		method: 'POST',
		path: '/v2/public/transaction/contact',
		query: [],
		riskLevel: 'write',
		description:
			'Add a contact to a transaction with a role. When a transaction system is connected, BoldTrail moves matching contacts to the status Contract or Closed, and a new status can start a campaign that texts or emails them. It does not say whether a change through the API does the same.',
		repeats: { role: 'role', contact_id: 'contact_id' },
		tells: ['contact_id', 'transaction_id'],
	},
	'transactions.updateContact': {
		method: 'PUT',
		path: '/v2/public/transaction/contact/{transaction_contact_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Put another contact in the place of the one in this link. When a transaction system is connected, BoldTrail moves matching contacts to the status Contract or Closed, and a new status can start a campaign that texts or emails them. It does not say whether a change through the API does the same.',
		open: true,
	},
	'transactions.removeContact': {
		method: 'DELETE',
		path: '/v2/public/transaction/contact/{transaction_contact_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take a contact off a transaction. The contact stays in BoldTrail.',
		open: true,
	},
	'superAccount.listAccounts': {
		method: 'GET',
		path: '/v2/public/superaccount/accounts',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the child accounts. It needs a super account token.',
	},
	'superAccount.listUsers': {
		method: 'GET',
		path: '/v2/public/superaccount/users',
		query: [
			'external_ids',
			'external_ids_2',
			'user_ids',
			'account_ids',
			'page',
		],
		riskLevel: 'read',
		description:
			'List the users of all child accounts. It needs a super account token.',
		lists: 'brackets',
	},
	'superAccount.listVacations': {
		method: 'GET',
		path: '/v2/public/superaccount/vacations/all',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List everybody who is on vacation, in all child accounts. It needs a super account token.',
	},
	'superAccount.transferContact': {
		method: 'PUT',
		path: '/v2/public/superaccount/transfer/contact',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a contact from an agent in one child account to an agent in another. It leaves the old account with its alerts, actions, tasks, valuations and questions, and campaigns of the new agent can start. Without to_lender_id it loses its lender. It needs a super account token.',
		repeats: { contact_id: 'contact_id' },
		tells: ['account_id', 'contact_id'],
	},
	'superAccount.archiveContacts': {
		method: 'POST',
		path: '/v2/public/superaccount/contacts/archive',
		query: [],
		riskLevel: 'destructive',
		description:
			'Archive contacts of a child account. It needs a super account token.',
		open: true,
	},
	'superAccount.deleteContacts': {
		method: 'DELETE',
		path: '/v2/public/superaccount/contacts/delete',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete contacts of a child account. It needs a super account token.',
		open: true,
	},
	'superAccount.refreshCampaigns': {
		method: 'PUT',
		path: '/v2/public/superaccount/campaigns/refresh',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the copies of super account campaigns in one child account with the current versions. Changes that the account made to them are lost, and running campaigns go on with the new steps. It needs a super account token.',
		fixed: { ignoreLock: false, forceStatus: false },
		open: true,
	},
	'superAccount.refreshTemplates': {
		method: 'PUT',
		path: '/v2/public/superaccount/templates/refresh',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the copies of super account templates in child accounts with the current versions. Changes that the accounts made to them are lost, and running campaigns use the new text. It needs a super account token.',
		open: true,
	},
	'superAccount.syncScheduledEmail': {
		method: 'POST',
		path: '/v2/public/superaccount/scheduledemails/sync',
		query: [],
		riskLevel: 'destructive',
		description:
			'Copy a scheduled email to every child account, which then sends it to its own contacts. The email has to be at least 6 hours away and filtered by hashtag. It needs a super account token.',
		open: true,
		tells: ['message'],
	},
	'superAccount.syncScheduledEmailToUsers': {
		method: 'POST',
		path: '/v2/public/superaccount/scheduledemails/sync-to-users',
		query: [],
		riskLevel: 'destructive',
		description:
			'Copy a scheduled email to chosen users of child accounts, who then send it to their contacts. The email has to be at least 6 hours away. The reply lists the user IDs that were skipped. It needs a super account token.',
		tells: ['synced_user_ids'],
	},
	'superAccount.deleteSyncedEmail': {
		method: 'DELETE',
		path: '/v2/public/superaccount/scheduledemails/sync',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove a scheduled email from every child account again. The email has to be at least 6 hours away. Its templates go too when nothing else uses them. It needs a super account token.',
		open: true,
		tells: ['message'],
	},
} as const satisfies Record<string, Route>;
