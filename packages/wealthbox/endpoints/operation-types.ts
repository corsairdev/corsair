// Generated from the Wealthbox v1 API reference (https://dev.wealthbox.com/,
// fetched 2026-12-11); wealthbox-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type WealthboxJsonValue =
	| null
	| boolean
	| number
	| string
	| WealthboxJsonValue[]
	| { [key: string]: WealthboxJsonValue | undefined };

export const WEALTHBOX_OPERATION_IDS = [
	'activity.list',
	'categories.list',
	'comments.list',
	'contactRoles.list',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.update',
	'customFields.list',
	'events.create',
	'events.delete',
	'events.get',
	'events.list',
	'events.update',
	'householdMembers.create',
	'householdMembers.delete',
	'notes.create',
	'notes.get',
	'notes.list',
	'notes.update',
	'opportunities.create',
	'opportunities.delete',
	'opportunities.get',
	'opportunities.list',
	'opportunities.update',
	'profile.get',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.update',
	'tags.list',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.update',
	'teams.list',
	'userGroups.list',
	'users.list',
	'workflowSteps.update',
	'workflowTemplates.get',
	'workflowTemplates.list',
	'workflows.create',
	'workflows.delete',
	'workflows.get',
	'workflows.list',
] as const;

export type WealthboxOperationId = (typeof WEALTHBOX_OPERATION_IDS)[number];

export type WealthboxOperationInputs = {
	'activity.list': {
		/** The id of the contact whose stream items you are requesting */
		contact?: number;
		/** Use cursor to retrieve the next page of stream items. Page-based activity stream pagination is deprecated and will be removed in a later Wealthbox API version. */
		cursor?: string;
		/** Only returns stream items whose linked document is of this type. Matches the linked_to.type value in the response. */
		type?:
			| 'Contact'
			| 'StatusUpdate'
			| 'DropboxEmail'
			| 'PhoneCall'
			| 'Task'
			| 'Event'
			| 'Workflow'
			| 'WorkflowStep'
			| 'Opportunity'
			| 'DataFile'
			| 'MailMerge'
			| 'Project'
			| 'User'
			| 'Meeting'
			| 'CustomObject';
		/** Only returns stream items updated on or after this timestamp */
		updated_since?: string;
		/** Only returns stream items updated on or before this timestamp */
		updated_before?: string;
	};
	'categories.list': {
		type: string;
		page?: number;
		per_page?: number;
	};
	'comments.list': {
		/** The id of the resource being searched for. Ignored if no resource_type provided */
		resource_id?: number;
		/** The type of resource being searched for */
		resource_type?: string;
		/** Only returns comments updated on or after this timestamp */
		updated_since?: string;
		/** Only returns comments updated on or before this timestamp */
		updated_before?: string;
		page?: number;
		per_page?: number;
	};
	'contactRoles.list': {
		page?: number;
		per_page?: number;
	};
	'contacts.create': {
		/** The preferred prefix for the contact */
		prefix?: string;
		/** The first name of the contact */
		first_name: string;
		/** The middle name of the contact */
		middle_name?: string;
		/** The last name of the contact */
		last_name: string;
		/** The suffix associated with the contact */
		suffix?: string;
		/** A preferred shortname for the contact */
		nickname?: string;
		/** The title the contact holds at his/her present company */
		job_title?: string;
		/** The name of the contact’s present company */
		company_name?: string;
		/** The twitter handle of the contact */
		twitter_name?: string;
		/** The LinkedIn url for the contact */
		linkedin_url?: string;
		/** A brief description of the contact in a longer format */
		background_information?: string;
		/** The birthdate of the contact */
		birth_date?: string;
		/** The wedding anniversary of the contact */
		anniversary?: string;
		/** The date when the contact became a client */
		client_since?: string;
		/** The date of death of the contact */
		date_of_death?: string;
		/** The id of the user who is assigned to this contact */
		assigned_to?: number;
		/** The id of the contact who referred this contact to the firm */
		referred_by?: number;
		/** The type of the contact being created */
		type?: 'Person' | 'Household' | 'Organization' | 'Trust';
		/** The gender of the contact */
		gender?: 'Female' | 'Male' | 'Non-binary' | 'Unknown';
		/** The method in which this contact was taken on as new business */
		contact_source?:
			| 'Referral'
			| 'Conference'
			| 'Direct Mail'
			| 'Cold Call'
			| 'Other';
		/** A string further classifying the contact */
		contact_type?:
			| 'Client'
			| 'Past Client'
			| 'Prospect'
			| 'Vendor'
			| 'Organization';
		/** A flag indicating whether or not the contact is currently active */
		status?: 'Active' | 'Inactive';
		/** The marital status of the contact */
		marital_status?:
			| 'Married'
			| 'Single'
			| 'Divorced'
			| 'Widowed'
			| 'Life Partner'
			| 'Common Law'
			| 'Separated'
			| 'Unknown';
		/** The id of the contact acting as this contact’s attorney */
		attorney?: number;
		/** The id of the contact acting as this contact’s accountant */
		cpa?: number;
		/** The id of the contact acting as this contact’s doctor */
		doctor?: number;
		/** The id of the contact acting as this contact’s insurance agent */
		insurance?: number;
		/** The id of the contact acting as this contact’s business manager */
		business_manager?: number;
		/** The id of the contact acting as this contact’s family officer */
		family_officer?: number;
		/** The id of the contact acting as this contact’s assistant */
		assistant?: number;
		/** The id of the contact acting as this contact’s other */
		other?: number;
		/** The id of the contact acting as this contact’s trusted contact */
		trusted_contact?: number;
		/** A block of text containing any other important info for the contact */
		important_information?: string;
		/** A block of text containing personal interests for the contact */
		personal_interests?: string;
		/** A basic classification of the contact’s investment objectives */
		investment_objective?:
			| 'Aggressive Growth'
			| 'Growth'
			| 'Income'
			| 'Safety of Principal';
		/** A basic classification of the time horizon for the contact’s investment goals */
		time_horizon?: 'Short Term' | 'Intermediate' | 'Long Term';
		/** A basic classification of the contact’s risk tolerance */
		risk_tolerance?: 'Low' | 'Moderate' | 'High Risk';
		/** Years of experience the contact has in the mutual fund market */
		mutual_fund_experience?: number;
		/** Years of experience the contact has in the stocks and bonds fund market */
		stocks_and_bonds_experience?: number;
		/** Years of experience the contact has in partnerships */
		partnerships_experience?: number;
		/** Years of experience the contact has in other aspects of the investment world */
		other_investing_experience?: number;
		/** The contact’s estimated gross annual income */
		gross_annual_income?: number;
		/** The value of all of the contact’s holdings */
		assets?: number;
		/** The value of all of the contact’s holdings that are illiquid */
		non_liquid_assets?: number;
		/** The total value of the contact’s liabilities */
		liabilities?: number;
		/** The contact’s annual income adjusted for tax withholdings */
		adjusted_gross_income?: number;
		/** The total amount of taxes paid by the contact during a tax year */
		estimated_taxes?: number;
		/** Flag to indicate if the contact’s adjusted gross income and estimated taxes have been confirmed by their tax return */
		confirmed_by_tax_return?: boolean;
		/** The year of the tax return that was used to confirm the contact’s income and tax liability */
		tax_year?: number;
		/** Tax bracket that the contact sits in according to his last recorded tax return */
		tax_bracket?: number;
		/** The city/state where the contact was born */
		birth_place?: string;
		/** The maiden name of the contact is she has one */
		maiden_name?: string;
		/** An object representing critical information about the contact’s occupation */
		occupation?: {
			/** The current occupation of the contact */
			name?: string;
			/** The date when the contact started his current job */
			start_date?: string;
		};
		/** The date when the contact hopes to retire */
		retirement_date?: string;
		/** The date when the contact’s fee agreement was signed */
		signed_fee_agreement_date?: string;
		/** The date when the contact’s IPS agreement was signed */
		signed_ips_agreement_date?: string;
		/** The date when the contact’s FP agreement was signed */
		signed_fp_agreement_date?: string;
		/** The date when the contact was last offered ADV */
		last_adv_offering_date?: string;
		/** The date when the contact was initially offered CRS */
		initial_crs_offering_date?: string;
		/** The date when the contact was last offered CRS */
		last_crs_offering_date?: string;
		/** The date when the contact last signed their privacy agreement */
		last_privacy_offering_date?: string;
		/** A unique identifier for this contact in an external system used for data synchronization and integration */
		external_unique_id?: string;
		/** An object representing the contact’s household */
		household?: {
			/** The name of the household of which the contact belongs to */
			name?: string;
			/** The title the contact holds within his/her own household */
			title?:
				| 'Head'
				| 'Spouse'
				| 'Partner'
				| 'Child'
				| 'Grandchild'
				| 'Parent'
				| 'Grandparent'
				| 'Sibling'
				| 'Other Dependent';
		};
		/** An array of tags that are associated with the contact */
		tags?: Array<string>;
		/** An array of the street addresses associated with the contact */
		street_addresses?: Array<{
			/** The top line of the address */
			street_line_1?: string;
			/** The second line of the address */
			street_line_2?: string;
			/** The city the address is located in */
			city?: string;
			/** The state the address is located in */
			state?: string;
			/** The zip code of the address */
			zip_code?: string;
			/** The country the address is located in */
			country?: string;
			/** A flag to indicate if the address is the primary address for the contact */
			principal?: boolean;
			/** The type of the mailing address being created */
			kind?: 'Work' | 'Home' | 'Mobile' | 'Vacation' | 'Fax' | 'Other';
			/** Flag to indicate whether or not to destroy the mailing address being updated */
			destroy?: boolean;
		}>;
		/** An array of the email addresses associated with the contact */
		email_addresses?: Array<{
			/** The address associated with the email address */
			address: string;
			/** Flag to indicate if the email address is the principal address of the contact */
			principal?: boolean;
			/** The type of the phone number being created */
			kind?: 'Work' | 'Home' | 'Mobile' | 'Vacation' | 'Fax' | 'Other';
			/** Flag to indicate whether or not to destroy the email address being updated */
			destroy?: boolean;
		}>;
		/** An array of the phone numbers associated with the contact */
		phone_numbers?: Array<{
			/** The number associated with the phone number */
			address: string;
			/** A flag indicating whether this number is the primary phone number for the contact */
			principal?: boolean;
			/** The number extension */
			extension?: string;
			/** The type of the phone number being created */
			kind?: 'Work' | 'Home' | 'Mobile' | 'Vacation' | 'Fax' | 'Other';
			/** Flag to indicate whether or not to destroy the phone number being updated */
			destroy?: boolean;
		}>;
		/** An array of the websites associated with the contact */
		websites?: Array<{
			/** The address associated with the email address */
			address: string;
			/** Flag to indicate if the website is the principal site of the contact */
			principal?: boolean;
			/** The type of the website being created */
			kind?: 'Website' | 'Facebook' | 'Blog';
			/** Flag to indicate whether or not to destroy the website being updated */
			destroy?: boolean;
		}>;
		/** An array of custom fields for this contact */
		custom_fields?: Array<{
			/** The name of the custom field that you wish to set */
			id?: number;
			/** The value that the custom field should take on Note for percentage fields: For percentage custom fields, submit values in their natural format without decimal conversion. For example, to save 75%, submit “75” instead of “0.75”. */
			value?: string;
		}>;
		/** An array of contact roles for this contact, with their assigned options */
		contact_roles?: Array<{
			/** The id of the contact role */
			id: number;
			/** The id of the contact role option you want to assign */
			value: number;
		}>;
		/** The user, or user group, able to view the resource. */
		visible_to?: 'Everyone' | 'Private' | '{user_group_id}';
	};
	'contacts.delete': {
		id: number;
	};
	'contacts.get': {
		id: number;
	};
	'contacts.list': {
		/** The ID of the contact that you are searching for */
		id?: number;
		/** The contact type of the contact that should be returned from the endpoint */
		contact_type?: string;
		/** The name that you wish to search for. This field supports partial matches, and searches all of the following name fields: prefix, first name, middle name, last name, suffix, nickname, and full name (for households, companies, and trusts) */
		name?: string;
		/** The email address you wish to filter the contacts by */
		email?: string;
		/** The phone number you wish to filter the contacts by, you may include any delimiters you would like ( -, (), they will be stripped on the server before matching */
		phone?: string;
		/** The external unique identifier to filter contacts by */
		external_unique_id?: string;
		/** Only returns contacts whose active flag match the specified value */
		active?: boolean;
		/** Only returns contacts with one of the specified tags */
		tags?: Array<string>;
		/** Returns deleted items for this endpoint with attributes for id and deleted_at */
		deleted?: boolean;
		/** Only returns deleted contacts that were deleted on or after this timestamp */
		deleted_since?: string;
		/** The household title you wish to filter the household title */
		household_title?:
			| 'Head'
			| 'Spouse'
			| 'Parent'
			| 'Other Dependent'
			| 'Child'
			| 'Sibling'
			| 'Partner'
			| 'Grandchild'
			| 'Grandparent';
		/** The type of the contact that should be returned from the endpoint */
		type?: 'person' | 'household' | 'organization' | 'trust';
		/** The order that the contacts should be returned in */
		order?: 'asc' | 'desc' | 'recent' | 'created' | 'updated';
		/** Only returns contacts updated on or after this timestamp */
		updated_since?: string;
		/** Only returns contacts updated on or before this timestamp */
		updated_before?: string;
		page?: number;
		per_page?: number;
	};
	'contacts.update': {
		id: number;
		/** A preferred shortname for the contact */
		nickname?: string;
		/** Updating this field will create a new Organization contact with the given name if one does not exist, or it will link an existing one to the contact. */
		company_name?: string;
		/** Store the contact role and a selected option */
		contact_roles?: Array<{
			/** The id of the contact role */
			id: number;
			/** The id of the contact role option you want to assign */
			value: number;
		}>;
	};
	'customFields.list': {
		/** The document type that the custom fields are for, defaults to all document types */
		document_type?:
			| 'Contact'
			| 'Opportunity'
			| 'Project'
			| 'Task'
			| 'Event'
			| 'ManualInvestmentAccount'
			| 'DataFile';
		page?: number;
		per_page?: number;
	};
	'events.create': {
		/** The name of the event being returned */
		title: string;
		/** A timestamp signifying when the event starts */
		starts_at: string;
		/** A timestamp signifying when the event ends */
		ends_at: string;
		/** A flag to indicate whether or not the event repeats */
		repeats?: boolean;
		/** The id of the event category to which the event belongs */
		event_category?: number;
		/** A flag to indicate if the event lasts all day */
		all_day?: boolean;
		/** The description of the location the event takes place */
		location?: string;
		/** A short explaination of the event being returned */
		description?: string;
		/** The current state of the event */
		state?:
			| 'unconfirmed'
			| 'confirmed'
			| 'tentative'
			| 'completed'
			| 'cancelled';
		/** The user, or user group, able to view the resource. */
		visible_to?: 'Everyone' | 'Private' | '{user_group_id}';
		/** A flag to indicate if the invitees should be emailed their invitation */
		email_invitees?: boolean;
		/** An array of resources that are linked to this event. The only supported resource type is contact. */
		linked_to?: Array<{
			/** The id of the resource being linked */
			id: number;
			/** The type of resource being linked */
			type: string;
			/** The name of the resource being linked */
			name?: string;
		}>;
		/** An object that describes a contact or user who is visiting the site */
		invitees?: Array<{
			/** The id of the contact/user being invited */
			id: number;
			/** The type of the resource being invited */
			type: 'User' | 'Contact';
		}>;
		/** An array of custom fields for this event */
		custom_fields?: Array<{
			/** The name of the custom field that you wish to set */
			id?: number;
			/** The value that the custom field should take on Note for percentage fields: For percentage custom fields, submit values in their natural format without decimal conversion. For example, to save 75%, submit “75” instead of “0.75”. */
			value?: string;
		}>;
	};
	'events.delete': {
		id: number;
	};
	'events.get': {
		id: number;
	};
	'events.list': {
		/** The id of the resource being searched for */
		resource_id?: number;
		/** The type of resource being searched for */
		resource_type?: string;
		/** The minimum start date of the events to be returned */
		start_date_min?: string;
		/** The maximum start date of the events to be returned */
		start_date_max?: string;
		/** The order that the events should be returned in regarding event start */
		order?: 'asc' | 'desc' | 'recent' | 'created';
		/** Only returns events updated on or after this timestamp */
		updated_since?: string;
		/** Only returns events updated on or before this timestamp */
		updated_before?: string;
		page?: number;
		per_page?: number;
	};
	'events.update': {
		id: number;
		/** The name of the event being returned */
		title: string;
		/** A timestamp signifying when the event starts */
		starts_at: string;
		/** A timestamp signifying when the event ends */
		ends_at: string;
		/** A flag to indicate whether or not the event repeats */
		repeats?: boolean;
		/** The id of the event category to which the event belongs */
		event_category?: number;
		/** A flag to indicate if the event lasts all day */
		all_day?: boolean;
		/** The description of the location the event takes place */
		location?: string;
		/** A short explaination of the event being returned */
		description?: string;
		/** The current state of the event */
		state?:
			| 'unconfirmed'
			| 'confirmed'
			| 'tentative'
			| 'completed'
			| 'cancelled';
		/** The user, or user group, able to view the resource. */
		visible_to?: 'Everyone' | 'Private' | '{user_group_id}';
		/** A flag to indicate if the invitees should be emailed their invitation */
		email_invitees?: boolean;
		/** An array of resources that are linked to this event. The only supported resource type is contact. */
		linked_to?: Array<{
			/** The id of the resource being linked */
			id: number;
			/** The type of resource being linked */
			type: string;
			/** The name of the resource being linked */
			name?: string;
		}>;
		/** An object that describes a contact or user who is visiting the site */
		invitees?: Array<{
			/** The id of the contact/user being invited */
			id: number;
			/** The type of the resource being invited */
			type: 'User' | 'Contact';
		}>;
		/** An array of custom fields for this event */
		custom_fields?: Array<{
			/** The name of the custom field that you wish to set */
			id?: number;
			/** The value that the custom field should take on Note for percentage fields: For percentage custom fields, submit values in their natural format without decimal conversion. For example, to save 75%, submit “75” instead of “0.75”. */
			value?: string;
		}>;
	};
	'householdMembers.create': {
		household_id: number;
		/** The id of the contact to add to household */
		id: number;
		/** The household title you wish to assign to the added contact */
		title:
			| 'Head'
			| 'Spouse'
			| 'Partner'
			| 'Child'
			| 'Grandchild'
			| 'Parent'
			| 'Grandparent'
			| 'Sibling'
			| 'Other Dependent';
	};
	'householdMembers.delete': {
		household_id: number;
		id: number;
	};
	'notes.create': {
		/** The main body of the note */
		content: string;
		/** An array of resources that are linked to this note. The only supported resource type is contact. */
		linked_to?: Array<{
			/** The id of the resource being linked */
			id: number;
			/** The type of resource being linked */
			type: string;
			/** The name of the resource being linked */
			name?: string;
		}>;
		/** The user, or user group, able to view the resource. */
		visible_to?: 'Everyone' | 'Private' | '{user_group_id}';
		/** An array of tags that are associated with the note */
		tags?: Array<string>;
	};
	'notes.get': {
		id: number;
	};
	'notes.list': {
		/** The id of the resource being searched for */
		resource_id?: number;
		/** The type of resource being searched for */
		resource_type?: string;
		/** The order that the resource should be returned in. “asc” (Assending by Created Date) is the default sort order. “created” is sort Decending by Created Date. “updated” is sort Decending by Updated Date. */
		order?: 'asc' | 'created' | 'updated';
		/** Only returns notes updated on or after this timestamp */
		updated_since?: string;
		/** Only returns notes updated on or before this timestamp */
		updated_before?: string;
		page?: number;
		per_page?: number;
	};
	'notes.update': {
		id: number;
		/** The main body of the note */
		content: string;
		/** An array of resources that are linked to this note. The only supported resource type is contact. */
		linked_to?: Array<{
			/** The id of the resource being linked */
			id: number;
			/** The type of resource being linked */
			type: string;
			/** The name of the resource being linked */
			name?: string;
		}>;
		/** The user, or user group, able to view the resource. */
		visible_to?: 'Everyone' | 'Private' | '{user_group_id}';
		/** An array of tags that are associated with the note */
		tags?: Array<string>;
	};
	'opportunities.create': {
		/** The name of the opportunity being returned */
		name: string;
		/** A short explaination of the opportunity being returned */
		description?: string;
		/** A string representing the date/time when the opportunity should close */
		target_close: string;
		/** A number representing the chance the opportunity will close, as a percentage */
		probability: number;
		/** A string representing the current stage the opportunity finds itself in */
		stage: number;
		/** The id of the user who is designated as manager of this opportunity */
		manager?: number;
		/** The next action to take on this opportunity */
		next_step?: string;
		/** An array containing the contact that is linked to this opportunity. Only the first contact specified will be used. */
		linked_to?: Array<{
			/** The id of the resource being linked */
			id: number;
			/** The type of resource being linked */
			type: string;
			/** The name of the resource being linked */
			name?: string;
		}>;
		/** The user, or user group, able to view the resource. */
		visible_to?: 'Everyone' | 'Private' | '{user_group_id}';
		/** An array of the amounts associated with the opportunity */
		amounts: Array<{
			/** The amount in dollars */
			amount?: number;
			/** The type of currency the amount was recorded in */
			currency?: string;
			/** The type of amount represented here */
			kind?: 'Fee' | 'Commission' | 'AUM' | 'Other';
		}>;
		/** An array of custom fields for this opportunity */
		custom_fields?: Array<{
			/** The name of the custom field that you wish to set */
			id?: number;
			/** The value that the custom field should take on Note for percentage fields: For percentage custom fields, submit values in their natural format without decimal conversion. For example, to save 75%, submit “75” instead of “0.75”. */
			value?: string;
		}>;
	};
	'opportunities.delete': {
		id: number;
	};
	'opportunities.get': {
		id: number;
	};
	'opportunities.list': {
		/** The id of the resource being searched for */
		resource_id?: number;
		/** The type of resource being searched for */
		resource_type?: string;
		/** The order that the opportunities should be returned in */
		order?: 'asc' | 'desc' | 'recent' | 'created';
		/** Return won and lost opportunities as well */
		include_closed?: boolean;
		/** Only returns opportunities updated on or after this timestamp */
		updated_since?: string;
		/** Only returns opportunities updated on or before this timestamp */
		updated_before?: string;
		page?: number;
		per_page?: number;
	};
	'opportunities.update': {
		id: number;
		/** The name of the opportunity being returned */
		name: string;
		/** A short explaination of the opportunity being returned */
		description?: string;
		/** A string representing the date/time when the opportunity should close */
		target_close: string;
		/** A number representing the chance the opportunity will close, as a percentage */
		probability: number;
		/** A string representing the current stage the opportunity finds itself in */
		stage: number;
		/** The id of the user who is designated as manager of this opportunity */
		manager?: number;
		/** The next action to take on this opportunity */
		next_step?: string;
		/** An array containing the contact that is linked to this opportunity. Only the first contact specified will be used. */
		linked_to?: Array<{
			/** The id of the resource being linked */
			id: number;
			/** The type of resource being linked */
			type: string;
			/** The name of the resource being linked */
			name?: string;
		}>;
		/** The user, or user group, able to view the resource. */
		visible_to?: 'Everyone' | 'Private' | '{user_group_id}';
		/** An array of the amounts associated with the opportunity */
		amounts: Array<{
			/** The amount in dollars */
			amount?: number;
			/** The type of currency the amount was recorded in */
			currency?: string;
			/** The type of amount represented here */
			kind?: 'Fee' | 'Commission' | 'AUM' | 'Other';
		}>;
		/** An array of custom fields for this opportunity */
		custom_fields?: Array<{
			/** The name of the custom field that you wish to set */
			id?: number;
			/** The value that the custom field should take on Note for percentage fields: For percentage custom fields, submit values in their natural format without decimal conversion. For example, to save 75%, submit “75” instead of “0.75”. */
			value?: string;
		}>;
	};
	'profile.get': Record<string, never>;
	'projects.create': {
		/** The name of the project being returned */
		name: string;
		/** A short explaination of the project being returned */
		description: string;
		/** The id of the user who is responsible for organizing the project */
		organizer?: number;
		/** The user, or user group, able to view the resource. */
		visible_to?: 'Everyone' | 'Private' | '{user_group_id}';
		/** An array of custom fields for this project */
		custom_fields?: Array<{
			/** The name of the custom field that you wish to set */
			id?: number;
			/** The value that the custom field should take on Note for percentage fields: For percentage custom fields, submit values in their natural format without decimal conversion. For example, to save 75%, submit “75” instead of “0.75”. */
			value?: string;
		}>;
	};
	'projects.delete': {
		id: number;
	};
	'projects.get': {
		id: number;
	};
	'projects.list': {
		/** Only returns projects updated on or after this timestamp */
		updated_since?: string;
		/** Only returns projects updated on or before this timestamp */
		updated_before?: string;
		page?: number;
		per_page?: number;
	};
	'projects.update': {
		id: number;
		/** The name of the project being returned */
		name: string;
		/** A short explaination of the project being returned */
		description: string;
		/** The id of the user who is responsible for organizing the project */
		organizer?: number;
		/** The user, or user group, able to view the resource. */
		visible_to?: 'Everyone' | 'Private' | '{user_group_id}';
		/** An array of custom fields for this project */
		custom_fields?: Array<{
			/** The name of the custom field that you wish to set */
			id?: number;
			/** The value that the custom field should take on Note for percentage fields: For percentage custom fields, submit values in their natural format without decimal conversion. For example, to save 75%, submit “75” instead of “0.75”. */
			value?: string;
		}>;
	};
	'tags.list': {
		/** The name of the document type that you are trying to return, defaults to All */
		document_type?: 'Contact' | 'Note';
		page?: number;
		per_page?: number;
	};
	'tasks.create': {
		/** The name of the task being returned */
		name: string;
		/** The time at which the task is due */
		due_date: string;
		/** Flag to indicate whether or not the task is complete */
		complete?: boolean;
		/** The category the task will belong to */
		category?: number;
		/** An array of resources that are linked to this task. Supported resource types: contacts, projects, and opportunities. */
		linked_to?: Array<{
			/** The id of the resource being linked */
			id: number;
			/** The type of resource being linked */
			type: string;
			/** The name of the resource being linked */
			name?: string;
		}>;
		/** String to indicate the priority of the task you are creating */
		priority?: 'Low' | 'Medium' | 'High';
		/** The user, or user group, able to view the resource. */
		visible_to?: 'Everyone' | 'Private' | '{user_group_id}';
		/** A string representing the interval of time when this subtask is due after the start of a parent todo */
		due_later?: string | null;
		/** An array of subtasks, included only for parent tasks (tasks that are not subtasks themselves) */
		subtasks?: Array<{
			/** The id of the subtask being returned */
			id?: number;
			/** The id of the user who created the subtask */
			creator?: number;
			/** A timestamp representing when the subtask was created. */
			created_at?: string;
			/** A timestamp representing when the subtask was last updated. */
			updated_at?: string;
			/** The due date of the subtask */
			due_date?: string;
			/** The name of the subtask */
			name?: string;
			/** The frame of the subtask */
			frame?: string;
			/** Flag, which if present upon a request, marks subtask complete */
			complete?: boolean;
			/** A flag to indicate whether or not the subtask repeats */
			repeats?: boolean;
			/** A short explanation of the subtask being returned */
			description?: string;
			/** A short explanation of the subtask being returned with html formatting */
			description_html?: string;
			/** The priority of the subtask */
			priority: 'None' | 'Low' | 'Medium' | 'High';
			/** A string representing the interval of time when this subtask is due after the start of a workflow step */
			due_later?: string;
			/** The id of the user who completed the subtask */
			completer?: number;
			/** The category of the subtask */
			category?: string;
			/** An array of resources that are linked to this subtask. Supported resource types: contacts, projects, and opportunities. */
			linked_to?: Array<{
				/** The id of the resource being linked */
				id: number;
				/** The type of resource being linked */
				type: string;
				/** The name of the resource being linked */
				name?: string;
			}>;
			/** The parent todo */
			parent?: Array<{
				/** The id of the parent todo */
				id?: number;
				/** The type of the parent todo */
				type?: 'Task' | 'WorkflowStep';
			}>;
		}>;
		/** An array of custom fields for this task */
		custom_fields?: Array<{
			/** The name of the custom field that you wish to set */
			id?: number;
			/** The value that the custom field should take on Note for percentage fields: For percentage custom fields, submit values in their natural format without decimal conversion. For example, to save 75%, submit “75” instead of “0.75”. */
			value?: string;
		}>;
		/** The id of the user who the task is assigned to */
		assigned_to?: number;
		/** A short explaination of the task being returned as plain text or html */
		description?: string;
		/** The id of the team which the task is assigned to */
		assigned_to_team?: number;
	};
	'tasks.delete': {
		id: number;
	};
	'tasks.get': {
		id: number;
	};
	'tasks.list': {
		/** The id of the resource being searched for */
		resource_id?: number;
		/** The type of resource being searched for */
		resource_type?: string;
		/** The id of the user which the task is assigned to */
		assigned_to?: number;
		/** The id of the team which the task is assigned to */
		assigned_to_team?: number;
		/** The id of the user who created the task */
		created_by?: number;
		/** Return completed tasks as well */
		completed?: boolean;
		/** The type of tasks that should be returned from this endpoint */
		task_type?: 'all' | 'parents' | 'subtasks';
		/** An array of subtasks associated with this task */
		subtasks?: Array<string>;
		/** Only returns tasks updated on or after this timestamp */
		updated_since?: string;
		/** Only returns tasks updated on or before this timestamp */
		updated_before?: string;
		page?: number;
		per_page?: number;
	};
	'tasks.update': {
		id: number;
		/** The name of the task being returned */
		name: string;
		/** The time at which the task is due */
		due_date: string;
		/** Flag to indicate whether or not the task is complete */
		complete?: boolean;
		/** The category the task will belong to */
		category?: number;
		/** An array of resources that are linked to this task. Supported resource types: contacts, projects, and opportunities. */
		linked_to?: Array<{
			/** The id of the resource being linked */
			id: number;
			/** The type of resource being linked */
			type: string;
			/** The name of the resource being linked */
			name?: string;
		}>;
		/** String to indicate the priority of the task you are creating */
		priority?: 'Low' | 'Medium' | 'High';
		/** The user, or user group, able to view the resource. */
		visible_to?: 'Everyone' | 'Private' | '{user_group_id}';
		/** A string representing the interval of time when this subtask is due after the start of a parent todo */
		due_later?: string | null;
		/** An array of subtasks, included only for parent tasks (tasks that are not subtasks themselves) */
		subtasks?: Array<{
			/** The id of the subtask being returned */
			id?: number;
			/** The id of the user who created the subtask */
			creator?: number;
			/** A timestamp representing when the subtask was created. */
			created_at?: string;
			/** A timestamp representing when the subtask was last updated. */
			updated_at?: string;
			/** The due date of the subtask */
			due_date?: string;
			/** The name of the subtask */
			name?: string;
			/** The frame of the subtask */
			frame?: string;
			/** Flag, which if present upon a request, marks subtask complete */
			complete?: boolean;
			/** A flag to indicate whether or not the subtask repeats */
			repeats?: boolean;
			/** A short explanation of the subtask being returned */
			description?: string;
			/** A short explanation of the subtask being returned with html formatting */
			description_html?: string;
			/** The priority of the subtask */
			priority: 'None' | 'Low' | 'Medium' | 'High';
			/** A string representing the interval of time when this subtask is due after the start of a workflow step */
			due_later?: string;
			/** The id of the user who completed the subtask */
			completer?: number;
			/** The category of the subtask */
			category?: string;
			/** An array of resources that are linked to this subtask. Supported resource types: contacts, projects, and opportunities. */
			linked_to?: Array<{
				/** The id of the resource being linked */
				id: number;
				/** The type of resource being linked */
				type: string;
				/** The name of the resource being linked */
				name?: string;
			}>;
			/** The parent todo */
			parent?: Array<{
				/** The id of the parent todo */
				id?: number;
				/** The type of the parent todo */
				type?: 'Task' | 'WorkflowStep';
			}>;
		}>;
		/** An array of custom fields for this task */
		custom_fields?: Array<{
			/** The name of the custom field that you wish to set */
			id?: number;
			/** The value that the custom field should take on Note for percentage fields: For percentage custom fields, submit values in their natural format without decimal conversion. For example, to save 75%, submit “75” instead of “0.75”. */
			value?: string;
		}>;
		/** The id of the user who the task is assigned to */
		assigned_to?: number;
		/** A short explaination of the task being returned as plain text or html */
		description?: string;
		/** The id of the team which the task is assigned to */
		assigned_to_team?: number;
	};
	'teams.list': {
		page?: number;
		per_page?: number;
	};
	'userGroups.list': {
		page?: number;
		per_page?: number;
	};
	'users.list': {
		/** Filter users by their status. Defaults to active if not specified. */
		status?: 'active' | 'invited' | 'inactive' | 'legacy' | 'all';
		page?: number;
		per_page?: number;
	};
	'workflowSteps.update': {
		workflow_id: number;
		id: number;
		/** Flag, which if present upon a request, marks step complete */
		complete?: boolean;
		/** The ID of the outcome to be applied */
		workflow_outcome_id?: number;
		/** When selecting an outcome with the “Restart Step” action, this indicates whether the restarted step will have a due date */
		due_date_set?: boolean;
		/** When selecting an outcome with the “Restart Step” action, this indicates the due date for the restarted step */
		due_date?: string;
		/** Flag, which if present upon a request, reverts the complete status of a workflow step */
		revert?: boolean;
	};
	'workflowTemplates.get': {
		id: number;
	};
	'workflowTemplates.list': {
		page?: number;
		per_page?: number;
	};
	'workflows.create': {
		/** A short name for the workflow */
		label?: string;
		/** An object that is linked to this workflow */
		linked_to?: {
			/** The id of the resource being linked */
			id: number;
			/** The type of resource being linked */
			type: string;
			/** The name of the resource being linked */
			name?: string;
		};
		/** The id of the workflow template this workflow is based on */
		workflow_template: number;
		/** The date (time is optional) you want the workflow to start */
		starts_at?: string;
		/** An array of all workflow milestones needed for the provided workflow template */
		workflow_milestones?: Array<{
			/** The id of the milestone being returned */
			id: string;
			/** The name of the milestone */
			name: string;
			/** The date and time this milestone occurs */
			milestone_date?: string;
		}>;
	};
	'workflows.delete': {
		id: number;
	};
	'workflows.get': {
		id: number;
	};
	'workflows.list': {
		/** The id of the resource being searched for */
		resource_id?: number;
		/** The type of resource being searched for */
		resource_type?: string;
		/** Only returns workflows whose status match the specified value */
		status?: 'active' | 'completed' | 'scheduled';
		/** Only returns workflows updated on or after this timestamp */
		updated_since?: string;
		/** Only returns workflows updated on or before this timestamp */
		updated_before?: string;
		page?: number;
		per_page?: number;
	};
};

export type WealthboxOperationOutputs = {
	'activity.list': {
		stream_items?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			body?: string | null;
			linked_to?: {
				id?: number | null;
				type?: string | null;
				name?: string | null;
			} | null;
			icon?: string | null;
		}> | null;
	};
	'categories.list': {
		tags?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
			document_type?: string | null;
		}> | null;
	};
	'comments.list': {
		comments?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			body?: {
				text?: string | null;
				html?: string | null;
			} | null;
			resource_type?: string | null;
			resource_id?: number | null;
		}> | null;
	};
	'contactRoles.list': {
		contact_roles?: Array<{
			id?: number | null;
			name?: string | null;
			available_options?: Array<{
				id?: number | null;
				assigned_to?: {
					id?: number | null;
					type?: string | null;
					name?: string | null;
				} | null;
			}> | null;
			removed_options?: Array<{
				id?: number | null;
				deleted_at?: string | null;
				assigned_to?: {
					id?: number | null;
					type?: string | null;
					name?: string | null;
				} | null;
			}> | null;
		}> | null;
	};
	'contacts.create': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		prefix?: string | null;
		first_name?: string | null;
		middle_name?: string | null;
		last_name?: string | null;
		suffix?: string | null;
		nickname?: string | null;
		job_title?: string | null;
		twitter_name?: string | null;
		linkedin_url?: string | null;
		background_information?: string | null;
		birth_date?: string | null;
		anniversary?: string | null;
		client_since?: string | null;
		date_of_death?: string | null;
		assigned_to?: number | null;
		referred_by?: number | null;
		type?: string | null;
		gender?: string | null;
		contact_source?: string | null;
		contact_type?: string | null;
		status?: string | null;
		marital_status?: string | null;
		attorney?: number | null;
		cpa?: number | null;
		doctor?: number | null;
		insurance?: number | null;
		business_manager?: number | null;
		family_officer?: number | null;
		assistant?: number | null;
		other?: number | null;
		trusted_contact?: number | null;
		important_information?: string | null;
		personal_interests?: string | null;
		investment_objective?: string | null;
		time_horizon?: string | null;
		risk_tolerance?: string | null;
		mutual_fund_experience?: number | null;
		stocks_and_bonds_experience?: number | null;
		partnerships_experience?: number | null;
		other_investing_experience?: number | null;
		gross_annual_income?: number | null;
		assets?: number | null;
		non_liquid_assets?: number | null;
		liabilities?: number | null;
		adjusted_gross_income?: number | null;
		estimated_taxes?: number | null;
		confirmed_by_tax_return?: boolean | null;
		tax_year?: number | null;
		tax_bracket?: number | null;
		birth_place?: string | null;
		maiden_name?: string | null;
		occupation?: {
			name?: string | null;
			start_date?: string | null;
		} | null;
		retirement_date?: string | null;
		signed_fee_agreement_date?: string | null;
		signed_ips_agreement_date?: string | null;
		signed_fp_agreement_date?: string | null;
		last_adv_offering_date?: string | null;
		initial_crs_offering_date?: string | null;
		last_crs_offering_date?: string | null;
		last_privacy_offering_date?: string | null;
		company_name?: string | null;
		household?: {
			name?: string | null;
			title?: string | null;
			id?: number | null;
			members?: Array<{
				id?: number | null;
				first_name?: string | null;
				last_name?: string | null;
				title?: string | null;
				type?: string | null;
			}> | null;
		} | null;
		image?: string | null;
		tags?: Array<{
			id?: number | null;
			name?: string | null;
		}> | null;
		street_addresses?: Array<{
			street_line_1?: string | null;
			street_line_2?: string | null;
			city?: string | null;
			state?: string | null;
			zip_code?: string | null;
			country?: string | null;
			principal?: boolean | null;
			kind?: string | null;
			id?: number | null;
			address?: string | null;
		}> | null;
		email_addresses?: Array<{
			id?: number | null;
			address?: string | null;
			principal?: boolean | null;
			kind?: string | null;
		}> | null;
		phone_numbers?: Array<{
			id?: number | null;
			address?: string | null;
			principal?: boolean | null;
			extension?: string | null;
			kind?: string | null;
		}> | null;
		websites?: Array<{
			id?: number | null;
			address?: string | null;
			principal?: boolean | null;
			kind?: string | null;
		}> | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
		contact_roles?: Array<{
			id?: number | null;
			name?: string | null;
			value?: number | null;
			assigned_to?: {
				id?: number | null;
				type?: string | null;
				name?: string | null;
			} | null;
		}> | null;
		external_unique_id?: WealthboxJsonValue | null;
	};
	'contacts.delete': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		prefix?: string | null;
		first_name?: string | null;
		middle_name?: string | null;
		last_name?: string | null;
		suffix?: string | null;
		nickname?: string | null;
		job_title?: string | null;
		twitter_name?: string | null;
		linkedin_url?: string | null;
		background_information?: string | null;
		assigned_to?: number | null;
		referred_by?: number | null;
		type?: string | null;
		gender?: string | null;
		contact_source?: string | null;
		contact_type?: string | null;
		status?: string | null;
		marital_status?: string | null;
		attorney?: number | null;
		cpa?: number | null;
		doctor?: number | null;
		insurance?: number | null;
		business_manager?: number | null;
		family_officer?: number | null;
		assistant?: number | null;
		other?: number | null;
		trusted_contact?: number | null;
		important_information?: string | null;
		personal_interests?: string | null;
		investment_objective?: string | null;
		time_horizon?: string | null;
		risk_tolerance?: string | null;
		mutual_fund_experience?: number | null;
		stocks_and_bonds_experience?: number | null;
		partnerships_experience?: number | null;
		other_investing_experience?: number | null;
		gross_annual_income?: number | null;
		assets?: number | null;
		non_liquid_assets?: number | null;
		liabilities?: number | null;
		adjusted_gross_income?: number | null;
		estimated_taxes?: number | null;
		confirmed_by_tax_return?: boolean | null;
		tax_year?: number | null;
		tax_bracket?: number | null;
		birth_place?: string | null;
		maiden_name?: string | null;
		occupation?: {
			name?: string | null;
			start_date?: string | null;
		} | null;
		retirement_date?: string | null;
		signed_fee_agreement_date?: string | null;
		signed_ips_agreement_date?: string | null;
		signed_fp_agreement_date?: string | null;
		last_adv_offering_date?: string | null;
		initial_crs_offering_date?: string | null;
		last_crs_offering_date?: string | null;
		last_privacy_offering_date?: string | null;
		company_name?: string | null;
		household?: {
			name?: string | null;
			title?: string | null;
			id?: number | null;
			members?: Array<{
				id?: number | null;
				first_name?: string | null;
				last_name?: string | null;
				title?: string | null;
				type?: string | null;
			}> | null;
		} | null;
		image?: string | null;
		tags?: Array<{
			id?: number | null;
			name?: string | null;
		}> | null;
		street_addresses?: Array<{
			street_line_1?: string | null;
			street_line_2?: string | null;
			city?: string | null;
			state?: string | null;
			zip_code?: string | null;
			country?: string | null;
			principal?: boolean | null;
			kind?: string | null;
			id?: number | null;
			address?: string | null;
		}> | null;
		email_addresses?: Array<{
			id?: number | null;
			address?: string | null;
			principal?: boolean | null;
			kind?: string | null;
		}> | null;
		phone_numbers?: Array<{
			id?: number | null;
			address?: string | null;
			principal?: boolean | null;
			extension?: string | null;
			kind?: string | null;
		}> | null;
		websites?: Array<{
			id?: number | null;
			address?: string | null;
			principal?: boolean | null;
			kind?: string | null;
		}> | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
		contact_roles?: Array<{
			id?: number | null;
			name?: string | null;
			value?: number | null;
			assigned_to?: {
				id?: number | null;
				type?: string | null;
				name?: string | null;
			} | null;
		}> | null;
		external_unique_id?: WealthboxJsonValue | null;
		birth_date?: string | null;
		anniversary?: string | null;
		client_since?: string | null;
		date_of_death?: string | null;
	};
	'contacts.get': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		prefix?: string | null;
		first_name?: string | null;
		middle_name?: string | null;
		last_name?: string | null;
		suffix?: string | null;
		nickname?: string | null;
		job_title?: string | null;
		twitter_name?: string | null;
		linkedin_url?: string | null;
		background_information?: string | null;
		birth_date?: string | null;
		anniversary?: string | null;
		client_since?: string | null;
		date_of_death?: string | null;
		assigned_to?: number | null;
		referred_by?: number | null;
		type?: string | null;
		gender?: string | null;
		contact_source?: string | null;
		contact_type?: string | null;
		status?: string | null;
		marital_status?: string | null;
		attorney?: number | null;
		cpa?: number | null;
		doctor?: number | null;
		insurance?: number | null;
		business_manager?: number | null;
		family_officer?: number | null;
		assistant?: number | null;
		other?: number | null;
		trusted_contact?: number | null;
		important_information?: string | null;
		personal_interests?: string | null;
		investment_objective?: string | null;
		time_horizon?: string | null;
		risk_tolerance?: string | null;
		mutual_fund_experience?: number | null;
		stocks_and_bonds_experience?: number | null;
		partnerships_experience?: number | null;
		other_investing_experience?: number | null;
		gross_annual_income?: number | null;
		assets?: number | null;
		non_liquid_assets?: number | null;
		liabilities?: number | null;
		adjusted_gross_income?: number | null;
		estimated_taxes?: number | null;
		confirmed_by_tax_return?: boolean | null;
		tax_year?: number | null;
		tax_bracket?: number | null;
		birth_place?: string | null;
		maiden_name?: string | null;
		occupation?: {
			name?: string | null;
			start_date?: string | null;
		} | null;
		retirement_date?: string | null;
		signed_fee_agreement_date?: string | null;
		signed_ips_agreement_date?: string | null;
		signed_fp_agreement_date?: string | null;
		last_adv_offering_date?: string | null;
		initial_crs_offering_date?: string | null;
		last_crs_offering_date?: string | null;
		last_privacy_offering_date?: string | null;
		company_name?: string | null;
		household?: {
			name?: string | null;
			title?: string | null;
			id?: number | null;
			members?: Array<{
				id?: number | null;
				first_name?: string | null;
				last_name?: string | null;
				title?: string | null;
				type?: string | null;
			}> | null;
		} | null;
		image?: string | null;
		tags?: Array<{
			id?: number | null;
			name?: string | null;
		}> | null;
		street_addresses?: Array<{
			street_line_1?: string | null;
			street_line_2?: string | null;
			city?: string | null;
			state?: string | null;
			zip_code?: string | null;
			country?: string | null;
			principal?: boolean | null;
			kind?: string | null;
			id?: number | null;
			address?: string | null;
		}> | null;
		email_addresses?: Array<{
			id?: number | null;
			address?: string | null;
			principal?: boolean | null;
			kind?: string | null;
		}> | null;
		phone_numbers?: Array<{
			id?: number | null;
			address?: string | null;
			principal?: boolean | null;
			extension?: string | null;
			kind?: string | null;
		}> | null;
		websites?: Array<{
			id?: number | null;
			address?: string | null;
			principal?: boolean | null;
			kind?: string | null;
		}> | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
		contact_roles?: Array<{
			id?: number | null;
			name?: string | null;
			value?: number | null;
			assigned_to?: {
				id?: number | null;
				type?: string | null;
				name?: string | null;
			} | null;
		}> | null;
		external_unique_id?: WealthboxJsonValue | null;
	};
	'contacts.list': {
		contacts?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			prefix?: string | null;
			first_name?: string | null;
			middle_name?: string | null;
			last_name?: string | null;
			suffix?: string | null;
			nickname?: string | null;
			job_title?: string | null;
			twitter_name?: string | null;
			linkedin_url?: string | null;
			background_information?: string | null;
			birth_date?: string | null;
			anniversary?: string | null;
			client_since?: string | null;
			date_of_death?: string | null;
			assigned_to?: number | null;
			referred_by?: number | null;
			type?: string | null;
			gender?: string | null;
			contact_source?: string | null;
			contact_type?: string | null;
			status?: string | null;
			marital_status?: string | null;
			attorney?: number | null;
			cpa?: number | null;
			doctor?: number | null;
			insurance?: number | null;
			business_manager?: number | null;
			family_officer?: number | null;
			assistant?: number | null;
			other?: number | null;
			trusted_contact?: number | null;
			important_information?: string | null;
			personal_interests?: string | null;
			investment_objective?: string | null;
			time_horizon?: string | null;
			risk_tolerance?: string | null;
			mutual_fund_experience?: number | null;
			stocks_and_bonds_experience?: number | null;
			partnerships_experience?: number | null;
			other_investing_experience?: number | null;
			gross_annual_income?: number | null;
			assets?: number | null;
			non_liquid_assets?: number | null;
			liabilities?: number | null;
			adjusted_gross_income?: number | null;
			estimated_taxes?: number | null;
			confirmed_by_tax_return?: boolean | null;
			tax_year?: number | null;
			tax_bracket?: number | null;
			birth_place?: string | null;
			maiden_name?: string | null;
			occupation?: {
				name?: string | null;
				start_date?: string | null;
			} | null;
			retirement_date?: string | null;
			signed_fee_agreement_date?: string | null;
			signed_ips_agreement_date?: string | null;
			signed_fp_agreement_date?: string | null;
			last_adv_offering_date?: string | null;
			initial_crs_offering_date?: string | null;
			last_crs_offering_date?: string | null;
			last_privacy_offering_date?: string | null;
			company_name?: string | null;
			household?: {
				name?: string | null;
				title?: string | null;
				id?: number | null;
				members?: Array<{
					id?: number | null;
					first_name?: string | null;
					last_name?: string | null;
					title?: string | null;
					type?: string | null;
				}> | null;
			} | null;
			image?: string | null;
			tags?: Array<{
				id?: number | null;
				name?: string | null;
			}> | null;
			street_addresses?: Array<{
				street_line_1?: string | null;
				street_line_2?: string | null;
				city?: string | null;
				state?: string | null;
				zip_code?: string | null;
				country?: string | null;
				principal?: boolean | null;
				kind?: string | null;
				id?: number | null;
				address?: string | null;
			}> | null;
			email_addresses?: Array<{
				id?: number | null;
				address?: string | null;
				principal?: boolean | null;
				kind?: string | null;
			}> | null;
			phone_numbers?: Array<{
				id?: number | null;
				address?: string | null;
				principal?: boolean | null;
				extension?: string | null;
				kind?: string | null;
			}> | null;
			websites?: Array<{
				id?: number | null;
				address?: string | null;
				principal?: boolean | null;
				kind?: string | null;
			}> | null;
			custom_fields?: Array<{
				id?: number | null;
				name?: string | null;
				value?: string | null;
				document_type?: string | null;
				field_type?: string | null;
			}> | null;
			contact_roles?: Array<{
				id?: number | null;
				name?: string | null;
				value?: number | null;
				assigned_to?: {
					id?: number | null;
					type?: string | null;
					name?: string | null;
				} | null;
			}> | null;
			external_unique_id?: WealthboxJsonValue | null;
		}> | null;
	};
	'contacts.update': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		prefix?: string | null;
		first_name?: string | null;
		middle_name?: string | null;
		last_name?: string | null;
		suffix?: string | null;
		nickname?: string | null;
		job_title?: string | null;
		twitter_name?: string | null;
		linkedin_url?: string | null;
		background_information?: string | null;
		birth_date?: string | null;
		anniversary?: string | null;
		client_since?: string | null;
		date_of_death?: string | null;
		assigned_to?: number | null;
		referred_by?: number | null;
		type?: string | null;
		gender?: string | null;
		contact_source?: string | null;
		contact_type?: string | null;
		status?: string | null;
		marital_status?: string | null;
		attorney?: number | null;
		cpa?: number | null;
		doctor?: number | null;
		insurance?: number | null;
		business_manager?: number | null;
		family_officer?: number | null;
		assistant?: number | null;
		other?: number | null;
		trusted_contact?: number | null;
		important_information?: string | null;
		personal_interests?: string | null;
		investment_objective?: string | null;
		time_horizon?: string | null;
		risk_tolerance?: string | null;
		mutual_fund_experience?: number | null;
		stocks_and_bonds_experience?: number | null;
		partnerships_experience?: number | null;
		other_investing_experience?: number | null;
		gross_annual_income?: number | null;
		assets?: number | null;
		non_liquid_assets?: number | null;
		liabilities?: number | null;
		adjusted_gross_income?: number | null;
		estimated_taxes?: number | null;
		confirmed_by_tax_return?: boolean | null;
		tax_year?: number | null;
		tax_bracket?: number | null;
		birth_place?: string | null;
		maiden_name?: string | null;
		occupation?: {
			name?: string | null;
			start_date?: string | null;
		} | null;
		retirement_date?: string | null;
		signed_fee_agreement_date?: string | null;
		signed_ips_agreement_date?: string | null;
		signed_fp_agreement_date?: string | null;
		last_adv_offering_date?: string | null;
		initial_crs_offering_date?: string | null;
		last_crs_offering_date?: string | null;
		last_privacy_offering_date?: string | null;
		company_name?: string | null;
		household?: {
			name?: string | null;
			title?: string | null;
			id?: number | null;
			members?: Array<{
				id?: number | null;
				first_name?: string | null;
				last_name?: string | null;
				title?: string | null;
				type?: string | null;
			}> | null;
		} | null;
		image?: string | null;
		tags?: Array<{
			id?: number | null;
			name?: string | null;
		}> | null;
		street_addresses?: Array<{
			street_line_1?: string | null;
			street_line_2?: string | null;
			city?: string | null;
			state?: string | null;
			zip_code?: string | null;
			country?: string | null;
			principal?: boolean | null;
			kind?: string | null;
			id?: number | null;
			address?: string | null;
		}> | null;
		email_addresses?: Array<{
			id?: number | null;
			address?: string | null;
			principal?: boolean | null;
			kind?: string | null;
		}> | null;
		phone_numbers?: Array<{
			id?: number | null;
			address?: string | null;
			principal?: boolean | null;
			extension?: string | null;
			kind?: string | null;
		}> | null;
		websites?: Array<{
			id?: number | null;
			address?: string | null;
			principal?: boolean | null;
			kind?: string | null;
		}> | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
		contact_roles?: Array<{
			id?: number | null;
			name?: string | null;
			value?: number | null;
			assigned_to?: {
				id?: number | null;
				type?: string | null;
				name?: string | null;
			} | null;
		}> | null;
		external_unique_id?: WealthboxJsonValue | null;
	};
	'customFields.list': {
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			document_type?: string | null;
			field_type?: string | null;
			options?: Array<{
				id?: number | null;
				label?: string | null;
			}> | null;
		}> | null;
	};
	'events.create': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		title?: string | null;
		starts_at?: string | null;
		ends_at?: string | null;
		repeats?: boolean | null;
		event_category?: number | null;
		all_day?: boolean | null;
		location?: string | null;
		description?: string | null;
		state?: string | null;
		visible_to?: string | null;
		email_invitees?: boolean | null;
		linked_to?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		invitees?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
	};
	'events.delete': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		title?: string | null;
		starts_at?: string | null;
		ends_at?: string | null;
		repeats?: boolean | null;
		event_category?: number | null;
		all_day?: boolean | null;
		location?: string | null;
		description?: string | null;
		state?: string | null;
		visible_to?: string | null;
		email_invitees?: boolean | null;
		linked_to?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		invitees?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
	};
	'events.get': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		title?: string | null;
		starts_at?: string | null;
		ends_at?: string | null;
		repeats?: boolean | null;
		event_category?: number | null;
		all_day?: boolean | null;
		location?: string | null;
		description?: string | null;
		state?: string | null;
		visible_to?: string | null;
		email_invitees?: boolean | null;
		linked_to?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		invitees?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
	};
	'events.list': {
		events?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			title?: string | null;
			starts_at?: string | null;
			ends_at?: string | null;
			repeats?: boolean | null;
			event_category?: number | null;
			all_day?: boolean | null;
			location?: string | null;
			description?: string | null;
			state?: string | null;
			visible_to?: string | null;
			email_invitees?: boolean | null;
			linked_to?: Array<{
				id?: number | null;
				type?: string | null;
				name?: string | null;
			}> | null;
			invitees?: Array<{
				id?: number | null;
				type?: string | null;
				name?: string | null;
			}> | null;
			custom_fields?: Array<{
				id?: number | null;
				name?: string | null;
				value?: string | null;
				document_type?: string | null;
				field_type?: string | null;
			}> | null;
		}> | null;
	};
	'events.update': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		title?: string | null;
		starts_at?: string | null;
		ends_at?: string | null;
		repeats?: boolean | null;
		event_category?: number | null;
		all_day?: boolean | null;
		location?: string | null;
		description?: string | null;
		state?: string | null;
		visible_to?: string | null;
		email_invitees?: boolean | null;
		linked_to?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		invitees?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
	};
	'householdMembers.create': {
		id?: number | null;
		members?: Array<{
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			title?: string | null;
			type?: string | null;
		}> | null;
	};
	'householdMembers.delete': {
		id?: number | null;
		members?: Array<{
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			title?: string | null;
			type?: string | null;
		}> | null;
	};
	'notes.create': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		content?: string | null;
		linked_to?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		visible_to?: string | null;
		tags?: Array<{
			id?: number | null;
			name?: string | null;
		}> | null;
	};
	'notes.get': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		content?: string | null;
		linked_to?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		visible_to?: string | null;
		tags?: Array<{
			id?: number | null;
			name?: string | null;
		}> | null;
	};
	'notes.list': {
		status_updates?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			content?: string | null;
			linked_to?: Array<{
				id?: number | null;
				type?: string | null;
				name?: string | null;
			}> | null;
			visible_to?: string | null;
			tags?: Array<{
				id?: number | null;
				name?: string | null;
			}> | null;
		}> | null;
	};
	'notes.update': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		content?: string | null;
		linked_to?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		visible_to?: string | null;
		tags?: Array<{
			id?: number | null;
			name?: string | null;
		}> | null;
	};
	'opportunities.create': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		name?: string | null;
		description?: string | null;
		target_close?: string | null;
		probability?: number | null;
		stage?: number | null;
		manager?: number | null;
		next_step?: string | null;
		linked_to?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		visible_to?: string | null;
		amounts?: Array<{
			id?: number | null;
			amount?: string | null;
			kind?: string | null;
		}> | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
	};
	'opportunities.delete': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		name?: string | null;
		description?: string | null;
		target_close?: string | null;
		probability?: number | null;
		stage?: number | null;
		manager?: number | null;
		next_step?: string | null;
		linked_to?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		visible_to?: string | null;
		amounts?: Array<{
			id?: number | null;
			amount?: string | null;
			kind?: string | null;
		}> | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
	};
	'opportunities.get': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		name?: string | null;
		description?: string | null;
		target_close?: string | null;
		probability?: number | null;
		stage?: number | null;
		manager?: number | null;
		next_step?: string | null;
		linked_to?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		visible_to?: string | null;
		amounts?: Array<{
			id?: number | null;
			amount?: string | null;
			kind?: string | null;
		}> | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
	};
	'opportunities.list': {
		opportunities?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			name?: string | null;
			description?: string | null;
			target_close?: string | null;
			probability?: number | null;
			stage?: number | null;
			manager?: number | null;
			next_step?: string | null;
			linked_to?: Array<{
				id?: number | null;
				type?: string | null;
				name?: string | null;
			}> | null;
			visible_to?: string | null;
			amounts?: Array<{
				id?: number | null;
				amount?: string | null;
				kind?: string | null;
			}> | null;
			custom_fields?: Array<{
				id?: number | null;
				name?: string | null;
				value?: string | null;
				document_type?: string | null;
				field_type?: string | null;
			}> | null;
		}> | null;
	};
	'opportunities.update': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		name?: string | null;
		description?: string | null;
		target_close?: string | null;
		probability?: number | null;
		stage?: number | null;
		manager?: number | null;
		next_step?: string | null;
		linked_to?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		visible_to?: string | null;
		amounts?: Array<{
			id?: number | null;
			amount?: string | null;
			kind?: string | null;
		}> | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
	};
	'profile.get': {
		id?: number | null;
		name?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		email?: string | null;
		plan?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		current_user?: {
			id?: number | null;
			email?: string | null;
			name?: string | null;
			account?: number | null;
			status?: string | null;
		} | null;
		accounts?: Array<{
			id?: number | null;
			name?: string | null;
			created_at?: string | null;
		}> | null;
		users?: Array<{
			id?: number | null;
			email?: string | null;
			name?: string | null;
			account?: number | null;
			status?: string | null;
		}> | null;
	};
	'projects.create': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		name?: string | null;
		description?: string | null;
		organizer?: number | null;
		visible_to?: string | null;
		image?: string | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
	};
	'projects.delete': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		name?: string | null;
		description?: string | null;
		organizer?: number | null;
		visible_to?: string | null;
		image?: string | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
	};
	'projects.get': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		name?: string | null;
		description?: string | null;
		organizer?: number | null;
		visible_to?: string | null;
		image?: string | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
	};
	'projects.list': {
		projects?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			name?: string | null;
			description?: string | null;
			organizer?: number | null;
			visible_to?: string | null;
			image?: string | null;
			custom_fields?: Array<{
				id?: number | null;
				name?: string | null;
				value?: string | null;
				document_type?: string | null;
				field_type?: string | null;
			}> | null;
		}> | null;
	};
	'projects.update': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		name?: string | null;
		description?: string | null;
		organizer?: number | null;
		visible_to?: string | null;
		image?: string | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
	};
	'tags.list': {
		tags?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
			document_type?: string | null;
		}> | null;
	};
	'tasks.create': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		name?: string | null;
		due_date?: string | null;
		complete?: boolean | null;
		category?: number | null;
		linked_to?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		priority?: string | null;
		visible_to?: string | null;
		due_later?: string | null;
		subtasks?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			due_date?: string | null;
			name?: string | null;
			frame?: string | null;
			complete?: boolean | null;
			repeats?: boolean | null;
			description?: string | null;
			description_html?: string | null;
			priority?: string | null;
			due_later?: string | null;
			completer?: number | null;
			category?: string | null;
			linked_to?: Array<{
				id?: number | null;
				type?: string | null;
				name?: string | null;
			}> | null;
			parent?: Array<{
				id?: number | null;
				type?: string | null;
			}> | null;
		}> | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
		frame?: string | null;
		repeats?: boolean | null;
		completer?: number | null;
		description?: string | null;
		description_html?: string | null;
		assigned_to?: number | null;
		assigned_to_team?: number | null;
	};
	'tasks.delete': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		name?: string | null;
		due_date?: string | null;
		complete?: boolean | null;
		category?: number | null;
		linked_to?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		priority?: string | null;
		visible_to?: string | null;
		due_later?: string | null;
		subtasks?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			due_date?: string | null;
			name?: string | null;
			frame?: string | null;
			complete?: boolean | null;
			repeats?: boolean | null;
			description?: string | null;
			description_html?: string | null;
			priority?: string | null;
			due_later?: string | null;
			completer?: number | null;
			category?: string | null;
			linked_to?: Array<{
				id?: number | null;
				type?: string | null;
				name?: string | null;
			}> | null;
			parent?: Array<{
				id?: number | null;
				type?: string | null;
			}> | null;
		}> | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
		frame?: string | null;
		repeats?: boolean | null;
		completer?: number | null;
		description?: string | null;
		description_html?: string | null;
		assigned_to?: number | null;
		assigned_to_team?: number | null;
	};
	'tasks.get': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		name?: string | null;
		due_date?: string | null;
		complete?: boolean | null;
		category?: number | null;
		linked_to?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		priority?: string | null;
		visible_to?: string | null;
		due_later?: string | null;
		subtasks?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			due_date?: string | null;
			name?: string | null;
			frame?: string | null;
			complete?: boolean | null;
			repeats?: boolean | null;
			description?: string | null;
			description_html?: string | null;
			priority?: string | null;
			due_later?: string | null;
			completer?: number | null;
			category?: string | null;
			linked_to?: Array<{
				id?: number | null;
				type?: string | null;
				name?: string | null;
			}> | null;
			parent?: Array<{
				id?: number | null;
				type?: string | null;
			}> | null;
		}> | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
		frame?: string | null;
		repeats?: boolean | null;
		completer?: number | null;
		description?: string | null;
		description_html?: string | null;
		assigned_to?: number | null;
		assigned_to_team?: number | null;
	};
	'tasks.list': {
		tasks?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			name?: string | null;
			due_date?: string | null;
			complete?: boolean | null;
			category?: number | null;
			linked_to?: Array<{
				id?: number | null;
				type?: string | null;
				name?: string | null;
			}> | null;
			priority?: string | null;
			visible_to?: string | null;
			due_later?: string | null;
			subtasks?: Array<{
				id?: number | null;
				creator?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				due_date?: string | null;
				name?: string | null;
				frame?: string | null;
				complete?: boolean | null;
				repeats?: boolean | null;
				description?: string | null;
				description_html?: string | null;
				priority?: string | null;
				due_later?: string | null;
				completer?: number | null;
				category?: string | null;
				linked_to?: Array<{
					id?: number | null;
					type?: string | null;
					name?: string | null;
				}> | null;
				parent?: Array<{
					id?: number | null;
					type?: string | null;
				}> | null;
			}> | null;
			custom_fields?: Array<{
				id?: number | null;
				name?: string | null;
				value?: string | null;
				document_type?: string | null;
				field_type?: string | null;
			}> | null;
			frame?: string | null;
			repeats?: boolean | null;
			completer?: number | null;
			description?: string | null;
			description_html?: string | null;
			assigned_to?: number | null;
			assigned_to_team?: number | null;
		}> | null;
	};
	'tasks.update': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		name?: string | null;
		due_date?: string | null;
		complete?: boolean | null;
		category?: number | null;
		linked_to?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
		}> | null;
		priority?: string | null;
		visible_to?: string | null;
		due_later?: string | null;
		subtasks?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			due_date?: string | null;
			name?: string | null;
			frame?: string | null;
			complete?: boolean | null;
			repeats?: boolean | null;
			description?: string | null;
			description_html?: string | null;
			priority?: string | null;
			due_later?: string | null;
			completer?: number | null;
			category?: string | null;
			linked_to?: Array<{
				id?: number | null;
				type?: string | null;
				name?: string | null;
			}> | null;
			parent?: Array<{
				id?: number | null;
				type?: string | null;
			}> | null;
		}> | null;
		custom_fields?: Array<{
			id?: number | null;
			name?: string | null;
			value?: string | null;
			document_type?: string | null;
			field_type?: string | null;
		}> | null;
		frame?: string | null;
		repeats?: boolean | null;
		completer?: number | null;
		description?: string | null;
		description_html?: string | null;
		assigned_to?: number | null;
		assigned_to_team?: number | null;
	};
	'teams.list': {
		teams?: Array<{
			id?: number | null;
			name?: string | null;
			members?: Array<{
				id?: number | null;
				email?: string | null;
				name?: string | null;
				account?: number | null;
				status?: string | null;
			}> | null;
		}> | null;
	};
	'userGroups.list': {
		user_groups?: Array<{
			id?: number | null;
			name?: string | null;
			user?: number | null;
			members?: Array<number> | null;
		}> | null;
	};
	'users.list': {
		users?: Array<{
			id?: number | null;
			email?: string | null;
			name?: string | null;
			account?: number | null;
			excluded_from_assignments?: boolean | null;
			status?: string | null;
		}> | null;
	};
	'workflowSteps.update': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		name?: string | null;
		description?: string | null;
		description_html?: string | null;
		workflow?: number | null;
		assigned_to?: number | null;
		assigned_to_team?: number | null;
		due_based_on?: string | null;
		due_date_set?: boolean | null;
		due_later?: string | null;
		due_date?: string | null;
		priority?: string | null;
		workflow_outcomes?: Array<{
			id?: number | null;
			workflow_step_id?: number | null;
			name?: string | null;
			action?: string | null;
			go_to_step_id?: number | null;
			due_date_set?: boolean | null;
			due_later?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		workflow_milestone_id?: number | null;
		subtasks?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			due_date?: string | null;
			name?: string | null;
			frame?: string | null;
			complete?: boolean | null;
			repeats?: boolean | null;
			description?: string | null;
			description_html?: string | null;
			priority?: string | null;
			due_later?: string | null;
			completer?: number | null;
			category?: string | null;
			linked_to?: Array<{
				id?: number | null;
				type?: string | null;
				name?: string | null;
			}> | null;
			parent?: Array<{
				id?: number | null;
				type?: string | null;
			}> | null;
		}> | null;
		completer?: number | null;
	};
	'workflowTemplates.get': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		name?: string | null;
		sequential?: boolean | null;
		description?: string | null;
		description_html?: string | null;
		ready?: boolean | null;
		workflow_milestones?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
		workflow_steps?: Array<{
			name?: string | null;
			due_date_set?: boolean | null;
			priority?: string | null;
			due_based_on?: string | null;
			due_later?: string | null;
			description?: string | null;
			description_html?: string | null;
			workflow_milestone_id?: string | null;
			subtasks?: Array<{
				id?: number | null;
				creator?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				due_date?: string | null;
				name?: string | null;
				frame?: string | null;
				complete?: boolean | null;
				repeats?: boolean | null;
				description?: string | null;
				description_html?: string | null;
				priority?: string | null;
				due_later?: string | null;
				completer?: number | null;
				category?: string | null;
				linked_to?: Array<{
					id?: number | null;
					type?: string | null;
					name?: string | null;
				}> | null;
				parent?: Array<{
					id?: number | null;
					type?: string | null;
				}> | null;
			}> | null;
		}> | null;
		kind?: string | null;
	};
	'workflowTemplates.list': {
		workflow_templates?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			name?: string | null;
			sequential?: boolean | null;
			description?: string | null;
			description_html?: string | null;
			ready?: boolean | null;
			workflow_milestones?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			workflow_steps?: Array<{
				name?: string | null;
				due_date_set?: boolean | null;
				priority?: string | null;
				due_based_on?: string | null;
				due_later?: string | null;
				description?: string | null;
				description_html?: string | null;
				workflow_milestone_id?: string | null;
				subtasks?: Array<{
					id?: number | null;
					creator?: number | null;
					created_at?: string | null;
					updated_at?: string | null;
					due_date?: string | null;
					name?: string | null;
					frame?: string | null;
					complete?: boolean | null;
					repeats?: boolean | null;
					description?: string | null;
					description_html?: string | null;
					priority?: string | null;
					due_later?: string | null;
					completer?: number | null;
					category?: string | null;
					linked_to?: Array<{
						id?: number | null;
						type?: string | null;
						name?: string | null;
					}> | null;
					parent?: Array<{
						id?: number | null;
						type?: string | null;
					}> | null;
				}> | null;
			}> | null;
			kind?: string | null;
		}> | null;
	};
	'workflows.create': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		label?: string | null;
		linked_to?: {
			id?: number | null;
			type?: string | null;
			name?: string | null;
		} | null;
		visible_to?: string | null;
		workflow_template?: {
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			name?: string | null;
			sequential?: boolean | null;
			description?: string | null;
			description_html?: string | null;
			ready?: boolean | null;
			workflow_milestones?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			workflow_steps?: Array<{
				name?: string | null;
				due_date_set?: boolean | null;
				priority?: string | null;
				due_based_on?: string | null;
				due_later?: string | null;
				description?: string | null;
				description_html?: string | null;
				workflow_milestone_id?: string | null;
				subtasks?: Array<{
					id?: number | null;
					creator?: number | null;
					created_at?: string | null;
					updated_at?: string | null;
					due_date?: string | null;
					name?: string | null;
					frame?: string | null;
					complete?: boolean | null;
					repeats?: boolean | null;
					description?: string | null;
					description_html?: string | null;
					priority?: string | null;
					due_later?: string | null;
					completer?: number | null;
					category?: string | null;
					linked_to?: Array<{
						id?: number | null;
						type?: string | null;
						name?: string | null;
					}> | null;
					parent?: Array<{
						id?: number | null;
						type?: string | null;
					}> | null;
				}> | null;
			}> | null;
			kind?: string | null;
		} | null;
		workflow_steps?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			name?: string | null;
			description?: string | null;
			description_html?: string | null;
			workflow?: number | null;
			assigned_to?: number | null;
			assigned_to_team?: number | null;
			due_based_on?: string | null;
			due_date_set?: boolean | null;
			due_later?: string | null;
			due_date?: string | null;
			priority?: string | null;
			workflow_outcomes?: Array<{
				id?: number | null;
				workflow_step_id?: number | null;
				name?: string | null;
				action?: string | null;
				go_to_step_id?: number | null;
				due_date_set?: boolean | null;
				due_later?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			workflow_milestone_id?: number | null;
			subtasks?: Array<{
				id?: number | null;
				creator?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				due_date?: string | null;
				name?: string | null;
				frame?: string | null;
				complete?: boolean | null;
				repeats?: boolean | null;
				description?: string | null;
				description_html?: string | null;
				priority?: string | null;
				due_later?: string | null;
				completer?: number | null;
				category?: string | null;
				linked_to?: Array<{
					id?: number | null;
					type?: string | null;
					name?: string | null;
				}> | null;
				parent?: Array<{
					id?: number | null;
					type?: string | null;
				}> | null;
			}> | null;
		}> | null;
		workflow_milestones?: Array<{
			id?: string | null;
			name?: string | null;
			milestone_date?: string | null;
		}> | null;
		starts_at?: string | null;
		started_at?: string | null;
	};
	'workflows.delete': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		label?: string | null;
		linked_to?: {
			id?: number | null;
			type?: string | null;
			name?: string | null;
		} | null;
		visible_to?: string | null;
		workflow_template?: {
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			name?: string | null;
			sequential?: boolean | null;
			description?: string | null;
			description_html?: string | null;
			ready?: boolean | null;
			workflow_milestones?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			workflow_steps?: Array<{
				name?: string | null;
				due_date_set?: boolean | null;
				priority?: string | null;
				due_based_on?: string | null;
				due_later?: string | null;
				description?: string | null;
				description_html?: string | null;
				workflow_milestone_id?: string | null;
				subtasks?: Array<{
					id?: number | null;
					creator?: number | null;
					created_at?: string | null;
					updated_at?: string | null;
					due_date?: string | null;
					name?: string | null;
					frame?: string | null;
					complete?: boolean | null;
					repeats?: boolean | null;
					description?: string | null;
					description_html?: string | null;
					priority?: string | null;
					due_later?: string | null;
					completer?: number | null;
					category?: string | null;
					linked_to?: Array<{
						id?: number | null;
						type?: string | null;
						name?: string | null;
					}> | null;
					parent?: Array<{
						id?: number | null;
						type?: string | null;
					}> | null;
				}> | null;
			}> | null;
			kind?: string | null;
		} | null;
		workflow_steps?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			name?: string | null;
			description?: string | null;
			description_html?: string | null;
			workflow?: number | null;
			assigned_to?: number | null;
			assigned_to_team?: number | null;
			due_based_on?: string | null;
			due_date_set?: boolean | null;
			due_later?: string | null;
			due_date?: string | null;
			priority?: string | null;
			workflow_outcomes?: Array<{
				id?: number | null;
				workflow_step_id?: number | null;
				name?: string | null;
				action?: string | null;
				go_to_step_id?: number | null;
				due_date_set?: boolean | null;
				due_later?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			workflow_milestone_id?: number | null;
			subtasks?: Array<{
				id?: number | null;
				creator?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				due_date?: string | null;
				name?: string | null;
				frame?: string | null;
				complete?: boolean | null;
				repeats?: boolean | null;
				description?: string | null;
				description_html?: string | null;
				priority?: string | null;
				due_later?: string | null;
				completer?: number | null;
				category?: string | null;
				linked_to?: Array<{
					id?: number | null;
					type?: string | null;
					name?: string | null;
				}> | null;
				parent?: Array<{
					id?: number | null;
					type?: string | null;
				}> | null;
			}> | null;
		}> | null;
		workflow_milestones?: Array<{
			id?: string | null;
			name?: string | null;
			milestone_date?: string | null;
		}> | null;
		starts_at?: string | null;
		started_at?: string | null;
	};
	'workflows.get': {
		id?: number | null;
		creator?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		label?: string | null;
		linked_to?: {
			id?: number | null;
			type?: string | null;
			name?: string | null;
		} | null;
		visible_to?: string | null;
		workflow_template?: {
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			name?: string | null;
			sequential?: boolean | null;
			description?: string | null;
			description_html?: string | null;
			ready?: boolean | null;
			workflow_milestones?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			workflow_steps?: Array<{
				name?: string | null;
				due_date_set?: boolean | null;
				priority?: string | null;
				due_based_on?: string | null;
				due_later?: string | null;
				description?: string | null;
				description_html?: string | null;
				workflow_milestone_id?: string | null;
				subtasks?: Array<{
					id?: number | null;
					creator?: number | null;
					created_at?: string | null;
					updated_at?: string | null;
					due_date?: string | null;
					name?: string | null;
					frame?: string | null;
					complete?: boolean | null;
					repeats?: boolean | null;
					description?: string | null;
					description_html?: string | null;
					priority?: string | null;
					due_later?: string | null;
					completer?: number | null;
					category?: string | null;
					linked_to?: Array<{
						id?: number | null;
						type?: string | null;
						name?: string | null;
					}> | null;
					parent?: Array<{
						id?: number | null;
						type?: string | null;
					}> | null;
				}> | null;
			}> | null;
			kind?: string | null;
		} | null;
		workflow_steps?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			name?: string | null;
			description?: string | null;
			description_html?: string | null;
			workflow?: number | null;
			assigned_to?: number | null;
			assigned_to_team?: number | null;
			due_based_on?: string | null;
			due_date_set?: boolean | null;
			due_later?: string | null;
			due_date?: string | null;
			priority?: string | null;
			workflow_outcomes?: Array<{
				id?: number | null;
				workflow_step_id?: number | null;
				name?: string | null;
				action?: string | null;
				go_to_step_id?: number | null;
				due_date_set?: boolean | null;
				due_later?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			workflow_milestone_id?: number | null;
			subtasks?: Array<{
				id?: number | null;
				creator?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				due_date?: string | null;
				name?: string | null;
				frame?: string | null;
				complete?: boolean | null;
				repeats?: boolean | null;
				description?: string | null;
				description_html?: string | null;
				priority?: string | null;
				due_later?: string | null;
				completer?: number | null;
				category?: string | null;
				linked_to?: Array<{
					id?: number | null;
					type?: string | null;
					name?: string | null;
				}> | null;
				parent?: Array<{
					id?: number | null;
					type?: string | null;
				}> | null;
			}> | null;
		}> | null;
		workflow_milestones?: Array<{
			id?: string | null;
			name?: string | null;
			milestone_date?: string | null;
		}> | null;
		starts_at?: string | null;
		started_at?: string | null;
	};
	'workflows.list': {
		workflows?: Array<{
			id?: number | null;
			creator?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			label?: string | null;
			linked_to?: {
				id?: number | null;
				type?: string | null;
				name?: string | null;
			} | null;
			visible_to?: string | null;
			workflow_template?: {
				id?: number | null;
				creator?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				name?: string | null;
				sequential?: boolean | null;
				description?: string | null;
				description_html?: string | null;
				ready?: boolean | null;
				workflow_milestones?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
				workflow_steps?: Array<{
					name?: string | null;
					due_date_set?: boolean | null;
					priority?: string | null;
					due_based_on?: string | null;
					due_later?: string | null;
					description?: string | null;
					description_html?: string | null;
					workflow_milestone_id?: string | null;
					subtasks?: Array<{
						id?: number | null;
						creator?: number | null;
						created_at?: string | null;
						updated_at?: string | null;
						due_date?: string | null;
						name?: string | null;
						frame?: string | null;
						complete?: boolean | null;
						repeats?: boolean | null;
						description?: string | null;
						description_html?: string | null;
						priority?: string | null;
						due_later?: string | null;
						completer?: number | null;
						category?: string | null;
						linked_to?: Array<{
							id?: number | null;
							type?: string | null;
							name?: string | null;
						}> | null;
						parent?: Array<{
							id?: number | null;
							type?: string | null;
						}> | null;
					}> | null;
				}> | null;
				kind?: string | null;
			} | null;
			workflow_steps?: Array<{
				id?: number | null;
				creator?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				name?: string | null;
				description?: string | null;
				description_html?: string | null;
				workflow?: number | null;
				assigned_to?: number | null;
				assigned_to_team?: number | null;
				due_based_on?: string | null;
				due_date_set?: boolean | null;
				due_later?: string | null;
				due_date?: string | null;
				priority?: string | null;
				workflow_outcomes?: Array<{
					id?: number | null;
					workflow_step_id?: number | null;
					name?: string | null;
					action?: string | null;
					go_to_step_id?: number | null;
					due_date_set?: boolean | null;
					due_later?: string | null;
					created_at?: string | null;
					updated_at?: string | null;
				}> | null;
				workflow_milestone_id?: number | null;
				subtasks?: Array<{
					id?: number | null;
					creator?: number | null;
					created_at?: string | null;
					updated_at?: string | null;
					due_date?: string | null;
					name?: string | null;
					frame?: string | null;
					complete?: boolean | null;
					repeats?: boolean | null;
					description?: string | null;
					description_html?: string | null;
					priority?: string | null;
					due_later?: string | null;
					completer?: number | null;
					category?: string | null;
					linked_to?: Array<{
						id?: number | null;
						type?: string | null;
						name?: string | null;
					}> | null;
					parent?: Array<{
						id?: number | null;
						type?: string | null;
					}> | null;
				}> | null;
			}> | null;
			workflow_milestones?: Array<{
				id?: string | null;
				name?: string | null;
				milestone_date?: string | null;
			}> | null;
			starts_at?: string | null;
			started_at?: string | null;
		}> | null;
	};
};
