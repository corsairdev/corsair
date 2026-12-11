// Generated from CentralStationCRM's OpenAPI spec (https://api.centralstationcrm.net/api-docs/v1/swagger.json,
// fetched 2026-12-11); centralstationcrm-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type CentralStationCRMJsonValue =
	| null
	| boolean
	| number
	| string
	| CentralStationCRMJsonValue[]
	| { [key: string]: CentralStationCRMJsonValue | undefined };

export const CENTRALSTATIONCRM_OPERATION_IDS = [
	'activities.count',
	'activities.get',
	'activities.list',
	'attachments.count',
	'attachments.create',
	'attachments.delete',
	'attachments.get',
	'attachments.list',
	'attachments.search',
	'avatars.count',
	'avatars.delete',
	'avatars.get',
	'avatars.list',
	'calendarEvents.calEventAttendees.create',
	'calendarEvents.calEventAttendees.delete',
	'calendarEvents.calEventAttendees.get',
	'calendarEvents.calEventAttendees.list',
	'calendarEvents.calEventAttendees.update',
	'calendarEvents.create',
	'calendarEvents.delete',
	'calendarEvents.get',
	'calendarEvents.list',
	'calendarEvents.update',
	'comments.create',
	'comments.delete',
	'comments.get',
	'comments.list',
	'comments.update',
	'companies.addresses.create',
	'companies.addresses.delete',
	'companies.addresses.get',
	'companies.addresses.list',
	'companies.addresses.update',
	'companies.avatars.create',
	'companies.avatars.delete',
	'companies.avatars.get',
	'companies.avatars.list',
	'companies.contactDetails.create',
	'companies.contactDetails.delete',
	'companies.contactDetails.get',
	'companies.contactDetails.list',
	'companies.contactDetails.update',
	'companies.count',
	'companies.create',
	'companies.delete',
	'companies.externalEmails.count',
	'companies.externalEmails.list',
	'companies.get',
	'companies.getStats',
	'companies.list',
	'companies.merge',
	'companies.search',
	'companies.update',
	'connection.check',
	'contactDetails.search',
	'customFieldsTypes.create',
	'customFieldsTypes.delete',
	'customFieldsTypes.get',
	'customFieldsTypes.list',
	'customFieldsTypes.update',
	'dealTypes.get',
	'dealTypes.list',
	'deals.count',
	'deals.create',
	'deals.delete',
	'deals.externalEmails.count',
	'deals.externalEmails.list',
	'deals.get',
	'deals.getStats',
	'deals.list',
	'deals.search',
	'deals.update',
	'externalEmails.attachments.create',
	'externalEmails.attachments.delete',
	'externalEmails.attachments.get',
	'externalEmails.attachments.list',
	'externalEmails.count',
	'externalEmails.get',
	'externalEmails.list',
	'filterGroups.count',
	'filterGroups.get',
	'filterGroups.ids.list',
	'filterGroups.list',
	'groupCalendars.create',
	'groupCalendars.delete',
	'groupCalendars.get',
	'groupCalendars.list',
	'groupCalendars.update',
	'historicEvents.list',
	'people.addresses.create',
	'people.addresses.delete',
	'people.addresses.get',
	'people.addresses.list',
	'people.addresses.update',
	'people.assignees.create',
	'people.assignees.delete',
	'people.assignees.get',
	'people.assignees.list',
	'people.assignees.update',
	'people.avatars.create',
	'people.avatars.delete',
	'people.avatars.get',
	'people.avatars.list',
	'people.contactDetails.create',
	'people.contactDetails.delete',
	'people.contactDetails.get',
	'people.contactDetails.list',
	'people.contactDetails.update',
	'people.count',
	'people.create',
	'people.customFields.create',
	'people.customFields.delete',
	'people.customFields.get',
	'people.customFields.list',
	'people.customFields.update',
	'people.delete',
	'people.externalEmails.count',
	'people.externalEmails.list',
	'people.get',
	'people.getStats',
	'people.historicEvents.create',
	'people.historicEvents.delete',
	'people.historicEvents.get',
	'people.historicEvents.list',
	'people.historicEvents.update',
	'people.list',
	'people.merge',
	'people.positions.create',
	'people.positions.delete',
	'people.positions.get',
	'people.positions.list',
	'people.positions.update',
	'people.search',
	'people.tags.create',
	'people.tags.delete',
	'people.tags.get',
	'people.tags.list',
	'people.tags.update',
	'people.update',
	'protocols.attachments.create',
	'protocols.attachments.delete',
	'protocols.attachments.get',
	'protocols.attachments.list',
	'protocols.count',
	'protocols.create',
	'protocols.delete',
	'protocols.get',
	'protocols.list',
	'protocols.update',
	'search.search',
	'tags.create',
	'tags.list',
	'tags.listNames',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.update',
	'user.list',
	'users.get',
	'users.list',
	'users.search',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
] as const;

export type CentralStationCRMOperationId =
	(typeof CENTRALSTATIONCRM_OPERATION_IDS)[number];

export type CentralStationCRMAddrRefInput = {
	/** The record type the address belongs to. Must be either Person or Company. Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_type: string;
	/** The ID of the record the address belongs to. Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_id: number;
	/** The street including the house number or other details (building, c/o). */
	street?: string | null;
	/** The zip code. */
	zip?: string | null;
	/** The city name. Either the city or the country_code is mandatory. */
	city: string;
	/** The state code (e.g. NW, BY). Must match the county code. */
	state_code?: string | null;
	/** The country code (e.g. DE, AT). */
	country_code?: string | null;
	/** Decides about the order of addresses when the attachable (Person or Company) has multiple addrs. */
	primary?: boolean | null;
	/** Must be one of work_hq, work, invoice, delivery, private or other. */
	atype?: string;
	/** States weather or not the addr has been added via the API or some sort of integration. */
	api_input?: boolean;
};

export type CentralStationCRMAssiRefInput = {
	/** The name of the assistent. */
	name: string;
	/** The email of the assistent. */
	email?: string | null;
	/** The tel of the assistent. */
	tel?: string | null;
	/** Indicates if the assistent is the primary contact. */
	primary?: boolean;
};

export type CentralStationCRMAttachmentRefInput = {
	attachable_type?: 'Protocol' | 'Comment' | 'ExternalEmail' | null;
	attachable_id?: number | null;
	filename: string;
	content_type: string;
	/** find the attachment_category using the given id */
	attachment_category_id?: number | null;
};

export type CentralStationCRMAvatarRefInput = {
	/** The record type the address belongs to. Must be either Person, Company or User. Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_type?: 'Person' | 'Company' | 'User';
	/** Id of the record the avatar belongs to. Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_id?: number;
	filename: string;
	content_type: string;
};

export type CentralStationCRMCalEventAttendeeRefInput = {
	/** id of the related CSCRM person. Either person_id or user_id has to be set to valid records */
	person_id?: number | null;
	/** id of the related CSCRM user. Either person_id or user_id has to be set to valid records */
	user_id?: number | null;
	/** email address of the attending person or user. Invitations will be sent to this address, if email_notifications is set to true for the related cal event */
	email?: string | null;
	/** can be new, invited, no_invite, accepted, rejected, perhaps or canceled */
	status: string;
} & ({ person_id: number } | { user_id: number });

export type CentralStationCRMCalEventRefInput = {
	user_id: number;
	/** id of the record the cal event belongs to (e.g. a person) */
	attachable_id?: number | null;
	/** can be Person, Company, Deal, Company or Null */
	attachable_type?: string | null;
	group_calendar_id: string;
	name: string;
	/** description of the location, can be an address, a Meeting room id or left blank */
	location?: string | null;
	starts_at: string;
	ends_at: string;
	/** can be new, confirmed, tentative or cancelled */
	status: string;
	/** set to true for events that last the whole day (e.g. holidays) */
	all_day?: boolean | null;
	/** set to true and CSCRM will send out email invitations to all attendees */
	email_invitations?: boolean;
	/** details regarding the event, e.g. agenda */
	description?: string | null;
};

export type CentralStationCRMCommentRefInput = {
	attachable_type?:
		| 'Attachment'
		| 'CalEvent'
		| 'Protocol'
		| 'ExternalEmail'
		| 'Task';
	attachable_id?: string;
	name: string;
};

export type CentralStationCRMCompanyRefInput = {
	group_id?: number | null;
	user_id?: number | null;
	name: string;
	/** details about the company e.g. history */
	background?: string | null;
};

export type CentralStationCRMCustomFieldRefInput = {
	/** The record type the custom field belongs to. Must be either Person, Company, Deal or Project. */
	attachable_type?: 'Person' | 'Company' | 'Deal' | 'Project';
	/** The ID of the record the custom field belongs to. */
	attachable_id?: number;
	/** The ID of the custom field type the custom field belongs to. */
	custom_fields_type_id: number;
	name: string;
	/** States weather or not the custom field has been added via the API or some sort of integration. */
	api_input?: boolean;
};

export type CentralStationCRMCustomFieldTypeRefInput = {
	position: number;
	/** can be Person, Company, Deal or Project */
	category: string;
	/** can be string, select, decimal, date or url */
	ftype: string;
	name: string;
	/** options for CustomFieldTypes with the ftype select */
	options: Array<string> | null;
};

export type CentralStationCRMDealRefInput = {
	group_id?: number | null;
	company_id?: number | null;
	user_id?: number | null;
	name: string;
	/** The monetary value of the deal; can be null depending on the pipeline configuration */
	value: string | null;
	/** The type of billing, either `total`, `monthly`, `hourly` or `daily`. Can be null depending on the pipeline configuration */
	value_type: string | null;
	/** Only relevant if the value_type is other than total; can be null depending on the pipeline configuration */
	value_sum?: string | null;
	/** Only relevant if the value_type is other than total */
	value_count?: string;
	/** id of the pipeline */
	deal_type_id?: number;
	/** id of the stage within the pipeline */
	deal_type_stage_id?: number | null;
	/** probability of winning the deal in percent (0-100) */
	probability?: number | null;
	/** The date when the deal shall be won */
	target_date: string;
	/** The date when the deal actually got set to won or lost */
	finished_at?: string | null;
	/** currency of the deal, either EUR, CHF or USD. Default is EUR */
	currency?: string;
	/** details about the deal e.g. history */
	background?: string | null;
	/** assign people to the deal by sending comma separated ids (e.g. `42,4711`) */
	person_ids_set?: string | null;
};

export type CentralStationCRMDealV1RefInput = CentralStationCRMDealRefInput & {
	/** state of the deal, either `open0`, `open25`, `open50`, `open75`, `won` or `lost` (`open_0`, `open_25`, `open_50` and `open_75` are accepted as input as well) */
	current_state?: string;
};

export type CentralStationCRMDealV2CreateRefInput =
	CentralStationCRMDealRefInput & {
		/** id of the pipeline */
		deal_type_id?: number;
		/** id of the stage within the pipeline */
		deal_type_stage_id?: number | null;
		/** probability of winning the deal in percent (0-100) */
		probability?: number | null;
	};

export type CentralStationCRMDealV2UpdateRefInput =
	CentralStationCRMDealRefInput & {
		/** id of the stage within the pipeline */
		deal_type_stage_id?: number | null;
		/** probability of winning the deal in percent (0-100) */
		probability?: number;
	};

export type CentralStationCRMGroupCalendarRefInput = {
	/** some calendars will be added on account creation an cannot be removed or renamed */
	read_only: boolean;
	name: string;
	/** can be one of the following: one two three four five six seven eight nine ten eleven twelve */
	color_type: string;
};

export type CentralStationCRMHistoricEventRefInput = {
	/** The type of the historic event. Must be one of birthday, anniversary, first_met, renewal or other. */
	atype: 'birthday' | 'anniversary' | 'first_met' | 'renewal' | 'other';
	/** The date of the historic event. */
	name: string;
	/** For atype `other` an additional description may be provided. */
	desc?: string | null;
};

export type CentralStationCRMHookRefInput = {
	/** Object type to be notified about (either Person, Company, Deal, Project or Protocol). */
	model: 'Person' | 'Company' | 'Deal' | 'Project';
	/** Activity that shall trigger the hook (either create, update or destroy). */
	event: 'create' | 'update' | 'destroy';
	/** Indicating if the hook is enabled or not (either active or disabled). */
	state?: 'active' | 'disabled';
	/** URL to which the webhook should be sent. Must use http or https and must not point to a private or internal network address. */
	target_url: string;
	/** Data structure of the webhook (either nested, api or lean). */
	object_type: 'nested' | 'api' | 'lean' | 'hook_with_structure_and_record';
	/** Only relevant for the object_types `nested`, `api` and `hook_with_structure_and_record`. Subrecords may be specified comma-separated and will be included within the webhooks data (e.g. tags, addrs, historic_events ...). */
	includes?: string | null;
	/** Methods depending on the hook model, e.g. `salutation_official` for Person. */
	methods?: Array<string> | null;
	/** We currently only support `url` as hook type. */
	hook_type: 'url';
	/** Number of failed attempts to deliver a webhook to the target_url. */
	failed?: number;
	/** The last time a webhook could not be delivered to the target_url. */
	failed_at?: string | null;
};

export type CentralStationCRMPersonRefInput = {
	user_id?: number | null;
	group_id?: number | null;
	/** language code of the person in ISO-639-1 format */
	country_code?: string | null;
	/** automatic salutation will be build based on the first name; however a custom salutation can be stored here */
	salutation?: string | null;
	/** titles such as doctor or master */
	title?: string | null;
	/** DEPRECATED: Use gender_identity instead. This field contains internal values like male_user or male_auto. The system tries to auto detect the gender by the first_name. 0: gender_unknown, 1: male_user, 2: female_user, 3: male_auto, 4: female_auto, 5: family_user, 6: family_auto, 7: diverse_user */
	gender?: string | null;
	/** Contains the actual gender identity without internal source indicators. */
	gender_identity?: 'male' | 'female' | 'diverse' | 'family' | 'unknown' | null;
	first_name?: string | null;
	name: string;
	/** details about the person e.g. hobbies */
	background?: string | null;
};

export type CentralStationCRMPositionRefInput = {
	/** The ID of the person the position belongs to. Will be auto set when using routes such as /people/:id with nested attributes. */
	person_id: number;
	/** The ID of the company the position belongs to. Will be auto set when using routes such as /companies/:id with nested attributes. */
	company_id: number;
	name?: string | null;
	department?: string | null;
	company_name?: string;
	/** Only one position may be set to primary. This will mark the primary position the person holds */
	primary_function?: boolean;
	/** Positions that are no longer active may be marked as former */
	former?: boolean;
};

export type CentralStationCRMProtocolRefInput = {
	/** An array of the person ids the protocol shall be assigned to. */
	person_ids?: Array<number>;
	/** An array of the company ids the protocol shall be assigned to. */
	company_ids?: Array<number>;
	/** An array of the deal ids the protocol shall be assigned to. */
	deal_ids?: Array<number>;
	/** An array of the project ids the protocol shall be assigned to. */
	project_ids?: Array<number>;
	/** set to true and this protocol will only be visible for users that have at least poweruser rights */
	confidential?: boolean;
	/** type of the protocol can be one of ProtocolObjectNote, ProtocolExternal or ProtocolEmail */
	type?: string;
	/** DEPRECATED: Use conversion_step_names instead. Protocols created in the web interface always have the badge note, the type chosen there (e.g. call or meeting) is stored as a conversion step. Read it via the methods parameter (`methods=conversion_step_names`) and set it via… */
	badge?: string;
	name?: string | null;
	content?: string | null;
	/** Decides how the content will be interpreted. Can be either `plaintext` or `markdown`. */
	format?: string;
	/** When the documented event took place (shown as the date of the protocol in the activity stream). Defaults to the time of creation. Set it e.g. when importing historic notes. In contrast, `created_at` is always the time the protocol was created in CentralStationCRM and cannot be changed. */
	occurred_at?: string;
};

export type CentralStationCRMTagRefInput = {
	/** id of the record the tag belongs to (e.g. a person). Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_id: number | null;
	/** must be Person, Company, Deal or Project. Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_type: string | null;
	name: string | null;
	/** States weather or not the tag has been added via the API or some sort of integration. */
	api_input?: boolean;
};

export type CentralStationCRMTaskRefInput = {
	user_id: number;
	/** id of the record the task belongs to (e.g. a person) */
	attachable_id?: number | null;
	/** can be Person, Company, Deal, Company or Null */
	attachable_type?: string | null;
	/** id of the task list the task belongs to (has to be within the attachable record) */
	task_list_id?: number | null;
	/** can be task, call, email, visit, preparation or important. Default will be task */
	badge?: string;
	name: string;
	precise_time?: string;
	/** set to true, if the task is done */
	finished?: boolean;
	/** set to true, if the precise_time hour and minutes are irrelevant, but the task may be done at any time during the day */
	fuzzy?: boolean;
};

export type CentralStationCRMTelRefInput = {
	/** The record type the contact detail belongs to. Must be either Person or Company. Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_type: string;
	/** The ID of the record the contact detail belongs to. Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_id: number;
	/** Must be one of office, office_hq, mobile, fax, private, voip, skype or other. */
	atype: string;
	/** The value of the contact detail according to the selected type. */
	name: string;
};

/** The account subdomain or account name. */
export type CentralStationCRMAccountNameRef = string;

export type CentralStationCRMActivityRef = {
	/** id of the record the activity belongs to (e.g. a person) */
	attachable_id?: string | null;
	/** Class name of the record (e.g. Person or Protocol) */
	attachable_type?: string | null;
	verb?: string | null;
	/** States whether or not the activitiy is confidential and only visible to users with at least extended rights. */
	confidential?: boolean | null;
	/** States whether or not the activity is marked as favorite, which pins it to the top of the stream of a person (e.g.). */
	fav?: boolean | null;
	/** States whether or not the tag has been added via the API or some sort of integration. */
	api_input?: boolean | null;
	name?: string | null;
	/** A serialized hash containing the changes done within the activity. May also be empty for certain activities (e.g. Person create). */
	change?: Record<string, CentralStationCRMJsonValue> | null;
};

export type CentralStationCRMActivityResponse = {
	activity?:
		| (CentralStationCRMActivityRef & {
				id?: number | null;
				account_id?: number | null;
				user_id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
		  })
		| null;
};

export type CentralStationCRMAddrRef = {
	/** The record type the address belongs to. Must be either Person or Company. Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_type?: string | null;
	/** The ID of the record the address belongs to. Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_id?: number | null;
	/** The street including the house number or other details (building, c/o). */
	street?: string | null;
	/** The zip code. */
	zip?: string | null;
	/** The city name. Either the city or the country_code is mandatory. */
	city?: string | null;
	/** The state code (e.g. NW, BY). Must match the county code. */
	state_code?: string | null;
	/** The country code (e.g. DE, AT). */
	country_code?: string | null;
	/** Decides about the order of addresses when the attachable (Person or Company) has multiple addrs. */
	primary?: boolean | null;
	/** Must be one of work_hq, work, invoice, delivery, private or other. */
	atype?: string | null;
	/** States weather or not the addr has been added via the API or some sort of integration. */
	api_input?: boolean | null;
};

export type CentralStationCRMAddrResponse = {
	addr?:
		| (CentralStationCRMAddrRef & {
				id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
		  })
		| null;
};

export type CentralStationCRMAssiRef = {
	/** The name of the assistent. */
	name?: string | null;
	/** The email of the assistent. */
	email?: string | null;
	/** The tel of the assistent. */
	tel?: string | null;
	/** Indicates if the assistent is the primary contact. */
	primary?: boolean | null;
};

export type CentralStationCRMAssiResponse = {
	assi?:
		| (CentralStationCRMAssiRef & {
				id?: number | null;
				/** id of the person the assis belongs to. */
				person_id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
		  })
		| null;
};

export type CentralStationCRMAttachmentCategoryRef = {
	id?: number | null;
	name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type CentralStationCRMAttachmentRef = {
	attachable_type?: string | null;
	attachable_id?: number | null;
	filename?: string | null;
	content_type?: string | null;
	/** find the attachment_category using the given id */
	attachment_category_id?: number | null;
};

export type CentralStationCRMAttachmentResponse = {
	attachment?:
		| (CentralStationCRMAttachmentRef & {
				id?: string | null;
				account_id?: number | null;
				user_id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				attachment_category?:
					| (CentralStationCRMJsonValue &
							CentralStationCRMAttachmentCategoryRef)
					| null;
				user?: (CentralStationCRMJsonValue & CentralStationCRMUserRef) | null;
				/** adding to response by usage of includes parameter (`comments` or `all`) */
				comments?: Array<CentralStationCRMCommentRef> | null;
				/** Base64 encoded content of the file */
				data?: string | null;
		  })
		| null;
};

export type CentralStationCRMAvatarRef = {
	/** The record type the address belongs to. Must be either Person, Company or User. Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_type?: string | null;
	/** Id of the record the avatar belongs to. Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_id?: number | null;
	filename?: string | null;
	content_type?: string | null;
};

export type CentralStationCRMAvatarResponse = {
	avatar?:
		| (CentralStationCRMAvatarRef & {
				id?: string | null;
				account_id?: number | null;
				user_id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				/** Base64 encoded content of the file */
				data?: string | null;
		  })
		| null;
};

export type CentralStationCRMCalEventAttendeeRef = {
	/** id of the related CSCRM person. Either person_id or user_id has to be set to valid records */
	person_id?: number | null;
	/** id of the related CSCRM user. Either person_id or user_id has to be set to valid records */
	user_id?: number | null;
	/** email address of the attending person or user. Invitations will be sent to this address, if email_notifications is set to true for the related cal event */
	email?: string | null;
	/** can be new, invited, no_invite, accepted, rejected, perhaps or canceled */
	status?: string | null;
};

export type CentralStationCRMCalEventAttendeeResponse = {
	cal_event_attendee?:
		| (CentralStationCRMCalEventAttendeeRef & {
				id?: string | null;
				cal_event_id?: string | null;
				/** ID of the related CSCRM account. */
				account_id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				cal_event?:
					| (CentralStationCRMJsonValue & CentralStationCRMCalEventRef)
					| null;
				user?: (CentralStationCRMJsonValue & CentralStationCRMUserRef) | null;
				person?:
					| (CentralStationCRMJsonValue & CentralStationCRMPersonRef)
					| null;
		  })
		| null;
};

export type CentralStationCRMCalEventRef = {
	user_id?: number | null;
	/** id of the record the cal event belongs to (e.g. a person) */
	attachable_id?: number | null;
	/** can be Person, Company, Deal, Company or Null */
	attachable_type?: string | null;
	group_calendar_id?: string | null;
	name?: string | null;
	/** description of the location, can be an address, a Meeting room id or left blank */
	location?: string | null;
	starts_at?: string | null;
	ends_at?: string | null;
	/** can be new, confirmed, tentative or cancelled */
	status?: string | null;
	/** set to true for events that last the whole day (e.g. holidays) */
	all_day?: boolean | null;
	/** set to true and CSCRM will send out email invitations to all attendees */
	email_invitations?: boolean | null;
	/** details regarding the event, e.g. agenda */
	description?: string | null;
};

export type CentralStationCRMCalEventResponse = {
	cal_event?:
		| (CentralStationCRMCalEventRef & {
				id?: string | null;
				account_id?: number | null;
				user_id?: number | null;
				/** will be set automatically depending on the used api key */
				updated_by_user_id?: number | null;
				comments_count?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				user?: (CentralStationCRMJsonValue & CentralStationCRMUserRef) | null;
				group_calendar?:
					| (CentralStationCRMJsonValue & CentralStationCRMGroupCalendarRef)
					| null;
				/** adding to response by usage of includes parameter (`people` or `all`) */
				people?: Array<CentralStationCRMPersonRef> | null;
				/** adding to response by usage of includes parameter (`users` or `all`) */
				users?: Array<CentralStationCRMUserRef> | null;
				/** adding to response by usage of includes parameter (`cal_event_attendees` or `all`) */
				cal_event_attendees?: Array<CentralStationCRMCalEventAttendeeRef> | null;
				/** adding to response by usage of includes parameter (`comments` or `all`) */
				comments?: Array<CentralStationCRMCommentRef> | null;
		  })
		| null;
};

export type CentralStationCRMCommentRef = {
	attachable_type?: string | null;
	attachable_id?: string | null;
	user_id?: number | null;
	name?: string | null;
};

export type CentralStationCRMCommentResponse = {
	comment?:
		| (CentralStationCRMCommentRef & {
				id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
		  })
		| null;
};

export type CentralStationCRMCompanyRef = {
	group_id?: number | null;
	user_id?: number | null;
	name?: string | null;
	/** details about the company e.g. history */
	background?: string | null;
};

export type CentralStationCRMCompanyResponse = {
	company?:
		| (CentralStationCRMCompanyRef & {
				id?: number | null;
				account_id?: number | null;
				user_id?: number | null;
				/** will be set automatically depending on the used api key */
				created_by_user_id?: number | null;
				/** will be set automatically depending on the used api key */
				updated_by_user_id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
		  })
		| null;
};

export type CentralStationCRMCount = {
	total_entries?: number | null;
};

export type CentralStationCRMCountRecords = CentralStationCRMCount & {
	total_size?: number | null;
};

export type CentralStationCRMCustomFieldRef = {
	/** The record type the custom field belongs to. Must be either Person, Company, Deal or Project. */
	attachable_type?: string | null;
	/** The ID of the record the custom field belongs to. */
	attachable_id?: number | null;
	/** The ID of the custom field type the custom field belongs to. */
	custom_fields_type_id?: number | null;
	name?: string | null;
	/** States weather or not the custom field has been added via the API or some sort of integration. */
	api_input?: boolean | null;
};

export type CentralStationCRMCustomFieldResponse = {
	custom_field?:
		| (CentralStationCRMCustomFieldRef & {
				id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				/** The value of `name` parsed as a date. Only set for custom fields of type date, null otherwise. */
				name_date?: string | null;
				/** The value of `name` parsed as a decimal. Only set for custom fields of type decimal, null otherwise. */
				name_decimal?: string | null;
				/** The name of the custom field type the custom field belongs to. */
				custom_fields_type_name?: string | null;
				custom_fields_type?:
					| (CentralStationCRMJsonValue & CentralStationCRMCustomFieldTypeRef)
					| null;
		  })
		| null;
};

export type CentralStationCRMCustomFieldTypeRef = {
	position?: number | null;
	/** can be Person, Company, Deal or Project */
	category?: string | null;
	/** can be string, select, decimal, date or url */
	ftype?: string | null;
	name?: string | null;
	/** options for CustomFieldTypes with the ftype select */
	options?: Array<string> | null;
};

export type CentralStationCRMCustomFieldTypeResponse = {
	custom_fields_type?:
		| (CentralStationCRMCustomFieldTypeRef & {
				id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
		  })
		| null;
};

export type CentralStationCRMDealResponse = {
	deal?: {
		id?: number | null;
		group_id?: number | null;
		company_id?: number | null;
		user_id?: number | null;
		name?: string | null;
		/** The monetary value of the deal; can be null depending on the pipeline configuration */
		value?: string | null;
		/** The type of billing, either `total`, `monthly`, `hourly` or `daily`. Can be null depending on the pipeline configuration */
		value_type?: string | null;
		/** Total sum of the deal value (value * value_count depending on the value_type); can be null depending on the pipeline configuration */
		value_sum?: string | null;
		/** Only relevant if the value_type is other than total; can be null depending on the pipeline configuration */
		value_count?: string | null;
		/** state of the deal, either `open0`, `open25`, `open50`, `open75`, `won` or `lost` (`open_0`, `open_25`, `open_50` and `open_75` are accepted as input as well) */
		current_state?: string | null;
		/** id of the pipeline */
		deal_type_id?: number | null;
		/** id of the stage within the pipeline */
		deal_type_stage_id?: number | null;
		/** probability of winning the deal in percent (0-100) */
		probability?: number | null;
		/** The date when the deal shall be won; can be null depending on the pipeline configuration */
		target_date?: string | null;
		/** The date when the deal actually got set to won or lost */
		finished_at?: string | null;
		/** currency of the deal, either EUR, CHF or USD. Default is EUR */
		currency?: string | null;
		/** details about the deal e.g. history */
		background?: string | null;
		account_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
};

export type CentralStationCRMDealTypeResponse = {
	deal_type?: {
		id?: number | null;
		/** The name of the pipeline. */
		name?: string | null;
		/** The singular label used for deals within this pipeline (e.g. Deal, Offer). */
		singular_item_name?: string | null;
		/** The plural label used for deals within this pipeline (e.g. Deals, Offers). */
		plural_item_name?: string | null;
		/** The default view for this pipeline. Can be one of the following: pipeline list */
		default_view?: string | null;
		/** Whether deals in this pipeline have a monetary value field. */
		has_monetary_value?: boolean | null;
		/** Whether deals in this pipeline support a muted-until date for snoozing. */
		has_muted_until_date?: boolean | null;
		/** Whether deals in this pipeline have a probability field. */
		has_probability?: boolean | null;
		/** Whether deals in this pipeline have a target date field. */
		has_target_date?: boolean | null;
		/** The sort order of this pipeline relative to other pipelines. */
		position?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** The stages belonging to this pipeline, ordered by position. */
		deal_type_stages?: Array<{
			id?: number | null;
			/** The ID of the pipeline this stage belongs to. */
			deal_type_id?: number | null;
			/** The name of the stage. */
			name?: string | null;
			/** An optional description of the stage. */
			description?: string | null;
			/** The sort order of this stage within its pipeline. */
			position?: number | null;
			/** can be one of the following: default won lost */
			stage_type?: string | null;
			/** can be one of the following: one two three four five six seven eight nine ten eleven twelve */
			color_type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	} | null;
};

export type CentralStationCRMExternalEmailRef = {
	/** set to true and this protocol will only be visible for users that have at least poweruser rights */
	confidential?: boolean | null;
	/** Subject of the email */
	subject?: string | null;
	/** Content of the email containing HTML. */
	content_html?: string | null;
};

export type CentralStationCRMExternalEmailResponse = {
	external_email?: CentralStationCRMExternalEmailRef | null;
};

export type CentralStationCRMFilterGroupRef = {
	account_id?: number | null;
	model_type?: string | null;
	name?: string | null;
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type CentralStationCRMFilterGroupResponse = {
	filter_group?: CentralStationCRMFilterGroupRef | null;
};

export type CentralStationCRMGroupCalendarRef = {
	/** some calendars will be added on account creation an cannot be removed or renamed */
	read_only?: boolean | null;
	name?: string | null;
	/** can be one of the following: one two three four five six seven eight nine ten eleven twelve */
	color_type?: string | null;
};

export type CentralStationCRMGroupCalendarResponse = {
	group_calendar?:
		| (CentralStationCRMGroupCalendarRef & {
				id?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				/** adding to response by usage of includes parameter (`cal_events` or `all`) */
				cal_events?: Array<CentralStationCRMCalEventRef> | null;
		  })
		| null;
};

export type CentralStationCRMHistoricEventRef = {
	/** The type of the historic event. Must be one of birthday, anniversary, first_met, renewal or other. */
	atype?: string | null;
	/** The date of the historic event. */
	name?: string | null;
	/** For atype `other` an additional description may be provided. */
	desc?: string | null;
};

export type CentralStationCRMHistoricEventResponse = {
	historic_event?:
		| (CentralStationCRMHistoricEventRef & {
				id?: number | null;
				/** Historic events are currently only allowed for attachables with type Person. */
				attachable_type?: string | null;
				/** id of the record the historic event belongs to. */
				attachable_id?: number | null;
				/** The year of the historic event. */
				year?: number | null;
				/** The month of the historic event. */
				month?: number | null;
				/** The day of the historic event. */
				day?: number | null;
				/** States weather or not the historic event has been added via the API or some sort of integration. */
				api_input?: boolean | null;
				created_at?: string | null;
				updated_at?: string | null;
		  })
		| null;
};

export type CentralStationCRMHomepageRef = {
	/** The record type the contact detail belongs to. Must be either Person or Company. Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_type?: string | null;
	/** The ID of the record the contact detail belongs to. Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_id?: number | null;
	/** Must be one of office, private or other. */
	atype?: string | null;
	/** The value of the contact detail according to the selected type. */
	name?: string | null;
};

export type CentralStationCRMHomepageResponse = {
	homepage?:
		| (CentralStationCRMHomepageRef & {
				id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
		  })
		| null;
};

export type CentralStationCRMHookRef = {
	/** Object type to be notified about (either Person, Company, Deal, Project or Protocol). */
	model?: string | null;
	/** Activity that shall trigger the hook (either create, update or destroy). */
	event?: string | null;
	/** Indicating if the hook is enabled or not (either active or disabled). */
	state?: string | null;
	/** URL to which the webhook should be sent. Must use http or https and must not point to a private or internal network address. */
	target_url?: string | null;
	/** Data structure of the webhook (either nested, api or lean). */
	object_type?: string | null;
	/** Only relevant for the object_types `nested`, `api` and `hook_with_structure_and_record`. Subrecords may be specified comma-separated and will be included within the webhooks data (e.g. tags, addrs, historic_events ...). */
	includes?: string | null;
	/** Methods depending on the hook model, e.g. `salutation_official` for Person. */
	methods?: Array<string> | null;
	/** We currently only support `url` as hook type. */
	hook_type?: string | null;
	/** Number of failed attempts to deliver a webhook to the target_url. */
	failed?: number | null;
	/** The last time a webhook could not be delivered to the target_url. */
	failed_at?: string | null;
};

export type CentralStationCRMHookResponse = {
	hook?:
		| (CentralStationCRMHookRef & {
				id?: number | null;
				/** Number of failed attempts to deliver a webhook to the target_url. */
				failed?: number | null;
				/** The last time a webhook could not be delivered to the target_url. */
				failed_at?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
		  })
		| null;
};

export type CentralStationCRMIdsFilterGroup = {
	name?: string | null;
	record_type?: string | null;
	ids?: Array<number> | null;
};

export type CentralStationCRMIndexActivity =
	Array<CentralStationCRMActivityResponse>;

export type CentralStationCRMIndexAddr = Array<CentralStationCRMAddrResponse>;

export type CentralStationCRMIndexAssi = Array<CentralStationCRMAssiResponse>;

export type CentralStationCRMIndexAttachment =
	Array<CentralStationCRMAttachmentResponse>;

export type CentralStationCRMIndexAvatar =
	Array<CentralStationCRMAvatarResponse>;

export type CentralStationCRMIndexCalEvent =
	Array<CentralStationCRMCalEventResponse>;

export type CentralStationCRMIndexCalEventAttendee =
	Array<CentralStationCRMCalEventAttendeeResponse>;

export type CentralStationCRMIndexComment =
	Array<CentralStationCRMCommentResponse>;

export type CentralStationCRMIndexCompany =
	Array<CentralStationCRMCompanyResponse>;

export type CentralStationCRMIndexContactDetailsSearch = Array<
	CentralStationCRMPersonResponse | CentralStationCRMCompanyResponse
>;

export type CentralStationCRMIndexCustomField =
	Array<CentralStationCRMCustomFieldResponse>;

export type CentralStationCRMIndexCustomFieldType =
	Array<CentralStationCRMCustomFieldTypeResponse>;

export type CentralStationCRMIndexDeal = Array<CentralStationCRMDealResponse>;

export type CentralStationCRMIndexDealType =
	Array<CentralStationCRMDealTypeResponse>;

export type CentralStationCRMIndexExternalEmail =
	Array<CentralStationCRMExternalEmailResponse>;

export type CentralStationCRMIndexFilterGroup =
	Array<CentralStationCRMFilterGroupResponse>;

export type CentralStationCRMIndexGroupCalendar =
	Array<CentralStationCRMGroupCalendarResponse>;

export type CentralStationCRMIndexHistoricEvent =
	Array<CentralStationCRMHistoricEventResponse>;

export type CentralStationCRMIndexHomepage =
	Array<CentralStationCRMHomepageResponse>;

export type CentralStationCRMIndexHook = Array<CentralStationCRMHookResponse>;

export type CentralStationCRMIndexPerson =
	Array<CentralStationCRMPersonResponse>;

export type CentralStationCRMIndexPosition =
	Array<CentralStationCRMPositionResponse>;

export type CentralStationCRMIndexProtocol =
	Array<CentralStationCRMProtocolResponse>;

export type CentralStationCRMIndexTag = Array<CentralStationCRMTagResponse>;

export type CentralStationCRMIndexTask = Array<CentralStationCRMTaskResponse>;

export type CentralStationCRMIndexUser = Array<CentralStationCRMUserResponse>;

export type CentralStationCRMListTags = Array<string>;

export type CentralStationCRMPersonRef = {
	user_id?: number | null;
	group_id?: number | null;
	/** language code of the person in ISO-639-1 format */
	country_code?: string | null;
	/** automatic salutation will be build based on the first name; however a custom salutation can be stored here */
	salutation?: string | null;
	/** titles such as doctor or master */
	title?: string | null;
	/** DEPRECATED: Use gender_identity instead. This field contains internal values like male_user or male_auto. The system tries to auto detect the gender by the first_name. 0: gender_unknown, 1: male_user, 2: female_user, 3: male_auto, 4: female_auto, 5: family_user, 6: family_auto, 7: diverse_user */
	gender?: string | null;
	/** Contains the actual gender identity without internal source indicators. */
	gender_identity?: string | null;
	first_name?: string | null;
	name?: string | null;
	/** details about the person e.g. hobbies */
	background?: string | null;
};

export type CentralStationCRMPersonResponse = {
	person?:
		| (CentralStationCRMPersonRef & {
				id?: number | null;
				account_id?: number | null;
				/** will be set automatically depending on the used api key */
				created_by_user_id?: number | null;
				/** will be set automatically depending on the used api key */
				updated_by_user_id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
		  })
		| null;
};

export type CentralStationCRMPositionRef = {
	/** The ID of the person the position belongs to. Will be auto set when using routes such as /people/:id with nested attributes. */
	person_id?: number | null;
	/** The ID of the company the position belongs to. Will be auto set when using routes such as /companies/:id with nested attributes. */
	company_id?: number | null;
	name?: string | null;
	department?: string | null;
	company_name?: string | null;
	/** Only one position may be set to primary. This will mark the primary position the person holds */
	primary_function?: boolean | null;
	/** Positions that are no longer active may be marked as former */
	former?: boolean | null;
};

export type CentralStationCRMPositionResponse = {
	position?:
		| (CentralStationCRMPositionRef & {
				id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
		  })
		| null;
};

export type CentralStationCRMProjectRef = {
	group_id?: number | null;
	company_id?: number | null;
	user_id?: number | null;
	deal_id?: number | null;
	name?: string | null;
	/** state of the project, either open_0, open_25, open_50, open_75, won or lost */
	current_state?: string | null;
	/** The date when the project shall be won */
	target_date?: string | null;
	/** The date when the project actually got set to won or lost */
	finished_at?: string | null;
	/** details about the project e.g. history */
	background?: string | null;
};

export type CentralStationCRMProjectResponse = {
	project?:
		| (CentralStationCRMProjectRef & {
				id?: number | null;
				account_id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
		  })
		| null;
};

export type CentralStationCRMProtocolAttachmentResponse = {
	protocol_attachment?:
		| (CentralStationCRMProtocolRef &
				CentralStationCRMProtocolResponseProperties)
		| null;
};

export type CentralStationCRMProtocolEmailResponse = {
	protocol_email?:
		| (CentralStationCRMProtocolRef &
				CentralStationCRMJsonValue &
				CentralStationCRMProtocolResponseProperties)
		| null;
};

export type CentralStationCRMProtocolExternalResponse = {
	protocol_external?:
		| (CentralStationCRMProtocolRef &
				CentralStationCRMJsonValue &
				CentralStationCRMProtocolResponseProperties)
		| null;
};

export type CentralStationCRMProtocolObjectNoteResponse = {
	protocol_object_note?:
		| (CentralStationCRMProtocolRef &
				CentralStationCRMJsonValue &
				CentralStationCRMProtocolResponseProperties)
		| null;
};

export type CentralStationCRMProtocolRef = {
	/** An array of the person ids the protocol shall be assigned to. */
	person_ids?: Array<number> | null;
	/** An array of the company ids the protocol shall be assigned to. */
	company_ids?: Array<number> | null;
	/** An array of the deal ids the protocol shall be assigned to. */
	deal_ids?: Array<number> | null;
	/** An array of the project ids the protocol shall be assigned to. */
	project_ids?: Array<number> | null;
	/** set to true and this protocol will only be visible for users that have at least poweruser rights */
	confidential?: boolean | null;
	/** type of the protocol can be one of ProtocolObjectNote, ProtocolExternal or ProtocolEmail */
	type?: string | null;
	/** DEPRECATED: Use conversion_step_names instead. Protocols created in the web interface always have the badge note, the type chosen there (e.g. call or meeting) is stored as a conversion step. Read it via the methods parameter (`methods=conversion_step_names`) and set it via… */
	badge?: string | null;
	name?: string | null;
	content?: string | null;
	/** Decides how the content will be interpreted. Can be either `plaintext` or `markdown`. */
	format?: string | null;
	/** When the documented event took place (shown as the date of the protocol in the activity stream). Defaults to the time of creation. Set it e.g. when importing historic notes. In contrast, `created_at` is always the time the protocol was created in CentralStationCRM and cannot be changed. */
	occurred_at?: string | null;
};

export type CentralStationCRMProtocolResponse =
	| CentralStationCRMProtocolObjectNoteResponse
	| CentralStationCRMProtocolEmailResponse
	| CentralStationCRMProtocolExternalResponse
	| CentralStationCRMProtocolUserNoteResponse
	| CentralStationCRMProtocolAttachmentResponse;

export type CentralStationCRMProtocolResponseProperties = {
	id?: number | null;
	user_id?: number | null;
	/** Indicating the number of attachments for this protocol */
	attachments_count?: number | null;
	/** Indicating the number of comments to this protocol */
	comments_count?: number | null;
	/** will be set automatically depending on the used api key */
	updated_by_user_id?: number | null;
	/** will be set automatically for some integrations and further details */
	data_hash?: Record<string, CentralStationCRMJsonValue> | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type CentralStationCRMProtocolUserNoteResponse = {
	protocol_user_note?:
		| (CentralStationCRMProtocolRef &
				CentralStationCRMProtocolResponseProperties)
		| null;
};

export type CentralStationCRMShowActivity = CentralStationCRMActivityResponse;

export type CentralStationCRMShowAddr = CentralStationCRMAddrResponse;

export type CentralStationCRMShowAssi = CentralStationCRMAssiResponse;

export type CentralStationCRMShowAttachment =
	CentralStationCRMAttachmentResponse;

export type CentralStationCRMShowAvatar = CentralStationCRMAvatarResponse;

export type CentralStationCRMShowCalEvent = CentralStationCRMCalEventResponse;

export type CentralStationCRMShowCalEventAttendee =
	CentralStationCRMCalEventAttendeeResponse;

export type CentralStationCRMShowComment = CentralStationCRMCommentResponse;

export type CentralStationCRMShowCompany = CentralStationCRMCompanyResponse;

export type CentralStationCRMShowCustomField =
	CentralStationCRMCustomFieldResponse;

export type CentralStationCRMShowCustomFieldType =
	CentralStationCRMCustomFieldTypeResponse;

export type CentralStationCRMShowDeal = CentralStationCRMDealResponse;

export type CentralStationCRMShowDealType = CentralStationCRMDealTypeResponse;

export type CentralStationCRMShowExternalEmail =
	CentralStationCRMExternalEmailResponse;

export type CentralStationCRMShowFilterGroup = Array<
	| CentralStationCRMPersonResponse
	| CentralStationCRMCompanyResponse
	| CentralStationCRMDealResponse
	| CentralStationCRMProjectResponse
>;

export type CentralStationCRMShowGroupCalendar =
	CentralStationCRMGroupCalendarResponse;

export type CentralStationCRMShowHistoricEvent =
	CentralStationCRMHistoricEventResponse;

export type CentralStationCRMShowHook = CentralStationCRMHookResponse;

export type CentralStationCRMShowPerson = CentralStationCRMPersonResponse;

export type CentralStationCRMShowPosition = CentralStationCRMPositionResponse;

export type CentralStationCRMShowProtocol = CentralStationCRMProtocolResponse;

export type CentralStationCRMShowTag = CentralStationCRMTagResponse;

export type CentralStationCRMShowTask = CentralStationCRMTaskResponse;

export type CentralStationCRMShowTel = CentralStationCRMTelResponse;

export type CentralStationCRMShowUser = CentralStationCRMUserResponse;

export type CentralStationCRMStatsDeal = CentralStationCRMCount & {
	sum?: number | null;
	/** currency of account, either EUR, CHF or USD. */
	currency?: string | null;
};

export type CentralStationCRMTagRef = {
	/** id of the record the tag belongs to (e.g. a person). Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_id?: number | null;
	/** must be Person, Company, Deal or Project. Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_type?: string | null;
	name?: string | null;
	/** States weather or not the tag has been added via the API or some sort of integration. */
	api_input?: boolean | null;
};

export type CentralStationCRMTagResponse = {
	tag?:
		| (CentralStationCRMTagRef & {
				id?: number | null;
				account_id?: number | null;
				/** when the tag was added to the record */
				created_at?: string | null;
				/** when this tag assignment was last changed; usually equals created_at */
				updated_at?: string | null;
		  })
		| null;
};

export type CentralStationCRMTaskRef = {
	user_id?: number | null;
	/** id of the record the task belongs to (e.g. a person) */
	attachable_id?: number | null;
	/** can be Person, Company, Deal, Company or Null */
	attachable_type?: string | null;
	/** id of the task list the task belongs to (has to be within the attachable record) */
	task_list_id?: number | null;
	/** can be task, call, email, visit, preparation or important. Default will be task */
	badge?: string | null;
	name?: string | null;
	precise_time?: string | null;
	/** set to true, if the task is done */
	finished?: boolean | null;
	/** set to true, if the precise_time hour and minutes are irrelevant, but the task may be done at any time during the day */
	fuzzy?: boolean | null;
};

export type CentralStationCRMTaskResponse = {
	task?:
		| (CentralStationCRMTaskRef & {
				id?: number | null;
				account_id?: number | null;
				/** will be set automatically depending on the used api key */
				created_by_user_id?: number | null;
				/** will be set automatically depending on the used api key */
				updated_by_user_id?: number | null;
				comments_count?: number | null;
				/** adding to response by usage of methods parameter (`responsible_user_natural_name` or `all`) */
				responsible_user_natural_name?: string | null;
				/** adding to response by usage of includes parameter (`comments` or `all`) */
				comments?: Array<CentralStationCRMCommentRef> | null;
		  })
		| null;
};

export type CentralStationCRMTelRef = {
	/** The record type the contact detail belongs to. Must be either Person or Company. Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_type?: string | null;
	/** The ID of the record the contact detail belongs to. Will be auto set when using routes such as /people/:id with nested attributes. */
	attachable_id?: number | null;
	/** Must be one of office, office_hq, mobile, fax, private, voip, skype or other. */
	atype?: string | null;
	/** The value of the contact detail according to the selected type. */
	name?: string | null;
};

export type CentralStationCRMTelResponse = {
	tel?:
		| (CentralStationCRMTelRef & {
				id?: number | null;
		  })
		| null;
};

export type CentralStationCRMUserMeRef = {
	id?: number | null;
	/** first name */
	first?: string | null;
	/** last name */
	last?: string | null;
	/** login email address */
	name?: string | null;
	/** accounts the user currently has access to */
	accounts?: Array<CentralStationCRMAccountNameRef> | null;
	/** The account subdomain or account name. */
	current_account?: string | null;
	/** Official salutation with a fallback when no gender is detected. */
	salutation_official?: string | null;
	/** Formal salutation with a fallback when no gender is detected. */
	salutation_formal?: string | null;
	/** Informal salutation with a fallback when no gender is detected. */
	salutation_informal?: string | null;
	/** The timezone the current user has selected. */
	timezone?: string | null;
};

export type CentralStationCRMUserRef = {
	/** first name */
	first?: string | null;
	/** last name */
	name?: string | null;
	/** login email address */
	login?: string | null;
};

export type CentralStationCRMUserResponse = {
	user?:
		| (CentralStationCRMUserRef & {
				id?: number | null;
		  })
		| null;
};

export type CentralStationCRMOperationInputs = {
	'activities.count': {
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** possible includes are: user, activity_receivers separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: attachable, responsible_user_natural_name separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
		/** ID of the desired person activities */
		person_id?: number;
		/** ID of the desired company activities */
		company_id?: number;
		/** ID of the desired deal activities */
		deal_id?: number;
		/** ID of the desired project activities */
		project_id?: number;
		/** ID of the desired account activities */
		account_id?: number;
	};
	'activities.get': {
		id: string;
		/** possible includes are: user, activity_receivers separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: attachable, responsible_user_natural_name separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[account_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[attachable_type]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[attachable_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[verb]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[confidential]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[fav]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[api_input]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[change]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[occurred_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
	};
	'activities.list': {
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** Ordering of records using one of the following order options: `occurred_at-asc`, `occurred_at-desc`, `id-asc`, `id-desc` */
		order?: string;
		/** possible includes are: user, activity_receivers separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: attachable, responsible_user_natural_name separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[account_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[attachable_type]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[attachable_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[verb]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[confidential]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[fav]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[api_input]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[change]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[occurred_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** ID of the desired person activities (one scope parameter is required) */
		person_id?: number;
		/** ID of the desired company activities (one scope parameter is required) */
		company_id?: number;
		/** ID of the desired deal activities (one scope parameter is required) */
		deal_id?: number;
		/** ID of the desired project activities (one scope parameter is required) */
		project_id?: number;
		/** ID of the desired user activities (one scope parameter is required) */
		user_id?: number;
		/** ID of the desired account activities (one scope parameter is required) */
		account_id?: number;
	};
	'attachments.count': Record<string, never>;
	'attachments.create': {
		/** possible includes are: user, attachment_category, comments separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, attachment_category_name separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		attachment: CentralStationCRMAttachmentRefInput & {
			/** *DEPRECATED: Use /api/protocols/:procotol_id/ path instead* <br><br> sets attachable_type to `Protocol` and attachable_id to the given id */
			protocol_id?: number;
			/** *DEPRECATED: use filename* */
			orignal_filename?: string;
			/** find or create the attachment_category by given value */
			attachment_category_name?: string;
			/** Base64 encoded content of the file */
			data: string;
		};
	};
	'attachments.delete': {
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'attachments.get': {
		id: string;
		/** possible includes are: user, attachment_category, comments separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, attachment_category_name separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
	};
	'attachments.list': {
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** possible includes are: user, attachment_category, comments separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, attachment_category_name separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
	};
	'attachments.search': {
		/** find attachments where the filename includes or matches the given input */
		filename?: string;
		/** possible includes are: user, attachment_category, comments separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, attachment_category_name separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
	};
	'avatars.count': Record<string, never>;
	'avatars.delete': {
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'avatars.get': {
		id: string;
	};
	'avatars.list': {
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
	};
	'calendarEvents.calEventAttendees.create': {
		cal_event_id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		cal_event_attendee: CentralStationCRMCalEventAttendeeRefInput;
	};
	'calendarEvents.calEventAttendees.delete': {
		id: string;
		cal_event_id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'calendarEvents.calEventAttendees.get': {
		id: string;
		cal_event_id: string;
		/** possible includes are: user, person, cal_event separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
	};
	'calendarEvents.calEventAttendees.list': {
		cal_event_id: string;
		/** possible includes are: user, person, cal_event separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
	};
	'calendarEvents.calEventAttendees.update': {
		id: string;
		cal_event_id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		cal_event_attendee: CentralStationCRMCalEventAttendeeRefInput;
	};
	'calendarEvents.create': {
		/** possible includes are: user, group_calendar, people, users, cal_event_attendees, comments separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Set to true if you don't want to generate a activity for the stream. */
		no_log?: boolean;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		cal_event: CentralStationCRMCalEventRefInput;
	};
	'calendarEvents.delete': {
		id: string;
		/** Set to true if you don't want to generate a activity for the stream. */
		no_log?: boolean;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'calendarEvents.get': {
		id: string;
		/** possible includes are: user, group_calendar, people, users, cal_event_attendees, comments separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
	};
	'calendarEvents.list': {
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** possible includes are: user, group_calendar, people, users, cal_event_attendees, comments separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Optionally submit `upcoming` or `old` to return only those CalEvents */
		state?: string;
		/** Optionally submit a date formatted `YYYY-MM-DD` to return only CalEvents before this date */
		before?: string;
		/** Optionally submit a date formatted `YYYY-MM-DD` to return only CalEvents after this date */
		after?: string;
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[account_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_by_user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[attachable_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[attachable_type]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[group_calendar_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[location]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[starts_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[ends_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[status]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[all_day]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[email_invitations]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[description]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[comments_count]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
	};
	'calendarEvents.update': {
		id: string;
		/** Set to true if you don't want to generate a activity for the stream. */
		no_log?: boolean;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		cal_event: CentralStationCRMCalEventRefInput;
	};
	'comments.create': {
		/** Possible option: responsible_user_natural_name */
		methods?: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		comment: CentralStationCRMCommentRefInput;
	};
	'comments.delete': {
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'comments.get': {
		id: string;
		/** Possible option: responsible_user_natural_name */
		methods?: string;
	};
	'comments.list': {
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** Possible option: responsible_user_natural_name */
		methods?: string;
	};
	'comments.update': {
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		comment: CentralStationCRMCommentRefInput;
	};
	'companies.addresses.create': {
		/** ID of the company the contact details belong to */
		company_id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		addr: CentralStationCRMAddrRefInput;
	};
	'companies.addresses.delete': {
		/** ID of the company the addr belong to */
		company_id: number;
		/** ID of the contact detail */
		id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'companies.addresses.get': {
		/** ID of the company the addr belong to */
		company_id: number;
		/** ID of the addr */
		id: number;
	};
	'companies.addresses.list': {
		/** ID of the company the contact details belong to */
		company_id: number;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
	};
	'companies.addresses.update': {
		/** ID of the company the addr belong to */
		company_id: number;
		/** ID of the addr */
		id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		addr: CentralStationCRMAddrRefInput;
	};
	'companies.avatars.create': {
		company_id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		avatar: CentralStationCRMAvatarRefInput & {
			/** Base64 encoded content of the file */
			data: string;
			/** DEPRECATED: use filename */
			orignal_filename?: string;
			filename?: string;
			content_type?: string;
		};
	};
	'companies.avatars.delete': {
		id: string;
		company_id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'companies.avatars.get': {
		id: string;
		company_id: string;
	};
	'companies.avatars.list': {
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		company_id: string;
	};
	'companies.contactDetails.create': {
		/** ID of the company the contact details belong to */
		company_id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		tel: CentralStationCRMTelRefInput;
	};
	'companies.contactDetails.delete': {
		/** ID of the company the contact details belong to */
		company_id: number;
		/** ID of the contact detail */
		id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'companies.contactDetails.get': {
		/** ID of the company the contact details belong to */
		company_id: number;
		/** ID of the contact detail */
		id: number;
	};
	'companies.contactDetails.list': {
		/** ID of the company the contact details belong to */
		company_id: number;
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
	};
	'companies.contactDetails.update': {
		/** ID of the company the contact details belong to */
		company_id: number;
		/** ID of the contact detail */
		id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		tel: CentralStationCRMTelRefInput;
	};
	'companies.count': {
		/** Optionally submit a tag ID in order to only see companies tagged with the submitted tag */
		tag_id?: number;
		/** Optionally submit a tag name in order to only see companies tagged with the submitted tag */
		tag_name?: string;
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[account_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[group_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_by_user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_by_user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[background]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
	};
	'companies.create': {
		/** possible includes are: positions, deals, projects, tags, tasks, pending_tasks, cal_events, upcoming_cal_events, tels, emails, ims, sms, homepages, addrs, connections, custom_fields separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only… */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, related_tasks, stream_updated_at, absolute_url separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
		/** Set to true if you don't want to generate a activity for the stream. */
		no_log?: boolean;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		company: CentralStationCRMCompanyRefInput &
			CentralStationCRMCompanyCreateNestedFields;
	};
	'companies.delete': {
		id: string;
		/** Set to true if you don't want to generate a activity for the stream. */
		no_log?: boolean;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'companies.externalEmails.count': {
		/** ID of the external_emails of the desired company */
		company_id: number;
	};
	'companies.externalEmails.list': {
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** possible option: comments */
		includes?: string;
		/** ID of the external_emails of the desired company */
		company_id: number;
	};
	'companies.get': {
		id: number;
		/** possible includes are: positions, deals, projects, tags, tasks, pending_tasks, cal_events, upcoming_cal_events, tels, emails, ims, sms, homepages, addrs, connections, custom_fields separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only… */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, related_tasks, stream_updated_at, absolute_url separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
	};
	'companies.getStats': {
		/** Optionally submit a tag ID in order to only see companies tagged with the submitted tag */
		tag_id?: number;
		/** Optionally submit a tag name in order to only see companies tagged with the submitted tag */
		tag_name?: string;
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[account_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[group_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_by_user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_by_user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[background]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
	};
	'companies.list': {
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** Ordering of records using one of the following order options: `abc-asc`, `abc-desc`, `new-asc`, `new-desc`, `update-asc`, `update-desc` */
		order?: string;
		/** possible includes are: positions, deals, projects, tags, tasks, pending_tasks, cal_events, upcoming_cal_events, tels, emails, ims, sms, homepages, addrs, connections, custom_fields separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only… */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, related_tasks, stream_updated_at, absolute_url separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
		/** Optionally submit a tag ID in order to only see companies tagged with the submitted tag */
		tag_id?: number;
		/** Optionally submit a tag name in order to only see companies tagged with the submitted tag */
		tag_name?: string;
		/** Optionally submit a date or timestamp (ISO 8601) in order to only see companies with activities within the stream earlier than the submitted point in time. */
		stream_updated_at_before?: string;
		/** Optionally submit a date or timestamp (ISO 8601) in order to only see companies with activities within the stream later than the submitted point in time. */
		stream_updated_at_after?: string;
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[account_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[group_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_by_user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_by_user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[background]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
	};
	'companies.merge': {
		id: string;
		/** Set to true if you don't want to generate a activity for the stream. */
		no_log?: boolean;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		/** a list of company ids which are merged into company */
		looser_ids: Array<number>;
		/** update group of company while merging */
		group_id?: number | null;
	};
	'companies.search': {
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** Retrieve companies by their name */
		name?: string;
		/** Retrieve companies by any of their phone numbers. Only digits are compared, a leading `0` is dropped and numbers containing the rest match, e.g. `0221123456`, `0049221123456` or `49221123456` */
		phone?: string;
		/** possible includes are: positions, deals, projects, tags, tasks, pending_tasks, cal_events, upcoming_cal_events, tels, emails, ims, sms, homepages, addrs, connections, custom_fields separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only… */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, related_tasks, stream_updated_at, absolute_url separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
	};
	'companies.update': {
		id: string;
		/** Set to true if you don't want to generate a activity for the stream. */
		no_log?: boolean;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		company: CentralStationCRMCompanyRefInput;
	};
	'connection.check': Record<string, never>;
	'contactDetails.search': {
		/** Either people or companies whereas people is the default */
		type?: string;
		/** Search term */
		name: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
	};
	'customFieldsTypes.create': {
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		custom_fields_type: CentralStationCRMCustomFieldTypeRefInput;
	};
	'customFieldsTypes.delete': {
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'customFieldsTypes.get': {
		id: string;
	};
	'customFieldsTypes.list': {
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
	};
	'customFieldsTypes.update': {
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		custom_fields_type: CentralStationCRMCustomFieldTypeRefInput;
	};
	'dealTypes.get': {
		/** ID of the deal type */
		id: number;
	};
	'dealTypes.list': Record<string, never>;
	'deals.count': {
		/** Optionally submit a tag ID in order to only see deals tagged with the submitted tag */
		tag_id?: number;
		/** Optionally submit a tag name in order to only see deals tagged with the submitted tag */
		tag_name?: string;
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[account_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[company_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[group_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[value]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[value_type]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[value_sum]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[target_date]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[finished_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_by_user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[value_count]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[currency]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[deal_type_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[deal_type_stage_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[probability]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[previous_deal_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
	};
	'deals.create': {
		/** possible includes are: tags, people, company, task_lists, tasks, pending_tasks, cal_events, upcoming_cal_events, custom_fields separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, people_ids, absolute_url, stream_updated_at separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
		/** Set to true if you don't want to generate a activity for the stream. */
		no_log?: boolean;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		deal: (
			| CentralStationCRMDealV1RefInput
			| CentralStationCRMDealV2CreateRefInput
		) &
			CentralStationCRMDealCreateNestedFields;
	};
	'deals.delete': {
		id: string;
		/** Set to true if you don't want to generate a activity for the stream. */
		no_log?: boolean;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'deals.externalEmails.count': {
		/** ID of the external_emails of the desired deal */
		deal_id: number;
	};
	'deals.externalEmails.list': {
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** possible option: comments */
		includes?: string;
		/** ID of the external_emails of the desired deal */
		deal_id: number;
	};
	'deals.get': {
		id: number;
		/** possible includes are: tags, people, company, task_lists, tasks, pending_tasks, cal_events, upcoming_cal_events, custom_fields separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, people_ids, absolute_url, stream_updated_at separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
	};
	'deals.getStats': {
		/** Optionally submit a tag ID in order to only see deals tagged with the submitted tag */
		tag_id?: number;
		/** Optionally submit a tag name in order to only see deals tagged with the submitted tag */
		tag_name?: string;
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[account_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[company_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[group_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[value]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[value_type]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[value_sum]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[target_date]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[finished_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_by_user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[value_count]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[currency]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[deal_type_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[deal_type_stage_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[probability]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[previous_deal_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
	};
	'deals.list': {
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** Ordering of records using one of the following order options: `date-asc`, `date-desc`, `new-asc`, `new-desc`, `update-asc`, `update-desc`, `value-asc`, `value-desc`, `state-asc`, `state-desc`, `abc-asc`, `abc-desc` */
		order?: string;
		/** possible includes are: tags, people, company, task_lists, tasks, pending_tasks, cal_events, upcoming_cal_events, custom_fields separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, people_ids, absolute_url, stream_updated_at separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
		/** Optionally submit a tag ID in order to only see deals tagged with the submitted tag */
		tag_id?: number;
		/** Optionally submit a tag name in order to only see deals tagged with the submitted tag */
		tag_name?: string;
		/** Optionally submit a date or timestamp (ISO 8601) in order to only see deals with activities within the stream earlier than the submitted point in time. */
		stream_updated_at_before?: string;
		/** Optionally submit a date or timestamp (ISO 8601) in order to only see deals with activities within the stream later than the submitted point in time. */
		stream_updated_at_after?: string;
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[account_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[company_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[group_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[value]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[value_type]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[value_sum]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[target_date]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[finished_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_by_user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[value_count]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[currency]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[deal_type_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[deal_type_stage_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[probability]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[previous_deal_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Filter deals by current state (`open0`, `open25`, `open50`, `open75`, `won`, `lost`). Allowed modifiers are `equal` and `in`. */
		'filter[current_state]'?: {
			equal?: string;
			in?: string;
		};
	};
	'deals.search': {
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** Retrieve deals by their name */
		name?: string;
		/** possible includes are: tags, people, company, task_lists, tasks, pending_tasks, cal_events, upcoming_cal_events, custom_fields separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, people_ids, absolute_url, stream_updated_at separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
	};
	'deals.update': {
		id: string;
		/** Set to true if you don't want to generate a activity for the stream. */
		no_log?: boolean;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		deal:
			| CentralStationCRMDealV1RefInput
			| CentralStationCRMDealV2UpdateRefInput;
	};
	'externalEmails.attachments.create': {
		/** possible includes are: user, attachment_category, comments separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, attachment_category_name separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
		external_email_id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		attachment: CentralStationCRMAttachmentRefInput & {
			/** *DEPRECATED: Use /api/protocols/:procotol_id/ path instead* <br><br> sets attachable_type to `Protocol` and attachable_id to the given id */
			protocol_id?: number;
			/** *DEPRECATED: use filename* */
			orignal_filename?: string;
			/** find or create the attachment_category by given value */
			attachment_category_name?: string;
			/** Base64 encoded content of the file */
			data: string;
		};
	};
	'externalEmails.attachments.delete': {
		id: string;
		external_email_id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'externalEmails.attachments.get': {
		id: string;
		external_email_id: number;
		/** possible includes are: user, attachment_category, comments separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, attachment_category_name separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
	};
	'externalEmails.attachments.list': {
		/** possible includes are: user, attachment_category, comments separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, attachment_category_name separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		external_email_id: number;
	};
	'externalEmails.count': Record<string, never>;
	'externalEmails.get': {
		id: string;
		/** possible option: comments */
		includes?: string;
	};
	'externalEmails.list': {
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** possible option: comments */
		includes?: string;
	};
	'filterGroups.count': {
		id: number;
	};
	'filterGroups.get': {
		id: number;
		/** available includes depend on the model_type of the FilterGroup and can be found in the APIdocs of the object (e.g. `Person`, `Company`, `Deal` or `Project`. Includes may be separated by space. Receive all includes using the `all` value. */
		includes?: string;
		/** available methods depend on the model_type of the FilterGroup and can be found in the APIdocs of the object (e.g. `Person`, `Company`, `Deal` or `Project`. Methods may be separated by space. Receive all methods using the `all` value. */
		methods?: string;
	};
	'filterGroups.ids.list': {
		id: number;
	};
	'filterGroups.list': {
		/** Ordering of records using one of the following order options: `abc-asc`, `abc-desc`, `new-asc`, `new-desc`, `update-asc`, `update-desc`, `activity-asc`, `activity-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[account_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[model_type]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
	};
	'groupCalendars.create': {
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		group_calendar: CentralStationCRMGroupCalendarRefInput;
	};
	'groupCalendars.delete': {
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'groupCalendars.get': {
		id: string;
		/** possible option: cal_events */
		includes?: string;
	};
	'groupCalendars.list': {
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** possible option: cal_events */
		includes?: string;
	};
	'groupCalendars.update': {
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		group_calendar: CentralStationCRMGroupCalendarRefInput;
	};
	'historicEvents.list': {
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[attachable_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[attachable_type]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[atype]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[year]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[month]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[day]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[desc]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[api_input]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Optionally submit a `date_from` in order to filter the HistoricEvents after and before the submitted dates.Once you submit the `date_from` param, the `date_to` param is mandatory too. */
		date_from?: string;
		/** Optionally submit a `date_to` in order to filter the HistoricEvents after and before the submitted dates.Once you submit the `date_to` param, the `date_from` param is mandatory too. */
		date_to?: string;
	};
	'people.addresses.create': {
		/** ID of the person the contact details belong to */
		person_id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		addr: CentralStationCRMAddrRefInput;
	};
	'people.addresses.delete': {
		/** ID of the person the addr belong to */
		person_id: number;
		/** ID of the contact detail */
		id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'people.addresses.get': {
		/** ID of the person the addr belong to */
		person_id: number;
		/** ID of the addr */
		id: number;
	};
	'people.addresses.list': {
		/** ID of the person the contact details belong to */
		person_id: number;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
	};
	'people.addresses.update': {
		/** ID of the person the addr belong to */
		person_id: number;
		/** ID of the addr */
		id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		addr: CentralStationCRMAddrRefInput;
	};
	'people.assignees.create': {
		/** ID of the person the assi belong to */
		person_id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		assi: CentralStationCRMAssiRefInput;
	};
	'people.assignees.delete': {
		/** ID of the person the assi belong to */
		person_id: number;
		/** ID of the assi */
		id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'people.assignees.get': {
		/** ID of the person the assi belong to */
		person_id: number;
		/** ID of the assi */
		id: number;
	};
	'people.assignees.list': {
		/** ID of the person the assi belong to */
		person_id: number;
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
	};
	'people.assignees.update': {
		/** ID of the person the assi belong to */
		person_id: number;
		/** ID of the assi */
		id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		assi: CentralStationCRMAssiRefInput;
	};
	'people.avatars.create': {
		person_id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		avatar: CentralStationCRMAvatarRefInput & {
			/** Base64 encoded content of the file */
			data: string;
			/** DEPRECATED: use filename */
			orignal_filename?: string;
			filename?: string;
			content_type?: string;
		};
	};
	'people.avatars.delete': {
		id: string;
		person_id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'people.avatars.get': {
		id: string;
		person_id: string;
	};
	'people.avatars.list': {
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		person_id: string;
	};
	'people.contactDetails.create': {
		/** ID of the person the contact details belong to */
		person_id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		tel: CentralStationCRMTelRefInput;
	};
	'people.contactDetails.delete': {
		/** ID of the person the contact details belong to */
		person_id: number;
		/** ID of the contact detail */
		id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'people.contactDetails.get': {
		/** ID of the person the contact details belong to */
		person_id: number;
		/** ID of the contact detail */
		id: number;
	};
	'people.contactDetails.list': {
		/** ID of the person the contact details belong to */
		person_id: number;
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
	};
	'people.contactDetails.update': {
		/** ID of the person the contact details belong to */
		person_id: number;
		/** ID of the contact detail */
		id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		tel: CentralStationCRMTelRefInput;
	};
	'people.count': {
		/** Optionally submit a tag ID in order to only see people tagged with the submitted tag */
		tag_id?: number;
		/** Optionally submit a tag name in order to only see people tagged with the submitted tag */
		tag_name?: string;
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[account_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[salutation]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[title]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[gender]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[country_code]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[first_name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[background]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_by_user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_by_user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[group_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
	};
	'people.create': {
		/** possible includes are: positions, companies, deals, projects, tags, tasks, tasks_pending, pending_tasks, upcoming_cal_events, tels, emails, ims, sms, homepages, addrs, addrs_from_company, custom_fields, historic_events, assis, connections, user separated by space. Deprecated: the 'all' value… */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, salutation_official, salutation_formal, salutation_informal, backlink, stream_updated_at, absolute_url, absolute_avatar_url separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need… */
		methods?: string;
		/** Set to true if you don't want to generate a activity for the stream. */
		no_log?: boolean;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		person: CentralStationCRMPersonRefInput &
			CentralStationCRMPersonCreateNestedFields;
	};
	'people.customFields.create': {
		/** ID of the person the custom fields belong to */
		person_id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		custom_field: CentralStationCRMCustomFieldRefInput;
	};
	'people.customFields.delete': {
		/** ID of the person the custom fields belong to */
		person_id: number;
		/** ID of the custom field */
		id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'people.customFields.get': {
		/** ID of the person the custom fields belong to */
		person_id: number;
		/** ID of the custom field */
		id: number;
		/** possible option: custom_fields_type */
		includes?: string;
	};
	'people.customFields.list': {
		/** ID of the person the custom fields belong to */
		person_id: number;
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** possible option: custom_fields_type */
		includes?: string;
	};
	'people.customFields.update': {
		/** ID of the person the custom fields belong to */
		person_id: number;
		/** ID of the custom field */
		id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		custom_field: CentralStationCRMCustomFieldRefInput;
	};
	'people.delete': {
		id: string;
		/** Set to true if you don't want to generate a activity for the stream. */
		no_log?: boolean;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'people.externalEmails.count': {
		/** ID of the external_emails of the desired person */
		person_id: number;
	};
	'people.externalEmails.list': {
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** possible option: comments */
		includes?: string;
		/** ID of the external_emails of the desired person */
		person_id: number;
	};
	'people.get': {
		id: number;
		/** possible includes are: positions, companies, deals, projects, tags, tasks, tasks_pending, pending_tasks, upcoming_cal_events, tels, emails, ims, sms, homepages, addrs, addrs_from_company, custom_fields, historic_events, assis, connections, user separated by space. Deprecated: the 'all' value… */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, salutation_official, salutation_formal, salutation_informal, backlink, stream_updated_at, absolute_url, absolute_avatar_url separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need… */
		methods?: string;
	};
	'people.getStats': {
		/** Optionally submit a tag ID in order to only see people tagged with the submitted tag */
		tag_id?: number;
		/** Optionally submit a tag name in order to only see people tagged with the submitted tag */
		tag_name?: string;
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[account_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[salutation]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[title]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[gender]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[country_code]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[first_name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[background]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_by_user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_by_user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[group_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
	};
	'people.historicEvents.create': {
		/** ID of the person the historic event belong to */
		person_id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		historic_event: CentralStationCRMHistoricEventRefInput;
	};
	'people.historicEvents.delete': {
		/** ID of the person the historic event belong to */
		person_id: number;
		/** ID of the historic event */
		id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'people.historicEvents.get': {
		/** ID of the person the historic event belong to */
		person_id: number;
		/** ID of the historic event */
		id: number;
	};
	'people.historicEvents.list': {
		/** ID of the person the historic event belong to */
		person_id: number;
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
	};
	'people.historicEvents.update': {
		/** ID of the person the historic event belong to */
		person_id: number;
		/** ID of the historic event */
		id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		historic_event: CentralStationCRMHistoricEventRefInput;
	};
	'people.list': {
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** Ordering of records using one of the following order options: `abc-asc`, `abc-desc`, `new-asc`, `new-desc`, `update-asc`, `update-desc` */
		order?: string;
		/** possible includes are: positions, companies, deals, projects, tags, tasks, tasks_pending, pending_tasks, upcoming_cal_events, tels, emails, ims, sms, homepages, addrs, addrs_from_company, custom_fields, historic_events, assis, connections, user separated by space. Deprecated: the 'all' value… */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, salutation_official, salutation_formal, salutation_informal, backlink, stream_updated_at, absolute_url, absolute_avatar_url separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need… */
		methods?: string;
		/** Optionally submit a tag ID in order to only see people tagged with the submitted tag */
		tag_id?: number;
		/** Optionally submit a tag name in order to only see people tagged with the submitted tag */
		tag_name?: string;
		/** Optionally submit a date or timestamp (ISO 8601) in order to only see people with activities within the stream earlier than the submitted point in time. */
		stream_updated_at_before?: string;
		/** Optionally submit a date or timestamp (ISO 8601) in order to only see people with activities within the stream later than the submitted point in time. */
		stream_updated_at_after?: string;
		/** Optionally submit one or multiple custom field types to filter by their value. This shall be formatted like custom_fields[custom_field_type_id]=value, a flat value (custom_fields=value) is rejected with HTTP 400 */
		custom_fields?: Record<string, string>;
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[account_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[salutation]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[title]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[gender]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[country_code]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[first_name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[background]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_by_user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_by_user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[group_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[user_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
	};
	'people.merge': {
		id: string;
		/** Set to true if you don't want to generate a activity for the stream. */
		no_log?: boolean;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		/** a list of person ids which are merged into person */
		looser_ids: Array<number>;
		/** update group of person while merging */
		group_id?: number | null;
	};
	'people.positions.create': {
		person_id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		position: CentralStationCRMPositionRefInput;
	};
	'people.positions.delete': {
		person_id: number;
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'people.positions.get': {
		person_id: number;
		id: number;
		/** possible includes are: person, company separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
	};
	'people.positions.list': {
		person_id: number;
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** possible includes are: person, company separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
	};
	'people.positions.update': {
		person_id: number;
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		position: CentralStationCRMPositionRefInput;
	};
	'people.search': {
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** Retrieve people by their last name */
		name?: string;
		/** Retrieve people by their first name */
		first_name?: string;
		/** Retrieve people by their email address */
		email?: string;
		/** Retrieve people by any of their phone numbers. Only digits are compared, a leading `0` is dropped and numbers containing the rest match, e.g. `0221123456`, `0049221123456` or `49221123456` */
		phone?: string;
		/** possible includes are: positions, companies, deals, projects, tags, tasks, tasks_pending, pending_tasks, upcoming_cal_events, tels, emails, ims, sms, homepages, addrs, addrs_from_company, custom_fields, historic_events, assis, connections, user separated by space. Deprecated: the 'all' value… */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, salutation_official, salutation_formal, salutation_informal, backlink, stream_updated_at, absolute_url, absolute_avatar_url separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need… */
		methods?: string;
	};
	'people.tags.create': {
		person_id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		tag: CentralStationCRMTagRefInput;
	};
	'people.tags.delete': {
		person_id: number;
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'people.tags.get': {
		person_id: number;
		id: number;
	};
	'people.tags.list': {
		person_id: number;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
	};
	'people.tags.update': {
		person_id: number;
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		tag: CentralStationCRMTagRefInput;
	};
	'people.update': {
		id: string;
		/** Set to true if you don't want to generate a activity for the stream. */
		no_log?: boolean;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		person: CentralStationCRMPersonRefInput;
	};
	'protocols.attachments.create': {
		/** possible includes are: user, attachment_category, comments separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, attachment_category_name separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
		protocol_id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		attachment: CentralStationCRMAttachmentRefInput & {
			/** *DEPRECATED: Use /api/protocols/:procotol_id/ path instead* <br><br> sets attachable_type to `Protocol` and attachable_id to the given id */
			protocol_id?: number;
			/** *DEPRECATED: use filename* */
			orignal_filename?: string;
			/** find or create the attachment_category by given value */
			attachment_category_name?: string;
			/** Base64 encoded content of the file */
			data: string;
		};
	};
	'protocols.attachments.delete': {
		id: string;
		protocol_id: number;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'protocols.attachments.get': {
		id: string;
		protocol_id: number;
		/** possible includes are: user, attachment_category, comments separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, attachment_category_name separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
	};
	'protocols.attachments.list': {
		/** possible includes are: user, attachment_category, comments separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible methods are: responsible_user_natural_name, attachment_category_name separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		protocol_id: number;
	};
	'protocols.count': Record<string, never>;
	'protocols.create': {
		/** Set to true if you want the new protocol only to show up on the object pages, not on the status stream. */
		only_object_logging?: boolean;
		/** Possible methods are: responsible_user_natural_name, absolute_url, conversion_step_names separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
		/** possible option: comments */
		includes?: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		protocol: CentralStationCRMProtocolRefInput & {
			content: string;
			/** An array of the person ids the protocol shall be assigned to. */
			person_ids?: Array<number>;
			/** An array of the company ids the protocol shall be assigned to. */
			company_ids?: Array<number>;
			/** An array of the deal ids the protocol shall be assigned to. */
			deal_ids?: Array<number>;
			/** An array of the project ids the protocol shall be assigned to. */
			project_ids?: Array<number>;
			/** An array of conversion step names the protocol shall be assigned to. Leading and trailing whitespace is removed, then each name has to match an existing conversion step exactly. This is the type chosen in the web interface (e.g. call or meeting). */
			conversion_step_names?: Array<string>;
		};
		attachment?: CentralStationCRMAttachmentRefInput & {
			/** find or create the attachment_category by given value */
			attachment_category_name?: string;
			/** Base64 encoded content of the file */
			data?: string;
		};
	};
	'protocols.delete': {
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'protocols.get': {
		id: string;
		/** Possible methods are: responsible_user_natural_name, absolute_url, conversion_step_names separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
		/** possible option: comments */
		includes?: string;
	};
	'protocols.list': {
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** Possible methods are: responsible_user_natural_name, absolute_url, conversion_step_names separated by space. Deprecated: the 'all' value is expensive for large result sets. Request only the methods you need instead. */
		methods?: string;
		/** possible option: comments */
		includes?: string;
		/** Optional ID of the desired person */
		person_id?: number;
		/** Optional ID of the desired company protocols */
		company_id?: number;
		/** Optional ID of the desired deal protocols */
		deal_id?: number;
		/** Optional ID of the desired project protocols */
		project_id?: number;
	};
	'protocols.update': {
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		protocol: CentralStationCRMProtocolRefInput & {
			content: string;
			/** An array of the person ids the protocol shall be assigned to. */
			person_ids?: Array<number>;
			/** An array of the company ids the protocol shall be assigned to. */
			company_ids?: Array<number>;
			/** An array of the deal ids the protocol shall be assigned to. */
			deal_ids?: Array<number>;
			/** An array of the project ids the protocol shall be assigned to. */
			project_ids?: Array<number>;
			/** An array of conversion step names the protocol shall be assigned to. Leading and trailing whitespace is removed, then each name has to match an existing conversion step exactly. This is the type chosen in the web interface (e.g. call or meeting). */
			conversion_step_names?: Array<string>;
		};
		attachment?: CentralStationCRMAttachmentRefInput & {
			/** find or create the attachment_category by given value */
			attachment_category_name?: string;
			/** Base64 encoded content of the file */
			data?: string;
		};
	};
	'search.search': {
		term?: string;
	};
	'tags.create': {
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		tag: CentralStationCRMTagRefInput;
	};
	'tags.list': {
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[account_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[attachable_id]'?: {
			equal?: number;
			smaller_than?: number;
			larger_than?: number;
			between?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[attachable_type]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[name]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifieres are `equal`, `like` and `in`. `equal` expects one value, `like` allows partial matching and `in` allows a list of comma separated options (e.g. `{ 'in': 'option1,option2,option3' }`). */
		'filter[api_input]'?: {
			equal?: string;
			like?: string;
			in?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[created_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Allowed modifiers are `smaller_than`, `larger_than`, `equal` and `between`. Whereas smaller_than, larger_than and equal expect one value, between expects exactly two values comma separated (e.g. `{ 'between': '2023-05-01,2023-05-05' }`). */
		'filter[updated_at]'?: {
			equal?: string;
			smaller_than?: string;
			larger_than?: string;
			between?: string;
		};
		/** Optional ID of the desired person */
		person_id?: number;
		/** Optional ID of the desired company */
		company_id?: number;
		/** Optional ID of the desired deal */
		deal_id?: number;
		/** Optional ID of the desired project */
		project_id?: number;
	};
	'tags.listNames': {
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
	};
	'tasks.create': {
		/** possible includes are: user, comments separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible option: responsible_user_natural_name */
		methods?: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		task: CentralStationCRMTaskRefInput;
	};
	'tasks.delete': {
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'tasks.get': {
		id: string;
		/** possible includes are: user, comments separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible option: responsible_user_natural_name */
		methods?: string;
	};
	'tasks.list': {
		/** Ordering of records using one of the following order options: `id-asc`, `id-desc` */
		order?: string;
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** possible includes are: user, comments separated by space. Deprecated: the 'all' value returns very large responses for large result sets. Request only the includes you need instead. */
		includes?: string;
		/** Possible option: responsible_user_natural_name */
		methods?: string;
		/** Optionally submit `open` or `closed` to return only those tasks */
		state?: string;
		/** Optionally submit a date formatted `YYYY-MM-DD` to return only tasks before this date */
		before?: string;
		/** Optionally submit a date formatted `YYYY-MM-DD` to return only tasks after this date */
		after?: string;
		/** optional parameter to filter by a users ID */
		user_id?: string;
	};
	'tasks.update': {
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		task: CentralStationCRMTaskRefInput;
	};
	'user.list': Record<string, never>;
	'users.get': {
		id: string;
	};
	'users.list': {
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** optional parameter to only include currently active users */
		active?: string;
	};
	'users.search': {
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** Retrieve users by their first name */
		first?: string;
		/** Retrieve users by their last name */
		name?: string;
	};
	'webhooks.create': {
		/** possible option: filter_groups */
		includes?: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
		hook: CentralStationCRMHookRefInput;
	};
	'webhooks.delete': {
		id: string;
		/** Correlation value echoed in webhooks triggered by this change. */
		reference_for_webhooks?: string;
	};
	'webhooks.get': {
		id: string;
		/** possible option: filter_groups */
		includes?: string;
	};
	'webhooks.list': {
		/** Elements per page, maximum of 250 */
		perpage?: number;
		/** Retrieve records of the given page */
		page?: number;
		/** possible option: filter_groups */
		includes?: string;
	};
};

export type CentralStationCRMOperationOutputs = {
	'activities.count': CentralStationCRMCountRecords;
	'activities.get': CentralStationCRMShowActivity;
	'activities.list': CentralStationCRMIndexActivity;
	'attachments.count': CentralStationCRMCountRecords;
	'attachments.create': CentralStationCRMShowAttachment;
	'attachments.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'attachments.get': CentralStationCRMShowAttachment;
	'attachments.list': CentralStationCRMIndexAttachment;
	'attachments.search': CentralStationCRMIndexAttachment;
	'avatars.count': CentralStationCRMCountRecords;
	'avatars.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'avatars.get': CentralStationCRMShowAvatar;
	'avatars.list': CentralStationCRMIndexAvatar;
	'calendarEvents.calEventAttendees.create': CentralStationCRMShowCalEventAttendee;
	'calendarEvents.calEventAttendees.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'calendarEvents.calEventAttendees.get': CentralStationCRMShowCalEventAttendee;
	'calendarEvents.calEventAttendees.list': CentralStationCRMIndexCalEventAttendee;
	'calendarEvents.calEventAttendees.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'calendarEvents.create': CentralStationCRMShowCalEvent;
	'calendarEvents.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'calendarEvents.get': CentralStationCRMShowCalEvent;
	'calendarEvents.list': CentralStationCRMIndexCalEvent;
	'calendarEvents.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'comments.create': CentralStationCRMShowComment;
	'comments.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'comments.get': CentralStationCRMShowComment;
	'comments.list': CentralStationCRMIndexComment;
	'comments.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'companies.addresses.create': CentralStationCRMShowAddr;
	'companies.addresses.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'companies.addresses.get': CentralStationCRMShowAddr;
	'companies.addresses.list': CentralStationCRMIndexAddr;
	'companies.addresses.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'companies.avatars.create': CentralStationCRMShowAvatar;
	'companies.avatars.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'companies.avatars.get': CentralStationCRMShowAvatar;
	'companies.avatars.list': CentralStationCRMIndexAvatar;
	'companies.contactDetails.create': CentralStationCRMShowTel;
	'companies.contactDetails.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'companies.contactDetails.get': CentralStationCRMShowTel;
	'companies.contactDetails.list': CentralStationCRMIndexHomepage;
	'companies.contactDetails.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'companies.count': CentralStationCRMCountRecords;
	'companies.create': CentralStationCRMShowCompany;
	'companies.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'companies.externalEmails.count': CentralStationCRMCountRecords;
	'companies.externalEmails.list': CentralStationCRMIndexExternalEmail;
	'companies.get': CentralStationCRMShowCompany;
	'companies.getStats': CentralStationCRMCountRecords;
	'companies.list': CentralStationCRMIndexCompany;
	'companies.merge': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'companies.search': CentralStationCRMIndexCompany;
	'companies.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'connection.check': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'contactDetails.search': CentralStationCRMIndexContactDetailsSearch;
	'customFieldsTypes.create': CentralStationCRMShowCustomFieldType;
	'customFieldsTypes.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'customFieldsTypes.get': CentralStationCRMShowCustomFieldType;
	'customFieldsTypes.list': CentralStationCRMIndexCustomFieldType;
	'customFieldsTypes.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'dealTypes.get': CentralStationCRMShowDealType;
	'dealTypes.list': CentralStationCRMIndexDealType;
	'deals.count': CentralStationCRMCountRecords;
	'deals.create': CentralStationCRMShowDeal;
	'deals.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'deals.externalEmails.count': CentralStationCRMCountRecords;
	'deals.externalEmails.list': CentralStationCRMIndexExternalEmail;
	'deals.get': CentralStationCRMShowDeal;
	'deals.getStats': CentralStationCRMStatsDeal;
	'deals.list': CentralStationCRMIndexDeal;
	'deals.search': CentralStationCRMIndexDeal;
	'deals.update': CentralStationCRMShowDeal;
	'externalEmails.attachments.create': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'externalEmails.attachments.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'externalEmails.attachments.get': CentralStationCRMShowAttachment;
	'externalEmails.attachments.list': CentralStationCRMIndexAttachment;
	'externalEmails.count': CentralStationCRMCountRecords;
	'externalEmails.get': CentralStationCRMShowExternalEmail;
	'externalEmails.list': CentralStationCRMIndexExternalEmail;
	'filterGroups.count': CentralStationCRMCountRecords;
	'filterGroups.get': CentralStationCRMShowFilterGroup;
	'filterGroups.ids.list': CentralStationCRMIdsFilterGroup;
	'filterGroups.list': CentralStationCRMIndexFilterGroup;
	'groupCalendars.create': CentralStationCRMShowGroupCalendar;
	'groupCalendars.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'groupCalendars.get': CentralStationCRMShowGroupCalendar;
	'groupCalendars.list': CentralStationCRMIndexGroupCalendar;
	'groupCalendars.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'historicEvents.list': CentralStationCRMIndexHistoricEvent;
	'people.addresses.create': CentralStationCRMShowAddr;
	'people.addresses.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.addresses.get': CentralStationCRMShowAddr;
	'people.addresses.list': CentralStationCRMIndexAddr;
	'people.addresses.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.assignees.create': CentralStationCRMShowAssi;
	'people.assignees.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.assignees.get': CentralStationCRMShowAssi;
	'people.assignees.list': CentralStationCRMIndexAssi;
	'people.assignees.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.avatars.create': CentralStationCRMShowAvatar;
	'people.avatars.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.avatars.get': CentralStationCRMShowAvatar;
	'people.avatars.list': CentralStationCRMIndexAvatar;
	'people.contactDetails.create': CentralStationCRMShowTel;
	'people.contactDetails.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.contactDetails.get': CentralStationCRMShowTel;
	'people.contactDetails.list': CentralStationCRMIndexHomepage;
	'people.contactDetails.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.count': CentralStationCRMCountRecords;
	'people.create': CentralStationCRMShowPerson;
	'people.customFields.create': CentralStationCRMShowCustomField;
	'people.customFields.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.customFields.get': CentralStationCRMShowCustomField;
	'people.customFields.list': CentralStationCRMIndexCustomField;
	'people.customFields.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.externalEmails.count': CentralStationCRMCountRecords;
	'people.externalEmails.list': CentralStationCRMIndexExternalEmail;
	'people.get': CentralStationCRMShowPerson;
	'people.getStats': CentralStationCRMCountRecords;
	'people.historicEvents.create': CentralStationCRMShowHistoricEvent;
	'people.historicEvents.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.historicEvents.get': CentralStationCRMShowHistoricEvent;
	'people.historicEvents.list': CentralStationCRMIndexHistoricEvent;
	'people.historicEvents.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.list': CentralStationCRMIndexPerson;
	'people.merge': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.positions.create': CentralStationCRMShowPosition;
	'people.positions.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.positions.get': CentralStationCRMShowPosition;
	'people.positions.list': CentralStationCRMIndexPosition;
	'people.positions.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.search': CentralStationCRMIndexPerson;
	'people.tags.create': CentralStationCRMShowTag;
	'people.tags.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.tags.get': CentralStationCRMShowTag;
	'people.tags.list': CentralStationCRMIndexTag;
	'people.tags.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'people.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'protocols.attachments.create': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'protocols.attachments.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'protocols.attachments.get': CentralStationCRMShowAttachment;
	'protocols.attachments.list': CentralStationCRMIndexAttachment;
	'protocols.count': CentralStationCRMCountRecords;
	'protocols.create': CentralStationCRMShowProtocol;
	'protocols.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'protocols.get': CentralStationCRMShowProtocol;
	'protocols.list': CentralStationCRMIndexProtocol;
	'protocols.update': CentralStationCRMJsonValue;
	'search.search': Array<Record<string, CentralStationCRMJsonValue>>;
	'tags.create': CentralStationCRMShowTag;
	'tags.list': CentralStationCRMIndexTag;
	'tags.listNames': CentralStationCRMListTags;
	'tasks.create': CentralStationCRMShowTask;
	'tasks.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.get': CentralStationCRMShowTask;
	'tasks.list': CentralStationCRMIndexTask;
	'tasks.update': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'user.list': CentralStationCRMUserMeRef;
	'users.get': CentralStationCRMShowUser;
	'users.list': CentralStationCRMIndexUser;
	'users.search': CentralStationCRMIndexUser;
	'webhooks.create': CentralStationCRMShowHook;
	'webhooks.delete': {
		/** CentralStationCRM accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': CentralStationCRMShowHook;
	'webhooks.list': CentralStationCRMIndexHook;
};

export type CentralStationCRMPersonCreateNestedFields = {
	avatars_attributes?: Array<{
		attachable_type?: string | null;
		attachable_id?: number | null;
		filename?: string;
		content_type?: string;
		data?: string | null;
		orignal_filename?: string;
	}>;
	custom_fields_attributes?: Array<{
		attachable_type?: string;
		attachable_id?: number | null;
		custom_fields_type_id?: number | null;
		name?: string;
		api_input?: boolean;
	}>;
	tels_attributes?: Array<{
		attachable_type?: string;
		attachable_id?: number | null;
		atype?: string;
		name?: string;
		_ignore_when_existing?: boolean;
	}>;
	emails_attributes?: Array<{
		attachable_type?: string;
		attachable_id?: number | null;
		atype?: string;
		name?: string;
		doi?: boolean;
		_ignore_when_existing?: boolean;
	}>;
	homepages_attributes?: Array<{
		attachable_type?: string;
		attachable_id?: number | null;
		atype?: string;
		name?: string;
		_ignore_when_existing?: boolean;
	}>;
	ims_attributes?: Array<{
		attachable_type?: string;
		attachable_id?: number | null;
		atype?: string;
		name?: string;
		_ignore_when_existing?: boolean;
	}>;
	sms_attributes?: Array<{
		attachable_type?: string;
		attachable_id?: number | null;
		atype?: string;
		name?: string;
		_ignore_when_existing?: boolean;
	}>;
	addrs_attributes?: Array<{
		attachable_type?: string;
		attachable_id?: number | null;
		street?: string;
		zip?: number;
		city?: string;
		state_code?: string;
		country_code?: string;
		primary?: boolean;
		atype?: string;
		api_input?: boolean;
	}>;
	historic_events_attributes?: Array<{
		atype?: string | null;
		name?: string;
		desc?: string | null;
	}>;
	positions_attributes?: Array<{
		person_id?: number | null;
		company_id?: number | null;
		name?: string;
		department?: string;
		company_name?: string;
		primary_function?: boolean;
		former?: boolean;
	}>;
	tags_attributes?: Array<{
		attachable_id?: number | null;
		attachable_type?: string | null;
		name?: string;
		api_input?: boolean;
		_ignore_when_existing?: boolean;
	}>;
};

export type CentralStationCRMCompanyCreateNestedFields = {
	avatars_attributes?: Array<{
		attachable_type?: string | null;
		attachable_id?: number | null;
		filename?: string;
		content_type?: string;
		data?: string | null;
		orignal_filename?: string;
	}>;
	custom_fields_attributes?: Array<{
		attachable_type?: string;
		attachable_id?: number | null;
		custom_fields_type_id?: number | null;
		name?: string;
		api_input?: boolean;
	}>;
	tels_attributes?: Array<{
		attachable_type?: string;
		attachable_id?: number | null;
		atype?: string;
		name?: string;
		_ignore_when_existing?: boolean;
	}>;
	emails_attributes?: Array<{
		attachable_type?: string;
		attachable_id?: number | null;
		atype?: string;
		name?: string;
		doi?: boolean;
		_ignore_when_existing?: boolean;
	}>;
	homepages_attributes?: Array<{
		attachable_type?: string;
		attachable_id?: number | null;
		atype?: string;
		name?: string;
		_ignore_when_existing?: boolean;
	}>;
	ims_attributes?: Array<{
		attachable_type?: string;
		attachable_id?: number | null;
		atype?: string;
		name?: string;
		_ignore_when_existing?: boolean;
	}>;
	sms_attributes?: Array<{
		attachable_type?: string;
		attachable_id?: number | null;
		atype?: string;
		name?: string;
		_ignore_when_existing?: boolean;
	}>;
	addrs_attributes?: Array<{
		attachable_type?: string;
		attachable_id?: number | null;
		street?: string;
		zip?: number;
		city?: string;
		state_code?: string;
		country_code?: string;
		primary?: boolean;
		atype?: string;
		api_input?: boolean;
	}>;
	tags_attributes?: Array<{
		attachable_id?: number | null;
		attachable_type?: string | null;
		name?: string;
		api_input?: boolean;
		_ignore_when_existing?: boolean;
	}>;
};

export type CentralStationCRMDealCreateNestedFields = {
	custom_fields_attributes?: Array<{
		attachable_type?: string;
		attachable_id?: number | null;
		custom_fields_type_id?: number | null;
		name?: string;
		api_input?: boolean;
	}>;
	tags_attributes?: Array<{
		attachable_id?: number | null;
		attachable_type?: string | null;
		name?: string;
		api_input?: boolean;
		_ignore_when_existing?: boolean;
	}>;
};
