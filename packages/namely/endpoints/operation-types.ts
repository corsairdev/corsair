// Generated from the Namely Swagger export (https://stoplight.io/api/v1/projects/namely/namely-api/nodes/reference/openapi.json,
// fetched 2026-12-11); namely-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type NamelyJsonValue =
	| null
	| boolean
	| number
	| string
	| NamelyJsonValue[]
	| { [key: string]: NamelyJsonValue | undefined };

export const NAMELY_OPERATION_IDS = [
	'announcements.create',
	'announcements.delete',
	'commentLikes.create',
	'commentLikes.delete',
	'commentLikes.list',
	'comments.create',
	'comments.delete',
	'comments.list',
	'company.get',
	'countries.get',
	'countries.list',
	'eventLikes.create',
	'eventLikes.delete',
	'eventLikes.list',
	'events.get',
	'events.list',
	'folders.create',
	'folders.delete',
	'folders.list',
	'folders.update',
	'groupTypes.get',
	'groupTypes.list',
	'groups.get',
	'groups.list',
	'groups.listByType',
	'jobTiers.create',
	'jobTiers.get',
	'jobTiers.list',
	'jobTiers.update',
	'jobTitles.create',
	'jobTitles.get',
	'jobTitles.list',
	'jobTitles.update',
	'notifications.list',
	'notifications.listForProfile',
	'profileFieldSections.get',
	'profileFieldSections.list',
	'profileFieldSections.update',
	'profileFields.create',
	'profileFields.get',
	'profileFields.list',
	'profileFields.update',
	'profiles.create',
	'profiles.get',
	'profiles.getCurrent',
	'profiles.list',
	'profiles.update',
	'resources.get',
	'resources.listInFolder',
	'resources.listUnfiled',
	'teams.get',
	'teams.list',
] as const;

export type NamelyOperationId = (typeof NAMELY_OPERATION_IDS)[number];

export type NamelyCreateCommentPayloadInput = {
	/** the content of the comment; formatted in markdown; to @mention a profile, use format: [full_name](/people/{profile_id}) where {profile_id} is the id of the profile you want to mention */
	content: string;
};

export type NamelyCreateEventPayloadInput = {
	/** the content of the announcement; formatted in markdown; to @mention a profile, use format: [full_name](/people/{profile_id}) where {profile_id} is the id of the profile you want to mention */
	content: string;
	/** if true, any @mentioned profile will be appreciated */
	is_appreciation?: boolean;
	file_id?: string;
	/** if true, will send an email to all active profiles per their company email address; will only be successful is token bearer has the corresponding permissions */
	email_all?: boolean;
};

export type NamelyCreateFolderPayloadInput = {
	title: string;
};

export type NamelyCreateJobTierPayloadInput = {
	/** name/label of the job tier you’re creating */
	title: string;
};

export type NamelyCreateJobTitlePayloadInput = {
	/** name/label of the job title you’re creating */
	title: string;
	/** id of the job tier with which you want to associate the job title */
	parent: string;
};

export type NamelyCreateProfileFieldPayloadInput = {
	/** label of the profile field; cannot contain special characters; cannot contain word "id"; must be unique; immutable name will be auto-generated based on label */
	label: string;
	/** id of the profile field section in which you want the place the field */
	section: string;
	/** field type; valid values are text, long_text, date, file, and number */
	type: 'text' | 'long_text' | 'date' | 'file' | 'number';
};

export type NamelyCreateProfilePayloadInput = {
	first_name: string;
	last_name: string;
	/** Possible values are active, inactive, or pending */
	user_status: 'active' | 'pending';
	/** Format is YYYY-MM-DD */
	start_date: string;
	/** Company email address */
	email: string;
	/** Personal email address; REQUIRED if user_status = 'pending' */
	personal_email: string;
	job_title?: {
		id?: string;
		title?: string;
	};
	home?: {
		address1: string;
		address2?: string;
		city: string;
		state_id: string;
		country_id: string;
		zip: string;
	};
	salary?: {
		currency_type: 'USD';
		date: string;
		yearly_amount: number;
	};
};

export type NamelyUpdateFolderPayloadInput = {
	title: string;
};

export type NamelyUpdateJobTierPayloadInput = {
	/** [new] name/label of job tier */
	title: string;
};

export type NamelyUpdateProfileFieldPayloadInput = {
	/** [new] label of the profile field; cannot contain special characters; cannot contain word "id"; must be unique; immutable name will be auto-generated based on label */
	label?: string;
	/** id of the [new] profile field section in which you want the place the field */
	section?: string;
};

export type NamelyUpdateProfilePayloadInput = {
	/** company email of the profile */
	email?: string;
	first_name?: string;
	last_name?: string;
	/** valid values are active or pending */
	user_status?: 'active' | 'pending';
	/** valid format is YYYY-MM-DD */
	start_date?: string;
	/** REQUIRED if user_status = pending */
	personal_email?: string;
	/** idof the profile you'd like to assign as the manager of the profile you're creating */
	reports_to?: string;
	job_title?: {
		id?: string;
		title?: string;
	};
	home?: {
		address1: string;
		address2?: string;
		city: string;
		state_id: string;
		country_id: string;
		zip: string;
	};
	salary?: {
		currency_type: 'USD';
		date: string;
		yearly_amount: number;
	};
};

export type NamelyUpdateSectionPayloadInput = {
	/** new name/label of the profile field section */
	title: string;
};

export type NamelyUpdateJobTitlePayloadInput = {
	/** [new] name/label of the job title you’re updating */
	title: string;
	/** id of the [new] job tier with which you want to associate the job title */
	parent: string;
};

export type NamelyAddress = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	state_id?: string | null;
	zip?: string | null;
	state?: string | null;
	country?: string | null;
	country_id?: string | null;
	phone?: string | null;
};

export type NamelyComment = {
	/** unique identifier of the comment */
	id?: string | null;
	/** content of the comment, displayed in markdown */
	content?: string | null;
	/** content of the comment, displayed in HTML */
	html_content?: string | null;
	/** epoch time that the comment was created */
	created_at?: number | null;
	/** true if the token bearer has a role with permission to delete the comment; will always be true for one's own comment */
	can_destroy?: boolean | null;
	links?: {
		profile?: string | null;
	} | null;
	/** the hour difference between UTC and the main office of the company */
	utc_offset?: number | null;
	/** total number of likes on comment */
	likes_count?: number | null;
	/** true if the token bearer has liked this comment */
	liked_by_current_profile?: boolean | null;
};

export type NamelyCommentMeta = {
	/** HTTP response */
	status?: number | null;
	page?: number | null;
	/** true if the company has mentioning enabled on the home feed */
	use_at_mentions?: boolean | null;
};

export type NamelyCountry = {
	/** unique identifier of the profile; 2-digit ISO code; used when passing home or office */
	id?: string | null;
	/** name of the country */
	name?: string | null;
	/** name of the country's subdivision (e.g. State, Province) */
	subdivision_type?: string | null;
	links?: Array<{
		subdivision?: Array<NamelySubdivision> | null;
	}> | null;
};

export type NamelyDental = {
	/** relationship of the profile's dental plan's beneficiary to the profile; valid values include Employee Only, Employee/Child, Employee/Spouse, Family, Not Applicable, and Waive; blank if never provided or provided then deleted; cannot be null if any other dental keys provided */
	beneficiary?: string | null;
	/** amount of the profile's dental plan; numbers only; cannot be null if any other dental keys provided */
	amount?: string | null;
	/** currency type of the profile's dental plan amount; default USD */
	currency_type?: string | null;
};

export type NamelyEvent = {
	/** unique identifier of the event */
	id?: string | null;
	/** a link to the event on the web */
	href?: string | null;
	/** the type of event: announcement (posted by a profile) or birthday, anniversary, recent_arrival (auto-generated) */
	type?: string | null;
	/** epoch time that the event was created/generated */
	time?: number | null;
	/** the hour difference between UTC and the main office of the company */
	ufc_offset?: number | null;
	/** content of the post, displayed in markdown; null for anything but type: announcement */
	content?: string | null;
	/** content of the post, displayed in HTML; null for anything but type: announcement */
	html_content?: string | null;
	/** number of years related profile has been at the company; null for anything but: anniversary */
	years_at_company?: number | null;
	/** true if the company has commenting enabled on the home feed; same as in meta */
	use_comments?: boolean | null;
	/** true if the token bearer has a role with permission to comment on events on the home feed (will be same value on all events) */
	can_comment?: boolean | null;
	/** true if the token bearer has a role with permission to delete the event; will always be true for one's own announcement */
	can_destroy?: boolean | null;
	links?: {
		/** profile id of the profile related to the event; profile that created the announcement or profile associated with a birthday, anniversary, or recent_arrival */
		profile?: string | null;
		/** list of unique identifiers for each comment associated with the event; 0 to many */
		comments?: Array<string> | null;
		/** unique identifiers of a file associated with the event (photo, document, etc.); zero to one; null for anything but type: announcement */
		file?: string | null;
		/** id of any profiles "appreciated" in the content of the event; all "mentioned" profiles in the content of an appreciation announcement will also be listed here; zero to many; null for anything but type: announcement; null if event is not an appreciation */
		appreciations?: (string | Array<string>) | null;
	} | null;
	/** true if the token bearer has a role with permission to like events on the home feed (will be same value on all events) */
	can_like?: boolean | null;
	/** total number of likes on event */
	likes_count?: number | null;
	/** true if the token bearer has liked this event */
	liked_by_current_profile?: boolean | null;
};

export type NamelyEventsMeta = {
	/** HTTP response */
	response?: number | null;
	/** true if the company has commenting enabled on the home feed; same on the event object */
	use_comments?: boolean | null;
	/** true if the token bearer has a role with permission to post announcements on the home feed */
	use_updates?: boolean | null;
	/** true if the company has mentioning enabled on the home feed */
	use_mentions?: boolean | null;
	/** true if the company has appreciations enabled on the home feed */
	use_appreciations?: boolean | null;
	/** true if the company has likes enabled on the home feed */
	use_likes?: boolean | null;
	/** number of events returned on the page */
	count?: number | null;
};

export type NamelyField = {
	/** unique identifier of the profile field */
	id?: string | null;
	/** immutable name of the profile field; auto created based on label if using UI to create profile field */
	name?: string | null;
	/** label of the profile field; editable on UI and through API */
	label?: string | null;
	/** immutable data type of the profile field; valid values include text, image, referencehistory (job_title only), select, date, email, longtext, checkboxes, address, address, file, referenceselect (user_status only), salary, number, address */
	type?: string | null;
	/** N/A - no longer supported */
	default?: boolean | null;
	/** true if the profile field is able to be deleted */
	deletable?: boolean | null;
	/** valid format information for passing data through the API for the profile field */
	valid_format_info?: string | null;
	/** refers to the profile field "block" in which the profile field is located (included in "linked"); sequentially corresponds based the position of the block title; top position is 0 */
	block_index?: number | null;
	links?: {
		/** unique identifier of the in which the profile field is located */
		section?: string | null;
	} | null;
};

export type NamelyFile = {
	id?: string | null;
	filename?: string | null;
	mime_type?: string | null;
	original?: string | null;
	thumbs?: Array<NamelyThumb> | null;
};

export type NamelyFolder = {
	/** unique identifier of the folder */
	id?: string | null;
	/** name/label of the folder */
	title?: string | null;
	type?: string | null;
	/** number of files within the folder */
	items_count?: number | null;
	/** position of the folder on the UI; 0 is the top position */
	position?: number | null;
};

export type NamelyGroup = {
	/** unique identifier of the group */
	id?: string | null;
	/** name/label of the group */
	title?: string | null;
	/** name of the group type to which the group belongs */
	type?: string | null;
	/** true if the group is a team */
	is_team?: boolean | null;
	address?: NamelyAddress | null;
	/** number of profiles associated with this group */
	count?: number | null;
	links?: {
		/** group type to which the group belongs */
		group_type?: string | null;
	} | null;
};

export type NamelyGroupLink = {
	/** unique identifier of the group */
	id?: string | null;
	/** name/label of the group */
	name?: string | null;
};

export type NamelyGroupType = {
	/** unique identifier of the group type */
	id?: string | null;
	/** immutable, system generated field name for the group type */
	field_name?: string | null;
	/** name/label of the group type */
	title?: string | null;
	/** denotes whether or not the group can be deleted by someone with the appropriate permissions; true for all groups except Departments and Office Location. */
	deletable?: boolean | null;
	/** returns one of three group types: office location, department, or custom; location and department are system delivered groups (will also not be deletable) */
	type?: string | null;
	/** true if the group type has been chosen to display on the "Teams" page in Namely, eligible for @mention (additional permissions apply) */
	x_groups_as_teams?: boolean | null;
};

export type NamelyHealthcare = {
	/** relationship of the profile's healthcare plan's beneficiary to the profile; valid values include Employee Only, Employee/Child, Employee/Spouse, Family, Not Applicable, and Waive; blank if never provided or provided then deleted; cannot be null if any other healthcare keys provided */
	beneficiary?: string | null;
	/** amount of the profile's healthcare plan; numbers only; cannot be null if any other healthcare keys provided */
	amount?: string | null;
	/** currency type of the profile's healthcare plan amount; default USD */
	currency_type?: string | null;
};

/** fields represent the entire home address */
export type NamelyHome = {
	/** address line 1 of the home address */
	address1?: string | null;
	/** address line 2 of the home address */
	address2?: string | null;
	/** city of the home address */
	city?: string | null;
	/** state of the home address; for US, must be the 2-digit code; for other countries, refer to the endpoints */
	state_id?: string | null;
	/** "US" for the US; must be the ISO Alpha-2 code; for other countries, refer to the endpoints or just use the ISO Alpha-2 code */
	country_id?: string | null;
	/** zip or postal code of the home address */
	zip?: string | null;
};

export type NamelyImage = {
	/** unique identifier of the image */
	id?: string | null;
	/** image's file name */
	filename?: string | null;
	/** image type */
	mime_type?: string | null;
	/** link of image with original resolution */
	original?: string | null;
	thumbs?: NamelyThumb | null;
};

export type NamelyJobTier = {
	/** unique identifier of the job tier */
	id?: string | null;
	numerical_id?: string | null;
	/** name/label of the job tier */
	title?: string | null;
	links?: {
		/** id of the job titles associated with the job tier */
		job_titles?: Array<string> | null;
	} | null;
};

export type NamelyJobTitle = {
	/** unique identifier of the job title */
	id?: string | null;
	/** id of the job tier associated with the job title (when creating a job title, the key is "parent") */
	parent_id?: string | null;
	/** name/label of the job title */
	title?: string | null;
	links?: {
		/** id of the job tier associated with the job title */
		job_tier?: string | null;
	} | null;
};

export type NamelyJobTitleLink = {
	/** unique identifier of the job title */
	id?: string | null;
	/** name/label of the job title */
	title?: string | null;
};

export type NamelyLike = {
	/** unique identifier of the like */
	id?: string | null;
	/** a link to the profile of "liker" */
	href?: string | null;
	/** full name of the "liker" per his/her profile */
	full_name?: string | null;
	/** label of the job title of the "liker" per his/her profile */
	job_title?: string | null;
	links?: {
		/** unique identifier of the profile image of the "liker" */
		image?: string | null;
		/** multiple resolutions of the profile image */
		thumbs?: Record<string, NamelyJsonValue> | null;
	} | null;
};

export type NamelyLink = {
	type?: string | null;
};

export type NamelyLinkedProfile = {
	id?: string | null;
	email?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	user_status?: string | null;
	updated_at?: number | null;
	created_at?: number | null;
	preferred_name?: string | null;
	image?: Record<string, NamelyJsonValue> | null;
	full_name?: string | null;
};

export type NamelyMeta = {
	/** number of total objects */
	count?: number | null;
	/** HTTP response */
	status?: number | null;
};

export type NamelyMetaGroup = {
	/** HTTP response */
	response?: number | null;
	/** number of total groups */
	count?: number | null;
	page_title?: string | null;
	page_copy?: string | null;
};

/** these fields represent the entire office address and are inherited from the "Office Location" group assigned to the profile */
export type NamelyOffice = {
	/** address line 1 of the office address */
	address1?: string | null;
	/** address line 2 of the office address */
	address2?: string | null;
	/** city of the office address */
	city?: string | null;
	/** state of the office address; for US, must be the 2-digit code; for other countries, refer to the endpoints */
	state_id?: string | null;
	/** "US" for the US; must be the ISO Alpha-2 code; for other countries, refer to the endpoints or just use the ISO Alpha-2 code */
	country_id?: string | null;
	/** zip or postal code of the office address */
	zip?: string | null;
	/** phone number associated with the office location */
	phone?: string | null;
};

export type NamelyProfile = {
	/** unique identifier of the profile */
	id?: string | null;
	/** company email of the profile */
	email?: string | null;
	/** first name of the profile */
	first_name?: string | null;
	/** last name of the profile */
	last_name?: string | null;
	/** user status of the profile; valid values in the API are active, pending, and inactive */
	user_status?: string | null;
	/** epoch time that the profile was updated; equal to create_at if never updated */
	updated_at?: number | null;
	/** epoch time that the profile was created */
	created_at?: number | null;
	/** preferred name of the profile; null if never provided; blank if provided then deleted */
	preferred_name?: string | null;
	image?: NamelyImage | null;
	/** combination of first_name and last_name */
	full_name?: string | null;
	job_title?: NamelyJobTitleLink | null;
	/** information regarding the profile to whom the profile of this object reports */
	reports_to?: Array<{
		/** unique identifier of the profile to whom the profile of this object reports; no_guid if null; cannot be null if any other reports_to keys provided */
		id?: string | null;
		/** first name of the profile to whom the profile of this object reports; Nobody if null; cannot be null if any other reports_to keys provided */
		first_name?: string | null;
		/** last name of the profile to whom the profile of this object reports; Nobody if null; cannot be null if any other reports_to keys provided */
		last_name?: string | null;
		/** company email of the profile to whom the profile of this object reports; None if null; cannot be null if any other reports_to keys provided */
		email?: string | null;
	}> | null;
	/** employee type of the profile; valid values include Full Time, Part Time, Intern, Contractor, Freelance */
	employee_type?: {
		title?: string | null;
	} | null;
	/** returns the type of access_role assigned to the profile */
	access_role?: string | null;
	/** self described ethnicity of the profile; null if never provided */
	ethnicity?: string | null;
	links?: {
		job_title?: NamelyJobTitleLink | null;
		groups?: Array<NamelyGroupLink> | null;
		teams?: Array<NamelyTeamLink> | null;
		''?: string | null;
	} | null;
	/** middle name of the profile; null if never provided; blank if provided then deleted */
	middle_name?: string | null;
	/** gender of the profile; null if never provided; valid values include Male and Female */
	gender?: string | null;
	/** job change reason of the profile; null if never provided; valid values include New Hire, Salary Change, Promotion, and Transfer */
	job_change_reason?: string | null;
	/** terminated reason of the profile; null if never provided */
	terminated_reason?: string | null;
	/** start date of the profile; format YYYY-MM-DD */
	start_date?: string | null;
	/** departure date of the profile; format YYYY-MM-DD; blank if never provided or provided then deleted */
	departure_date?: string | null;
	/** employee id of the profile; blank if never provided or provided then deleted */
	employee_id?: string | null;
	/** employee id of the profile; blank if never provided or provided then deleted */
	personal_email?: string | null;
	/** date of birth of the profile; format YYYY-MM-DD; blank if never provided or provided then deleted */
	dob?: string | null;
	/** ssn of the profile; blank if never provided or provided then deleted */
	ssn?: string | null;
	/** marital status of the profile; null if never provided; valid values include Single, Married, Civil Partnership, Separated, and Divorced */
	marital_status?: string | null;
	/** bio of the profile; null if never provided; blank if provided then deleted */
	bio?: string | null;
	/** list of assets on the profile; blank if never provided or provided then deleted; valid values include Laptop, Cell Phone, Building Keys, Corporate Card, and Air Card */
	asset_management?: string | null;
	/** laptop asset number of the profile; null if never provided; blank if provided then deleted */
	laptop_asset_number?: string | null;
	/** corporate card number of the profile; null if never provided; blank if provided then deleted */
	corporate_card_member?: string | null;
	/** key tag number of the profile; null if never provided; blank if provided then deleted */
	key_tag_number?: string | null;
	/** linkedin_url of the profile; null if never provided; blank if provided then deleted */
	linkedin_url?: string | null;
	/** office main number of the profile; null if never provided; blank if provided then deleted */
	office_main_number?: string | null;
	/** office direct dial number of the profile; null if never provided; blank if provided then deleted */
	office_direct_dial?: string | null;
	/** office phone number of the profile; null if never provided; blank if provided then deleted */
	office_phone?: string | null;
	/** office fax number of the profile; null if never provided; blank if provided then deleted */
	office_fax?: string | null;
	/** office company mobile phone number of the profile; null if never provided; blank if provided then deleted */
	office_company_mobile?: string | null;
	/** home phone number of the profile; null if never provided; blank if provided then deleted */
	home_phone?: string | null;
	/** mobile phone number of the profile; null if never provided; blank if provided then deleted */
	mobile_phone?: string | null;
	home?: NamelyHome | null;
	office?: NamelyOffice | null;
	/** name of the profile's emergency contact; null if never provided; blank if provided then deleted */
	emergency_contact?: string | null;
	/** phone number of the profile's emergency contact; null if never provided; blank if provided then deleted */
	emergency_contact_phone?: string | null;
	/** resume of the profile; null if never provided; blank if provided then deleted */
	resume?: string | null;
	/** current job description of of the profile; null if never provided; blank if provided then deleted */
	current_job_description?: string | null;
	/** current job description of of the profile; null if never provided; blank if provided then deleted */
	job_description?: string | null;
	salary?: NamelySalary | null;
	healthcare?: NamelyHealthcare | null;
	/** description of the profile's healthcare plan; null if never provided; blank if provided then deleted */
	healthcare_info?: string | null;
	dental?: NamelyDental | null;
	/** description of the profile's dental plan; null if never provided; blank if provided then deleted */
	dental_info?: string | null;
	/** description of the profile's vision plan; null if never provided; blank if provided then deleted */
	vision_plan_info?: string | null;
	/** description of the profile's life insurance plan; null if never provided; blank if provided then deleted */
	life_insurance_info?: string | null;
	/** only applies to companies using Namely Time */
	namely_time_employee_role?: string | null;
	/** only applies to companies using Namely Time */
	namely_time_manager_role?: string | null;
};

export type NamelyProfileLinks = {
	'profiles.job_title'?: NamelyLink | null;
	'profiles.image'?: NamelyLink | null;
	'profiles.groups'?: NamelyLink | null;
	'profiles.teams'?: NamelyLink | null;
};

export type NamelyProfileMeta = {
	/** number of profiles on the current page */
	count?: number | null;
	/** number of total profiles for the company */
	total_count?: number | null;
	/** HTTP response */
	status?: number | null;
};

export type NamelyResource = {
	/** unique identifier of the resource file */
	id?: string | null;
	/** name/label of the resource file */
	title?: string | null;
	link?: string | null;
	/** file name of the resource file */
	file_name?: string | null;
	file_format?: string | null;
	file_size?: string | null;
	file_url?: string | null;
	last_edited?: string | null;
	/** id of the folder in which the resource file sits; null if not in a folder */
	folder_id?: number | null;
};

export type NamelySalary = {
	/** currency of the profile's current salary; null if never provided or no current salary; cannot be null if any other salary keys provided */
	currency_type?: string | null;
	/** start date of the profile's current salary; null if never provided or no current salary; cannot be null if any other salary keys provided */
	date?: string | null;
	/** unique identifier of the profile's current salary; null if never provided or no current salary; cannot be null if any other salary keys provided */
	guid?: string | null;
	/** unique identifier of the pay group associated with the profile's current salary; null if never provided or no current salary */
	pay_group_id?: number | null;
	/** unique identifier of the payroll job associated with the profile's current salary; null if never provided or no current salary */
	payroll_job_id?: string | null;
	/** rate of the profile's current salary; valid values include annually, weekly, biweekly, bimonthly, semimonthly, monthly, quarterly, semiannually, and thirteen_monthly; null if never provided; blank if provided then deleted; cannot be null if any other salary keys provided */
	rate?: string | null;
	/** annualized amount ("amount_raw" * # of pay periods based on the "rate") of the profile's current salary; all salaries are annualized; null if never provided; blank if provided then deleted; cannot be null if any other salary keys provided */
	yearly_amount?: number | null;
	/** true if the salary is hourly, and false if yearly; cannot be null if any other salary keys provided. Known as is_hourly elsewhere in the app. */
	hourly?: boolean | null;
	/** returns the amount as it was inputted on the UI; if yearly, will be the amount per pay period; if hourly, will be the hourly rate; cannot be null if any other salary keys provided */
	amount_raw?: string | null;
	/** The Payroll Company associated with this salary. Required if multiple Payroll Companies. "Company name" defaults to first Payroll Company. */
	payroll_company?: string | null;
	/** Name of the Payroll Job for this Salary. Required if multiple Payroll Companies. Value of "Job name" will take first Payroll Job from specified Payroll Company. */
	payroll_job?: string | null;
};

export type NamelySection = {
	/** unique identifier of the profile field section */
	id?: string | null;
	/** label of the profile field section; only editable on through the API via the endpoint */
	title?: string | null;
	/** list of the "block" subsections within the section; can be empty */
	block_titles?: Array<string> | null;
	links?: {
		/** list of unique identifiers of each located within the profile field section */
		fields?: Array<string> | null;
	} | null;
};

export type NamelySubdivision = {
	/** unique identifier of the subdivision unit (e.g. NJ); abbreviation of the name; used in the model */
	id?: string | null;
	/** name of the subdivision unit (e.g. New Jersey) */
	name?: string | null;
};

export type NamelyTeamLink = {
	/** unique identifier of the team */
	id?: string | null;
	/** name/label of the team */
	name?: string | null;
};

/** different resolutions of the image */
export type NamelyThumb = {
	'75x75'?: string | null;
	'75x75c'?: string | null;
	'150x150'?: string | null;
	'150x150c'?: string | null;
	'300x300'?: string | null;
	'300x300c'?: string | null;
	'450x450'?: string | null;
	'550x450c'?: string | null;
	'800x800'?: string | null;
	'800x800c'?: string | null;
};

export type NamelyCountries = {
	/** unique identifier of the profile; 2-digit ISO code; used when passing home or office address */
	id?: string | null;
	/** name of the country */
	name?: string | null;
	/** name of the country's subdivision (e.g. State, Province) */
	subdivision_type?: string | null;
};

export type NamelyGenericNotification = {
	/** unique identifier of the notification */
	id?: number | null;
	/** content of the notification */
	text?: string | null;
	/** empty */
	type?: string | null;
	/** epoch time that the event was created/generated */
	timestamp?: number | null;
	/** true if the token bearer has viewed the list of notifications since this notification was created */
	seen?: string | null;
	/** true if the token bearer has clicked/tapped on the the notification */
	read?: string | null;
	links?: string | null;
};

export type NamelyGroupSingular = {
	/** unique identifier of the group */
	id?: string | null;
	/** name/label of the group */
	title?: string | null;
	/** id of the group type to which the group belongs */
	type?: string | null;
	address?: NamelyAddress | null;
	links?: {
		/** group type to which the group belongs */
		group_type?: string | null;
		/** array of profiles, identified by its id, that belong to the group */
		profiles?: Array<string> | null;
	} | null;
	linked?: Array<NamelyProfile> | null;
};

export type NamelyTeam = {
	/** unique identifier of the team */
	id?: string | null;
	/** name/label of the team */
	name?: string | null;
	/** email address (@namely.com) of the team; emails all members of the team */
	email?: string | null;
	/** epoch time of when the team was updated */
	updated_at?: number | null;
	/** epoch time of when the team was created */
	created_at?: number | null;
	links?: {
		/** id of any team categories to which the team belongs; 0 to many */
		team_categories?: Array<string> | null;
	} | null;
};

export type NamelyTeamCategory = {
	/** unique identifier of the team category */
	id?: string | null;
	/** name/label of the team category */
	title?: string | null;
};

export type NamelyOperationInputs = {
	'announcements.create': {
		events: Array<NamelyCreateEventPayloadInput>;
	};
	'announcements.delete': {
		/** id of event. */
		id: string;
	};
	'commentLikes.create': {
		/** id of the comment you want to like */
		commentId: string;
	};
	'commentLikes.delete': {
		/** id of the comment you want to like */
		commentId: string;
	};
	'commentLikes.list': {
		/** id of the comment whose likes you want to view */
		commentId: string;
	};
	'comments.create': {
		/** id of event. */
		id: string;
		comments: Array<NamelyCreateCommentPayloadInput>;
	};
	'comments.delete': {
		/** id of the event to which the comment belongs */
		eventId: string;
		/** id of the comment you want to delete from the event */
		commentId: string;
	};
	'comments.list': {
		/** id of the event whose comments you want to view */
		eventId: string;
	};
	'company.get': Record<string, never>;
	'countries.get': {
		/** id of the country (an abbreviation of the country's name) you want to view */
		id: string;
	};
	'countries.list': Record<string, never>;
	'eventLikes.create': {
		/** id of the event you want to like */
		id: string;
	};
	'eventLikes.delete': {
		/** id of the event from which you want to delete the like */
		eventId: string;
	};
	'eventLikes.list': {
		/** id of the event whose likes you want to view */
		eventId: string;
	};
	'events.get': {
		/** id of event. */
		id: string;
	};
	'events.list': {
		/** Limit of records to be retrieved */
		limit?: number;
		/** id of the first record BEFORE the events you want to retrieve */
		after?: string;
		/** The type of event you want to retrieve; examples include birthday, announcement, recent_arrival or anniversary */
		type?: string;
		/** id of the profile that you wish to pull all associated events from */
		profile_id?: string;
		/** This parameter allows you to change how results are ordered. Valid values are asc and desc - It defaults to desc */
		order?: 'asc' | 'desc';
	};
	'folders.create': {
		folders: Array<NamelyCreateFolderPayloadInput>;
	};
	'folders.delete': {
		/** id of the folder you want to update */
		id: string;
	};
	'folders.list': Record<string, never>;
	'folders.update': {
		/** id of the folder you want to update */
		id: string;
		folders: Array<NamelyUpdateFolderPayloadInput>;
	};
	'groupTypes.get': {
		/** id of the group type you want to view */
		id: string;
	};
	'groupTypes.list': Record<string, never>;
	'groups.get': {
		/** id of the group you want to view */
		id: string;
	};
	'groups.list': Record<string, never>;
	'groups.listByType': {
		id: string;
	};
	'jobTiers.create': {
		job_tiers: Array<NamelyCreateJobTierPayloadInput>;
	};
	'jobTiers.get': {
		/** id of the job tier you want to view */
		id: string;
	};
	'jobTiers.list': Record<string, never>;
	'jobTiers.update': {
		/** id of the job tier you want to view */
		id: string;
		job_tiers: Array<NamelyUpdateJobTierPayloadInput>;
	};
	'jobTitles.create': {
		job_titles: Array<NamelyCreateJobTitlePayloadInput>;
	};
	'jobTitles.get': {
		/** id of the job title you want to view */
		id: string;
	};
	'jobTitles.list': Record<string, never>;
	'jobTitles.update': {
		/** id of the job title you want to view */
		id: string;
		job_titles: Array<NamelyUpdateJobTitlePayloadInput>;
	};
	'notifications.list': Record<string, never>;
	'notifications.listForProfile': {
		/** id of the profile whose notifications you want to view */
		id: string;
		/** the page of information you'd like to receive. */
		page?: number;
		/** the number of employees to retrieve when using pagination; default is 30 and the limit is 50. */
		per_page?: number;
	};
	'profileFieldSections.get': {
		/** id of the profile field section you want to view */
		id: string;
	};
	'profileFieldSections.list': Record<string, never>;
	'profileFieldSections.update': {
		/** id of the profile field section you want to view */
		id: string;
		sections: Array<NamelyUpdateSectionPayloadInput>;
	};
	'profileFields.create': {
		fields: Array<NamelyCreateProfileFieldPayloadInput>;
	};
	'profileFields.get': {
		/** id of the profile field you want to view */
		id: string;
	};
	'profileFields.list': Record<string, never>;
	'profileFields.update': {
		/** id of the profile field you want to view */
		id: string;
		fields: Array<NamelyUpdateProfileFieldPayloadInput>;
	};
	'profiles.create': {
		profiles: Array<NamelyCreateProfilePayloadInput>;
	};
	'profiles.get': {
		/** id of the profile you want to view */
		id: string;
	};
	'profiles.getCurrent': Record<string, never>;
	'profiles.list': {
		/** the page of information you'd like to receive. */
		page?: number;
		/** the number of employees to retrieve when using pagination; default is 30 and the limit is 50. */
		per_page?: number;
		/** format of the profile object; only short is supported - returns a truncated version of the profile object */
		profile_format?: 'short';
		/** sort order of profiles; valid values - first_name, last_name, created_at, updated_at; prepend with a - (minus) sign to reverse the order */
		sort?:
			| 'first_name'
			| '-first_name'
			| 'last_name'
			| '-last_name'
			| 'created_at'
			| '-created_at'
			| 'updated_at'
			| '-updated_at';
		/** returns only profiles with the defined first name */
		firstName?: string;
		/** returns only profiles with the defined last name */
		lastName?: string;
		/** returns only profiles with the defined (company) email */
		email?: string;
		/** returns only profiles with the defined personal email */
		personalEmail?: string;
		/** returns only profiles with the defined job title; must be the job_title's title */
		jobTitle?: string;
		/** id of the profile for whose direct reports you to view; returns only those profiles */
		reportsTo?: string;
		/** returns only profiles with the defined user_status; active, pending, and inactive are supported */
		userStatus?: 'active' | 'pending' | 'inactive';
	};
	'profiles.update': {
		/** id of the profile you want to view */
		id: string;
		profiles: Array<NamelyUpdateProfilePayloadInput>;
	};
	'resources.get': {
		/** The resource's id. */
		id: string;
	};
	'resources.listInFolder': {
		/** Use the folder id to pull the resources you want to see. */
		id: string;
	};
	'resources.listUnfiled': Record<string, never>;
	'teams.get': {
		/** id of the team you want to view */
		id: string;
	};
	'teams.list': Record<string, never>;
};

export type NamelyOperationOutputs = {
	'announcements.create':
		| {
				events?: Array<NamelyEvent> | null;
				meta?: NamelyEventsMeta | null;
				links?: {
					'events.profile'?: NamelyLink | null;
					'events.comments'?: NamelyLink | null;
					'events.file'?: NamelyLink | null;
					'comments.profile'?: NamelyLink | null;
					'profile.image'?: NamelyLink | null;
				} | null;
				linked?: {
					profiles?: Array<NamelyProfile> | null;
					comments?: Array<NamelyComment> | null;
					files?: Array<NamelyFile> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'announcements.delete':
		| {
				message?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'commentLikes.create':
		| NamelyJsonValue
		| { ok: true; status: number; body?: unknown };
	'commentLikes.delete':
		| {
				message?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'commentLikes.list':
		| {
				likes?: Array<NamelyLike> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'comments.create':
		| {
				events?: Array<NamelyComment> | null;
				meta?: NamelyCommentMeta | null;
				links?: {
					'comments.profile'?: NamelyLink | null;
					'profile.image'?: NamelyLink | null;
				} | null;
				linked?: {
					profiles?: Array<NamelyLinkedProfile> | null;
					files?: Array<NamelyFile> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'comments.delete':
		| {
				message?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'comments.list':
		| {
				events?: Array<NamelyComment> | null;
				meta?: NamelyCommentMeta | null;
				links?: {
					'comments.profile'?: NamelyLink | null;
					'profile.image'?: NamelyLink | null;
				} | null;
				linked?: {
					profiles?: Array<NamelyLinkedProfile> | null;
					files?: Array<NamelyFile> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'company.get':
		| {
				/** Compay name */
				name?: string | null;
				/** Company permalink, the subdomain before namely.com */
				permalink?: string | null;
				/** Background image on the login page. */
				background_url?: string | null;
				/** Logo image on the home page. */
				logo_url?: string | null;
				authentications?: Array<{
					type?: string | null;
					init_url?: string | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'countries.get':
		| {
				countries?: Array<NamelyCountry> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'countries.list':
		| {
				countries?: Array<NamelyCountries> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'eventLikes.create':
		| {
				message?: {
					/** total number of likes on event */
					likes_count?: number | null;
					/** true if the token bearer has liked this event (will always be true with a 200 response) */
					liked_by_current_profile?: boolean | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'eventLikes.delete':
		| {
				message?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'eventLikes.list':
		| {
				likes?: Array<NamelyLike> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'events.get':
		| {
				events?: Array<NamelyEvent> | null;
				meta?: NamelyEventsMeta | null;
				links?: {
					'events.profile'?: NamelyLink | null;
					'events.comments'?: NamelyLink | null;
					'events.file'?: NamelyLink | null;
					'comments.profile'?: NamelyLink | null;
					'profile.image'?: NamelyLink | null;
				} | null;
				linked?: {
					profiles?: Array<NamelyLinkedProfile> | null;
					comments?: Array<NamelyComment> | null;
					files?: Array<NamelyFile> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'events.list':
		| {
				events?: Array<NamelyEvent> | null;
				meta?: NamelyEventsMeta | null;
				links?: {
					'events.profile'?: NamelyLink | null;
					'events.comments'?: NamelyLink | null;
					'events.file'?: NamelyLink | null;
					'comments.profile'?: NamelyLink | null;
					'profile.image'?: NamelyLink | null;
				} | null;
				linked?: {
					profiles?: Array<NamelyProfile> | null;
					comments?: Array<NamelyComment> | null;
					files?: Array<NamelyFile> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'folders.create':
		| {
				resources?: Array<NamelyFolder> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'folders.delete':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: NamelyJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'folders.list':
		| {
				resources?: Array<NamelyFolder> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'folders.update':
		| {
				resources?: Array<NamelyFolder> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groupTypes.get':
		| {
				group_types?: Array<NamelyGroupType> | null;
				meta?: NamelyMeta | null;
				links?: {
					'group_type.group'?: NamelyLink | null;
				} | null;
				linked?: {
					group_types?: Array<NamelyGroupType> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groupTypes.list':
		| {
				group_types?: Array<NamelyGroupType> | null;
				meta?: NamelyMeta | null;
				links?: {
					'group_type.group'?: NamelyLink | null;
				} | null;
				linked?: {
					group_types?: Array<NamelyGroupType> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.get':
		| {
				groups?: Array<NamelyGroupSingular> | null;
				meta?: NamelyMetaGroup | null;
				links?: {
					'groups.group_types'?: NamelyLink | null;
				} | null;
				linked?: {
					group_types?: Array<NamelyGroupType> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.list':
		| {
				groups?: Array<NamelyGroup> | null;
				meta?: NamelyMetaGroup | null;
				links?: {
					'groups.group_types'?: NamelyLink | null;
				} | null;
				linked?: {
					group_types?: Array<NamelyGroupType> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.listByType':
		| {
				groups?: Array<NamelyGroup> | null;
				meta?: NamelyMetaGroup | null;
				links?: {
					'groups.group_types'?: NamelyLink | null;
				} | null;
				linked?: {
					group_types?: Array<NamelyGroupType> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobTiers.create':
		| {
				job_tiers?: Array<NamelyJobTier> | null;
				meta?: NamelyMeta | null;
				links?: {
					'job_tiers.job_titles'?: NamelyLink | null;
				} | null;
				linked?: {
					job_titles?: Array<NamelyJobTitle> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobTiers.get':
		| {
				job_tiers?: Array<NamelyJobTier> | null;
				meta?: NamelyMeta | null;
				links?: {
					'job_tiers.job_titles'?: NamelyLink | null;
				} | null;
				linked?: {
					job_titles?: Array<NamelyJobTitle> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobTiers.list':
		| {
				job_tiers?: Array<NamelyJobTier> | null;
				meta?: NamelyMeta | null;
				links?: {
					'job_tiers.job_titles'?: NamelyLink | null;
				} | null;
				linked?: {
					job_titles?: Array<NamelyJobTitleLink> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobTiers.update':
		| {
				job_tiers?: Array<NamelyJobTier> | null;
				meta?: NamelyMeta | null;
				links?: {
					'job_tiers.job_titles'?: NamelyLink | null;
				} | null;
				linked?: {
					job_titles?: Array<NamelyJobTitle> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobTitles.create':
		| {
				job_titles?: Array<NamelyJobTitle> | null;
				meta?: NamelyMeta | null;
				links?: {
					'job_titles.job_tier'?: NamelyLink | null;
				} | null;
				linked?: {
					job_tiers?: Array<NamelyJobTier> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobTitles.get':
		| {
				job_titles?: Array<NamelyJobTitle> | null;
				meta?: NamelyMeta | null;
				links?: {
					'job_titles.job_tier'?: NamelyLink | null;
				} | null;
				linked?: {
					job_tiers?: Array<NamelyJobTier> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobTitles.list':
		| {
				job_titles?: Array<NamelyJobTitle> | null;
				meta?: NamelyMeta | null;
				links?: {
					'job_titles.job_tier'?: Record<string, NamelyJsonValue> | null;
				} | null;
				linked?: {
					job_tiers?: Array<NamelyJobTier> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobTitles.update':
		| {
				job_titles?: Array<NamelyJobTitle> | null;
				meta?: NamelyMeta | null;
				links?: {
					'job_titles.job_tier'?: NamelyLink | null;
				} | null;
				linked?: {
					job_tiers?: Array<NamelyJobTier> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'notifications.list':
		| {
				notifications?: NamelyGenericNotification | null;
				links?: {
					'notifications.profile_id'?: NamelyLink | null;
					'profiles.job_title'?: NamelyLink | null;
					'profiles.image'?: NamelyLink | null;
					'notifications.requester_id'?: NamelyLink | null;
					'notifications.responder_id'?: NamelyLink | null;
				} | null;
				linked?: {
					profiles?: Array<NamelyProfile> | null;
					job_titles?: Array<NamelyJobTitleLink> | null;
					files?: Array<NamelyFile> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'notifications.listForProfile':
		| {
				notifications?: NamelyGenericNotification | null;
				links?: {
					'notifications.profile_id'?: NamelyLink | null;
					'profiles.job_title'?: NamelyLink | null;
					'profiles.image'?: NamelyLink | null;
					'notifications.requester_id'?: NamelyLink | null;
					'notifications.responder_id'?: NamelyLink | null;
				} | null;
				linked?: {
					profiles?: Array<NamelyProfile> | null;
					job_titles?: Array<NamelyJobTitleLink> | null;
					files?: Array<NamelyFile> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'profileFieldSections.get':
		| {
				sections?: Array<NamelySection> | null;
				meta?: NamelyMeta | null;
				links?: {
					'sections.fields'?: string | null;
				} | null;
				linked?: {
					fields?: Array<NamelyField> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'profileFieldSections.list':
		| {
				sections?: Array<NamelySection> | null;
				meta?: NamelyMeta | null;
				links?: {
					'sections.fields'?: string | null;
				} | null;
				linked?: {
					fields?: Array<NamelyField> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'profileFieldSections.update':
		| {
				title?: string | null;
				sections?: Array<NamelySection> | null;
				meta?: NamelyMeta | null;
				links?: {
					'sections.fields'?: string | null;
				} | null;
				linked?: {
					fields?: Array<NamelyField> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'profileFields.create':
		| {
				fields?: Array<NamelyField> | null;
				meta?: NamelyMeta | null;
				links?: {
					'fields.sections'?: string | null;
				} | null;
				linked?: {
					sections?: Array<NamelySection> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'profileFields.get':
		| {
				fields?: Array<NamelyField> | null;
				meta?: NamelyMeta | null;
				links?: {
					'fields.sections'?: string | null;
				} | null;
				linked?: {
					sections?: Array<NamelySection> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'profileFields.list':
		| {
				fields?: Array<NamelyField> | null;
				meta?: NamelyMeta | null;
				links?: {
					'fields.sections'?: string | null;
				} | null;
				linked?: {
					sections?: Array<NamelySection> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'profileFields.update':
		| {
				fields?: Array<NamelyField> | null;
				meta?: {
					count?: number | null;
					status?: number | null;
				} | null;
				links?: {
					'fields.sections'?: string | null;
				} | null;
				linked?: {
					sections?: Array<NamelySection> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'profiles.create':
		| {
				profiles?: Array<NamelyProfile> | null;
				meta?: NamelyProfileMeta | null;
				links?: NamelyProfileLinks | null;
				linked?: {
					job_titles?: Array<NamelyJobTitle> | null;
					files?: Array<NamelyFile> | null;
					groups?: Array<NamelyGroup> | null;
					teams?: Array<NamelyTeam> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'profiles.get':
		| {
				profiles?: Array<NamelyProfile> | null;
				meta?: NamelyProfileMeta | null;
				links?: NamelyProfileLinks | null;
				linked?: {
					job_titles?: Array<NamelyJobTitle> | null;
					files?: Array<NamelyFile> | null;
					groups?: Array<NamelyGroup> | null;
					teams?: Array<NamelyTeam> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'profiles.getCurrent':
		| {
				profiles?: Array<NamelyProfile> | null;
				meta?: NamelyProfileMeta | null;
				links?: NamelyProfileLinks | null;
				linked?: {
					job_titles?: Array<NamelyJobTitle> | null;
					files?: Array<NamelyFile> | null;
					groups?: Array<NamelyGroup> | null;
					teams?: Array<NamelyTeam> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'profiles.list':
		| {
				profiles?: Array<NamelyProfile> | null;
				meta?: NamelyProfileMeta | null;
				links?: NamelyProfileLinks | null;
				linked?: {
					job_titles?: Array<NamelyJobTitle> | null;
					files?: Array<NamelyFile> | null;
					groups?: Array<NamelyGroup> | null;
					teams?: Array<NamelyTeam> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'profiles.update':
		| {
				profiles?: Array<NamelyProfile> | null;
				meta?: {
					count?: number | null;
					status?: number | null;
				} | null;
				links?: Record<string, NamelyJsonValue> | null;
				linked?: {
					job_titles?: Array<NamelyJobTitle> | null;
					files?: Array<NamelyFile> | null;
					groups?: Array<NamelyGroup> | null;
					teams?: Array<NamelyTeam> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'resources.get':
		| {
				groups?: Array<NamelyResource> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'resources.listInFolder':
		| {
				resources?: Array<NamelyResource> | null;
				meta?: {
					is_super_admin?: boolean | null;
					accepted_file_extensions?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'resources.listUnfiled':
		| {
				resources?: Array<NamelyResource> | null;
				meta?: {
					is_super_admin?: boolean | null;
					accepted_file_extensions?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.get':
		| {
				teams?: Array<NamelyTeam> | null;
				links?: {
					'teams.categories'?: NamelyLink | null;
				} | null;
				linked?: {
					categories?: Array<NamelyTeamCategory> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.list':
		| {
				teams?: Array<NamelyTeam> | null;
				links?: {
					'teams.categories'?: NamelyLink | null;
				} | null;
				linked?: {
					categories?: Array<NamelyTeamCategory> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
};
