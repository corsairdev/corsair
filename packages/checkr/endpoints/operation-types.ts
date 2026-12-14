// Generated from Checkr's OpenAPI spec (https://docs.checkr.com/_bundle/apis/openapi.json,
// fetched 2026-12-10); checkr-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type CheckrJsonValue =
	| null
	| boolean
	| number
	| string
	| CheckrJsonValue[]
	| { [key: string]: CheckrJsonValue | undefined };

export const CHECKR_OPERATION_IDS = [
	'account.create',
	'account.get',
	'adverseActions.cancel',
	'adverseActions.create',
	'adverseActions.get',
	'adverseActions.listForReport',
	'candidateStories.create',
	'candidateStories.delete',
	'candidateStories.get',
	'candidates.create',
	'candidates.createPostalAddress',
	'candidates.get',
	'candidates.getSsn',
	'candidates.list',
	'candidates.listPostalAddresses',
	'candidates.requestPiiRemoval',
	'candidates.update',
	'continuousChecks.cancel',
	'continuousChecks.create',
	'continuousChecks.get',
	'continuousChecks.list',
	'continuousChecks.update',
	'counties.list',
	'documents.get',
	'documents.listForCandidate',
	'documents.upload',
	'driverLicenses.create',
	'driverLicenses.delete',
	'driverLicenses.get',
	'driverLicenses.list',
	'driverLicenses.update',
	'employers.create',
	'employers.delete',
	'employers.get',
	'employers.list',
	'formsI9.create',
	'formsI9.get',
	'formsI9.getPdf',
	'formsI9.list',
	'geos.create',
	'geos.delete',
	'geos.get',
	'geos.list',
	'geos.update',
	'hierarchy.addNodes',
	'hierarchy.get',
	'hierarchy.getStatus',
	'hierarchy.replace',
	'invitations.cancel',
	'invitations.create',
	'invitations.get',
	'invitations.list',
	'nodes.delete',
	'nodes.get',
	'nodes.list',
	'nodes.update',
	'packages.delete',
	'packages.get',
	'packages.list',
	'professionalLicenses.create',
	'professionalLicenses.delete',
	'professionalLicenses.list',
	'programs.get',
	'programs.list',
	'reports.addTag',
	'reports.applyReviewAction',
	'reports.complete',
	'reports.create',
	'reports.get',
	'reports.getEta',
	'reports.getProgressiveStatus',
	'reports.listAddresses',
	'reports.listAdverseItems',
	'reports.listAssessments',
	'reports.listTags',
	'reports.listVerifications',
	'reports.removeTag',
	'reports.replaceTags',
	'reports.update',
	'schools.create',
	'schools.delete',
	'schools.get',
	'schools.list',
	'screenings.getCountyCriminalSearch',
	'screenings.getDrugAlcoholClearinghouseSearch',
	'screenings.getEducationVerification',
	'screenings.getEmploymentVerification',
	'screenings.getFacisSearch',
	'screenings.getFederalCivilSearch',
	'screenings.getFederalCriminalSearch',
	'screenings.getFederalDistrictCivilSearch',
	'screenings.getFederalDistrictCriminalSearch',
	'screenings.getFmcsaPreEmploymentScreeningProgramSearch',
	'screenings.getGlobalWatchlistSearch',
	'screenings.getIdentityDataEvaluation',
	'screenings.getInternationalAdverseMediaSearch',
	'screenings.getInternationalCriminalSearch',
	'screenings.getInternationalEducationVerification',
	'screenings.getInternationalEmploymentVerification',
	'screenings.getInternationalGlobalWatchlistSearch',
	'screenings.getInternationalIdentityDocumentValidation',
	'screenings.getInternationalMotorVehicleReport',
	'screenings.getMotorVehicleReport',
	'screenings.getNationalCriminalSearch',
	'screenings.getPersonalReferenceVerification',
	'screenings.getProfessionalLicenseVerification',
	'screenings.getProfessionalReferenceVerification',
	'screenings.getSexOffenderSearch',
	'screenings.getSocialMediaScreening',
	'screenings.getSsnTrace',
	'screenings.getStateCriminalSearch',
	'subscriptions.cancel',
	'subscriptions.create',
	'subscriptions.get',
	'subscriptions.list',
	'subscriptions.update',
	'users.list',
	'verifications.get',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'worksites.list',
] as const;

export type CheckrOperationId = (typeof CHECKR_OPERATION_IDS)[number];

export type CheckrAddressInput = {
	/** Street address. */
	street?: string;
	/** House, building or apartment number. */
	unit?: string;
	/** City. */
	city?: string;
	/** State. */
	state?: string;
	/** 5-digit zip code. */
	zipcode?: string;
	/** Country. Format: `ISO 3166-1 alpha-2` */
	country?: string;
};

export type CheckrHierarchyNodeInput = {
	/** The name for the node. This name will be displayed in the Checkr Dashboard. */
	name: string;
	/** Customer-defined unique ID for the node. Must be unique within your account. <b>Note: </b>Custom IDs may contain only letters, numbers, spaces, hyphens, colons, ampersands, and/or underscores. */
	custom_id: string;
	/** Customer-defined label for this level of the hierarchy. (For example "Department" or "Division".) */
	tier?: string;
	/** The `custom_id` for the parent of this node. If not provided, this node will be placed at the top level of the hierarchy. <b>Note: </b>If provided, this node must be a valid and previously loaded `custom_id`, and may contain only letters, numbers, spaces, hyphens, colons, ampersands, and/or… */
	parent_custom_id?: string;
	/** List of slugs for packages that are visible to this node (through either direct assignment to the node, or assignment to one of the node's ancestors). Only provided if "include=packages" is included in the query. */
	packages?: Array<string>;
};

/** Up to 50 customer-defined key-value pairs. Use this parameter to store additional information on your candidate. For example: Use the key to map candidates to `job_req_id`, `application_id`, or `branch_id`. Keys must be 40 characters or less. Values must be 500 characters or less. For example: {… */
export type CheckrMetadataInput = Record<string, CheckrJsonValue>;

/** ID of the resource. */
export type CheckrResourceIdInput = string;

/** URI of the resource. */
export type CheckrResourceURIInput = string;

export type CheckrSelfDisclosureInput = {
	/** Candidate-provided description of their criminal history. */
	description: string;
	/** The level of the offense. */
	offense_level?: string;
	/** The criminal charge */
	offense_category?: string;
	/** The sentence imposed. */
	sentence?: string;
	/** The time served. */
	time_served?: string;
	/** Date of the conviction. */
	date: string;
	/** The location of the incident. */
	location: {
		/** Name of the county in which the conviction occurred. (Use the [/counties](https://docs.checkr.com/apis/openapi/counties) resource to obtain a list of counties in each state.) */
		county: string;
		/** State where the county is located. Format: `ISO 3166-2:US`. */
		state: string;
		/** 2 letter country code. Format: `ISO 3166-1 alpha-2` (`US` by default.) */
		country?: string;
	};
};

export type CheckrWorkLocationInput = {
	/** The country in ISO-3166 alpha-2 format. */
	country?: string;
	/** The two letter state code. Required when `country` is `US` or omitted; other countries don't need it. */
	state?: string;
	/** Name of the city */
	city?: string;
};

export type CheckrAccount = {
	/** The ID of the Account. <b>Note: </b>The returned Account ID is dependent on the API token used to make the call. * If an account-level API token is used, the ID of the account associated with the Live API Token will be returned. * If a partner OAuth token is used, the ID of the account (or… */
	id?: string | null;
	object?: string | null;
	/** Account deauthorization details if account has been deauthorized. */
	account_deauthorization?: {
		/** Reason for account deauthorization. */
		reason?: string | null;
	} | null;
	/** Email used to send pre- and post- Adverse Action notices on behalf of the Account to candidates. This address will also receive undeliverable notices if an Adverse Action notice isn't deliverable to a candidate. */
	adverse_action_email?: string | null;
	/** Determines whether Account is authorized to use the API to order background checks. */
	api_authorized?: boolean | null;
	/** Determines whether Account is credentialed to order background checks. */
	authorized?: boolean | null;
	/** List of screening types available for the Account. */
	available_screenings?: Array<string> | null;
	/** Email that is used for Checkr to contact you about invoices and other billing communication. */
	billing_email?: string | null;
	/** Company details */
	company?: {
		/** Registered company name. */
		name?: string | null;
		/** Doing-Business-As name of Company displayed in Checkr emails and branded web pages. */
		dba_name?: string | null;
		/** Street address where company is headquartered. */
		street?: string | null;
		/** City where company is headquartered. */
		city?: string | null;
		/** State where company is headquartered. Format: `ISO 3166-2:US`. */
		state?: string | null;
		/** Zipcode where company is headquartered. */
		zipcode?: string | null;
		/** Company phone number. */
		phone?: string | null;
		/** Company's official corporate website. */
		website?: string | null;
		/** Industry that company operates in, as NAICS code (see https://www.naics.com) */
		industry?: string | null;
		/** Incorporation state. Format: `ISO 3166-2:US`. */
		incorporation_state?: string | null;
		/** Type of incorporation. */
		incorporation_type?: string | null;
		/** Company Tax ID number. */
		tax_id?: string | null;
	} | null;
	/** Email for the main point of contact on your side to communicate with Checkr about compliance issues or updates. This is also where we'll send you the results of candidate disputes (for example, if we changed the information on a report). */
	compliance_contact_email?: string | null;
	/** Time at which the Account was created. */
	created_at?: string | null;
	/** Fallback compliance city if candidate location is not provided. */
	default_compliance_city?: string | null;
	/** Fallback compliance state if candidate location is not provided. Format: `ISO 3166-2:US`. */
	default_compliance_state?: string | null;
	/** Determines whether a Geo must be provided to order a Report. */
	geos_required?: boolean | null;
	/** Name of Account displayed in the Dashboard. */
	name?: string | null;
	/** Permissible purpose to run background checks. Determines which background checks the Account is credentialed for. */
	purpose?: string | null;
	/** Determines whether Hierarchy/Nodes is enabled on the Account. */
	segmentation_enabled?: boolean | null;
	/** Email address used for candidates to contact you if they need to supply evidence of rehabilitation or other context during the Adverse Action process. */
	support_email?: string | null;
	/** Phone number used for candidates to contact you if they need to supply evidence of rehabilitation or other context during the Adverse Action process. */
	support_phone?: string | null;
	/** The main point of contact on your side to communicate with Checkr about technical issues or updates. */
	technical_contact_email?: string | null;
	uri?: CheckrResourceURI | null;
	/** Unique slug referencing the Account. This appears in some Account-specific URL paths. */
	uri_name?: string | null;
};

export type CheckrAddress = {
	/** Street address. */
	street?: string | null;
	/** House, building or apartment number. */
	unit?: string | null;
	/** City. */
	city?: string | null;
	/** State. */
	state?: string | null;
	/** 5-digit zip code. */
	zipcode?: string | null;
	/** Country. Format: `ISO 3166-1 alpha-2` */
	country?: string | null;
};

export type CheckrAdverseAction = {
	id?: CheckrResourceId | null;
	object?: string | null;
	uri?: CheckrResourceURI | null;
	/** Time at which the Adverse Action was created. */
	created_at?: string | null;
	/** Details about the delivery state of the Adverse Action. */
	delivery?: {
		/** Status of delivery for the Adverse Action. */
		state?: string | null;
		/** Reason for the current state. Typically, this an error message, e.g. the raw response from an email provider. */
		reason?: string | null;
		/** Time at which the delivery state was updated. */
		updated_at?: string | null;
	} | null;
	/** Status of the Adverse Action. */
	status?: string | null;
	/** ID of the Report causing this adverse action. */
	report_id?: string | null;
	/** Timestamp at which the post Adverse Action notification will be sent. This time is dependent on the time at which the Pre-Adverse Action was created, and related settings within your Checkr system. */
	post_notice_scheduled_at?: string | null;
	/** Timestamp after which the post notice can be sent. (Often 7 days after `created_at`.) */
	post_notice_ready_at?: string | null;
	/** Time at which the Adverse Action was canceled. */
	canceled_at?: string | null;
	/** Array of Adverse Items on which the Action is based. */
	adverse_items?: Array<CheckrAdverseItem> | null;
	individualized_assessment_engaged?: boolean | null;
	/** A customizable. semi-unique scoping identifier. Adverse Actions with a context have some special behaviors that do not affect the report adjudication and are not affected by most report adjudication actions. Multiple Adverse Actions can exist for a report as long as the context is unique for the… */
	context?: string | null;
	/** A list of important lifecycle events. */
	events?: Array<{
		/** Unique identifier for the event. */
		id?: string | null;
		/** The type of event. */
		type?: string | null;
		/** Timestamp when the event occurred. */
		time?: string | null;
		/** The trigger that caused this event, if applicable. */
		trigger?: string | null;
		/** The user who triggered the event, if applicable. */
		user?: string | null;
	}> | null;
};

export type CheckrAdverseItem = {
	id?: CheckrResourceId | null;
	/** Defines the object type. */
	object?: string | null;
	/** Human-readable description of the Adverse Item. */
	text?: string | null;
	assessment?: CheckrAdverseItemAssessment | null;
};

/** Information about the Assessment of the Adverse Item. Included only if Assess is enabled for the account. */
export type CheckrAdverseItemAssessment = {
	value?: CheckrAssessmentValue | null;
	rule?: CheckrRule | null;
};

/** TODO */
export type CheckrAssessedObject = {
	object_id?: CheckrResourceId | null;
	object_type?: string | null;
};

/** Information about an Assessment of the Report. */
export type CheckrAssessment = {
	value?: CheckrAssessmentValue | null;
	/** Time at which the Assessment was created. <b>Note: </b>This timestame is accurate to the millisecond. */
	created_at?: string | null;
	ruleset?: CheckrRuleset | null;
	results?: Array<CheckrAssessmentResult> | null;
};

/** The assessment for this screening. This field will be non-null only for Assess-enabled accounts. For accounts with Assess enabled, it will be null for reports completed before Assess was enabled, and null for a short time after report completion while the account's Assess rules are applied. */
export type CheckrAssessmentAttribute = string | null;

/** The result of assessing one or more items on the report. */
export type CheckrAssessmentResult = {
	value?: CheckrAssessmentValue | null;
	assessed_objects?: Array<CheckrAssessedObject> | null;
	rule?: CheckrRule | null;
};

export type CheckrAssessmentValue = string;

export type CheckrCandidate = {
	id?: CheckrResourceId | null;
	object?: string | null;
	uri?: CheckrResourceURI | null;
	/** Candidate’s first name. */
	first_name?: string | null;
	/** Candidate’s middle name. This field is required if `no_middle_name` is `false`. */
	middle_name?: string | null;
	/** Required if no `middle_name` is provided. `true` if the candidate has no middle name. */
	no_middle_name?: boolean | null;
	/** Candidate’s last name. */
	last_name?: string | null;
	/** Candidate’s mother’s maiden name. */
	mother_maiden_name?: string | null;
	/** Candidate’s email address. */
	email?: string | null;
	/** Candidate’s phone number. */
	phone?: string | null;
	/** Candidate’s 5-digit zip code. */
	zipcode?: string | null;
	/** Candidate’s date of birth. */
	dob?: string | null;
	/** Candidate’s Social Security Number. This value will be redacted in all return calls, except for the last four digits. */
	ssn?: string | null;
	/** Candidate’s driver license number. */
	driver_license_number?: string | null;
	/** Candidate’s driver license state of issue. Format: `ISO 3166-2:US`. */
	driver_license_state?: string | null;
	/** Candidate’s previous driver license number. */
	previous_driver_license_number?: string | null;
	/** State that issued the candidate’s previous driver license. Format: `ISO 3166-2:US`. */
	previous_driver_license_state?: string | null;
	/** If `true`, the candidate has asked to receive a copy of their report. */
	copy_requested?: boolean | null;
	/** Client-assigned unique ID for the Candidate. Can be used to map Checkr Candidate IDs to your internal tracking system, and to search for Candidates through both the Dashboard and the API. */
	custom_id?: string | null;
	/** Array of Report IDs. */
	report_ids?: Array<string> | null;
	/** Array of Geo IDs. */
	geo_ids?: Array<string> | null;
	/** The adjudication for the Candidate’s most recently created Report. */
	adjudication?: string | null;
	/** Candidate's postal address. */
	postal_address?: Record<string, CheckrJsonValue> | null;
	metadata?: CheckrMetadata | null;
};

export type CheckrCandidatePostalAddress = {
	id?: CheckrResourceId | null;
	object?: string | null;
	candidate_id?: CheckrResourceId | null;
	uri?: CheckrResourceURI | null;
	/** Name of the Candidate. */
	name?: string | null;
	/** Street address of the Candidate. */
	street?: string | null;
	/** Additional street address of the Candidate. */
	street2?: string | null;
	/** City of the Candidate. */
	city?: string | null;
	/** State of the Candidate. */
	state?: string | null;
	/** 5-digit zip code of the Candidate. */
	zipcode?: string | null;
};

export type CheckrCandidateStory = {
	id?: CheckrResourceId | null;
	object?: string | null;
	uri?: CheckrResourceURI | null;
	/** ID of the Report to which the Candidate Story is linked. */
	report_id?: string | null;
	/** Simplified representation of linked record. If `null`, Candidate Story is considered general information about the Candidate. */
	record?: {
		/** Record ID */
		id?: string | null;
		/** Case number, if existing */
		case_number?: string | null;
		/** Charge description, if existing */
		charge?: string | null;
		/** Offense date, if existing */
		offense_date?: string | null;
		/** Location of the Record, can be a State, or a City and a State, if existing */
		location?: string | null;
	} | null;
	/** Additional information provided by Candidate. */
	content?: string | null;
	/** Time at which the Candidate Story was created. */
	created_at?: string | null;
	/** Attached documents provided by Candidate. */
	documents?: Array<CheckrCandidateStoryDocument> | null;
};

export type CheckrCandidateStoryDocument = {
	id?: CheckrResourceId | null;
	object?: string | null;
	/** The type of Document. */
	type?: string | null;
	/** Time at which the Document was created. */
	created_at?: string | null;
	/** JSON encoded URL of the document. This URL is valid for 15 minutes. */
	download_uri?: string | null;
	/** File’s size in bytes. */
	filesize?: number | null;
	/** File’s name. */
	filename?: string | null;
	/** File’s content type. */
	content_type?: string | null;
};

export type CheckrCharge = {
	id?: CheckrResourceId | null;
	charge?: string | null;
	/** The Checkr Assess category assigned to this criminal charge. This field will be included only if Checkr Assess is enabled for your account. */
	category?: string | null;
	charge_type?: string | null;
	charge_id?: string | null;
	classification?: string | null;
	deposition?: string | null;
	defendant?: string | null;
	plaintiff?: string | null;
	sentence?: string | null;
	disposition?: string | null;
	probation_status?: string | null;
	offense_date?: string | null;
	deposition_date?: string | null;
	arrest_date?: string | null;
	charge_date?: string | null;
	sentence_date?: string | null;
	disposition_date?: string | null;
	conviction_date?: string | null;
	release_date?: string | null;
	next_court_date?: string | null;
	court?: string | null;
	plea?: string | null;
	assessment?: string | null;
	/** Sentenced to prison time. */
	prison_time?: string | null;
	/** Sentenced to jail time. */
	jail_time?: string | null;
	/** Sentenced to probation time. */
	probation_time?: string | null;
	/** Sentenced to restitution. */
	restitution?: string | null;
};

export type CheckrContinuousCheck = {
	id?: CheckrResourceId | null;
	object?: string | null;
	/** Type of Continuous Check. */
	type?: string | null;
	/** Time at which the Continuous Check was created. */
	created_at?: string | null;
	/** ID of the Candidate enrolled in Continuous Check. */
	candidate_id?: string | null;
	/** Custom ID of the Node associated with the Continuous Check. */
	node?: string | null;
	/** Array of work locations associated with the Continuous Check. */
	work_locations?: Array<CheckrWorkLocation> | null;
};

export type CheckrCounty = {
	/** The county's common name. */
	name?: string | null;
	/** The 2+3 digit FIPS code for the county (2-digit state + 3-digit county FIPS code). */
	fips_code?: string | null;
};

export type CheckrCountyCriminalSearch = CheckrScreeningsGenericPayload & {
	object?: string | null;
	uri?: CheckrJsonValue | null;
	status?: (CheckrScreeningStatus & CheckrJsonValue) | null;
	result?: (CheckrScreeningResult & CheckrJsonValue) | null;
	turnaround_time?: CheckrJsonValue | null;
	/** Estimated time of completion for the Search. This estimate will be based on the maximum turnaround time across all counties searched. */
	estimated_completion_time?: string | null;
	/** Estimated date of completion for the Search. */
	estimated_completion_date?: string | null;
	/** County in which the record was recorded. */
	county?: string | null;
	/** State in which the record was recorded. */
	state?: string | null;
	/** Array of CriminalRecord objects. */
	records?: Array<
		CheckrRecord & {
			charges?: Array<
				CheckrCharge & {
					charge?: CheckrJsonValue | null;
					/** Defendant's name on the record. */
					defendant?: CheckrJsonValue | null;
					/** Recorded arrest date. */
					arrest_date?: CheckrJsonValue | null;
					/** Recorded sentence date. */
					sentence_date?: CheckrJsonValue | null;
				}
			> | null;
		}
	> | null;
	/** Array of CriminalRecord objects filtered out by your account’s Positive Adjudication Matrix or by your account’s Assess configuration. */
	filtered_by_positive_adjudication_records?: Array<
		CheckrRecord & {
			/** Array of CriminalCharge objects filtered out by your account’s Positive Adjudication Matrix. */
			filtered_by_positive_adjudication_charges?: Array<CheckrCharge> | null;
		}
	> | null;
	/** Array of `screening_pointers` associated with the screening. */
	screening_pointers?: Array<CheckrScreeningPointer & string> | null;
};

export type CheckrDocument = {
	id?: CheckrResourceId | null;
	object?: string | null;
	/** The type of Document. */
	type?: string | null;
	/** Time at which the Document was created. */
	created_at?: string | null;
	/** JSON encoded URL of the document. This URL is valid for 15 minutes. */
	download_uri?: string | null;
	/** File’s size in bytes. */
	filesize?: number | null;
	/** File’s name. */
	filename?: string | null;
	/** File’s content type. */
	content_type?: string | null;
	/** Locale of the Document. */
	locale?: string | null;
};

export type CheckrDriverLicense = {
	id?: CheckrResourceId | null;
	object?: string | null;
	uri?: CheckrResourceURI | null;
	/** ID of the candidate. */
	candidate_id?: string | null;
	/** The driver license number. */
	number?: string | null;
	/** The state that issued the driver license. */
	state?: string | null;
	/** An array of issued date objects */
	issued_dates?: Array<{
		/** The issued date. */
		value?: string | null;
		/** Indicates where this issued date information came from. Issued dates added through the API will have a source of "client". */
		source?: string | null;
	}> | null;
	/** Defines whether the driver license is the candidate's current license. */
	current?: boolean | null;
	/** Where/how Checkr learned about the license. */
	source?: string | null;
};

export type CheckrDrugAlcoholClearinghouse = {
	id?: CheckrResourceId | null;
	/** The ID of the Report. */
	report_id?: string | null;
	/** The result of the Drug & Alcohol Clearinghouse query. */
	query_result?: string | null;
	/** The type of Drug & Alcohol Clearinghouse query conducted. Screenings created before this field was introduced return `pre_hire`. */
	query_type?: string | null;
	/** The status of the screening. */
	status?: string | null;
	/** The reason the screening was canceled. */
	cancellation_reason?: string | null;
	/** Description of the `cancellation_reason` for the screening. */
	cancellation_reason_description?: string | null;
};

export type CheckrEducationVerification = CheckrScreeningsGenericPayload & {
	object?: string | null;
	uri?: CheckrJsonValue | null;
	status?: (CheckrScreeningStatus & CheckrJsonValue) | null;
	result?: (CheckrScreeningResult & CheckrJsonValue) | null;
	turnaround_time?: CheckrJsonValue | null;
	includes_canceled?: (CheckrIncludesCanceledBoolean & CheckrJsonValue) | null;
	/** Array of CandidateEducationHistory records. */
	records?: Array<{
		id?: string | null;
		result?: {
			verified?: boolean | null;
			/** Array of degrees verified by vendors */
			degrees?: Array<{
				title?: string | null;
				majors?: string | null;
				major_concentrations?: string | null;
				minors?: string | null;
				year_awarded?: string | null;
			}> | null;
		} | null;
		school?: CheckrSchool | null;
		events?: Array<{
			text?: string | null;
			created_at?: string | null;
			type?: string | null;
		}> | null;
		status?: string | null;
		/** The reason the screening was canceled. */
		cancellation_reason?: string | null;
		/** Description of the `cancellation_reason` for the screening. */
		cancellation_reason_description?: string | null;
	}> | null;
};

export type CheckrEmployer = {
	id?: CheckrResourceId | null;
	object?: string | null;
	uri?: CheckrResourceURI | null;
	/** ID of the Candidate being screened. */
	candidate_id?: string | null;
	/** Candidate’s employer’s name. */
	name?: string | null;
	/** Candidate’s position or title. */
	position?: string | null;
	/** Candidate’s gross salary in dollars annually. */
	salary?: number | null;
	/** Candidate’s contract type. */
	contract_type?: string | null;
	/** If `true`, the employer will not be contacted about the Candidate. */
	do_not_contact?: boolean | null;
	/** Candidate’s start date with the employer. */
	start_date?: string | null;
	/** Candidate’s end date with the employer. */
	end_date?: string | null;
	/** Employer’s website. */
	employer_url?: string | null;
	address?: CheckrAddress | null;
	manager?: {
		/** Candidate's manager's name. */
		name?: string | null;
		/** Candidate's manager's title. */
		title?: string | null;
		/** Candidate's manager's email address. */
		email?: string | null;
		/** Candidate's manager's phone number. */
		phone?: string | null;
	} | null;
};

export type CheckrEmploymentVerification = CheckrScreeningsGenericPayload & {
	object?: string | null;
	uri?: CheckrJsonValue | null;
	status?: (CheckrScreeningStatus & CheckrJsonValue) | null;
	result?: (CheckrScreeningResult & CheckrJsonValue) | null;
	turnaround_time?: CheckrJsonValue | null;
	includes_canceled?: (CheckrIncludesCanceledBoolean & CheckrJsonValue) | null;
	/** Array of CandidateEmploymentHistory objects. */
	records?: Array<{
		id?: string | null;
		result?: {
			start_date?:
				| (CheckrResultPayload & {
						comments?: CheckrJsonValue | null;
				  })
				| null;
			end_date?:
				| (CheckrResultPayload & {
						comments?: CheckrJsonValue | null;
				  })
				| null;
			position?:
				| (CheckrResultPayload & {
						verified?: CheckrJsonValue | null;
						comments?: CheckrJsonValue | null;
						ignored?: CheckrJsonValue | null;
				  })
				| null;
			contract_type?:
				| (CheckrResultPayload & {
						comments?: CheckrJsonValue | null;
						ignored?: CheckrJsonValue | null;
				  })
				| null;
			salary?:
				| (CheckrResultPayload & {
						verified?: CheckrJsonValue | null;
						comments?: CheckrJsonValue | null;
				  })
				| null;
			/** List of questions for the candidate's employer. */
			questions?: Array<{
				/** The position of the question within the list. */
				sort_number?: number | null;
				/** The question that was asked. */
				text?: string | null;
				/** The answer received in response to the question. */
				response?: string | null;
			}> | null;
		} | null;
		employer?: CheckrEmployer | null;
		events?: Array<{
			text?: string | null;
			created_at?: string | null;
			type?: string | null;
		}> | null;
		status?: string | null;
		/** The reason the screening was canceled. */
		cancellation_reason?: string | null;
		/** Description of the `cancellation_reason` for the screening. */
		cancellation_reason_description?: string | null;
	}> | null;
};

export type CheckrFacisRecord = {
	id?: CheckrResourceId | null;
	dob?: string | null;
	authority?: string | null;
	database_registry?: string | null;
	/** Array of FacisSanction objects */
	sactions?: Array<CheckrFacisSanction> | null;
	full_name?: string | null;
};

export type CheckrFacisSanction = {
	/** Text describing sanction */
	saction?: string | null;
	entry_date?: string | null;
	acquisition_date?: string | null;
	publication_date?: string | null;
	case_number?: string | null;
};

export type CheckrFacisSearch = {
	status?: (CheckrScreeningStatus & CheckrJsonValue) | null;
	result?: (CheckrScreeningResult & CheckrJsonValue) | null;
	/** See [cancellation reasons](https://docs.checkr.com/apis/reference#cancellation-reasons) section for possible values. */
	cancellation_reason?: string | null;
	/** See [cancellation reasons](https://docs.checkr.com/apis/reference#cancellation-reasons) section for possible values. */
	cancellation_reason_description?: string | null;
	id?: CheckrResourceId | null;
	/** Time at which the screening was created. */
	created_at?: string | null;
	/** Time at which the screening was completed. */
	completed_at?: string | null;
	/** Number of seconds the screening took to complete, calculated from `created_at` to `completed_at`. */
	turnaround_time?: number | null;
	object?: string | null;
	/** Level number representing the breadth of data sources searched */
	subtype?: string | null;
	/** Array of FacisRecord objects. */
	records?: Array<CheckrFacisRecord> | null;
};

export type CheckrFederalCivilSearch = CheckrScreeningsWithNullResult & {
	object?: string | null;
	uri?: CheckrJsonValue | null;
	status?: (CheckrScreeningStatus & CheckrJsonValue) | null;
	result?: (CheckrScreeningResult & CheckrJsonValue) | null;
	turnaround_time?: CheckrJsonValue | null;
	/** Array of CriminalRecord objects. */
	records?: Array<
		CheckrRecord & {
			arresting_agency?: CheckrJsonValue | null;
			charges?: Array<CheckrCharge> | null;
		}
	> | null;
	/** Array of CriminalRecord objects filtered out by your account’s Assess configuration. */
	records_hidden_by_assess?: Array<
		CheckrRecord & {
			/** Array of CriminalCharge objects filtered out by your account’s Assess configuration. */
			charges_hidden_by_assess?: Array<CheckrCharge> | null;
		}
	> | null;
	/** Array of CriminalRecord objects filtered out by your account’s Positive Adjudication Matrix. */
	filtered_by_positive_adjudication_records?: Array<
		CheckrRecord & {
			/** Array of CriminalCharge objects filtered out by your account’s Positive Adjudication Matrix. */
			filtered_by_positive_adjudication_charges?: Array<CheckrCharge> | null;
		}
	> | null;
};

export type CheckrFederalCriminalSearch = CheckrScreeningsWithNullResult & {
	object?: string | null;
	uri?: CheckrJsonValue | null;
	status?: (CheckrScreeningStatus & CheckrJsonValue) | null;
	result?: (CheckrScreeningResult & CheckrJsonValue) | null;
	assessment?: CheckrAssessmentAttribute | null;
	turnaround_time?: CheckrJsonValue | null;
	/** Array of CriminalRecord objects. */
	records?: Array<
		CheckrRecord & {
			arresting_agency?: CheckrJsonValue | null;
			charges?: Array<CheckrCharge> | null;
		}
	> | null;
	/** Array of CriminalRecord objects filtered out by your account’s Positive Adjudication Matrix or by your account’s Assess configuration. */
	filtered_by_positive_adjudication_records?: Array<
		CheckrRecord & {
			/** Array of CriminalCharge objects filtered out by your account’s Positive Adjudication Matrix. */
			filtered_by_positive_adjudication_charges?: Array<CheckrCharge> | null;
		}
	> | null;
};

export type CheckrFederalDistrictCivilSearch =
	CheckrScreeningsGenericPayload & {
		object?: string | null;
		uri?: CheckrJsonValue | null;
		status?: (CheckrScreeningStatus & CheckrJsonValue) | null;
		result?: (CheckrScreeningResult & CheckrJsonValue) | null;
		turnaround_time?: CheckrJsonValue | null;
		/** Array of CriminalRecord objects. */
		records?: Array<
			CheckrRecord & {
				arresting_agency?: CheckrJsonValue | null;
				charges?: Array<CheckrCharge> | null;
			}
		> | null;
		/** Array of CriminalRecord objects filtered out by your account’s Assess configuration. */
		records_hidden_by_assess?: Array<
			CheckrRecord & {
				/** Array of CriminalCharge objects filtered out by your account’s Assess configuration. */
				charges_hidden_by_assess?: Array<CheckrCharge> | null;
			}
		> | null;
		/** Array of CriminalRecord objects filtered out by your account’s Positive Adjudication Matrix. */
		filtered_by_positive_adjudication_records?: Array<
			CheckrRecord & {
				/** Array of CriminalCharge objects filtered out by your account’s Positive Adjudication Matrix. */
				filtered_by_positive_adjudication_charges?: Array<CheckrCharge> | null;
			}
		> | null;
	};

export type CheckrFederalDistrictCriminalSearch =
	CheckrScreeningsGenericPayload & {
		object?: string | null;
		uri?: CheckrJsonValue | null;
		status?: (CheckrScreeningStatus & CheckrJsonValue) | null;
		result?: (CheckrScreeningResult & CheckrJsonValue) | null;
		turnaround_time?: CheckrJsonValue | null;
		/** Array of CriminalRecord objects. */
		records?: Array<
			CheckrRecord & {
				arresting_agency?: CheckrJsonValue | null;
				charges?: Array<CheckrCharge> | null;
			}
		> | null;
		/** Array of CriminalRecord objects filtered out by your account’s Assess configuration. */
		records_hidden_by_assess?: Array<
			CheckrRecord & {
				/** Array of CriminalCharge objects filtered out by your account’s Assess configuration. */
				charges_hidden_by_assess?: Array<CheckrCharge> | null;
			}
		> | null;
		/** Array of CriminalRecord objects filtered out by your account’s Positive Adjudication Matrix. */
		filtered_by_positive_adjudication_records?: Array<
			CheckrRecord & {
				/** Array of CriminalCharge objects filtered out by your account’s Positive Adjudication Matrix. */
				filtered_by_positive_adjudication_charges?: Array<CheckrCharge> | null;
			}
		> | null;
	};

export type CheckrFmcsaPreEmploymentScreeningProgram = {
	id?: CheckrResourceId | null;
	/** The ID of the Report. */
	report_id?: string | null;
	/** The result of the FMCSA Pre-Employment Screening Program query. */
	record_result?: string | null;
	/** A presigned URL to download the PSP report PDF. Expires after one hour. */
	pdf_url?: string | null;
	/** The status of the screening. */
	status?: string | null;
	/** The reason the screening was canceled. */
	cancellation_reason?: string | null;
	/** Description of the `cancellation_reason` for the screening. */
	cancellation_reason_description?: string | null;
};

export type CheckrFormI9V2 = {
	/** ID of the resource */
	id?: string | null;
	/** ID of the Checkr candidate the Form I-9 belongs to. */
	candidate_id?: string | null;
	/** Full name of the candidate. */
	full_name?: string | null;
	/** Candidate email address. */
	email?: string | null;
	/** Current status of the Form I-9 / E-Verify process. */
	status?: string | null;
	/** Candidate start date (ISO 8601). */
	start_date?: string | null;
	/** Worksite resource Id. */
	worksite_id?: string | null;
	/** Name of the Worksite associated with the Form I-9. */
	worksite_name?: string | null;
	/** Type of workflow. */
	workflow_type?: string | null;
	/** Link the candidate uses to complete Section 1. Share this link with the candidate if they did not receive the invitation email. */
	apply_url?: string | null;
	/** Form I-9 date of creation. */
	created_at?: string | null;
};

export type CheckrGeo = {
	id?: CheckrResourceId | null;
	object?: string | null;
	uri?: CheckrResourceURI | null;
	/** Time at which the Geo was created. */
	created_at?: string | null;
	/** Human-readable name of the Geo. */
	name?: string | null;
	/** City for the Geo. */
	city?: string | null;
	/** State for the Geo. */
	state?: string | null;
	/** Time at which the Geo was deleted. */
	deleted_at?: string | null;
};

export type CheckrGlobalWatchlistSearch = CheckrScreeningsGenericPayload & {
	object?: string | null;
	uri?: CheckrJsonValue | null;
	status?: (CheckrScreeningStatus & CheckrJsonValue) | null;
	result?: (CheckrScreeningResult & CheckrJsonValue) | null;
	turnaround_time?: CheckrJsonValue | null;
	/** Array of CriminalRecord objects. */
	records?: Array<
		CheckrRecord & {
			charges?: Array<
				CheckrCharge & {
					/** Recorded charge. */
					charge?: CheckrJsonValue | null;
				}
			> | null;
		}
	> | null;
};

export type CheckrHierarchyNode = {
	/** The name for the node. This name will be displayed in the Checkr Dashboard. */
	name?: string | null;
	/** Customer-defined unique ID for the node. Must be unique within your account. <b>Note: </b>Custom IDs may contain only letters, numbers, spaces, hyphens, colons, ampersands, and/or underscores. */
	custom_id?: string | null;
	/** Customer-defined label for this level of the hierarchy. (For example "Department" or "Division".) */
	tier?: string | null;
	/** The `custom_id` for the parent of this node. If not provided, this node will be placed at the top level of the hierarchy. <b>Note: </b>If provided, this node must be a valid and previously loaded `custom_id`, and may contain only letters, numbers, spaces, hyphens, colons, ampersands, and/or… */
	parent_custom_id?: string | null;
	/** List of slugs for packages that are visible to this node (through either direct assignment to the node, or assignment to one of the node's ancestors). Only provided if "include=packages" is included in the query. */
	packages?: Array<string> | null;
};

export type CheckrHierarchyTree = {
	/** The name for the node. This name will be displayed in the Checkr Dashboard. */
	name?: string | null;
	/** Customer-defined unique ID for the node. Must be unique within your account. */
	custom_id?: string | null;
	/** Customer-defined label for this level of the hierarchy. (For example "Department" or "Division") */
	tier?: string | null;
	/** List of child hierarchy trees with name, custom_id, tier and their children */
	children?: Array<CheckrHierarchyTree> | null;
};

export type CheckrI9Worksite = {
	/** Worksite resource Id. Use this value as `worksite_id` when creating a Form I-9. */
	id?: string | null;
	/** Name of the Worksite. */
	name?: string | null;
	/** Street address of the Worksite. */
	street_line1?: string | null;
	/** Additional address information (suite, floor, etc.). */
	street_line2?: string | null;
	/** City of the Worksite. */
	city?: string | null;
	/** Two-letter state code of the Worksite. */
	state?: string | null;
	/** ZIP code of the Worksite. */
	zip_code?: string | null;
	/** Whether E-Verify is enabled for Forms I-9 created for this Worksite. */
	everify_enabled?: boolean | null;
};

export type CheckrIdentityDataEvaluation = CheckrScreeningsGenericPayload & {
	object?: string | null;
	/** URI of the identity data evaluation. */
	uri?: string | null;
	/** SSN risk data associated with the evaluation. */
	ssn_risk?: {
		/** ID of the SSN risk record. */
		id?: string | null;
		/** Indicates the level of identity data risk associated with the SSN. */
		risk_flag?: string | null;
		/** Number of distinct dates of birth associated with this SSN. */
		distinct_dobs?: number | null;
		/** Number of distinct employers associated with this SSN. */
		distinct_employers?: number | null;
		/** Number of distinct full names associated with this SSN. */
		distinct_full_names?: number | null;
		/** Total number of completed usages associated with this SSN. */
		total_usages_completed?: number | null;
		/** Identity data observed on background checks within your account that share this SSN. Use these records to identify conflicting identity data or potential fraud by reviewing the names, dates of birth, and emails associated with reports in your account. */
		internal_account_usages?: Array<{
			/** Full name used on a background check in your account. */
			name?: string | null;
			/** Date of birth used on a background check in your account. */
			dob?: string | null;
			/** Email address used on a background check in your account. */
			email?: string | null;
			/** ID of the candidate resource in your account associated with this usage. */
			candidate_resource_id?: string | null;
		}> | null;
		/** Identity data observed on background checks from other Checkr accounts that share this SSN. Use these records to identify conflicting identity data or potential fraud. Personally identifiable information from other accounts is limited to name and date of birth. */
		external_account_usages?: Array<{
			/** Full name used on a background check from another Checkr account. */
			name?: string | null;
			/** Date of birth used on a background check from another Checkr account. */
			dob?: string | null;
		}> | null;
	} | null;
};

export type CheckrIdentityVerification = CheckrScreeningsGenericPayload & {
	object?: string | null;
	/** URI of the Identity Verification. */
	uri?: string | null;
	/** Evaluations performed during the Identity Verification. A completed Identity Verification may include one or more evaluations. */
	evaluations?: Array<{
		/** ID of the evaluation. */
		id?: string | null;
		/** Type of evaluation performed. `biometric`: Document and selfie verification.<br> */
		type?: string | null;
		/** Variant of the evaluation performed. */
		variant?: string | null;
		/** Outcome of the evaluation. `verified`: The evaluation passed.<br> `unverified`: The evaluation did not pass.<br> */
		outcome?: string | null;
		/** An array of risk signals surfaced during the evaluation. */
		risk_signals?: Array<{
			/** Human-readable description of the risk signal. */
			description?: string | null;
		}> | null;
		/** An array of documents captured for the evaluation. */
		documents?: Array<CheckrDocument> | null;
	}> | null;
};

/** If account has opted in to report lifecycle phase two, indicates the presence of canceled histories. Otherwise, `null`. */
export type CheckrIncludesCanceledBoolean = boolean | null;

export type CheckrInternationalAddress = {
	/** Street address */
	street?: string | null;
	/** House, building or apartment number. */
	unit?: string | null;
	/** City */
	city?: string | null;
	/** State or Province abbreviation */
	state?: string | null;
	/** Postal code */
	zipcode?: string | null;
	/** Country Format: `ISO 3166-1 alpha-2` */
	country?: string | null;
};

export type CheckrInternationalAdverseMediaSearch =
	CheckrScreeningsGenericPayloadInternational & {
		id?: CheckrJsonValue | null;
		object?: string | null;
		uri?: CheckrJsonValue | null;
		/** ISO country code of the jurisdiction where the search was run */
		country?: string | null;
		/** URL to PDF document containing screening result details */
		pdf_url?: string | null;
	};

export type CheckrInternationalCriminalSearch =
	CheckrScreeningsGenericPayloadInternational & {
		id?: CheckrJsonValue | null;
		object?: string | null;
		uri?: CheckrJsonValue | null;
		/** Array of CriminalRecord objects. */
		records?: Array<
			CheckrRecord & {
				arresting_agency?: CheckrJsonValue | null;
				charges?: Array<CheckrCharge> | null;
				address?: CheckrInternationalAddress | null;
			}
		> | null;
		/** ISO country code of the jurisdiction where the search was run */
		country?: string | null;
		/** URL to PDF document containing screening result details */
		pdf_url?: string | null;
	};

export type CheckrInternationalEducationVerification =
	CheckrScreeningsGenericPayloadInternational & {
		id?: CheckrJsonValue | null;
		object?: string | null;
		uri?: CheckrJsonValue | null;
		turnaround_time?: CheckrJsonValue | null;
		/** Array of CandidateEducationHistory records. */
		records?: Array<{
			id?: string | null;
			result?: {
				verified?: boolean | null;
			} | null;
			school?:
				| (CheckrSchool & {
						address?: CheckrInternationalAddress | null;
				  })
				| null;
			events?: Array<{
				text?: string | null;
				created_at?: string | null;
				type?: string | null;
			}> | null;
			status?: string | null;
			/** ISO country code of the jurisdiction where the search was run */
			country?: string | null;
			/** URL to PDF document containing screening result details */
			pdf_url?: string | null;
		}> | null;
	};

export type CheckrInternationalEmploymentVerification =
	CheckrScreeningsGenericPayloadInternational & {
		id?: CheckrJsonValue | null;
		object?: string | null;
		uri?: CheckrJsonValue | null;
		turnaround_time?: CheckrJsonValue | null;
		/** Array of CandidateEmploymentHistory objects. */
		records?: Array<{
			id?: string | null;
			result?: {
				start_date?:
					| (CheckrResultPayload & {
							comments?: CheckrJsonValue | null;
					  })
					| null;
				end_date?:
					| (CheckrResultPayload & {
							comments?: CheckrJsonValue | null;
					  })
					| null;
				position?:
					| (CheckrResultPayload & {
							verified?: CheckrJsonValue | null;
							comments?: CheckrJsonValue | null;
							ignored?: CheckrJsonValue | null;
					  })
					| null;
				contract_type?:
					| (CheckrResultPayload & {
							comments?: CheckrJsonValue | null;
							ignored?: CheckrJsonValue | null;
					  })
					| null;
				salary?:
					| (CheckrResultPayload & {
							verified?: CheckrJsonValue | null;
							comments?: CheckrJsonValue | null;
					  })
					| null;
				/** List of questions for the candidate's employer. */
				questions?: Array<{
					/** The position of the question within the list. */
					sort_number?: number | null;
					/** The question that was asked. */
					text?: string | null;
					/** The answer received in response to the question. */
					response?: string | null;
				}> | null;
			} | null;
			employer?:
				| (CheckrEmployer & {
						address?: CheckrInternationalAddress | null;
				  })
				| null;
			events?: Array<{
				text?: string | null;
				created_at?: string | null;
				type?: string | null;
			}> | null;
			status?: string | null;
			/** ISO country code of the jurisdiction where the search was run */
			country?: string | null;
			/** URL to PDF document containing screening result details */
			pdf_url?: string | null;
		}> | null;
	};

export type CheckrInternationalGlobalWatchlistSearch =
	CheckrScreeningsGenericPayloadInternational & {
		id?: CheckrJsonValue | null;
		object?: string | null;
		uri?: CheckrJsonValue | null;
		/** ISO country code of the jurisdiction where the search was run */
		country?: string | null;
		/** URL to PDF document containing screening result details */
		pdf_url?: string | null;
	};

export type CheckrInternationalIdentityDocumentValidation =
	CheckrScreeningsGenericPayloadInternational & {
		id?: CheckrJsonValue | null;
		object?: string | null;
		uri?: CheckrJsonValue | null;
		/** URL to PDF document containing screening result details */
		pdf_url?: string | null;
	};

export type CheckrInternationalMotorVehicleReport =
	CheckrScreeningsGenericPayloadInternational & {
		id?: CheckrJsonValue | null;
		object?: string | null;
		uri?: CheckrJsonValue | null;
		/** ISO 3166-2 country code of the jurisdiction where the search was run */
		country?: string | null;
		/** URL to PDF document containing screening result details */
		pdf_url?: string | null;
		/** Array of LicenseReport objects */
		license_reports?: Array<CheckrLicenseReport> | null;
	};

export type CheckrInvitation = {
	id?: CheckrResourceId | null;
	object?: string | null;
	uri?: CheckrResourceURI | null;
	/** URL for the Invitation. */
	invitation_url?: string | null;
	/** Status of the Invitation. */
	status?: string | null;
	/** Time at which the Invitation was created. */
	created_at?: string | null;
	/** Time at which the Invitation will expire. */
	expires_at?: string | null;
	/** Time at which the Invitation was completed by the candidate. */
	completed_at?: string | null;
	/** Time at which the Invitation was deleted. */
	deleted_at?: string | null;
	/** Package associated with the Invitation. */
	package?: string | null;
	/** ID of the Candidate to whom the Invitation was sent. */
	candidate_id?: string | null;
	/** ID of the Report created by the completion of this Invitation. Will be null if the Invitation has not yet been completed. */
	report_id?: string | null;
	/** Returns `true` if the invitation is archived. */
	archived?: boolean | null;
	/** Information relating to an archived report or invitation */
	archived_info?: {
		/** Time the report or invitation was archived */
		time?: string | null;
		/** User information about the archiver */
		user?: {
			/** User's email address */
			email?: string | null;
			/** User's ID */
			id?: string | null;
		} | null;
	} | null;
};

export type CheckrLicenseInfo = {
	/** Candidate’s driver license number; Format varies by subdivision (i.e. province) */
	license_number?: string | null;
	/** Candidate’s driver license country of issue. **Format:** ISO 3166-2 2 letter alpha2 country code. **Example:** `CA` */
	country?: string | null;
	/** Candidate's driver license subdivision of issue country. **Format:** ISO 3166-2 subdivision code. **Example:** `CA-AB` */
	subdivision?: string | null;
	/** Candidate’s driver license class */
	license_class?: string | null;
	/** Candidate’s driver license expiration date. **Date format:** "YYYY-MM-DD” */
	expiration_date?: string | null;
	/** Boolean that represents if it is the candidate’s current driver license */
	is_current?: boolean | null;
};

export type CheckrLicenseReport = {
	/** Final result of the search */
	license_status?: string | null;
	/** The actual, verified license class this driver is eligible for. **Example:** G, G1, G2 */
	actual_license_class?: string | null;
	/** Boolean check to confirm if the License Classes match */
	is_valid_license_class?: boolean | null;
	/** Array of LicenseInfo objects */
	license_infos?: Array<CheckrLicenseInfo> | null;
	/** Array of Violation objects. **Note:** The violations, if any, will show up only if `include_driver_history` is set to `true`. Otherwise, it will return an empty violation array. */
	violations?: Array<CheckrViolation> | null;
};

/** Up to 50 customer-defined key-value pairs. Use this parameter to store additional information on your candidate. For example: Use the key to map candidates to `job_req_id`, `application_id`, or `branch_id`. Keys must be 40 characters or less. Values must be 500 characters or less. For example: {… */
export type CheckrMetadata = Record<string, CheckrJsonValue>;

export type CheckrMotorVehicleReport = CheckrScreeningsGenericPayload & {
	object?: string | null;
	/** Array of license reports */
	license_reports?: Array<{
		/** Candidate’s driver’s license number. */
		number?: string | null;
		/** Date of Birth of the individual the license was issued to as returned by the DMV. */
		dob?: string | null;
		/** Candidate’s driver’s license state of issue. */
		state?: string | null;
		/** Status of the license as returned by the DMV if found, or status indicating the license is not found or not available. */
		status?: string | null;
		/** Type of the license as returned by the DMV. */
		type?: string | null;
		/** Class of the license as returned by the DMV. */
		class?: string | null;
		/** Date on which the license expires. */
		expiration_date?: string | null;
		/** Record of the extension policy applied to extend the license expiration date. */
		expiration_extension_record?: {
			/** Name of the extension policy. */
			name?: string | null;
			/** Description of the extension policy. */
			description?: string | null;
			/** Date on which license expires after extension is applied. */
			extended_expiration_date?: string | null;
		} | null;
		/** Date on which the license was issued. */
		issued_date?: string | null;
		/** Date on which the license was first issued. Used to determine if the candidate meets minimum experience requirements. */
		first_issued_date?: string | null;
		/** Array of restrictions, as returned by the individual states' DMV. */
		restrictions?: Array<string> | null;
		/** True when this is the current license in use */
		current_license?: boolean | null;
		/** Displays the validity of the license, as determined by the returned `license_status`, `license_class`, and `expiration_date`. If one or more of these three fields indicates that the license is not valid, `privilege_to_drive` is `invalid`. */
		privilege_to_drive?: string | null;
		/** Array of Violation objects. */
		violations?: Array<{
			type?: string | null;
			issued_date?: string | null;
			conviction_date?: string | null;
			description?: string | null;
			points?: number | null;
			city?: string | null;
			county?: string | null;
			state?: string | null;
			ticket_number?: string | null;
			disposition?: string | null;
			category?: string | null;
			court_name?: string | null;
			acd_code?: string | null;
			state_code?: string | null;
			docket?: string | null;
			additional_info?: string | null;
		}> | null;
		/** Array of Accident objects. */
		accidents?: Array<{
			accident_date?: string | null;
			description?: string | null;
			city?: string | null;
			county?: string | null;
			/** State. Format: `ISO 3166-2:US` */
			state?: string | null;
			order_number?: string | null;
			points?: CheckrJsonValue | null;
			vehicle_speed?: number | null;
			reinstatement_date?: string | null;
			action_taken?: string | null;
			ticket_number?: string | null;
			enforcing_agency?: string | null;
			jurisdiction?: string | null;
			severity?: string | null;
			violation_number?: string | null;
			license_plate?: string | null;
			fine_amount?: number | null;
			state_code?: string | null;
			acd_code?: string | null;
			injury_accident?: boolean | null;
			fatality_accident?: boolean | null;
			fatality_count?: number | null;
			injury_count?: number | null;
			vehicles_involved_count?: number | null;
			report_number?: string | null;
			policy_number?: string | null;
			/** Displays category type for an accident. */
			group?: string | null;
			/** A note that is added if an accident appears on a candidate’s MVR. */
			note?: string | null;
		}> | null;
		/** Array of Suspension objects. */
		suspensions?: Array<{
			description?: string | null;
			start_date?: string | null;
			end_date?: string | null;
			state?: string | null;
		}> | null;
		/** Array of Miscellaneous objects. */
		miscellaneous_incidents?: Array<{
			description?: string | null;
			date?: string | null;
			additional_info?: string | null;
		}> | null;
		/** Array of Endorsements */
		endorsements?: Array<string> | null;
		/** Array of Medical Certificate objects. Only available for commercial MVR. */
		medical_certificates?: Array<{
			status?: string | null;
			issued_date?: string | null;
			expiration_date?: string | null;
			self_certification?: string | null;
			examiner?: {
				full_name?: string | null;
				specialty?: string | null;
				license_number?: string | null;
				license_state?: string | null;
				registration_number?: string | null;
			} | null;
		}> | null;
	}> | null;
	uri?: CheckrJsonValue | null;
	status?: (CheckrScreeningStatus & CheckrJsonValue) | null;
	result?: (CheckrScreeningResult & CheckrJsonValue) | null;
	turnaround_time?: CheckrJsonValue | null;
	/** Candidate’s full name, as listed with the DMV. */
	full_name?: string | null;
	/** Candidate’s driver’s license number. */
	license_number?: string | null;
	/** Candidate’s driver’s license state of issue. */
	license_state?: string | null;
	/** Candidate’s previous driver’s license number. */
	previous_license_number?: string | null;
	/** Candidate’s previous driver’s license state of issue. */
	previous_license_state?: string | null;
	/** Status of the license as returned by the DMV if found, or status indicating the license is not found or not available. */
	license_status?: string | null;
	/** Type of the license as returned by the DMV. */
	license_type?: string | null;
	/** Class of the license as returned by the DMV. */
	license_class?: string | null;
	/** Date of Birth of the individual the license was issued to as returned by the DMV. */
	dob?: string | null;
	/** Date on which the license expires. */
	expiration_date?: string | null;
	/** Returns `true` when the MVR report has been automatically adjusted for DMV license expiration date extension. This field will be returned in the response data for impacted reports only. */
	covid_extension?: boolean | null;
	/** Date on which the license was issued. */
	issued_date?: string | null;
	/** Date on which the license was first issued. Used to determine if the candidate meets minimum experience requirements. */
	first_issued_date?: string | null;
	/** Checkr-inferred license issued date based on data returned by the DMV. */
	inferred_issued_date?: string | null;
	/** Array of restrictions, as returned by the individual states' DMV. */
	restrictions?: Array<string> | null;
	/** Object with custom rules applied to generate this MVR. */
	custom_rules?: {
		rule_key_1?: {
			description?: string | null;
			satisfied?: boolean | null;
		} | null;
		rule_key_2?: {
			description?: string | null;
			satisfied?: boolean | null;
		} | null;
	} | null;
	/** No license found by the DMV matching the candidate's license number/state and PII. */
	not_found?: boolean | null;
	/** If true, the MVR has an unsatisfied StrictExperience rule. */
	experience_failed?: boolean | null;
	/** MVR type. */
	type?: string | null;
	/** Displays the validity of the license, as determined by the returned `license_status`, `license_class`, and `expiration_date`. If one or more of these three fields indicates that the license is not valid, `privilege_to_drive` is `invalid`. */
	privilege_to_drive?: string | null;
	/** Array of Accident objects. */
	accidents?: Array<{
		accident_date?: string | null;
		description?: string | null;
		city?: string | null;
		county?: string | null;
		/** State. Format: `ISO 3166-2:US` */
		state?: string | null;
		order_number?: string | null;
		points?: CheckrJsonValue | null;
		vehicle_speed?: number | null;
		reinstatement_date?: string | null;
		action_taken?: string | null;
		ticket_number?: string | null;
		enforcing_agency?: string | null;
		jurisdiction?: string | null;
		severity?: string | null;
		violation_number?: string | null;
		license_plate?: string | null;
		fine_amount?: number | null;
		state_code?: string | null;
		acd_code?: string | null;
		injury_accident?: boolean | null;
		fatality_accident?: boolean | null;
		fatality_count?: number | null;
		injury_count?: number | null;
		vehicles_involved_count?: number | null;
		report_number?: string | null;
		policy_number?: string | null;
		/** Displays category type for an accident. */
		group?: string | null;
		/** A note that is added if an accident appears on a candidate’s MVR. */
		note?: string | null;
	}> | null;
	/** Array of Violation objects. */
	violations?: Array<{
		type?: string | null;
		issued_date?: string | null;
		conviction_date?: string | null;
		description?: string | null;
		points?: number | null;
		city?: string | null;
		county?: string | null;
		state?: string | null;
		ticket_number?: string | null;
		disposition?: string | null;
		category?: string | null;
		court_name?: string | null;
		acd_code?: string | null;
		state_code?: string | null;
		docket?: string | null;
		additional_info?: string | null;
	}> | null;
	/** Array of Suspension objects. */
	suspensions?: Array<{
		description?: string | null;
		start_date?: string | null;
		end_date?: string | null;
		state?: string | null;
	}> | null;
};

export type CheckrNationalCriminalSearch = CheckrScreeningsWithNullResult & {
	object?: string | null;
	uri?: CheckrJsonValue | null;
	status?: (CheckrScreeningStatusNonReportable & CheckrJsonValue) | null;
	/** Outcome of the screening. Screenings completed before April 2021 may return `"clear"` or `"consider"`. */
	result?: string | null;
	turnaround_time?: CheckrJsonValue | null;
	/** Array of CriminalRecord objects. */
	records?: Array<
		CheckrRecord & {
			arresting_agency?: CheckrJsonValue | null;
			charges?: Array<CheckrCharge> | null;
		}
	> | null;
};

export type CheckrNode = {
	/** The name for the node. This name will be displayed in the Checkr Dashboard. */
	name?: string | null;
	/** Customer-defined unique ID for the node. Must be unique within your account. <b>Note: </b>Custom IDs will contain only letters, numbers, spaces, hyphens, colons, ampersands, and/or underscores. */
	custom_id?: string | null;
	/** Customer-defined label for this level of the hierarchy. (For example "Department" or "Division".) */
	tier?: string | null;
	/** The `custom_id` for the parent of this node. If not provided, this node will be placed at the top level of the hierarchy. */
	parent_custom_id?: string | null;
	/** List of slugs for packages that are visible to this node (through either direct assignment to the node, or assignment to one of the node's ancestors). Only provided if "include=packages" is included in the query. */
	packages?: Array<string> | null;
};

export type CheckrPackage = {
	id?: CheckrResourceId | null;
	object?: string | null;
	uri?: CheckrResourceURI | null;
	/** URL at which candidates may apply for a background check with this Package. */
	apply_url?: string | null;
	/** Time at which the Package was created. */
	created_at?: string | null;
	/** Time at which the Package was deleted. */
	deleted_at?: string | null;
	/** Human-readable name of the Package. */
	name?: string | null;
	/** Unique key identifier of the Package. */
	slug?: string | null;
	/** Package price in USD cents. */
	price?: number | null;
	screenings?: Array<{
		type?: string | null;
		subtype?: string | null;
	}> | null;
};

export type CheckrPersonalReferenceVerification =
	CheckrScreeningsGenericPayload & {
		id?: CheckrJsonValue | null;
		object?: string | null;
		uri?: CheckrJsonValue | null;
		status?: (CheckrScreeningStatus & CheckrJsonValue) | null;
		result?: (CheckrScreeningResult & CheckrJsonValue) | null;
		turnaround_time?: CheckrJsonValue | null;
		/** Personal Reference's full name. */
		name?: string | null;
		/** Personal Reference's email address. */
		email?: string | null;
		/** Personal Reference's phone number. */
		phone?: string | null;
		/** Relationship between Candidate and Personal Reference. */
		relationship?: string | null;
		/** Array of questions and answers received from Personal Reference. */
		questions?: Array<{
			/** A question that was asked to a Personal Reference. */
			question?: string | null;
			/** Answer that Personal Reference gave as a response. */
			answer?: string | null;
		}> | null;
	};

export type CheckrProfessionalLicense = {
	id?: CheckrResourceId | null;
	/** Expiration date of the professional license */
	expiration_date?: string | null;
	/** Name of the organization that issued the professional license */
	issuer_name?: string | null;
	/** 2-letter abbreviation of US state where license was issued. For licenses not issued for a specific state, use "United States". */
	issuer_region?: string | null;
	/** Category or industry of professional license */
	license_type?: string | null;
	/** Unique identifier assigned to license by issuer. Format may vary */
	license_number?: string | null;
};

export type CheckrProfessionalLicenseVerification =
	CheckrScreeningsGenericPayload & {
		object?: string | null;
		uri?: CheckrJsonValue | null;
		/** if `clear` a valid active license was found matching the candidate's PII. */
		status?: string | null;
		/** if `clear`, a valid active license was found matching the candidate's PII. */
		result?: string | null;
		turnaround_time?: CheckrJsonValue | null;
		/** An array of documents captured for the Professional License Verification. */
		documents?: Array<CheckrDocument> | null;
		/** An array of candidate input objects and license verification results objects. */
		certifications?: Array<{
			/** Certification result. */
			result?: {
				/** Certification Holder. */
				certification_issued_to?: string | null;
				/** Certifying organization that issued the license. For example: "California: General". */
				certification_issuer?: string | null;
				/** Certifying organization's region or state. */
				certification_issuer_region?: string | null;
				/** Certification's expiration date in YYYY-MM-DD format. Present only if certification is found. */
				certification_expiration?: string | null;
				/** Entity that verified the license. `partner`: Verified by one of Checkr's Professional License partners (most common).<br> `none`: Candidate's license was manually entered, and has not been verified.<br> */
				verified_by?: string | null;
				/** An array of objects describing the results of verification data. */
				sub_results?: Array<{
					/** Certifying organization's name for the data returned. */
					name?: string | null;
					/** Certifying organization specific data value. */
					value?: string | null;
				}> | null;
				/** An array of objects describing the results of specific verification criteria. */
				sub_checks?: Array<{
					/** `not_expired`: Certification active.<br> `data_consistency`: Certification matches candidate PII.<br> `in_good_standing`: Certification not revoked.<br> `found`: Certification found given license identifier.<br> */
					name?: string | null;
					status?: string | null;
				}> | null;
			} | null;
			/** Candidate input for license verification. */
			input?: {
				/** Candidate name used in application for professional license verification. */
				certification_issued_to?: string | null;
				/** Certifying organization that issued the license. For example: "California: General". */
				certification_issuer?: string | null;
				/** Professional License Number. */
				license_number?: string | null;
				/** Professional License type, as provided by the certification's issuer. */
				license_type?: string | null;
				/** Certifying organization's website. */
				certification_issuer_website?: string | null;
				/** Additional information provided by the candidate for their manually entered license. */
				additional_text?: string | null;
			} | null;
			/** An array of documents uploaded by the candidate */
			candidate_documents?: Array<CheckrDocument> | null;
		}> | null;
	};

export type CheckrProfessionalReferenceVerification =
	CheckrScreeningsGenericPayload & {
		id?: CheckrJsonValue | null;
		object?: string | null;
		uri?: CheckrJsonValue | null;
		status?: (CheckrScreeningStatus & CheckrJsonValue) | null;
		result?: (CheckrScreeningResult & CheckrJsonValue) | null;
		turnaround_time?: CheckrJsonValue | null;
		/** Professional Reference's full name. */
		name?: string | null;
		/** Professional Reference's email address. */
		email?: string | null;
		/** Professional Reference's phone number. */
		phone?: string | null;
		/** Relationship between Candidate and Professional Reference. */
		relationship?: string | null;
		/** Array of questions and answers received from Professional Reference. */
		questions?: Array<{
			/** A question that was asked to a Professional Reference. */
			question?: string | null;
			/** Answer that Professional Reference gave as a response. */
			answer?: string | null;
		}> | null;
	};

export type CheckrProgram = {
	id?: CheckrResourceId | null;
	object?: string | null;
	/** Human-readable name of the Program. */
	name?: string | null;
	/** Time at which the resource was created. */
	created_at?: string | null;
	/** Time at which the resource was deleted. */
	deleted_at?: string | null;
	/** Array of associated Package IDs. */
	package_ids?: Array<string> | null;
	/** Array of associated Geo IDs. */
	geo_ids?: Array<string> | null;
};

export type CheckrProgressiveCheckpoint = {
	/** 1-based place of this checkpoint in the report's progression. The first checkpoint is `1`. When a report is continued, each checkpoint keeps the position it had in the run it continues. A continued run contains the checkpoints that were skipped, so the positions in this response can start above… */
	position?: number | null;
	/** Optional checkpoint name from the execution strategy configuration. Omitted when no name is configured. */
	name?: string | null;
	/** A name to show for this checkpoint. It is the checkpoint's `name` when it has one, otherwise `Checkpoint N`, where N is the checkpoint's `position`. */
	display_name?: string | null;
	/** Where this checkpoint is in its run. `not_started`: the checkpoint has not started yet. `in_progress`: the checkpoint is running. This includes while the report is paused for review at this checkpoint. `completed`: the checkpoint finished. `skipped`: the checkpoint was skipped and does not run… */
	status?: string | null;
	/** The products this checkpoint runs, identified by `product_key`. Use this to see where each product sits in the progression. Screening statuses and results are not included here; retrieve those from the Report and its screening resources. */
	products?: Array<CheckrProgressiveProduct> | null;
	user_review?: CheckrProgressiveUserReview | null;
};

export type CheckrProgressiveProduct = {
	/** Canonical product key (for example `ssn_trace`). */
	product_key?: string | null;
};

export type CheckrProgressiveStatus = {
	/** Nested Report identity and public status. `id`, `uri`, and `status` match [Retrieve an existing Report](#operation/getReport), including the account-level status translations described under `status`. */
	report?: {
		id?: CheckrResourceId | null;
		uri?: CheckrResourceURI | null;
		/** Public Report status. Depending on the account's settings, a complete Report can show its result, `clear` or `consider`, instead of `complete`, and a paused or canceled Report can show as `suspended`. */
		status?: string | null;
	} | null;
	/** Whether this report can still be advanced. `eligible`: a review action can be applied now, or screenings skipped earlier can still be run. `expired`: the deadline in `expires_at` has passed. `ineligible`: the report cannot be advanced, for example because it is disputed, in adverse action, or… */
	progressive_continuation_status?: string | null;
	/** The deadline for advancing this report. Until this time you may apply a review action to run the report's remaining screenings. After it passes, those screenings can no longer be run and `progressive_continuation_status` becomes `expired`. `null` until the report completes for the first time.… */
	expires_at?: string | null;
	/** Ordered progressive checkpoints for this report. `position` is 1-based (the first checkpoint is `1`). After the report is continued, only the latest run's checkpoints are listed, and each keeps its position from the run it continues, so the first listed `position` can be above `1`. */
	checkpoints?: Array<CheckrProgressiveCheckpoint> | null;
	/** The products planned for this report that have not completed, in checkpoint order, each listed once. Use it to see what a `continue` review action would still run. Only populated while the Report is paused or complete. Depending on the account's settings, the Report `status` can show a paused… */
	remaining_products?: Array<CheckrProgressiveProduct> | null;
};

/** User review for this checkpoint. Always present. **Scenarios** Waiting on a review action: `status` is `in_progress`, `decision` is `null`, and `paused_at` is set. Apply a review action to continue or skip remaining screenings. Customer applied a review action: `status` is `completed`,… */
export type CheckrProgressiveUserReview = {
	/** How this checkpoint's user review was resolved, or whether it is still waiting. `in_progress`: the report is paused, waiting on a review action. `completed`: the gate resolved. A set `decision` means a customer applied a review action, or, when `expired` is `true`, that the account's expiry… */
	status?: string | null;
	/** The review action that settled the review. When `expired` is `false`, it is the action the customer applied (`continue`, `skip`, or a custom label). When `expired` is `true`, it is the account's expiry action, `skip` or `continue`. `null` while waiting, when Checkr auto-progressed or… */
	decision?: string | null;
	/** `true` when the user-review window closed and Checkr applied the account's expiry action, which `decision` shows. `false` otherwise, including auto-progress. */
	expired?: boolean | null;
	/** When this checkpoint's user review is the active in-progress gate, the time the report was paused for review. `null` when the report was not paused for this checkpoint (auto-progress, auto-skip, or no user-review task). */
	paused_at?: string | null;
};

export type CheckrRecord = {
	id?: CheckrResourceId | null;
	case_number?: string | null;
	file_date?: string | null;
	arresting_agency?: string | null;
	court_jurisdiction?: string | null;
	court_of_record?: string | null;
	full_name?: string | null;
	dob?: string | null;
	yob?: number | null;
	county?: string | null;
	state?: string | null;
	address?: CheckrAddress | null;
};

export type CheckrReport = {
	id?: CheckrResourceId | null;
	/** Defines the object type: `report`. */
	object?: string | null;
	uri?: CheckrResourceURI | null;
	/** Status of the report. `canceled` if and only if all screenings, including SSN Trace, within the report were canceled. `complete` if at least one screening was completed. `paused` if the report is awaiting a Review Action decision to continue or skip. Depending on the account's settings, a… */
	status?: string | null;
	/** Outcome of the report. */
	result?: string | null;
	/** Returns `true` if the report includes a canceled screening. */
	includes_canceled?: boolean | null;
	/** Time at which the report was created. */
	created_at?: string | null;
	/** Time at which the report was completed. */
	completed_at?: string | null;
	/** Time at which the report was revised. */
	revised_at?: string | null;
	/** Time at which the report was upgraded. */
	upgraded_at?: string | null;
	/** Number of seconds the report took to complete, calculated from `created_at` to `completed_at`. */
	turnaround_time?: number | null;
	/** Human-readable name of the Package. */
	package?: string | null;
	/** The adjudication for the candidate. `Null` if no adjudication has been made. */
	adjudication?: string | null;
	/** The assessment for the report. This field will be non-null only for Assess-enabled accounts. For accounts with Assess enabled, it will be null for reports completed before Assess was enabled, and null for a short time after report completion while the account's Assess rules are applied. */
	assessment?: string | null;
	/** The method used to create the report. <br>`api` created from the Checkr API. <br>`continuous_check` created automatically from a Continuous Check return. <br>`form` created from the Checkr Hosted Invite/Apply flow. <br>`manual_order` created from a manual order (customer enters candidate's PII)… */
	source?: string | null;
	/** Tier and name of the node the report was ordered with and tier|name information for all its parent nodes. */
	segment_stamps?: Array<string> | null;
	/** Array of work locations set while ordering this report. */
	work_locations?: Array<CheckrWorkLocation> | null;
	/** Date at which the report is predicted to be finished. Despite the date-time format, we only estimate to the date. The time is not relevant. */
	estimated_completion_time?: string | null;
	/** Array of Candidate Story IDs linked to the Report. */
	candidate_story_ids?: Array<string> | null;
	/** ID of the candidate being screened. */
	candidate_id?: string | null;
	/** Embedded Drug Screening object */
	drug_screening?: {
		/** ID of the Drug Screening linked to the Report. */
		id?: string | null;
		/** Status of the Drug Screening. */
		status?: string | null;
		/** Outcome of the Drug Screening. */
		result?: string | null;
		/** Medical evaluation for entire screening */
		disposition?: string | null;
		/** Notes from Medical Review Officer */
		mro_notes?: string | null;
		/** Array of result analytes from the Drug Screening Panel */
		analytes?: Array<{
			/** Name of drug that was tested */
			name?: string | null;
			/** Medical evaluation for specific drug */
			disposition?: string | null;
			/** Type of specimen that was tested */
			specimen_type?: string | null;
		}> | null;
		/** Array of drug screening events */
		events?: Array<{
			/** Type of event */
			type?: string | null;
			/** Additional note for event type */
			text?: string | null;
			/** Time the event was created */
			created_at?: string | null;
		}> | null;
		/** Time the Candidate has to complete the drug screening */
		screening_pass_expires_at?: string | null;
		/** ID of the Appointment linked to the Drug Screening. */
		appointment_id?: string | null;
	} | null;
	/** ID of the SSN Trace linked to the Report. */
	ssn_trace_id?: string | null;
	/** ID of the Arrest Search linked to the report. */
	arrest_search_id?: string | null;
	/** ID of the Drug & Alcohol Clearinghouse Search linked to the Report. */
	drug_alcohol_clearinghouse_id?: string | null;
	/** ID of the Drug Screening linked to the report. */
	drug_screening_id?: string | null;
	/** ID of the FACIS Search linked to the Report. */
	facis_search_id?: string | null;
	/** ID of the Federal Criminal Search linked to the Report. */
	federal_criminal_search_id?: string | null;
	/** ID of the Federal District Criminal Search linked to the Report. */
	federal_district_criminal_search_id?: string | null;
	/** ID of the Federal Civil Search linked to the Report. */
	federal_civil_search_id?: string | null;
	/** ID of the Federal District Civil Search linked to the Report. */
	federal_district_civil_search_id?: string | null;
	/** ID of the Global Watchlist Search linked to the Report. */
	global_watchlist_search_id?: string | null;
	/** ID of the Social Media Screening linked to the Report. */
	social_media_screenings_id?: string | null;
	/** ID of the Sex Offender Registry Search linked to the Report. */
	sex_offender_search_id?: string | null;
	/** ID of the National Criminal Search linked to the Report. */
	national_criminal_search_id?: string | null;
	/** Array of County Criminal Search IDs linked to the Report. */
	county_criminal_search_ids?: Array<string> | null;
	/** ID of the Health Screening linked to the report. */
	occupational_health_screening_id?: string | null;
	/** Array of Personal Reference Verification IDs linked to the Report. */
	personal_reference_verification_ids?: Array<string> | null;
	/** Array of Professional Reference Verification IDs linked to the Report. */
	professional_reference_verification_ids?: Array<string> | null;
	/** ID of the Motor Vehicle Record Search linked to the Report. */
	motor_vehicle_report_id?: string | null;
	/** Array of Professional License Verification IDs linked to the Report. */
	professional_license_verification_ids?: Array<string> | null;
	/** Array of State Criminal Search IDs linked to the Report. */
	state_criminal_searches?: Array<string> | null;
	/** Array of International Criminal Search IDs linked to the Report. If no searches exist, this field is omitted. */
	international_criminal_searches_v2_ids?: Array<string> | null;
	/** Array of International Adverse Media Search IDs linked to the Report. If no searches exists, this field is omitted. */
	international_adverse_media_search_ids?: Array<string> | null;
	/** ID of an International Global Watchlist Search linked to the Report. If no search exists, this field is omitted. */
	international_global_watchlist_search_id?: string | null;
	/** ID of an International Education Verification linked to the Report. If no verification exists, this field is omitted. */
	international_education_verification_id?: string | null;
	/** ID of an International Employment Verification linked to the Report. If no verification exists, this field is omitted. */
	international_employment_verification_id?: string | null;
	/** ID of an International Identity Document Validation linked to the Report. If no validation exists, this field is omitted. */
	international_identity_document_validation_id?: string | null;
	/** ID of the identity data evaluation linked to the report. If no evaluation exists, this field is omitted. */
	identity_data_evaluation_id?: string | null;
	/** ID of the Identity Verification linked to the Report. If no Identity Verification exists, this field is omitted. Returned by default; use `?include=identity_verification` to embed the full Identity Verification object instead. */
	identity_verification_id?: string | null;
	/** Embedded Identity Verification object. Only returned when `?include=identity_verification` is passed; otherwise the Report returns `identity_verification_id`. */
	identity_verification?: CheckrIdentityVerification | null;
	/** Array of Document IDs. */
	document_ids?: Array<string> | null;
	/** Array of Geo IDs. */
	geo_ids?: Array<string> | null;
	/** ID of the Program linked to the Report. */
	program_id?: string | null;
	/** Returns `true` if the invitation is archived. */
	archived?: boolean | null;
};

export type CheckrReportAddresses = {
	/** Name of location. */
	name?: string | null;
	city?: string | null;
	state?: string | null;
	start_date?: string | null;
	end_date?: string | null;
};

export type CheckrReportETA = {
	/** Time at which the prediction was created. */
	estimate_generated_at?: string | null;
	/** Date at which the report is predicted to be finished. Despite the date-time format, we only estimate to the date. The time is not relevant. */
	estimated_completion_time?: string | null;
};

export type CheckrReportTags = {
	count?: number | null;
	object?: string | null;
	data?: Array<{
		name?: string | null;
	}> | null;
};

/** ID of the resource. */
export type CheckrResourceId = string;

/** URI of the resource. */
export type CheckrResourceURI = string;

export type CheckrResultPayload = {
	verified?: boolean | null;
	comments?: string | null;
	ignored?: string | null;
};

/** Description of the applied Rule, as defined for your account. */
export type CheckrRule = {
	/** The name of the Rule, as defined for your account. */
	name?: string | null;
	/** The type of the Rule. */
	type?: string | null;
};

/** Information about a Ruleset. */
export type CheckrRuleset = {
	id?: CheckrResourceId | null;
	/** The name of the Ruleset */
	name?: string | null;
	version?: CheckrRulesetVersion | null;
};

/** Information about a RulesetVersion. RulesetVersions are complete, distinct versions of Rulesets. New RulesetVersions are generated each time a Ruleset is published. The most recent 'live' RulesetVersion is used (by default) when assessing new Reports. RulesetVersions also include metadata about… */
export type CheckrRulesetVersion = {
	/** The version number */
	number?: number | null;
};

export type CheckrSchool = {
	id?: CheckrResourceId | null;
	object?: string | null;
	uri?: CheckrResourceURI | null;
	/** Candidate linked to this School resource. */
	candidate_id?: string | null;
	/** Name of the School. */
	name?: string | null;
	/** Degree awarded to the Candidate. */
	degree?: string | null;
	/** Year in which the degree was awarded. */
	year_awarded?: number | null;
	/** Candidate’s major. */
	major?: string | null;
	/** School's phone number. */
	phone?: string | null;
	/** Candidate’s minor. */
	minor?: string | null;
	/** Candidate’s start date with the School. */
	start_date?: string | null;
	/** Candidate’s end date with the School. */
	end_date?: string | null;
	/** Defines whether the Candidate is currently enrolled. */
	current?: boolean | null;
	/** School’s website. */
	school_url?: string | null;
	address?: CheckrAddress | null;
};

/** Pointer description associated with the screening. */
export type CheckrScreeningPointer = string;

/** Outcome of the screening. */
export type CheckrScreeningResult = string | null;

/** Status of the screening. */
export type CheckrScreeningStatus = string;

/** Status of the screening. Screenings completed before April 2021 may return `"clear"` or `"consider"`. */
export type CheckrScreeningStatusNonReportable = string;

export type CheckrScreeningsGenericPayload = {
	id?: CheckrResourceId | null;
	object?: string | null;
	uri?: CheckrResourceURI | null;
	/** Status of the screening. */
	status?: string | null;
	/** Result of the screening. */
	result?: string | null;
	assessment?: CheckrAssessmentAttribute | null;
	/** Time at which the screening was created. */
	created_at?: string | null;
	/** Time at which the screening was completed. */
	completed_at?: string | null;
	/** Number of seconds the screening took to complete, calculated from `created_at` to `completed_at`. */
	turnaround_time?: number | null;
	/** See [cancellation reasons](https://docs.checkr.com/apis/reference#cancellation-reasons) section for possible values. */
	cancellation_reason?: string | null;
	/** See [cancellation reasons](https://docs.checkr.com/apis/reference#cancellation-reasons) section for possible values. */
	cancellation_reason_description?: string | null;
};

export type CheckrScreeningsGenericPayloadInternational = {
	id?: CheckrResourceId | null;
	object?: string | null;
	uri?: CheckrResourceURI | null;
	/** Status of the screening. */
	status?: string | null;
	/** Result of the screening. */
	result?: string | null;
	/** Time at which the screening was created. */
	created_at?: string | null;
	/** Time at which the screening was completed. */
	completed_at?: string | null;
	/** Number of seconds the screening took to complete, calculated from `created_at` to `completed_at`. */
	turnaround_time?: number | null;
	/** See [cancellation reasons](https://docs.checkr.com/apis/reference#cancellation-reasons) section for possible values. */
	cancellation_reason?: string | null;
	/** See [cancellation reasons](https://docs.checkr.com/apis/reference#cancellation-reasons) section for possible values. */
	cancellation_reason_description?: string | null;
};

export type CheckrScreeningsWithNullResult = {
	id?: CheckrResourceId | null;
	object?: string | null;
	uri?: CheckrResourceURI | null;
	/** Status of the screening. */
	status?: string | null;
	/** Result of the screening. <font color="red">Note:</font> The `result` parameter will always return a `null` value because this is a non-reportable screening. */
	result?: string | null;
	/** Time at which the screening was created. */
	created_at?: string | null;
	/** Time at which the screening was completed. */
	completed_at?: string | null;
	/** Number of seconds the screening took to complete, calculated from `created_at` to `completed_at`. */
	turnaround_time?: number | null;
	/** See [cancellation reasons](https://docs.checkr.com/apis/reference#cancellation-reasons) section for possible values. */
	cancellation_reason?: string | null;
	/** See [cancellation reasons](https://docs.checkr.com/apis/reference#cancellation-reasons) section for possible values. */
	cancellation_reason_description?: string | null;
};

export type CheckrSexOffenderSearch = CheckrScreeningsGenericPayload & {
	object?: CheckrJsonValue | null;
	uri?: CheckrJsonValue | null;
	status?: (CheckrScreeningStatus & CheckrJsonValue) | null;
	result?: (CheckrScreeningResult & CheckrJsonValue) | null;
	turnaround_time?: CheckrJsonValue | null;
	/** Array of SexRecord objects. */
	records?: Array<{
		/** State in which the record was registered. */
		registry?: string | null;
		/** Name listed on the record. */
		full_name?: string | null;
		/** Age listed on the record. */
		age?: number | null;
		/** Date of birth listed on the record. */
		dob?: string | null;
		/** Start date for the registration. */
		registration_start?: string | null;
		/** End date for the registration. */
		registration_end?: string | null;
		/** State listed for the record. */
		state?: string | null;
	}> | null;
};

export type CheckrSocialMediaScreening = CheckrScreeningsGenericPayload & {
	object?: string | null;
	uri?: CheckrJsonValue | null;
	status?: (CheckrScreeningStatus & CheckrJsonValue) | null;
	result?: (CheckrScreeningResult & CheckrJsonValue) | null;
	turnaround_time?: CheckrJsonValue | null;
	/** PDF document containing the social media screening results. Returned once the screening status is complete. */
	document?: {
		id?: CheckrResourceId | null;
		/** The type of Document. */
		type?: string | null;
		/** Time at which the Document was created. */
		created_at?: string | null;
		/** JSON encoded URL of the document. This URL is valid for 15 minutes. */
		download_uri?: string | null;
		/** File's size in bytes. */
		filesize?: number | null;
		/** File's name. */
		filename?: string | null;
		/** File's content type. */
		content_type?: string | null;
		/** Locale of the document. */
		locale?: string | null;
		object?: string | null;
	} | null;
	/** List of behavior categories flagged during the screening. */
	flagged_behaviors?: Array<string> | null;
};

export type CheckrSsn = {
	/** The candidate's SSN: encrypted, then encoded using Base64. `Null` if no SSN exists for the candidate. */
	encrypted_ssn?: string | null;
};

export type CheckrSsnTrace = CheckrScreeningsWithNullResult & {
	object?: string | null;
	uri?: CheckrJsonValue | null;
	status?: (CheckrScreeningStatusNonReportable & CheckrJsonValue) | null;
	/** Outcome of the screening. Screenings completed before April 2021 may return `"clear"` or `"consider"`. */
	result?: string | null;
	turnaround_time?: CheckrJsonValue | null;
	/** Candidate’s social security number. This value will be redacted in all return calls, except for the last four digits. */
	ssn?: string | null;
	/** No data was returned for the input Candidate PII. */
	no_data?: boolean | null;
	/** If true, the name on the SSN Trace matches the candidate's provided information, but the DOB does not. */
	dob_mismatch?: boolean | null;
	/** If true, the DOB associated with the addresses returned from the SSN Trace matches the candidate's input DOB, but the name does not. */
	name_mismatch?: boolean | null;
	/** If true, information returned from the SSN Trace does not match any of the candidate’s provided information. */
	data_mismatch?: boolean | null;
	/** No information found. */
	thin_file?: boolean | null;
	/** If true, the input SSN has a year of issuance that precedes the candidate's reported year of birth. */
	invalid_issuance_year?: boolean | null;
	/** If true, the input SSN is listed on the Social Security Administration's “Death Master File”. */
	death_index?: boolean | null;
	/** If true, another Candidate with same SSN already exists in our system. */
	ssn_already_taken?: boolean | null;
	/** The year the ID was issued. */
	issued_year?: number | null;
	/** The US state where the ID was issued. */
	issued_state?: string | null;
	/** This field has been deprecated and will return an empty array. */
	addresses?: Array<CheckrJsonValue> | null;
	/** This field has been deprecated and will return an empty array. */
	aliases?: Array<CheckrJsonValue> | null;
};

export type CheckrStateCriminalSearch = CheckrScreeningsGenericPayload & {
	object?: string | null;
	uri?: CheckrJsonValue | null;
	status?: (CheckrScreeningStatus & CheckrJsonValue) | null;
	result?: (CheckrScreeningResult & CheckrJsonValue) | null;
	created_at?: string | null;
	completed_at?: string | null;
	turnaround_time?: CheckrJsonValue | null;
	/** Estimated time of completion for the Screening. This estimate will be based on the maximum turnaround time across all states searched. */
	estimated_completion_time?: string | null;
	/** State searched for these records. */
	state?: string | null;
	/** Array of CriminalRecord objects. */
	records?: Array<
		CheckrRecord & {
			file_date?: CheckrJsonValue | null;
			arresting_agency?: CheckrJsonValue | null;
			court_jurisdiction?: CheckrJsonValue | null;
			charges?: Array<
				CheckrCharge & {
					charge?: CheckrJsonValue | null;
					defendant?: CheckrJsonValue | null;
					arrest_date?: CheckrJsonValue | null;
					sentence_date?: CheckrJsonValue | null;
				}
			> | null;
		}
	> | null;
	/** Array of CriminalRecord objects filtered out by your account’s Positive Adjudication Matrix or by your account’s Assess configuration. */
	filtered_by_positive_adjudication_records?: Array<CheckrRecord> | null;
	/** Array of `screening_pointers` associated with the screening. */
	screening_pointers?: Array<CheckrScreeningPointer & string> | null;
};

export type CheckrSubscription = {
	id?: CheckrResourceId | null;
	object?: string | null;
	/** URI of the Subscription. */
	uri?: CheckrResourceURI | null;
	/** Status of the Subscription. */
	status?: string | null;
	/** Time at which the Subscription was created. */
	created_at?: string | null;
	/** Time at which the Subscription was canceled. */
	canceled_at?: string | null;
	/** Package to run for the Subscription. */
	package?: string | null;
	/** The number of intervals between each recurrent background check. */
	interval_count?: number | null;
	/** Interval at which the Subscription will repeat. */
	interval_unit?: string | null;
	/** Start date for the Subscription. This is the date on which the Subscription will begin, and the first time the report will be run. */
	start_date?: string | null;
	/** The next date on which the Subscription will be run. This date is determined based on the `start_date`, `interval_unit`, `interval_count`, and the last date the subscription was run. */
	next_occurrence_date?: string | null;
	/** ID of the candidate screened. */
	candidate_id?: string | null;
	/** Node to be used when generating a report for this Subscription. */
	node?: string | null;
	/** Array of work locations to be used when generating a report for this Subscription. */
	work_locations?: Array<CheckrWorkLocation> | null;
};

export type CheckrSubscriptionCanceled = {
	id?: CheckrResourceId | null;
	object?: string | null;
	/** URI of the Subscription. */
	uri?: CheckrResourceURI | null;
	/** Status of the Subscription. */
	status?: string | null;
	/** Time at which the Subscription was created. */
	created_at?: string | null;
	/** Time at which the Subscription was canceled. */
	canceled_at?: string | null;
	/** Package to run for the Subscription. */
	package?: string | null;
	/** The number of intervals between each recurrent background check. */
	interval_count?: number | null;
	/** Interval at which the Subscription will repeat. */
	interval_unit?: string | null;
	/** Start date for the Subscription. This is the date on which the Subscription will begin, and the first time the report will be run. */
	start_date?: string | null;
	/** ID of the candidate screened. */
	candidate_id?: string | null;
};

export type CheckrUser = {
	id?: CheckrResourceId | null;
	/** User's email address. */
	email?: string | null;
	/** User's full name. */
	full_name?: string | null;
	/** Time at which the User was created. */
	created_at?: string | null;
	roles?: Array<{
		name?: string | null;
	}> | null;
};

export type CheckrVerification = {
	id?: CheckrResourceId | null;
	object?: string | null;
	uri?: CheckrResourceURI | null;
	created_at?: string | null;
	/** Value will be null if the candidate has not uploaded the required documents, otherwise will contain the date and time that the documents were provided. */
	completed_at?: string | null;
	/** Value will be null if the candidate has not uploaded the required documents, otherwise will contain the date and time that the documents were processed. */
	processed_at?: string | null;
	/** The list of possible verification types can be found [here](https://docs.checkr.com/apis/reference#verification-types). */
	verification_type?: string | null;
	/** URL to direct the candidate to upload documents. */
	verification_url?: string | null;
	/** Value include the report_id */
	report_id?: string | null;
};

export type CheckrViolation = {
	/** Violation issuance date. <b>Date format:</b> "YYYY-MM-DD” */
	issued_date?: string | null;
	/** Description of the violation */
	description?: string | null;
};

export type CheckrWebhook = {
	id?: CheckrResourceId | null;
	object?: string | null;
	uri?: CheckrResourceURI | null;
	/** The account associated with the webhook. */
	account_id?: string | null;
	/** The application associated with the webhook. */
	application_id?: string | null;
	/** When `true`, the webhook event payload will include the related object. */
	include_object?: boolean | null;
	/** The URL which receives the webhook event payload. This must be an HTTPS or an AWS SNS URL. */
	webhook_url?: string | null;
	/** Time at which the webhook was created. */
	created_at?: string | null;
	/** Time at which the webhook was deleted. */
	deleted_at?: string | null;
};

export type CheckrWebhookDelete = {
	id?: CheckrResourceId | null;
	object?: string | null;
	uri?: CheckrResourceURI | null;
	/** The account associated with the webhook. */
	account_id?: string | null;
	/** The application associated with the webhook. */
	application_id?: string | null;
	/** When `true`, the webhook event payload will include the related object. */
	include_object?: boolean | null;
	/** The URL which receives the webhook event payload. This must be an HTTPS or an AWS SNS URL. */
	webhook_url?: string | null;
	/** Time at which the webhook was created. */
	created_at?: string | null;
	/** Time at which the webhook was deleted. */
	deleted_at?: string | null;
};

export type CheckrWorkLocation = {
	/** The country in ISO-3166 alpha-2 format. */
	country?: string | null;
	/** The two letter state code. Required when `country` is `US` or omitted; other countries don't need it. */
	state?: string | null;
	/** Name of the city */
	city?: string | null;
};

export type CheckrOperationInputs = {
	'account.create': {
		/** Client credentials provided as part of your Partner Application. */
		client_id: string;
		/** Allows skipping of the /oauth/authorize call */
		oauth_authorize?: boolean;
		/** Name of Account displayed in the Dashboard. */
		name: string;
		/** Fallback compliance city if candidate location is not provided. */
		default_compliance_city?: string | null;
		/** Fallback compliance state if candidate location is not provided. Format: `ISO 3166-2:US`. */
		default_compliance_state?: string | null;
		/** Permissible purpose to run background checks. Determines which background checks the Account is credentialed for. */
		purpose: 'employment' | 'business' | 'insurance' | 'tenant';
		user: {
			/** Full name of the initial Admin user for the Account. */
			full_name?: string;
			/** Email of the initial Admin user for the Account. */
			email?: string;
		};
		company: {
			/** City where company is headquartered. */
			city?: string;
			/** Name of Company displayed in Checkr emails and branded web pages. */
			dba_name?: string | null;
			/** Industry that company operates in. Format: `NAICS 2017 Code`. */
			industry?: string | null;
			/** State where company is headquartered. Format: `ISO 3166-2:US`. */
			state?: string;
			/** Street address where company is headquartered. */
			street?: string;
			/** Company Tax ID number. */
			tax_id?: string;
			/** Zipcode where company is headquartered. */
			zipcode?: string;
			/** State where company is incorporated. Format: `ISO 3166-2:US`. */
			incorporation_state?: string | null;
			/** Type of incorporation. */
			incorporation_type?:
				| 'association'
				| 'co-ownership'
				| 'corporation'
				| 'joint-venture'
				| 'limited-partnership'
				| 'llc'
				| 'llp'
				| 'non-profit'
				| 'partnership'
				| 's-corporation'
				| 'sp'
				| 'trusteeship';
			/** Company phone number. */
			phone?: string | null;
			/** Company website. */
			website?: string | null;
		};
	};
	'account.get': Record<string, never>;
	'adverseActions.cancel': {
		/** ID of the Adverse Action. */
		id: string;
	};
	'adverseActions.create': {
		/** The ID of the Report for which the Adverse Action will be created. */
		report_id: string;
		/** Time at which the Post-Adverse Action notification will be sent. Default is 7 days after creation. */
		post_notice_scheduled_at?: string;
		/** IDs of Adverse Items selected for the Adverse Action. */
		adverse_item_ids: Array<string>;
		/** A customizable, semi-unique scoping identifier. Adverse Actions with a context have some special behaviors that do not affect the report adjudication and are not affected by most report adjudication actions. Multiple Adverse Actions can exist for a report as long as the context is unique for the… */
		context?: string | null;
		/** The medium through which the Adverse Action notification should be sent. */
		medium?: {
			/** The email medium is used to send an adverse action via email to the candidate. */
			email?: {
				/** The priority setting dictates whether the adverse action should be sent through this medium. A priority of 1 means the adverse action will be sent, while a priority of 0 means it will not be sent through this medium. */
				priority?: number;
				/** The "required" setting specifies whether an adverse action must be sent. If set to true, it means the adverse action must be sent through this medium. If set to false, sending the adverse action through this medium is optional. */
				required?: boolean;
			};
			/** The postal medium is used to send an adverse action via physical mail to the candidate. */
			postal?: {
				/** The priority setting dictates whether the adverse action should be sent through this medium. A priority of 1 means the adverse action will be sent, while a priority of 0 means it will not be sent through this medium. */
				priority?: number;
				/** The "required" setting specifies whether an adverse action must be sent. If set to true, it means the adverse action must be sent through this medium. If set to false, sending the adverse action through this medium is optional. */
				required?: boolean;
			};
		};
	};
	'adverseActions.get': {
		/** ID of the Adverse Action. */
		id: string;
	};
	'adverseActions.listForReport': {
		/** The ID of the Report. */
		report_id: string;
		/** Filter Adverse Actions with the matching context value: a customizable, semi-unique scoping identifier. If omitted, Adverse Actions with any context (including `null`) will be included in the results. */
		context?: string | null;
	};
	'candidateStories.create': {
		/** Create an candidate story for the input `report_id`. */
		report_id: string;
		/** Additional information provided by Candidate. */
		content: string;
		/** ID of the Record existing on a Screening to which the Candidate Story is linked. When no record ID is provided, the Candidate Story is considered General Information. */
		record_id?: string;
		/** An array of documents to attach to the Candidate Story. Can be empty. */
		documents: Array<{
			/** File name */
			filename?: string;
			/** Accessible resource from which the document will be copied. */
			tempfile?: string;
			/** Document MIME type */
			type?:
				| 'application/pdf'
				| 'image/bmp'
				| 'image/gif'
				| 'image/heic'
				| 'image/jpeg'
				| 'image/jpg'
				| 'image/png'
				| 'image/tiff';
		}>;
	};
	'candidateStories.delete': {
		/** ID of the Candidate Story. */
		id: string;
	};
	'candidateStories.get': {
		/** ID of the Candidate Story. */
		id: string;
	};
	'candidates.create': {
		/** Candidate’s first name. */
		first_name?: string;
		/** Candidate’s middle name. This field is required if `no_middle_name` is `false`. */
		middle_name?: string;
		/** Required if no `middle_name` is provided. `true` if the candidate has no middle name. */
		no_middle_name?: boolean;
		/** Candidate’s last name. */
		last_name?: string;
		/** Candidate’s mother’s maiden name. */
		mother_maiden_name?: string;
		/** Candidate’s email address. */
		email: string;
		/** Candidate’s phone number. */
		phone?: string | null;
		/** Candidate’s 5-digit zip code. */
		zipcode?: string;
		/** Candidate’s date of birth. */
		dob?: string;
		/** Candidate’s Social Security Number. This value will be redacted in all return calls, except for the last four digits. */
		ssn?: string;
		/** Candidate’s driver license number. */
		driver_license_number?: string;
		/** Candidate’s driver license state of issue. Format: `ISO 3166-2:US`. */
		driver_license_state?: string;
		/** Candidate’s previous driver license number. */
		previous_driver_license_number?: string;
		/** State that issued the candidate’s previous driver license. Format: `ISO 3166-2:US`. */
		previous_driver_license_state?: string;
		/** If `true`, the candidate has asked to receive a copy of their report. */
		copy_requested?: boolean;
		/** The candidate postal address is the address Checkr will use to send postal mail to the candidate. Each candidate can be associated with only one postal address. */
		postal_address?: Record<string, CheckrJsonValue>;
		/** Client-assigned unique ID for the Candidate. Can be used to map Checkr Candidate IDs to your internal tracking system, and to search for Candidates through both the Dashboard and the API. */
		custom_id?: string;
		/** Array of Geo IDs. */
		geo_ids?: Array<string>;
		metadata?: CheckrMetadataInput;
		/** <font color="red">Required</font> for non-US candidates. Array of locations described using country, state, and city. When country is not specified defaults to US. State is required for US candidates. Country is required for non-US candidates. */
		work_locations?: Array<CheckrWorkLocationInput>;
	};
	'candidates.createPostalAddress': {
		/** The candidate's ID. */
		candidate_id: string;
		/** Name of the Candidate. */
		name: string;
		/** Street address of the Candidate. */
		street: string;
		/** Additional street address of the Candidate. */
		street2?: string | null;
		/** City of the Candidate. */
		city: string;
		/** State of the Candidate. */
		state: string;
		/** 5-digit zip code of the Candidate. */
		zipcode: string;
	};
	'candidates.get': {
		/** The Candidate's ID. */
		id: string;
		/** Comma delimited string specifying the resources to be embedded in the returned Candidate object. See [Embedding Resources](https://docs.checkr.com/apis/reference#embedding-resources). */
		include?: 'reports' | 'geos';
	};
	'candidates.getSsn': {
		/** The candidate's ID. */
		candidate_id: string;
	};
	'candidates.list': {
		/** Returns candidates with the input email address. */
		email?: string;
		/** Returns candidates with the input `full_name`. */
		full_name?: string;
		/** Returns candidates with the input adjudication. `Null` if no adjudication has been made. */
		adjudication?: string;
		/** Returns candidates with the input `custom_id`. */
		custom_id?: string;
		/** Returns candidates created after the input date. */
		created_after?: string;
		/** Returns candidates created before the input date. */
		created_before?: string;
		/** Returns candidates adjudicated after the input date. */
		report_adjudicated_after?: string;
		/** Returns candidates adjudicated before the input date. */
		report_adjudicated_before?: string;
		/** Returns candidates with a report adjudicated by someone with input `adjudicator_email`. */
		report_adjudicator_email?: string;
		/** Returns candidates with a report revised after the input date. */
		report_revised_after?: string;
		/** Returns candidates with a report revised before the input date. */
		report_revised_before?: string;
		/** Returns candidates with the input `driver_license_number`. */
		driver_license_number?: string;
		/** Returns candidates with the input `geo_id`. */
		geo_id?: string;
		/** Returns candidates with the input `program_id`. */
		program_id?: string;
		/** Returns candidates matching the input key-values. Input keys will be matched exactly. Input values will be pre- and post-pended with wildcards. (For example: A query for 1234 will return results for \*1234\*.) */
		metadata?: Record<string, CheckrJsonValue>;
		/** Specifies the page number to retrieve. */
		page?: number | null;
		/** Indicates how many records each page should contain. The default value is 25 records. */
		per_page?: number | null;
	};
	'candidates.listPostalAddresses': {
		/** The candidate's ID. */
		candidate_id: string;
	};
	'candidates.requestPiiRemoval': {
		/** The Candidate's ID. */
		id: string;
		/** Email address of person requesting candidate's PII removal. */
		deletion_contact_email_address: string;
		/** First name of person requesting candidate's PII removal. */
		deletion_contact_first_name?: string;
		/** Last name of person requesting candidate's PII removal. */
		deletion_contact_last_name?: string;
	};
	'candidates.update': {
		/** The Candidate's ID. */
		id: string;
		uri?: CheckrResourceURIInput;
		/** Candidate’s first name. */
		first_name?: string;
		/** Candidate’s middle name. This field is required if `no_middle_name` is `false`. */
		middle_name?: string;
		/** Required if no `middle_name` is provided. `true` if the candidate has no middle name. */
		no_middle_name?: boolean;
		/** Candidate’s last name. */
		last_name?: string;
		/** Candidate’s mother’s maiden name. */
		mother_maiden_name?: string;
		/** Candidate’s email address. */
		email?: string;
		/** Candidate’s phone number. */
		phone?: string | null;
		/** Candidate’s 5-digit zip code. */
		zipcode?: string;
		/** Candidate’s date of birth. */
		dob?: string;
		/** Candidate’s Social Security Number. This value will be redacted in all return calls, except for the last four digits. */
		ssn?: string;
		/** Candidate’s driver license number. */
		driver_license_number?: string;
		/** Candidate’s driver license state of issue. Format: `ISO 3166-2:US`. */
		driver_license_state?: string;
		/** Candidate’s previous driver license number. */
		previous_driver_license_number?: string;
		/** State that issued the candidate’s previous driver license. Format: `ISO 3166-2:US`. */
		previous_driver_license_state?: string;
		/** If `true`, the candidate has asked to receive a copy of their report. */
		copy_requested?: boolean;
		/** Client-assigned unique ID for the Candidate. Can be used to map Checkr Candidate IDs to your internal tracking system, and to search for Candidates through both the Dashboard and the API. */
		custom_id?: string;
		/** Array of Geo IDs. */
		geo_ids?: Array<string>;
		/** The adjudication for the Candidate’s most recently created Report. */
		adjudication?: 'engaged' | 'pre_adverse_action' | 'post_adverse_action';
		/** Candidate's postal address. */
		postal_address?: Record<string, CheckrJsonValue>;
		metadata?: CheckrMetadataInput;
	};
	'continuousChecks.cancel': {
		/** The Continuous Check's ID. */
		id: string;
	};
	'continuousChecks.create': {
		/** The Candidate's ID. */
		candidate_id: string;
		/** Defines the screening type(s) for this Continuous Check. */
		type: 'criminal' | 'mvr';
		/** <font color="red">Required</font> for hierarchy-enabled accounts with Nodes. `custom_id` of the associated node. */
		node?: string;
		/** <font color="red">Required</font> for hierarchy-enabled accounts. Array of locations described using country, state, and city. When country is not specified defaults to US. State is required for US candidates. Country is required for non-US candidates. */
		work_locations?: Array<CheckrWorkLocationInput>;
		/** Applies when `type` is `mvr`. Specifies the Continuous MVR enrollment type. Use `commercial` for commercial driver's license (CDL) holders. When omitted, Checkr derives the enrollment type from the candidate's most recent completed MVR, or defaults to `standard`. */
		mvr_enrollment_type?: 'commercial' | 'standard';
	};
	'continuousChecks.get': {
		/** The Continuous Check's ID. */
		id: string;
	};
	'continuousChecks.list': {
		/** The Candidate's ID. */
		candidate_id: string;
	};
	'continuousChecks.update': {
		/** The Continuous Check's ID. */
		id: string;
		/** `custom_id` of the associated node. */
		node?: string;
		/** Array of locations described using country, state, and city. When country is not specified defaults to US. State is required for US candidates. Country is required for non-US candidates. */
		work_locations?: Array<CheckrWorkLocationInput>;
	};
	'counties.list': {
		/** A comma-separated list of states' Federal Information Processing Series (FIPS) values to query. */
		states?: string;
	};
	'documents.get': {
		/** ID of the Document to retrieve. */
		id: string;
	};
	'documents.listForCandidate': {
		/** ID of the Candidate for whom documents will be retrieved. */
		candidate_id: string;
		/** The type of candidate-provided document to return. If `types[]` is not included in the call, all available Candidate Documents will be returned. */
		types?: Array<
			| 'alien_id'
			| 'citizenship_certificate'
			| 'consent'
			| 'credit_report_consent_form'
			| 'degree'
			| 'diploma'
			| 'driver_abstract'
			| 'driver_license'
			| 'driver_license_back'
			| 'driver_license_history'
			| 'education_certificate'
			| 'education_proof'
			| 'electronic_consent_form'
			| 'employment_proof'
			| 'government_id'
			| 'international_consent_form'
			| 'military_id'
			| 'national_id'
			| 'national_id_back'
			| 'passport'
			| 'passport_signature_page'
			| 'paystub'
			| 'previous_driver_license'
			| 'professional_license_certification_image'
			| 'selfie'
			| 'ssn_card'
			| 'state_id_card'
			| 'state_id_card_back'
			| 'student_id'
			| 'tax_form1099'
			| 'tax_form_schedule_c'
			| 'tax_form_w2'
			| 'taxpayer_id'
			| 'transcript'
		>;
	};
	'documents.upload': {
		/** Upload a document for the input `candidate_id`. */
		candidate_id: string;
		type:
			| 'alien_id'
			| 'citizenship_certificate'
			| 'consent'
			| 'credit_report_consent_form'
			| 'degree'
			| 'diploma'
			| 'driver_abstract'
			| 'driver_license'
			| 'driver_license_back'
			| 'driver_license_history'
			| 'education_certificate'
			| 'education_proof'
			| 'electronic_consent_form'
			| 'employment_proof'
			| 'government_id'
			| 'international_consent_form'
			| 'military_id'
			| 'national_id'
			| 'national_id_back'
			| 'passport'
			| 'passport_signature_page'
			| 'paystub'
			| 'previous_driver_license'
			| 'professional_license_certification_image'
			| 'selfie'
			| 'ssn_card'
			| 'state_id_card'
			| 'state_id_card_back'
			| 'student_id'
			| 'tax_form1099'
			| 'tax_form_schedule_c'
			| 'tax_form_w2'
			| 'taxpayer_id'
			| 'transcript';
		/** Path to the document on your local file system. Valid MIME types: `image/gif`, `image/jpg`, `image/jpeg`, `image/png`, `image/bmp`, `image/tiff`, `application/pdf`, `image/heic`. */
		file: FileInput;
	};
	'driverLicenses.create': {
		/** The Candidate's ID. */
		candidate_id: string;
		/** The driver license number. */
		number: string;
		/** The state that issued the driver license. */
		state: string;
		/** The issued date of the driver license. */
		issued_date?: string;
		/** Defines whether the driver license is the candidate's current license. `true` if the license is the candidate's current license, `false` otherwise. */
		current: boolean;
	};
	'driverLicenses.delete': {
		/** The Driver License ID. */
		driver_license_id: string;
		/** The Candidate's ID. */
		candidate_id: string;
	};
	'driverLicenses.get': {
		/** The Driver License ID. */
		driver_license_id: string;
		/** The Candidate's ID. */
		candidate_id: string;
	};
	'driverLicenses.list': {
		/** The Candidate's ID. */
		candidate_id: string;
	};
	'driverLicenses.update': {
		/** The Driver License ID. */
		driver_license_id: string;
		/** The Candidate's ID. */
		candidate_id: string;
		/** The updated number of the driver license. */
		number?: string;
		/** The updated state that issued the driver license. */
		state?: string;
		/** The updated issued date of the driver license. */
		issued_date?: string;
		/** The updated current status of the driver license. `true` if the license is the candidate's current license, `false` otherwise. */
		current?: boolean;
	};
	'employers.create': {
		/** Create an employer for the input `candidate_id`. */
		candidate_id: string;
		id?: CheckrResourceIdInput;
		/** Type of employment history to be created. If type is set to `gap` only `start_date` is required, and only `start_date`, `end_date`, and `note` will be recorded. */
		type?: 'employer' | 'gap';
		/** Candidate’s employer’s name. */
		name: string;
		/** Candidate’s position or title. */
		position: string;
		/** Candidate’s gross salary in dollars annually. */
		salary?: number;
		/** Candidate’s contract type. */
		contract_type: 'full_time' | 'part_time' | 'contract' | 'internship';
		/** If `true`, the employer will not be contacted about the Candidate. */
		do_not_contact?: boolean;
		/** Candidate’s start date with the employer. */
		start_date: string;
		/** Candidate’s end date with the employer. */
		end_date?: string;
		/** Employer’s website. */
		employer_url?: string;
		address: CheckrAddressInput;
		manager?: {
			/** Candidate's manager's name. */
			name?: string;
			/** Candidate's manager's title. */
			title?: string;
			/** Candidate's manager's email address. */
			email?: string;
			/** Candidate's manager's phone number. */
			phone?: string;
		};
		/** A text note used to add context for an employment gap. */
		note?: string;
	};
	'employers.delete': {
		/** The Employer's ID. */
		employer_id: string;
		/** The Candidate's ID. */
		candidate_id: string;
	};
	'employers.get': {
		/** The Employer's ID. */
		employer_id: string;
		/** The Candidate's ID. */
		candidate_id: string;
	};
	'employers.list': {
		/** Returns the list of employers for the input `candidate_id`. */
		candidate_id: string;
		/** Specifies the page number to retrieve. */
		page?: number | null;
		/** Indicates how many records each page should contain. The default value is 25 records. */
		per_page?: number | null;
	};
	'formsI9.create': {
		/** Candidate resource Id. */
		candidate_id: string;
		/** Candidate start date. */
		start_date: string;
		/** Worksite resource Id. Retrieve valid Ids from [List existing Worksites](https://docs.checkr.com/apis/openapi/worksites/worksiteslist). */
		worksite_id: string;
		/** Workflow type. For additional insights into workflow types, please consider reviewing the [Form I-9 definitions](https://docs.checkr.com/apis/reference#form-i-9-definitions). */
		workflow_type: 'remote_section_1_only' | 'employee_appointment';
	};
	'formsI9.get': {
		/** ID of the Form I-9 */
		id: string;
	};
	'formsI9.getPdf': {
		/** ID of the Form I-9 */
		id: string;
	};
	'formsI9.list': {
		/** Returns only Forms I-9 with the given `status` value(s). Accepts the same values the response's `status` field returns. Multiple values may be provided, comma-separated. */
		status?: string;
		/** Specifies the page number to retrieve. */
		page?: number;
		/** Indicates how many records each page should contain. The maximum is 100 records. */
		per_page?: number;
	};
	'geos.create': {
		/** Human-readable name of the Geo. */
		name: string;
		/** US state for the Geo. */
		state: string;
		/** A major city within the input state. */
		city?: string;
	};
	'geos.delete': {
		/** ID of the Geo. */
		id: string;
	};
	'geos.get': {
		/** ID of the Geo. */
		id: string;
	};
	'geos.list': {
		/** Returns all Geos with the input `name`. */
		name?: string;
		/** Returns all Geos with the input state. */
		state?: string;
		/** Specifies the page number to retrieve. */
		page?: number | null;
		/** Indicates how many records each page should contain. The default value is 25 records. */
		per_page?: number | null;
	};
	'geos.update': {
		/** ID of the Geo. */
		id: string;
		/** Updates the Geo with the input city. */
		city?: string | null;
	};
	'hierarchy.addNodes': {
		nodes: Array<CheckrHierarchyNodeInput>;
	};
	'hierarchy.get': {
		/** An array of `custom_ids` for the nodes to return. Returns the portion(s) of the Account Hierarchy matching the input nodes and their descendants. */
		node_custom_ids?: Array<string>;
		/** Specifies the page to retrieve. The default page is 1. */
		page?: number | null;
		/** Indicates how many nodes each page should contain. The default per_page value is 20. */
		per_page?: number | null;
	};
	'hierarchy.getStatus': Record<string, never>;
	'hierarchy.replace': {
		nodes: Array<CheckrHierarchyNodeInput>;
	};
	'invitations.cancel': {
		/** The Invitation's ID. */
		id: string;
	};
	'invitations.create': {
		/** `slug` of the associated package. */
		package: string;
		/** ID of the Candidate for whom the Invitation is created. */
		candidate_id: string;
		/** <font color="red">Required</font> for hierarchy-enabled accounts. `custom_id` of the associated node. */
		node?: string;
		/** <font color="red">Required</font> for hierarchy-enabled accounts. Array of locations described using country, state, and city. When country is not specified defaults to US. State is required for US candidates. Country is required for non-US candidates. */
		work_locations?: Array<CheckrWorkLocationInput>;
		/** Array of tags for the Report. */
		tags?: Array<string>;
	};
	'invitations.get': {
		/** The Invitation's ID. */
		id: string;
		/** Retrieve an invitation that has been deleted */
		include_deleted?: boolean;
	};
	'invitations.list': {
		/** ID of the candidate to whom the invitation was issued. */
		candidate_id?: string;
		/** Status of the Invitation. */
		status?: 'pending' | 'completed' | 'expired';
		/** Specifies the page number to retrieve. */
		page?: number | null;
		/** Indicates how many records each page should contain. The default value is 25 records. */
		per_page?: number | null;
	};
	'nodes.delete': {
		/** custom_id of the Node. */
		custom_id: string;
	};
	'nodes.get': {
		/** custom_id of the Node. */
		custom_id: string;
		/** Includes a "packages" array with each Node object, containing a list of slugs for packages that are assigned to that node or its ancestors. */
		include?: 'packages';
	};
	'nodes.list': {
		/** Includes a "packages" array with each Node object, containing a list of slugs for packages that are assigned to that node or its ancestors. */
		include?: 'packages';
		/** Specifies the page number to retrieve. */
		page?: number | null;
		/** Indicates how many records each page should contain. The default value is 25 records. */
		per_page?: number | null;
		/** Returns records sorted by custom_id or created_at. If neither is specified, records will be sorted by created_at. */
		order_by?: 'custom_id' | 'created_at' | null;
		/** Returns records arranged in order as specified by the `order_by` parameter. If neither is specified, records will be listed in ascending order. */
		order?: 'asc' | 'desc' | null;
	};
	'nodes.update': {
		/** custom_id of the Node. */
		custom_id: string;
		/** The name for the node. This name will be displayed in the Checkr Dashboard. */
		name?: string;
		/** Customer-defined label for this level of the hierarchy. (For example "Department" or "Division".) */
		tier?: string;
	};
	'packages.delete': {
		/** ID of the Package to retrieve. */
		id: string;
	};
	'packages.get': {
		/** ID of the Package to retrieve. */
		id: string;
	};
	'packages.list': {
		/** Specifies the page number to retrieve. */
		page?: number | null;
		/** Indicates how many records each page should contain. The default value is 25 records. */
		per_page?: number | null;
	};
	'professionalLicenses.create': {
		/** The Candidate's ID */
		candidate_id: string;
		id?: CheckrResourceIdInput;
		/** Expiration date of the professional license */
		expiration_date?: string;
		/** Name of the organization that issued the professional license */
		issuer_name: string;
		/** 2-letter abbreviation of US state where license was issued. For licenses not issued for a specific state, use "United States". */
		issuer_region: string;
		/** Category or industry of professional license */
		license_type: string;
		/** Unique identifier assigned to license by issuer. Format may vary */
		license_number?: string;
		/** ID of document previously created with the [uploadDocument](https://docs.checkr.com/apis/openapi/documents/uploaddocument) endpoint. Document must be of `type` `professional_license_certification_image` and should contain an image proof of professional license to be verified. */
		certification_document_id: string;
	};
	'professionalLicenses.delete': {
		/** The Candidate's ID */
		candidate_id: string;
		/** The ID of the license to delete. */
		license_id: string;
	};
	'professionalLicenses.list': {
		/** The Candidate's ID */
		candidate_id: string;
	};
	'programs.get': {
		/** ID of the Program to retrieve. */
		id: string;
	};
	'programs.list': {
		/** Returns Programs with the input `name`. */
		name?: string;
		/** Specifies the page number to retrieve. */
		page?: number | null;
		/** Indicates how many records each page should contain. The default value is 25 records. */
		per_page?: number | null;
	};
	'reports.addTag': {
		/** The Report's ID. */
		id: string;
		/** Specifies the page number to retrieve. */
		page?: number | null;
		/** Indicates how many records each page should contain. The default value is 25 records. */
		per_page?: number | null;
		tag: string;
	};
	'reports.applyReviewAction': {
		/** The Report's ID. */
		id: string;
		/** The review action decision to apply. Use `continue` to proceed with the remaining screenings, or `skip_remaining` to skip them and complete the report. On a finished Report, `continue` runs screenings that were skipped, when continuation is still allowed. A review can also accept other values.… */
		decision: string;
	};
	'reports.complete': {
		/** The Report's ID. */
		id: string;
	};
	'reports.create': {
		/** ID of the Candidate screened. */
		candidate_id: string;
		/** `slug` of the associated package. Example: `driver_pro` */
		package: string;
		/** <font color="red">Required</font> for hierarchy-enabled accounts. `custom_id` of the associated node. */
		node?: string;
		/** Array of SelfDisclosures **Note:** Self Disclosures may not be added, updated, or deleted after a Report has been created. The information provided in a Self Disclosure will not be included in the completed Report, and may be retrieved using [GET](https://docs.checkr.com/apis/openapi/reports/getreport)… */
		self_disclosures?: Array<CheckrSelfDisclosureInput>;
		/** <font color="red">Required</font> for hierarchy-enabled accounts. Array of locations described using country, state, and city. When country is not specified defaults to US. State is required for US candidates. Country is required for non-US candidates. */
		work_locations?: Array<CheckrWorkLocationInput>;
		/** Array of tags for the Report. */
		tags?: Array<string>;
		/** IDs of consent documents previously created with [Upload a Candidate Document](https://docs.checkr.com/apis/openapi/documents/uploaddocument). Each id must reference a document with `type` `consent` that belongs to the `candidate_id` on this request and is a PDF. A missing, empty, or invalid value returns `400`. One… */
		consent_document_ids: Array<string>;
	};
	'reports.get': {
		/** The Report's ID. */
		id: string;
		/** Comma delimited string specifying the resources to be embedded in the returned Report object. See [Embedding Resources](https://docs.checkr.com/apis/reference#embedding-resources). */
		include?:
			| 'arrest_search'
			| 'candidate'
			| 'candidate_stories'
			| 'county_civil_searches'
			| 'county_criminal_searches'
			| 'credit_report'
			| 'dispute_comments'
			| 'documents'
			| 'drug_alcohol_clearinghouse'
			| 'drug_screening'
			| 'education_verification'
			| 'employment_verification'
			| 'eviction_search'
			| 'facis_search'
			| 'federal_civil_search'
			| 'federal_criminal_search'
			| 'geos'
			| 'global_watchlist_search'
			| 'identity_data_evaluation'
			| 'identity_verification'
			| 'international_adverse_media_searches'
			| 'international_criminal_searches'
			| 'international_criminal_searches_v2'
			| 'international_education_verification'
			| 'international_employment_verification'
			| 'international_global_watchlist_search'
			| 'international_identity_document_validation'
			| 'motor_vehicle_report'
			| 'municipal_criminal_searches'
			| 'national_criminal_search'
			| 'occupational_health_screening'
			| 'personal_reference_verifications'
			| 'photo_verification'
			| 'pointer_state_criminal_searches'
			| 'professional_reference_verifications'
			| 'professional_license_verifications'
			| 'program'
			| 'public_comments'
			| 'self_disclosures'
			| 'sex_offender_search'
			| 'social_media_screenings'
			| 'ssn_trace'
			| 'state_criminal_searches'
			| 'terrorist_watchlist_search';
	};
	'reports.getEta': {
		/** ID of the Report for which the ETA was generated. */
		id: string;
	};
	'reports.getProgressiveStatus': {
		/** The Report's ID. */
		id: string;
	};
	'reports.listAddresses': {
		/** Returns the list of Report addresses for the input `report_id`. */
		report_id: string;
		/** Specifies the page number to retrieve. */
		page?: number | null;
		/** Indicates how many records each page should contain. The default value is 25 records. */
		per_page?: number | null;
	};
	'reports.listAdverseItems': {
		/** The ID of the associated Report. */
		report_id: string;
	};
	'reports.listAssessments': {
		/** The ID of the associated Report. */
		report_id: string;
	};
	'reports.listTags': {
		/** The Report's ID. */
		id: string;
	};
	'reports.listVerifications': {
		/** Returns the list of verifications for the input `report_id`. */
		report_id: string;
	};
	'reports.removeTag': {
		/** The Report's ID. */
		id: string;
		tag: string;
	};
	'reports.replaceTags': {
		/** The Report's ID. */
		id: string;
		tags: Array<string>;
	};
	'reports.update': {
		/** The Report's ID. */
		id: string;
		/** Slug of the Package. */
		package?: string;
		adjudication?: 'engaged';
	};
	'schools.create': {
		/** Creates a School for the input `candidate_id`. */
		candidate_id: string;
		id?: CheckrResourceIdInput;
		/** Name of the School. */
		name: string;
		/** Degree awarded to the Candidate. */
		degree: string;
		/** Year in which the degree was awarded. */
		year_awarded?: number;
		/** Candidate’s major. */
		major: string;
		/** School's phone number. */
		phone?: string | null;
		/** Candidate’s minor. */
		minor?: string;
		/** Candidate’s start date with the School. */
		start_date?: string;
		/** Candidate’s end date with the School. */
		end_date?: string;
		/** Defines whether the Candidate is currently enrolled. */
		current?: boolean;
		/** School’s website. */
		school_url?: string;
		address: CheckrAddressInput;
	};
	'schools.delete': {
		/** The School's ID. */
		id: string;
		/** The Candidate's ID. */
		candidate_id: string;
	};
	'schools.get': {
		/** The School's ID. */
		id: string;
		/** The Candidate's ID. */
		candidate_id: string;
	};
	'schools.list': {
		/** Returns the list of schools for the input `candidate_id`. */
		candidate_id: string;
	};
	'screenings.getCountyCriminalSearch': {
		/** ID of the County Criminal Search to retrieve. */
		id: string;
	};
	'screenings.getDrugAlcoholClearinghouseSearch': {
		/** ID of the Drug & Alcohol Clearinghouse Search to retrieve. */
		id: string;
	};
	'screenings.getEducationVerification': {
		/** ID of the Education Verification to retrieve. */
		id: string;
	};
	'screenings.getEmploymentVerification': {
		/** ID of the Employment Verification to retrieve. */
		id: string;
	};
	'screenings.getFacisSearch': {
		/** ID of the Facis Search to retrieve. */
		id: string;
	};
	'screenings.getFederalCivilSearch': {
		/** ID of the Federal Civil Search to retrieve. */
		id: string;
		/** Indicates whether to return district screenings in pointer search payload */
		exclude?: string;
	};
	'screenings.getFederalCriminalSearch': {
		/** ID of the Federal Criminal Search to retrieve. */
		id: string;
		/** Indicates whether to return disctrict screenings in pointer search payload */
		exclude?: string;
	};
	'screenings.getFederalDistrictCivilSearch': {
		/** ID of the Federal District Civil Search to retrieve. */
		id: string;
	};
	'screenings.getFederalDistrictCriminalSearch': {
		/** ID of the Federal District Criminal Search to retrieve. */
		id: string;
	};
	'screenings.getFmcsaPreEmploymentScreeningProgramSearch': {
		/** ID of the FMCSA Pre-Employment Screening Program Search to retrieve. */
		id: string;
	};
	'screenings.getGlobalWatchlistSearch': {
		/** ID of the Global Watchlist Search to retrieve. */
		id: string;
	};
	'screenings.getIdentityDataEvaluation': {
		/** ID of the identity data evaluation to retrieve. */
		id: string;
	};
	'screenings.getInternationalAdverseMediaSearch': {
		/** ID of the International Adverse Media Search to retrieve. */
		id: string;
	};
	'screenings.getInternationalCriminalSearch': {
		/** ID of the International Criminal Search to retrieve. */
		id: string;
	};
	'screenings.getInternationalEducationVerification': {
		/** ID of the International Education Verificaiton to retrieve. */
		id: string;
	};
	'screenings.getInternationalEmploymentVerification': {
		/** ID of the International Employment Verification to retrieve. */
		id: string;
	};
	'screenings.getInternationalGlobalWatchlistSearch': {
		/** ID of the International Global Watchlist Search to retrieve. */
		id: string;
	};
	'screenings.getInternationalIdentityDocumentValidation': {
		/** ID of the International Identity Document Validation to retrieve. */
		id: string;
	};
	'screenings.getInternationalMotorVehicleReport': {
		/** ID of the International Motor Vehicle Report to retrieve. */
		id: string;
	};
	'screenings.getMotorVehicleReport': {
		/** ID of the Motor Vehicle Report to retrieve. */
		id: string;
	};
	'screenings.getNationalCriminalSearch': {
		/** ID of the National Criminal Search to retrieve. */
		id: string;
	};
	'screenings.getPersonalReferenceVerification': {
		/** ID of the Personal Reference Verification to retrieve. */
		id: string;
	};
	'screenings.getProfessionalLicenseVerification': {
		/** ID of the Professional License Verification to retrieve. */
		id: string;
	};
	'screenings.getProfessionalReferenceVerification': {
		/** ID of the Professional Reference Verification to retrieve. */
		id: string;
	};
	'screenings.getSexOffenderSearch': {
		/** ID of the Sex Offender Search to retrieve. */
		id: string;
	};
	'screenings.getSocialMediaScreening': {
		/** ID of the Social Media Screening to retrieve. */
		id: string;
	};
	'screenings.getSsnTrace': {
		/** ID of the SSN Trace to retrieve. */
		id: string;
	};
	'screenings.getStateCriminalSearch': {
		/** ID of the State Criminal Search to retrieve. */
		id: string;
	};
	'subscriptions.cancel': {
		/** ID of the Subscription. */
		id: string;
	};
	'subscriptions.create': {
		/** `slug` of the associated package. */
		package: string;
		/** ID of the candidate being screened. */
		candidate_id: string;
		/** Start date for the subscription. This is the date on which the subscription will begin, and the first time the report will be run. */
		start_date: string;
		/** The number of intervals between each recurrent background check. */
		interval_count?: number;
		/** Interval at which the subscription will repeat. */
		interval_unit?: 'day' | 'week' | 'month' | 'year';
		/** <font color="red">Required</font> for hierarchy-enabled accounts. `custom_id` of the associated node. */
		node?: string;
		/** <font color="red">Required</font> for hierarchy-enabled accounts. Array of locations described using country, state, and city. When country is not specified defaults to US. State is required for US candidates. Country is required for non-US candidates. */
		work_locations?: Array<CheckrWorkLocationInput>;
	};
	'subscriptions.get': {
		/** ID of the Subscription. */
		id: string;
	};
	'subscriptions.list': {
		/** ID of the candidate to search for subscriptions. */
		candidate_id?: string;
		/** Returns subscriptions created after the input date. */
		created_after?: string;
		/** Returns subscriptions created before the input date. */
		created_before?: string;
		/** Returns subscriptions with the input status. */
		status?: 'active' | 'inactive';
		/** Specifies the page number to retrieve. */
		page?: number | null;
		/** Indicates how many records each page should contain. The default value is 25 records. */
		per_page?: number | null;
	};
	'subscriptions.update': {
		/** ID of the Subscription. */
		id: string;
		/** Package to run for the Report. */
		package?: string;
		/** ID of the candidate being screened. */
		candidate_id?: string;
		/** Start date for the subscription. This is the date on which the subscription will begin, and the first time the report will be run. */
		start_date?: string;
		/** The number of intervals between each recurrent background check. */
		interval_count?: number;
		/** Interval at which the subscription will repeat. */
		interval_unit?: 'day' | 'week' | 'month' | 'year';
		/** `custom_id` of the associated node. */
		node?: string;
		/** Array of locations described using country, state, and city. When country is not specified defaults to US. State is required for US candidates. Country is required for non-US candidates. */
		work_locations?: Array<CheckrWorkLocationInput>;
	};
	'users.list': {
		/** Specifies the page number to retrieve. */
		page?: number | null;
		/** Indicates how many records each page should contain. The default value is 25 records. */
		per_page?: number | null;
	};
	'verifications.get': {
		verification_id: string;
	};
	'webhooks.create': {
		/** When `true`, the webhook event payload will include the related object. */
		include_object?: boolean;
		/** The URL which receives the webhook event payload. This must be an HTTPS or an AWS SNS URL. For more information, see [Supported Webhook URLs](https://docs.checkr.com/apis/webhooks#supported-webhook-url-formats) section. */
		webhook_url: string;
		/** When 'true', the webhook is for the live environment. */
		live?: boolean;
	};
	'webhooks.delete': {
		/** ID of the Webhook. */
		id: string;
	};
	'webhooks.get': {
		/** ID of the Webhook. */
		id: string;
	};
	'webhooks.list': Record<string, never>;
	'worksites.list': {
		/** Specifies the page number to retrieve. */
		page?: number;
		/** Indicates how many records each page should contain. The maximum is 100 records. */
		per_page?: number;
	};
};

export type CheckrOperationOutputs = {
	'account.create': CheckrAccount;
	'account.get': CheckrAccount;
	'adverseActions.cancel': CheckrAdverseAction;
	'adverseActions.create': CheckrAdverseAction;
	'adverseActions.get': CheckrAdverseAction;
	'adverseActions.listForReport': {
		/** A list */
		object?: string | null;
		next_href?: string | null;
		previous_href?: string | null;
		count?: number | null;
		data?: Array<CheckrAdverseAction> | null;
	};
	'candidateStories.create': CheckrCandidateStory;
	'candidateStories.delete': CheckrCandidateStory;
	'candidateStories.get': CheckrCandidateStory;
	'candidates.create': CheckrCandidate;
	'candidates.createPostalAddress': CheckrCandidatePostalAddress;
	'candidates.get': CheckrCandidate;
	'candidates.getSsn': CheckrSsn;
	'candidates.list': {
		/** A list */
		object?: string | null;
		next_href?: string | null;
		previous_href?: string | null;
		count?: number | null;
		data?: Array<CheckrCandidate> | null;
	};
	'candidates.listPostalAddresses': CheckrCandidatePostalAddress;
	'candidates.requestPiiRemoval': CheckrCandidate;
	'candidates.update': CheckrCandidate;
	'continuousChecks.cancel': CheckrContinuousCheck;
	'continuousChecks.create': CheckrContinuousCheck;
	'continuousChecks.get': CheckrContinuousCheck;
	'continuousChecks.list': {
		data?: Array<CheckrContinuousCheck> | null;
		/** A list */
		object?: string | null;
		count?: number | null;
	};
	'continuousChecks.update': CheckrContinuousCheck;
	'counties.list': Record<
		string,
		{
			counties?: Array<CheckrCounty> | null;
		}
	>;
	'documents.get': CheckrDocument;
	'documents.listForCandidate': {
		data?: Array<CheckrDocument> | null;
		/** A list */
		object?: string | null;
		count?: number | null;
	};
	'documents.upload': CheckrDocument;
	'driverLicenses.create': CheckrDriverLicense;
	'driverLicenses.delete': CheckrDriverLicense;
	'driverLicenses.get': CheckrDriverLicense;
	'driverLicenses.list': {
		data?: Array<CheckrDriverLicense> | null;
		/** A list */
		object?: string | null;
		count?: number | null;
	};
	'driverLicenses.update': CheckrDriverLicense;
	'employers.create': CheckrEmployer;
	'employers.delete': CheckrEmployer;
	'employers.get': CheckrEmployer;
	'employers.list': {
		data?: Array<CheckrEmployer> | null;
		/** A list */
		object?: string | null;
		count?: number | null;
	};
	'formsI9.create': CheckrFormI9V2;
	'formsI9.get': CheckrFormI9V2;
	'formsI9.getPdf': {
		/** Pre-signed URL to download the completed Form I-9 PDF. The URL is valid for 15 minutes; request a fresh URL for each download rather than storing this value. */
		url?: string | null;
	};
	'formsI9.list': {
		/** A list */
		object?: string | null;
		/** Total number of records across all pages. */
		count?: number | null;
		/** URL of the next page of results, or null on the last page. */
		next_href?: string | null;
		/** URL of the previous page of results, or null on the first page. */
		previous_href?: string | null;
		/** Array of objects (Form I-9) */
		data?: Array<CheckrFormI9V2> | null;
	};
	'geos.create': CheckrGeo;
	'geos.delete':
		| CheckrGeo
		| {
				/** Checkr accepted the call; it answered with no body. */ success: true;
		  };
	'geos.get': CheckrGeo;
	'geos.list': {
		/** A list */
		object?: string | null;
		next_href?: string | null;
		previous_href?: string | null;
		count?: number | null;
		data?: Array<CheckrGeo> | null;
	};
	'geos.update': CheckrGeo;
	'hierarchy.addNodes': string;
	'hierarchy.get': {
		/** The `uri_name` of the Account, plus a randomly generated hexadecimal ID, linked with a hyphen. */
		sync_id?: string | null;
		/** The date and time at which the ingestion job began. */
		time?: string | null;
		nodes?: Array<CheckrHierarchyTree> | null;
	};
	'hierarchy.getStatus': {
		/** If `true`, a valid hierarchy exists for the account. */
		hierarchy_present?: boolean | null;
		/** If `true`, a hierarchy ingestion request is currently processing. */
		hierarchy_pending?: boolean | null;
		latest_ingestion?: {
			/** The `sync_id` of the last fully-processed ingestion request. `null` if no requests have processed. */
			sync_id?: string | null;
			/** The date and time of the start of the last fully-processed ingestion request. `null` if no requests have processed. */
			time?: string | null;
			/** If `true`, the last hierarchy ingestion request contained no errors. */
			successful?: boolean | null;
			/** All error messages produced by the last hierarchy ingestion request. */
			errors?: Array<string> | null;
		} | null;
	};
	'hierarchy.replace': {
		/** The `uri_name` of the Account, plus a randomly generated hexadecimal ID, linked with a hyphen. */
		sync_id?: string | null;
		/** The date and time at which the ingestion job began. */
		time?: string | null;
	};
	'invitations.cancel': CheckrInvitation;
	'invitations.create': CheckrInvitation;
	'invitations.get': CheckrInvitation;
	'invitations.list': {
		/** A list */
		object?: string | null;
		next_href?: string | null;
		previous_href?: string | null;
		count?: number | null;
		data?: Array<CheckrInvitation> | null;
	};
	'nodes.delete': CheckrHierarchyNode;
	'nodes.get': CheckrHierarchyNode;
	'nodes.list': {
		/** A list */
		object?: string | null;
		next_href?: string | null;
		previous_href?: string | null;
		count?: number | null;
		data?: Array<CheckrNode> | null;
	};
	'nodes.update': CheckrHierarchyNode;
	'packages.delete': CheckrPackage;
	'packages.get': CheckrPackage;
	'packages.list': {
		/** A list */
		object?: string | null;
		next_href?: string | null;
		previous_href?: string | null;
		count?: number | null;
		data?: Array<CheckrPackage> | null;
	};
	'professionalLicenses.create': CheckrProfessionalLicense;
	'professionalLicenses.delete': CheckrProfessionalLicense & {
		/** Timestamp of record deletion */
		deleted_at?: string | null;
	};
	'professionalLicenses.list': {
		object?: string | null;
		count?: number | null;
		data?: Array<CheckrProfessionalLicense> | null;
	};
	'programs.get': CheckrProgram;
	'programs.list': {
		/** A list */
		object?: string | null;
		next_href?: string | null;
		previous_href?: string | null;
		count?: number | null;
		data?: Array<CheckrProgram> | null;
	};
	'reports.addTag': {
		count?: number | null;
		object?: string | null;
		data?: Array<{
			name?: string | null;
		}> | null;
	};
	'reports.applyReviewAction': {
		message?: string | null;
	};
	'reports.complete': CheckrReport;
	'reports.create': CheckrReport;
	'reports.get': CheckrReport;
	'reports.getEta': CheckrReportETA;
	'reports.getProgressiveStatus': CheckrProgressiveStatus;
	'reports.listAddresses': {
		data?: Array<CheckrReportAddresses> | null;
		/** A list */
		object?: string | null;
		count?: number | null;
	};
	'reports.listAdverseItems': {
		data?: Array<CheckrAdverseItem> | null;
		/** A list */
		object?: string | null;
		count?: number | null;
	};
	'reports.listAssessments': {
		data?: Array<CheckrAssessment> | null;
		object?: string | null;
		/** The total number of assessments for the specified Report. */
		count?: number | null;
	};
	'reports.listTags': CheckrReportTags;
	'reports.listVerifications': {
		data?: Array<CheckrVerification> | null;
		/** A list */
		object?: string | null;
		count?: number | null;
	};
	'reports.removeTag': {
		count?: number | null;
		object?: string | null;
		data?: Array<{
			name?: string | null;
		}> | null;
	};
	'reports.replaceTags': {
		count?: number | null;
		object?: string | null;
		data?: Array<{
			name?: string | null;
		}> | null;
	};
	'reports.update': CheckrReport;
	'schools.create': CheckrSchool;
	'schools.delete': CheckrSchool;
	'schools.get': CheckrSchool;
	'schools.list': {
		data?: Array<CheckrSchool> | null;
		/** A list */
		object?: string | null;
		next_href?: string | null;
	};
	'screenings.getCountyCriminalSearch': CheckrCountyCriminalSearch;
	'screenings.getDrugAlcoholClearinghouseSearch': CheckrDrugAlcoholClearinghouse;
	'screenings.getEducationVerification': CheckrEducationVerification;
	'screenings.getEmploymentVerification': CheckrEmploymentVerification;
	'screenings.getFacisSearch': CheckrFacisSearch;
	'screenings.getFederalCivilSearch': CheckrFederalCivilSearch;
	'screenings.getFederalCriminalSearch': CheckrFederalCriminalSearch;
	'screenings.getFederalDistrictCivilSearch': CheckrFederalDistrictCivilSearch;
	'screenings.getFederalDistrictCriminalSearch': CheckrFederalDistrictCriminalSearch;
	'screenings.getFmcsaPreEmploymentScreeningProgramSearch': CheckrFmcsaPreEmploymentScreeningProgram;
	'screenings.getGlobalWatchlistSearch': CheckrGlobalWatchlistSearch;
	'screenings.getIdentityDataEvaluation': CheckrIdentityDataEvaluation;
	'screenings.getInternationalAdverseMediaSearch': CheckrInternationalAdverseMediaSearch;
	'screenings.getInternationalCriminalSearch': CheckrInternationalCriminalSearch;
	'screenings.getInternationalEducationVerification': CheckrInternationalEducationVerification;
	'screenings.getInternationalEmploymentVerification': CheckrInternationalEmploymentVerification;
	'screenings.getInternationalGlobalWatchlistSearch': CheckrInternationalGlobalWatchlistSearch;
	'screenings.getInternationalIdentityDocumentValidation': CheckrInternationalIdentityDocumentValidation;
	'screenings.getInternationalMotorVehicleReport': CheckrInternationalMotorVehicleReport;
	'screenings.getMotorVehicleReport': CheckrMotorVehicleReport;
	'screenings.getNationalCriminalSearch': CheckrNationalCriminalSearch;
	'screenings.getPersonalReferenceVerification': CheckrPersonalReferenceVerification;
	'screenings.getProfessionalLicenseVerification': CheckrProfessionalLicenseVerification;
	'screenings.getProfessionalReferenceVerification': CheckrProfessionalReferenceVerification;
	'screenings.getSexOffenderSearch': CheckrSexOffenderSearch;
	'screenings.getSocialMediaScreening': CheckrSocialMediaScreening;
	'screenings.getSsnTrace': CheckrSsnTrace;
	'screenings.getStateCriminalSearch': CheckrStateCriminalSearch;
	'subscriptions.cancel': CheckrSubscriptionCanceled;
	'subscriptions.create': CheckrSubscription;
	'subscriptions.get': CheckrSubscription;
	'subscriptions.list': {
		/** A list */
		object?: string | null;
		next_href?: string | null;
		previous_href?: string | null;
		count?: number | null;
		data?: Array<CheckrSubscription> | null;
	};
	'subscriptions.update': CheckrSubscription;
	'users.list': {
		/** A list */
		object?: string | null;
		next_href?: string | null;
		previous_href?: string | null;
		count?: number | null;
		data?: Array<CheckrUser> | null;
	};
	'verifications.get': CheckrVerification;
	'webhooks.create': CheckrWebhook;
	'webhooks.delete': CheckrWebhookDelete;
	'webhooks.get': CheckrWebhook;
	'webhooks.list': {
		/** A list */
		object?: string | null;
		next_href?: string | null;
		previous_href?: string | null;
		count?: number | null;
		data?: Array<CheckrWebhook> | null;
	};
	'worksites.list': {
		/** A list */
		object?: string | null;
		/** Total number of records across all pages. */
		count?: number | null;
		/** URL of the next page of results, or null on the last page. */
		next_href?: string | null;
		/** URL of the previous page of results, or null on the first page. */
		previous_href?: string | null;
		/** Array of objects (Worksite) */
		data?: Array<CheckrI9Worksite> | null;
	};
};
