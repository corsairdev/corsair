// Generated from an OpenAPI document built from Agile CRM's REST API README
// (github.com/agilecrm/rest-api at 8748e70b, fetched 2026-12-08); agilecrm-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type AgileCRMJsonValue =
	| null
	| boolean
	| number
	| string
	| AgileCRMJsonValue[]
	| { [key: string]: AgileCRMJsonValue | undefined };

export const AGILECRM_OPERATION_IDS = [
	'campaigns.addContact',
	'campaigns.list',
	'campaigns.removeContact',
	'companies.list',
	'contacts.addScoreByEmail',
	'contacts.addTags',
	'contacts.addTagsByEmail',
	'contacts.changeOwner',
	'contacts.create',
	'contacts.delete',
	'contacts.findByEmails',
	'contacts.get',
	'contacts.getByEmail',
	'contacts.getByPhone',
	'contacts.list',
	'contacts.listDeals',
	'contacts.listDocuments',
	'contacts.listEvents',
	'contacts.listTasks',
	'contacts.removeTags',
	'contacts.removeTagsByEmail',
	'contacts.search',
	'contacts.setLeadScore',
	'contacts.setPropertyByEmail',
	'contacts.setStarValue',
	'contacts.updateProperties',
	'deals.create',
	'deals.createForEmail',
	'deals.delete',
	'deals.get',
	'deals.list',
	'deals.listByMilestone',
	'deals.listByTrack',
	'deals.listMine',
	'deals.listTrackByMilestone',
	'deals.removeContacts',
	'deals.update',
	'documents.create',
	'documents.update',
	'events.create',
	'events.delete',
	'events.list',
	'events.update',
	'filters.run',
	'notes.create',
	'notes.createByEmail',
	'notes.createForDeal',
	'notes.deleteForContact',
	'notes.deleteMany',
	'notes.listForContact',
	'notes.listForDeal',
	'notes.updateForDeal',
	'tasks.create',
	'tasks.createForEmail',
	'tasks.delete',
	'tasks.filter',
	'tasks.get',
	'tasks.list',
	'tasks.listPending',
	'tasks.update',
	'tickets.addMessage',
	'tickets.create',
	'tickets.delete',
	'tickets.list',
	'tickets.listMessages',
	'tickets.listViews',
	'tracks.create',
	'tracks.delete',
	'tracks.list',
	'tracks.update',
] as const;

export type AgileCRMOperationId = (typeof AGILECRM_OPERATION_IDS)[number];

/** One contact or company field. */
export type AgileCRMPropertyInput = {
	/** Field name: first_name, last_name, email, company, title, phone, address, website, image, or a custom field name. */
	name?: string;
	/** SYSTEM for built-in fields, CUSTOM for custom fields. */
	type?: string;
	/** Kind of value for multi-value fields, such as work, home, URL, LINKEDIN or TWITTER. */
	subtype?: string;
	/** The value. Agile CRM stores values as text; address is a JSON string. */
	value?: AgileCRMJsonValue;
};

/** An email campaign (Agile CRM calls it a workflow). */
export type AgileCRMCampaign = {
	/** An Agile CRM id (a long; some routes send it as a string). */
	id?: (number | string) | null;
	name?: string | null;
	/** The campaign flow as a JSON string. */
	rules?: string | null;
	/** An Agile CRM id (a long; some routes send it as a string). */
	creator_id?: (number | string) | null;
	created_time?: number | null;
	updated_time?: number | null;
	is_disabled?: boolean | null;
	/** Next-page cursor: the `cursor` field of the last item of the previous page. */
	cursor?: string | null;
	/** Total number of matches; set on the first item of a page (a string on some routes). */
	count?: (number | string) | null;
};

/** A contact (type PERSON) or company (type COMPANY). */
export type AgileCRMContact = {
	/** An Agile CRM id (a long; some routes send it as a string). */
	id?: (number | string) | null;
	/** PERSON for a contact, COMPANY for a company. */
	type?: string | null;
	/** Epoch time in seconds. */
	created_time?: number | null;
	/** Epoch time in seconds. */
	updated_time?: number | null;
	last_contacted?: number | null;
	last_emailed?: number | null;
	last_campaign_emaild?: number | null;
	last_called?: number | null;
	viewed_time?: number | null;
	viewed?: {
		viewed_time?: number | null;
		/** An Agile CRM id (a long; some routes send it as a string). */
		viewer_id?: (number | string) | null;
	} | null;
	/** Rating from 0 to 5 (contacts only). */
	star_value?: number | null;
	/** Lead score (contacts only). */
	lead_score?: number | null;
	klout_score?: string | null;
	tags?: Array<string> | null;
	tagsWithTime?: Array<AgileCRMTag> | null;
	properties?: Array<AgileCRMProperty> | null;
	campaignStatus?: Array<Record<string, AgileCRMJsonValue>> | null;
	unsubscribeStatus?: Array<Record<string, AgileCRMJsonValue>> | null;
	emailBounceStatus?: Array<Record<string, AgileCRMJsonValue>> | null;
	/** contact_entity for contacts and companies. */
	entity_type?: string | null;
	/** An Agile CRM id (a long; some routes send it as a string). */
	contact_company_id?: (number | string) | null;
	formId?: number | null;
	owner?: AgileCRMDomainUser | null;
	/** Next-page cursor: the `cursor` field of the last item of the previous page. */
	cursor?: string | null;
	/** Total number of matches; set on the first item of a page (a string on some routes). */
	count?: (number | string) | null;
};

/** A deal (Agile CRM calls it an opportunity). */
export type AgileCRMDeal = {
	/** An Agile CRM id (a long; some routes send it as a string). */
	id?: (number | string) | null;
	name?: string | null;
	description?: string | null;
	expected_value?: (number | string) | null;
	/** An Agile CRM id (a long; some routes send it as a string). */
	pipeline_id?: (number | string) | null;
	milestone?: string | null;
	probability?: number | null;
	/** Close date, epoch seconds; an empty string on the grouped-by-milestone routes when unset. */
	close_date?: (number | string) | null;
	won_date?: (number | string) | null;
	/** Epoch time in seconds. */
	created_time?: number | null;
	updated_time?: number | null;
	/** An Agile CRM id (a long; some routes send it as a string). */
	owner_id?: (number | string) | null;
	owner?: AgileCRMDomainUser | null;
	total_deal_value?: number | null;
	products?: Array<Record<string, AgileCRMJsonValue>> | null;
	note_ids?: Array<number | string> | null;
	contact_ids?: Array<number | string> | null;
	contacts?: Array<AgileCRMContact> | null;
	custom_data?: Array<{
		name?: string | null;
		value?: AgileCRMJsonValue | null;
	}> | null;
	entity_type?: string | null;
	track?: string | null;
	archived?: boolean | null;
	/** An Agile CRM id (a long; some routes send it as a string). */
	lost_reason_id?: (number | string) | null;
	/** An Agile CRM id (a long; some routes send it as a string). */
	deal_source_id?: (number | string) | null;
	colorName?: string | null;
	tags?: Array<string> | null;
	tagsWithTime?: Array<{
		tag?: string | null;
	}> | null;
	/** The deal's notes (note objects once a note exists). */
	notes?: Array<AgileCRMNote | (number | string)> | null;
	note_description?: string | null;
	pic?: string | null;
	prefs?: Record<string, AgileCRMJsonValue> | null;
	/** Next-page cursor: the `cursor` field of the last item of the previous page. */
	cursor?: string | null;
	/** Total number of matches; set on the first item of a page (a string on some routes). */
	count?: (number | string) | null;
};

/** A document linked to contacts or deals. */
export type AgileCRMDocument = {
	/** An Agile CRM id (a long; some routes send it as a string). */
	id?: (number | string) | null;
	name?: string | null;
	url?: string | null;
	extension?: string | null;
	doc_type?: string | null;
	size?: (number | string) | null;
	network_type?: string | null;
	uploaded_time?: number | null;
	contact_ids?: Array<number | string> | null;
	deal_ids?: Array<number | string> | null;
	contacts?: Array<AgileCRMContact> | null;
	deals?: Array<AgileCRMDeal> | null;
	ownerPic?: string | null;
	owner?: AgileCRMDomainUser | null;
};

/** An Agile CRM user of the account. */
export type AgileCRMDomainUser = {
	/** An Agile CRM id (a long; some routes send it as a string). */
	id?: (number | string) | null;
	domain?: string | null;
	email?: string | null;
	name?: string | null;
	phone?: string | null;
	pic?: string | null;
	is_admin?: boolean | null;
	is_account_owner?: boolean | null;
	is_disabled?: boolean | null;
	schedule_id?: string | null;
	calendar_url?: string | null;
};

/** A calendar event. */
export type AgileCRMEvent = {
	/** An Agile CRM id (a long; some routes send it as a string). */
	id?: (number | string) | null;
	title?: string | null;
	allDay?: boolean | null;
	color?: string | null;
	start?: number | null;
	end?: number | null;
	created_time?: number | null;
	is_event_starred?: boolean | null;
	contacts?: Array<AgileCRMContact> | null;
	owner?: AgileCRMDomainUser | null;
	type?: string | null;
	description?: string | null;
};

/** A note on contacts or deals. */
export type AgileCRMNote = {
	/** An Agile CRM id (a long; some routes send it as a string). */
	id?: (number | string) | null;
	/** Epoch time in seconds. */
	created_time?: number | null;
	subject?: string | null;
	description?: string | null;
	entity_type?: string | null;
	contact_ids?: Array<number | string> | null;
	deal_ids?: Array<number | string> | null;
	contacts?: Array<AgileCRMContact> | null;
	domainOwner?: AgileCRMDomainUser | null;
	/** Next-page cursor: the `cursor` field of the last item of the previous page. */
	cursor?: string | null;
	/** Total number of matches; set on the first item of a page (a string on some routes). */
	count?: (number | string) | null;
};

/** One contact or company field. */
export type AgileCRMProperty = {
	/** Field name: first_name, last_name, email, company, title, phone, address, website, image, or a custom field name. */
	name?: string | null;
	/** SYSTEM for built-in fields, CUSTOM for custom fields. */
	type?: string | null;
	/** Kind of value for multi-value fields, such as work, home, URL, LINKEDIN or TWITTER. */
	subtype?: string | null;
	/** The value. Agile CRM stores values as text; address is a JSON string. */
	value?: AgileCRMJsonValue | null;
};

/** A tag on a contact. */
export type AgileCRMTag = {
	tag?: string | null;
	/** When the tag was added, epoch milliseconds. */
	createdTime?: number | null;
	availableCount?: number | null;
	entity_type?: string | null;
};

/** A task. */
export type AgileCRMTask = {
	/** An Agile CRM id (a long; some routes send it as a string). */
	id?: (number | string) | null;
	/** CALL, EMAIL, FOLLOW_UP, MEETING, MILESTONE, SEND, TWEET or OTHER. */
	type?: string | null;
	/** HIGH, NORMAL or LOW. */
	priority_type?: string | null;
	/** Due date, epoch seconds. */
	due?: number | null;
	task_ending_time?: string | null;
	/** Epoch time in seconds. */
	created_time?: number | null;
	is_complete?: boolean | null;
	contacts?: Array<AgileCRMContact> | null;
	subject?: string | null;
	entity_type?: string | null;
	notes?: Array<AgileCRMJsonValue> | null;
	progress?: number | null;
	/** YET_TO_START, IN_PROGRESS or COMPLETED. */
	status?: string | null;
	taskDescription?: string | null;
	taskOwner?: AgileCRMDomainUser | null;
	/** An Agile CRM id (a long; some routes send it as a string). */
	owner_id?: (number | string) | null;
	ownerPic?: string | null;
	deal_ids?: Array<number | string> | null;
	deals?: Array<AgileCRMDeal> | null;
	/** Next-page cursor: the `cursor` field of the last item of the previous page. */
	cursor?: string | null;
	/** Total number of matches; set on the first item of a page (a string on some routes). */
	count?: (number | string) | null;
};

/** A help desk ticket. */
export type AgileCRMTicket = {
	/** An Agile CRM id (a long; some routes send it as a string). */
	id?: (number | string) | null;
	/** An Agile CRM id (a long; some routes send it as a string). */
	groupID?: (number | string) | null;
	group?: {
		/** An Agile CRM id (a long; some routes send it as a string). */
		id?: (number | string) | null;
		group_name?: string | null;
		group_email?: string | null;
	} | null;
	assigned_to_group?: boolean | null;
	/** An Agile CRM id (a long; some routes send it as a string). */
	assigneeID?: (number | string) | null;
	assigned_time?: number | null;
	assignee?: AgileCRMDomainUser | null;
	requester_name?: string | null;
	requester_email?: string | null;
	/** An Agile CRM id (a long; some routes send it as a string). */
	contactID?: (number | string) | null;
	subject?: string | null;
	cc_emails?: Array<string> | null;
	created_time?: number | null;
	last_updated_time?: number | null;
	last_updated_by?: string | null;
	last_customer_replied_time?: number | null;
	first_notes_text?: string | null;
	last_reply_text?: string | null;
	/** NEW, OPEN, PENDING or CLOSED. */
	status?: string | null;
	type?: string | null;
	/** LOW, MEDIUM or HIGH. */
	priority?: string | null;
	source?: string | null;
	created_by?: string | null;
	user_replies_count?: number | null;
	no_of_reopens?: number | null;
	attachments_exists?: boolean | null;
	is_favorite?: boolean | null;
	is_spam?: boolean | null;
	html_text?: string | null;
	entity_type?: string | null;
	labels?: Array<AgileCRMJsonValue> | null;
	contact_ids?: Array<number | string> | null;
	contact?: AgileCRMContact | null;
	/** Next-page cursor: the `cursor` field of the last item of the previous page. */
	cursor?: string | null;
	/** Total number of matches; set on the first item of a page (a string on some routes). */
	count?: (number | string) | null;
};

/** A saved ticket view. */
export type AgileCRMTicketFilter = {
	/** An Agile CRM id (a long; some routes send it as a string). */
	id?: (number | string) | null;
	name?: string | null;
	conditions?: Array<Record<string, AgileCRMJsonValue>> | null;
	/** An Agile CRM id (a long; some routes send it as a string). */
	owner_id?: (number | string) | null;
	updated_time?: number | null;
	is_default_filter?: boolean | null;
};

/** A message on a ticket: a reply or an internal note. */
export type AgileCRMTicketNote = {
	/** An Agile CRM id (a long; some routes send it as a string). */
	id?: (number | string) | null;
	/** An Agile CRM id (a long; some routes send it as a string). */
	ticket_id?: (number | string) | null;
	/** An Agile CRM id (a long; some routes send it as a string). */
	group_id?: (number | string) | null;
	/** An Agile CRM id (a long; some routes send it as a string). */
	assignee_id?: (number | string) | null;
	created_by?: string | null;
	requester_name?: string | null;
	requester_email?: string | null;
	created_time?: number | null;
	plain_text?: string | null;
	html_text?: string | null;
	note_type?: string | null;
	domain_user?: AgileCRMDomainUser | null;
	cc_emails?: Array<string> | null;
	close_ticket?: boolean | null;
};

/** A deal track (pipeline) and its milestones. */
export type AgileCRMTrack = {
	/** An Agile CRM id (a long; some routes send it as a string). */
	id?: (number | string) | null;
	name?: string | null;
	/** Milestones as one comma-separated string. */
	milestones?: string | null;
	won_milestone?: string | null;
	lost_milestone?: string | null;
};

export type AgileCRMOperationInputs = {
	'campaigns.addContact': {
		/** Email address of the contact. */
		email: string;
		/** Campaign id (campaigns.list). */
		workflow_id: string;
	};
	'campaigns.list': {
		/** Items per page. */
		page_size?: number;
		/** Cursor from the last item of the previous page. */
		cursor?: string;
	};
	'campaigns.removeContact': {
		/** Campaign id. */
		workflow_id: string;
		/** Contact id. */
		contact_id: string;
	};
	'companies.list': {
		/** Items per page. */
		page_size?: number;
		/** Sort field; a leading minus sorts descending, such as -created_time. */
		global_sort_key?: string;
		/** Cursor from the last company of the previous page. */
		cursor?: string;
	};
	'contacts.addScoreByEmail': {
		/** Email address of the contact. */
		email: string;
		/** Points to add; negative to subtract. */
		score: number;
	};
	'contacts.addTags': {
		/** An Agile CRM id (a long; some routes send it as a string). */
		id: number | string;
		tags: Array<string>;
	};
	'contacts.addTagsByEmail': {
		/** Email address of the contact. */
		email: string;
		tags: Array<string>;
	};
	'contacts.changeOwner': {
		/** Email address of the new owner (an Agile CRM user). */
		owner_email: string;
		/** Contact id. */
		contact_id: string;
	};
	'contacts.create': {
		/** PERSON (default) or COMPANY. */
		type?: 'PERSON' | 'COMPANY';
		/** Rating from 0 to 5 (contacts only). */
		star_value?: number | string;
		/** Lead score (contacts only). */
		lead_score?: number | string;
		/** Tags; each starts with a letter and holds only letters, digits, spaces and underscores. */
		tags?: Array<string>;
		/** Fields; first_name (contacts) or name (companies) is required. */
		properties: Array<AgileCRMPropertyInput>;
		/** Id of the company the contact works for (contacts only). */
		contact_company_id?: number | string;
	};
	'contacts.delete': {
		/** Contact or company id. */
		id: string;
	};
	'contacts.findByEmails': {
		/** Email addresses to look up. */
		email_ids: Array<string>;
	};
	'contacts.get': {
		/** Contact or company id. */
		id: string;
	};
	'contacts.getByEmail': {
		/** Email address (case sensitive). */
		email: string;
	};
	'contacts.getByPhone': {
		/** Phone number as stored on the contact. */
		phone_number: string;
	};
	'contacts.list': {
		/** Items per page. */
		page_size?: number;
		/** Cursor from the last item of the previous page. */
		cursor?: string;
	};
	'contacts.listDeals': {
		/** Contact id. */
		id: string;
	};
	'contacts.listDocuments': {
		/** Contact id. */
		contact_id: string;
	};
	'contacts.listEvents': {
		/** Contact id. */
		contact_id: string;
	};
	'contacts.listTasks': {
		/** Contact id. */
		contact_id: string;
	};
	'contacts.removeTags': {
		/** An Agile CRM id (a long; some routes send it as a string). */
		id: number | string;
		tags: Array<string>;
	};
	'contacts.removeTagsByEmail': {
		/** Email address of the contact. */
		email: string;
		tags: Array<string>;
	};
	'contacts.search': {
		/** Search keyword. */
		q: string;
		/** Number of results. */
		page_size?: number;
		/** PERSON for contacts, COMPANY for companies. */
		type: 'PERSON' | 'COMPANY';
	};
	'contacts.setLeadScore': {
		/** An Agile CRM id (a long; some routes send it as a string). */
		id: number | string;
		lead_score: number;
	};
	'contacts.setPropertyByEmail': {
		/** Email address of the contact. */
		email: string;
		/** Field name: first_name, last_name, email, company, title, phone, address, website, image, or a custom field name. */
		name?: string;
		/** SYSTEM for built-in fields, CUSTOM for custom fields. */
		type?: string;
		/** Kind of value for multi-value fields, such as work, home, URL, LINKEDIN or TWITTER. */
		subtype?: string;
		/** The value. Agile CRM stores values as text; address is a JSON string. */
		value?: AgileCRMJsonValue;
	};
	'contacts.setStarValue': {
		/** An Agile CRM id (a long; some routes send it as a string). */
		id: number | string;
		star_value: number;
	};
	'contacts.updateProperties': {
		/** Contact or company id. */
		id: number | string;
		properties: Array<AgileCRMPropertyInput>;
	};
	'deals.create': {
		/** Deal name. */
		name: string;
		description?: string;
		/** Estimated value, up to 1000000000000. */
		expected_value: number | string;
		/** Track id; the default track when left out. */
		pipeline_id?: number | string;
		/** A milestone of the deal's track (case sensitive). */
		milestone: string;
		/** Win probability, 0 to 100. */
		probability?: number | string;
		/** Close date, epoch seconds. */
		close_date?: number;
		/** Id of the user who owns the deal. */
		owner_id?: number | string;
		/** Ids of the contacts related to the deal. */
		contact_ids?: Array<number | string>;
		custom_data?: Array<{
			name?: string;
			value?: string;
		}>;
		/** An Agile CRM id (a long; some routes send it as a string). */
		deal_source_id?: number | string;
		/** An Agile CRM id (a long; some routes send it as a string). */
		lost_reason_id?: number | string;
		archived?: boolean;
	};
	'deals.createForEmail': {
		/** Email address of the contact. */
		email: string;
		/** Deal name. */
		name: string;
		description?: string;
		/** Estimated value, up to 1000000000000. */
		expected_value: number | string;
		/** Track id; the default track when left out. */
		pipeline_id?: number | string;
		/** A milestone of the deal's track (case sensitive). */
		milestone: string;
		/** Win probability, 0 to 100. */
		probability?: number | string;
		/** Close date, epoch seconds. */
		close_date?: number;
		/** Id of the user who owns the deal. */
		owner_id?: number | string;
		/** Ids of the contacts related to the deal. */
		contact_ids?: Array<number | string>;
		custom_data?: Array<{
			name?: string;
			value?: string;
		}>;
		/** An Agile CRM id (a long; some routes send it as a string). */
		deal_source_id?: number | string;
		/** An Agile CRM id (a long; some routes send it as a string). */
		lost_reason_id?: number | string;
		archived?: boolean;
	};
	'deals.delete': {
		/** Deal id. */
		id: string;
	};
	'deals.get': {
		/** Deal id. */
		id: string;
	};
	'deals.list': {
		/** Items per page. */
		page_size?: number;
		/** Cursor from the last item of the previous page. */
		cursor?: string;
	};
	'deals.listByMilestone': Record<string, never>;
	'deals.listByTrack': {
		/** Track id; 0 for the default track, 1 for every track. */
		pipeline_id: string;
		/** Only deals at this milestone. */
		milestone?: string;
		/** Sort field, such as close_date; a leading minus sorts descending. */
		order_by?: string;
		/** Items per page. */
		page_size?: number;
		/** Cursor from the last item of the previous page. */
		cursor?: string;
	};
	'deals.listMine': Record<string, never>;
	'deals.listTrackByMilestone': {
		/** Track id; 0 for the default track. */
		pipeline_id: string;
	};
	'deals.removeContacts': {
		/** An Agile CRM id (a long; some routes send it as a string). */
		id: number | string;
		contact_ids: Array<number | string>;
	};
	'deals.update': {
		/** Id of the deal to update. */
		id: number | string;
		/** Deal name. */
		name?: string;
		description?: string;
		/** Estimated value, up to 1000000000000. */
		expected_value?: number | string;
		/** Track id; the default track when left out. */
		pipeline_id?: number | string;
		/** A milestone of the deal's track (case sensitive). */
		milestone?: string;
		/** Win probability, 0 to 100. */
		probability?: number | string;
		/** Close date, epoch seconds. */
		close_date?: number;
		/** Id of the user who owns the deal. */
		owner_id?: number | string;
		/** Ids of the contacts related to the deal. */
		contact_ids?: Array<number | string>;
		custom_data?: Array<{
			name?: string;
			value?: string;
		}>;
		/** An Agile CRM id (a long; some routes send it as a string). */
		deal_source_id?: number | string;
		/** An Agile CRM id (a long; some routes send it as a string). */
		lost_reason_id?: number | string;
		archived?: boolean;
	};
	'documents.create': {
		name: string;
		/** Link to the file. */
		url: string;
		/** File name with extension, such as proposal.pdf. */
		extension?: string;
		/** Document kind; ATTACHMENT for a linked file. */
		doc_type?: string;
		/** Size in bytes. */
		size?: number | string;
		/** Where the file is stored, such as S3. */
		network_type?: string;
		/** Ids of the related contacts. */
		contact_ids?: Array<number | string>;
		/** Ids of the related deals. */
		deal_ids?: Array<number | string>;
	};
	'documents.update': {
		/** An Agile CRM id (a long; some routes send it as a string). */
		id: number | string;
		name: string;
		/** Link to the file. */
		url: string;
		/** File name with extension, such as proposal.pdf. */
		extension?: string;
		/** Document kind; ATTACHMENT for a linked file. */
		doc_type?: string;
		/** Size in bytes. */
		size?: number | string;
		/** Where the file is stored, such as S3. */
		network_type?: string;
		/** Ids of the related contacts. */
		contact_ids?: Array<number | string>;
		/** Ids of the related deals. */
		deal_ids?: Array<number | string>;
	};
	'events.create': {
		title: string;
		/** Start, epoch seconds. */
		start: number;
		/** End, epoch seconds. */
		end: number;
		allDay?: boolean;
		/** Priority colour: red (high), #36C (normal) or green (low). */
		color?: string;
		is_event_starred?: boolean;
		/** Ids of the contacts related to the event. */
		contacts?: Array<number | string>;
		description?: string;
	};
	'events.delete': {
		/** Event id. */
		id: string;
	};
	'events.list': {
		/** Window start, epoch seconds. */
		start: number;
		/** Window end, epoch seconds. */
		end: number;
	};
	'events.update': {
		/** An Agile CRM id (a long; some routes send it as a string). */
		id: number | string;
		title: string;
		/** Start, epoch seconds. */
		start: number;
		/** End, epoch seconds. */
		end: number;
		allDay?: boolean;
		/** Priority colour: red (high), #36C (normal) or green (low). */
		color?: string;
		is_event_starred?: boolean;
		/** Ids of the contacts related to the event. */
		contacts?: Array<number | string>;
		description?: string;
	};
	'filters.run': {
		/** Items per page. */
		page_size?: number;
		/** Sort field; a leading minus sorts descending, such as -created_time. */
		global_sort_key?: string;
		/** Cursor from the last item of the previous page. */
		cursor?: string;
		/** Filter rules. LHS is a field (tags, created_time, updated_time or a custom field), CONDITION an operator such as EQUALS, ON, AFTER, LAST or BETWEEN, RHS the value (RHS and RHS_NEW the two bounds of BETWEEN); contact_type picks contacts, companies or deals. */
		filterJson: {
			rules?: Array<{
				LHS?: string;
				CONDITION?: string;
				RHS?: AgileCRMJsonValue;
				/** The upper bound of a BETWEEN rule (RHS is the lower one), such as 1574312399999. */
				RHS_NEW?: AgileCRMJsonValue;
			}>;
			or_rules?: Array<{
				LHS?: string;
				CONDITION?: string;
				RHS?: AgileCRMJsonValue;
				/** The upper bound of a BETWEEN rule (RHS is the lower one), such as 1574312399999. */
				RHS_NEW?: AgileCRMJsonValue;
			}>;
			/** PERSON, COMPANY or OPPORTUNITY. */
			contact_type?: string;
		};
	};
	'notes.create': {
		subject: string;
		description?: string;
		contact_ids: Array<number | string>;
	};
	'notes.createByEmail': {
		/** Email address of the contact. */
		email: string;
		note: {
			subject: string;
			description?: string;
		};
	};
	'notes.createForDeal': {
		subject: string;
		description?: string;
		deal_ids: Array<number | string>;
	};
	'notes.deleteForContact': {
		/** Contact id. */
		contact_id: string;
		/** Note id. */
		note_id: string;
	};
	'notes.deleteMany': {
		/** Ids of the notes to delete. */
		ids: Array<string>;
	};
	'notes.listForContact': {
		/** Contact id. */
		contact_id: string;
	};
	'notes.listForDeal': {
		/** Deal id. */
		deal_id: string;
	};
	'notes.updateForDeal': {
		/** An Agile CRM id (a long; some routes send it as a string). */
		id: number | string;
		subject: string;
		description?: string;
		deal_ids: Array<number | string>;
	};
	'tasks.create': {
		/** Task subject. */
		subject: string;
		type:
			| 'CALL'
			| 'EMAIL'
			| 'FOLLOW_UP'
			| 'MEETING'
			| 'MILESTONE'
			| 'SEND'
			| 'TWEET'
			| 'OTHER';
		priority_type: 'HIGH' | 'NORMAL' | 'LOW';
		/** Due date, epoch seconds. */
		due: number;
		/** Time of day the task ends, such as 12:00. */
		task_ending_time?: string;
		status?: 'YET_TO_START' | 'IN_PROGRESS' | 'COMPLETED';
		/** Progress, 0 to 100. */
		progress?: number | string;
		is_complete?: boolean | string;
		taskDescription?: string;
		/** Id of the user who owns the task. */
		owner_id?: number | string;
		/** Ids of the contacts related to the task. */
		contacts?: Array<number | string>;
		/** Ids of the notes related to the task. */
		notes?: Array<number | string>;
		/** Ids of the deals related to the task. */
		deal_ids?: Array<number | string>;
	};
	'tasks.createForEmail': {
		/** Email address of the contact. */
		email: string;
		/** Task subject. */
		subject: string;
		type:
			| 'CALL'
			| 'EMAIL'
			| 'FOLLOW_UP'
			| 'MEETING'
			| 'MILESTONE'
			| 'SEND'
			| 'TWEET'
			| 'OTHER';
		priority_type: 'HIGH' | 'NORMAL' | 'LOW';
		/** Due date, epoch seconds. */
		due: number;
		/** Time of day the task ends, such as 12:00. */
		task_ending_time?: string;
		status?: 'YET_TO_START' | 'IN_PROGRESS' | 'COMPLETED';
		/** Progress, 0 to 100. */
		progress?: number | string;
		is_complete?: boolean | string;
		taskDescription?: string;
		/** Id of the user who owns the task. */
		owner_id?: number | string;
		/** Ids of the contacts related to the task. */
		contacts?: Array<number | string>;
		/** Ids of the notes related to the task. */
		notes?: Array<number | string>;
		/** Ids of the deals related to the task. */
		deal_ids?: Array<number | string>;
	};
	'tasks.delete': {
		/** Task id. */
		id: string;
	};
	'tasks.filter': {
		/** What type filters on. */
		criteria?: 'CATEGORY' | 'STATUS' | 'PRIORITY';
		/** The category, status or priority to match. */
		type?: string;
		/** Id of the owning user. */
		owner?: string;
		/** Only pending (true) tasks. */
		pending?: boolean;
		/** Items per page. */
		page_size?: number;
		/** Cursor from the last item of the previous page. */
		cursor?: string;
	};
	'tasks.get': {
		/** Task id. */
		id: string;
	};
	'tasks.list': Record<string, never>;
	'tasks.listPending': {
		/** Number of days ahead. */
		days: number;
	};
	'tasks.update': {
		/** Id of the task to update. */
		id: number | string;
		/** Task subject. */
		subject?: string;
		type?:
			| 'CALL'
			| 'EMAIL'
			| 'FOLLOW_UP'
			| 'MEETING'
			| 'MILESTONE'
			| 'SEND'
			| 'TWEET'
			| 'OTHER';
		priority_type?: 'HIGH' | 'NORMAL' | 'LOW';
		/** Due date, epoch seconds. */
		due?: number;
		/** Time of day the task ends, such as 12:00. */
		task_ending_time?: string;
		status?: 'YET_TO_START' | 'IN_PROGRESS' | 'COMPLETED';
		/** Progress, 0 to 100. */
		progress?: number | string;
		is_complete?: boolean | string;
		taskDescription?: string;
		/** Id of the user who owns the task. */
		owner_id?: number | string;
		/** Ids of the contacts related to the task. */
		contacts?: Array<number | string>;
		/** Ids of the notes related to the task. */
		notes?: Array<number | string>;
		/** Ids of the deals related to the task. */
		deal_ids?: Array<number | string>;
	};
	'tickets.addMessage': {
		/** Ticket id. */
		ticket_id: string;
		/** The message. */
		html_text: string;
		note_type: 'PUBLIC' | 'PRIVATE';
	};
	'tickets.create': {
		requester_name: string;
		requester_email: string;
		subject: string;
		priority: 'LOW' | 'MEDIUM' | 'HIGH';
		status: 'NEW' | 'OPEN' | 'PENDING' | 'CLOSED';
		/** Help desk group id. */
		groupID: number | string;
		/** The message. */
		html_text: string;
		cc_emails?: Array<string>;
		/** Ticket labels; the README sends null for none. */
		labels?: Array<string> | null;
	};
	'tickets.delete': {
		/** Ticket id. */
		id: string;
	};
	'tickets.list': {
		/** Ticket view id. */
		filter_id: string;
		/** Items per page. */
		page_size?: number;
		/** Cursor from the last item of the previous page. */
		cursor?: string;
		/** Sort field; a leading minus sorts descending, such as -last_updated_time. */
		global_sort_key?: string;
	};
	'tickets.listMessages': {
		/** Ticket id. */
		ticket_id: string;
	};
	'tickets.listViews': Record<string, never>;
	'tracks.create': {
		/** Track name; not "Default". */
		name: string;
		/** Comma-separated milestones, each starting with a capital letter. */
		milestones: string;
	};
	'tracks.delete': {
		/** Track id. */
		id: string;
	};
	'tracks.list': Record<string, never>;
	'tracks.update': {
		/** An Agile CRM id (a long; some routes send it as a string). */
		id: number | string;
		/** Track name; not "Default". */
		name: string;
		/** Comma-separated milestones, each starting with a capital letter. */
		milestones: string;
	};
};

export type AgileCRMOperationOutputs = {
	'campaigns.addContact': {
		/** AgileCRM accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.list':
		| Array<AgileCRMCampaign>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'campaigns.removeContact': {
		/** AgileCRM accepted the call; it answered with no body. */
		success: true;
	};
	'companies.list':
		| Array<AgileCRMContact>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.addScoreByEmail': AgileCRMContact;
	'contacts.addTags': AgileCRMContact;
	'contacts.addTagsByEmail':
		| Array<AgileCRMTag>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.changeOwner': AgileCRMContact | string;
	'contacts.create': AgileCRMContact;
	'contacts.delete': {
		/** AgileCRM accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.findByEmails': Array<AgileCRMContact | null>;
	'contacts.get':
		| AgileCRMContact
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.getByEmail':
		| AgileCRMContact
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.getByPhone':
		| AgileCRMContact
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.list':
		| Array<AgileCRMContact>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.listDeals':
		| Array<AgileCRMDeal>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.listDocuments':
		| Array<AgileCRMDocument>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.listEvents':
		| Array<AgileCRMEvent>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.listTasks':
		| Array<AgileCRMTask>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.removeTags': Array<AgileCRMTag>;
	'contacts.removeTagsByEmail':
		| Array<AgileCRMTag>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.search':
		| Array<AgileCRMContact>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.setLeadScore': AgileCRMContact;
	'contacts.setPropertyByEmail': AgileCRMContact;
	'contacts.setStarValue': AgileCRMContact;
	'contacts.updateProperties': AgileCRMContact;
	'deals.create': AgileCRMDeal;
	'deals.createForEmail': AgileCRMDeal;
	'deals.delete': {
		/** AgileCRM accepted the call; it answered with no body. */
		success: true;
	};
	'deals.get':
		| AgileCRMDeal
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'deals.list':
		| Array<AgileCRMDeal>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'deals.listByMilestone':
		| Record<string, Array<AgileCRMDeal>>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'deals.listByTrack':
		| Array<AgileCRMDeal>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'deals.listMine':
		| Array<AgileCRMDeal>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'deals.listTrackByMilestone':
		| Record<string, Array<AgileCRMDeal>>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'deals.removeContacts': AgileCRMDeal;
	'deals.update': AgileCRMDeal;
	'documents.create': AgileCRMDocument;
	'documents.update': AgileCRMDocument;
	'events.create': AgileCRMEvent;
	'events.delete': {
		/** AgileCRM accepted the call; it answered with no body. */
		success: true;
	};
	'events.list':
		| Array<AgileCRMEvent>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'events.update': AgileCRMEvent;
	'filters.run':
		| Array<AgileCRMContact | AgileCRMDeal>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'notes.create': AgileCRMNote;
	'notes.createByEmail':
		| AgileCRMNote
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'notes.createForDeal': AgileCRMDeal;
	'notes.deleteForContact': {
		/** AgileCRM accepted the call; it answered with no body. */
		success: true;
	};
	'notes.deleteMany': {
		/** AgileCRM accepted the call; it answered with no body. */
		success: true;
	};
	'notes.listForContact':
		| Array<AgileCRMNote>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'notes.listForDeal':
		| Array<AgileCRMNote>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'notes.updateForDeal': AgileCRMNote | AgileCRMDeal;
	'tasks.create': AgileCRMTask;
	'tasks.createForEmail': AgileCRMTask;
	'tasks.delete': {
		/** AgileCRM accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.filter':
		| Array<AgileCRMTask>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.get':
		| AgileCRMTask
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.list':
		| Array<AgileCRMTask>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.listPending':
		| Array<AgileCRMTask>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.update': AgileCRMTask;
	'tickets.addMessage': AgileCRMTicket;
	'tickets.create': AgileCRMTicket;
	'tickets.delete': {
		/** success once the ticket is deleted. */
		status?: string | null;
	};
	'tickets.list':
		| Array<AgileCRMTicket>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'tickets.listMessages':
		| Array<AgileCRMTicketNote>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'tickets.listViews':
		| Array<AgileCRMTicketFilter>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'tracks.create': AgileCRMTrack;
	'tracks.delete': {
		/** AgileCRM accepted the call; it answered with no body. */
		success: true;
	};
	'tracks.list':
		| Array<AgileCRMTrack>
		| {
				/** AgileCRM accepted the call; it answered with no body. */ success: true;
		  };
	'tracks.update': AgileCRMTrack;
};
