// Generated from Jazzhr's OpenAPI spec (https://www.resumatorapi.com/v1/,
// fetched 2026-12-12); jazzhr-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type JazzhrJsonValue =
	| null
	| boolean
	| number
	| string
	| JazzhrJsonValue[]
	| { [key: string]: JazzhrJsonValue | undefined };

export const JAZZHR_OPERATION_IDS = [
	'activities.get',
	'activities.list',
	'applicants.create',
	'applicants.get',
	'applicants.list',
	'applications.create',
	'applications.get',
	'applications.list',
	'categories.create',
	'categories.get',
	'categories.list',
	'categoryMemberships.create',
	'categoryMemberships.get',
	'categoryMemberships.list',
	'contacts.get',
	'contacts.list',
	'files.get',
	'files.list',
	'files.upload',
	'hires.list',
	'jobs.create',
	'jobs.get',
	'jobs.list',
	'notes.create',
	'questionnaireAnswers.create',
	'questionnaireAnswers.list',
	'questionnaireQuestions.list',
	'questionnaires.get',
	'questionnaires.list',
	'tasks.get',
	'tasks.list',
	'users.get',
	'users.list',
	'workflows.get',
	'workflows.list',
] as const;

export type JazzhrOperationId = (typeof JAZZHR_OPERATION_IDS)[number];

export type JazzhrQuestionnaires = {
	/** Questionnaire ID, e.g. questionnaire_20250101000000_AAA */
	id?: string | null;
	/** Display name of the questionnaire */
	name?: string | null;
	/** Short questionnaire code */
	code?: string | null;
	/** True if the questionnaire has been archived */
	is_archived?: boolean | null;
};

export type JazzhrWorkflowStep = {
	/** Step ID */
	id?: number | null;
	/** Display name of the step */
	name?: string | null;
	/** Step category (Active, Hired, Not Hired) */
	category?: string | null;
	/** Step order. Negative values indicate special positions (e.g. -1 for Not Hired) */
	number?: number | null;
};

export type JazzhrWorkflows = {
	/** Workflow ID, e.g. workflow_20250128193941_YPNPSVBH26PCAXZX */
	id?: string | null;
	/** Display name of the workflow */
	name?: string | null;
	/** True if the workflow is a template */
	is_template?: boolean | null;
	/** True if the workflow has been archived */
	is_archived?: boolean | null;
	/** Workflow steps */
	steps?: Array<JazzhrWorkflowStep> | null;
};

export type JazzhrOperationInputs = {
	'activities.get': {
		/** ID of the Activity */
		activity_id: string;
	};
	'activities.list': {
		/** User ID of the Activity */
		user_id?: string;
		/** Object ID of the Activity */
		object_id?: string;
		/** Category of the Activity. Common values: resume_add, resume_status, job_new, job_edit, logins, task_create, task_complete. This list is not exhaustive. */
		category?: string;
		/** Page number, starting at 1. */
		page?: number;
	};
	'applicants.create': {
		first_name: string;
		last_name: string;
		email: string;
		/** Date that applicant applied in format YYYY-MM-DD */
		apply_date?: string;
		/** Street address */
		address?: string;
		city?: string;
		/** State or province */
		state?: string;
		/** Postal/zip code */
		postal?: string;
		phone?: string;
		/** Job ID that applicant applied to */
		job?: string;
		/** Applicant's current workflow status ID */
		workflow_step_id?: string;
		coverletter?: string;
		/** Where the applicant came from */
		source?: string;
		/** Name of who referred the applicant */
		referral?: string;
		/** Driver's license status */
		license?: '0' | '1' | '2';
		/** Commercial driver's license */
		cdl?: '0' | '1' | '2';
		/** Is willing to relocate? */
		relocate?: '0' | '1' | '2';
		/** Citizenship status */
		citizen?: '0' | '10' | '20' | '30' | '40';
		/** Name of college/university attended */
		college?: string;
		gpa?: string;
		/** Whether the applicant is over 18 */
		over18?: '0' | '1' | '2';
		/** Total and command flight hours */
		flighthours?: string;
		/** Pilot rating */
		flightgrade?: '0' | '10' | '20' | '30' | '40' | '50';
		/** Linkedin profile URL */
		linkedin?: string;
		/** Twitter handle */
		twitter?: string;
		/** Website, blog, or portfolio URL */
		website?: string;
		/** Fluent languages */
		languages?: string;
		/** Desired salary */
		salary?: string;
		/** Earliest desired start date */
		start?: string;
		/** Can work weekends */
		weekends?: '0' | '1' | '2';
		/** Can work evenings */
		evenings?: '0' | '1' | '2';
		/** Can work overtime */
		overtime?: '0' | '1' | '2';
		/** Has been convicted of a felony */
		felony?: '0' | '1' | '2';
		/** Felony explanation */
		felonyexplain?: string;
		/** What Makes You Unique? */
		wmyu?: string;
		/** List of references */
		references?: string;
		/** Gender (will not be used as a selection criteria) */
		eeo_gender?: 'None' | '0' | '1' | '2';
		/** Race (will not be used as a selection criteria) */
		eeo_race?:
			| 'None'
			| '0'
			| '50'
			| '51'
			| '52'
			| '53'
			| '54'
			| '55'
			| '56'
			| '57'
			| '1'
			| '5'
			| '10'
			| '15'
			| '20'
			| '25'
			| '30'
			| '35'
			| '40';
		/** Veteran/disability status (will not be used as a selection criteria) */
		eeo_disability?:
			| 'None'
			| '0'
			| '1'
			| '2'
			| '3'
			| '4'
			| '5'
			| '6'
			| '7'
			| '10';
		/** New veteran status (will not be used as a selection criteria) */
		eeoc_veteran?: '0' | '1' | '2';
		/** New disability status (will not be used as a selection criteria) */
		eeoc_disability?: '0' | '1' | '2';
		/** Signature for new disability status */
		eeoc_disability_signature?: string;
		/** Date of signature for new disability status */
		eeoc_disability_date?: string;
		/** Plain text resume */
		resumetext?: string;
		/** Base 64 encoded resume */
		'base64-resume'?: string;
	};
	'applicants.get': {
		/** Applicant's ID */
		applicant_id: string;
	};
	'applicants.list': {
		/** Any substring in first or last name */
		name?: string;
		city?: string;
		job_id?: string;
		job_title?: string;
		recruiter_id?: string;
		/** Exact applied date in YYYY-MM-DD format */
		apply_date?: string;
		/** YYYY-MM-DD */
		from_apply_date?: string;
		/** YYYY-MM-DD */
		to_apply_date?: string;
		/** Applicant's workflow status ID */
		status?: string;
		/** Applicant's rating (1-5) */
		rating?: string;
		/** Page number, starting at 1. */
		page?: number;
	};
	'applications.create': {
		/** ID of Applicant */
		applicant_id: string;
		/** ID of Job */
		job_id: string;
		/** ID of Workflow Status (step) that Applicant is currently in. Defaults to first Workflow Step in Workflow, which is “New” for Default Workflow. Use GET /workflows to discover step ids on each workflow. */
		workflow_step_id?: string;
		/** Hiring manager rating of job. 0-5 (stars) */
		rating?: '0' | '1' | '2' | '3' | '4' | '5';
		/** Date that POST was added to table. Use YYYY-MM-DD format */
		submission_date?: string;
	};
	'applications.get': {
		/** ID of the Job */
		appjob_id: string;
	};
	'applications.list': {
		/** ID of Applicant */
		applicant_id?: string;
		/** ID of Job */
		job_id?: string;
		/** Hiring manager rating of job. 0-5 (stars) */
		rating?: '0' | '1' | '2' | '3' | '4' | '5';
		/** ID of Workflow Status (step) that Applicant is currently in. Use GET /workflows to discover step ids on each workflow. */
		workflow_step_id?: string;
		/** Page number, starting at 1. */
		page?: number;
	};
	'categories.create': {
		/** String tag for category itself. E.g. passing string 'Golf' creates a new category 'Golf' which can be used to tag applicants */
		name: string;
		/** Valid values are 'Enabled' = 1, 'Disabled' = 0 */
		status?: '0' | '1';
	};
	'categories.get': {
		/** ID of the Category */
		category_id: string;
	};
	'categories.list': {
		/** ID of the User who created the category */
		user_id?: string;
		/** String tag for category itself. E.g. passing string 'Golf' creates a new category 'Golf' which can be used to tag applicants */
		name?: string;
		/** Select category status to filter */
		status?: '0' | '1';
		/** Category creation From Date. Use YYYY-MM-DD format */
		from_creation_date?: string;
		/** Category creation To Date. Use YYYY-MM-DD format */
		to_creation_date?: string;
		/** Page number, starting at 1. */
		page?: number;
	};
	'categoryMemberships.create': {
		/** ID of Applicant */
		applicant_id: string;
		/** ID of Category */
		category_id: string;
	};
	'categoryMemberships.get': {
		/** ID of the Prospect2Category */
		pro2cat_id: string;
	};
	'categoryMemberships.list': {
		/** ID of Applicant */
		applicant_id?: string;
		/** ID of Category */
		category_id?: string;
		/** Page number, starting at 1. */
		page?: number;
	};
	'contacts.get': {
		/** ID of the Contact */
		contact_id: string;
	};
	'contacts.list': {
		/** Contact's From Date */
		from_date?: string;
		/** Contact's To Date */
		to_date?: string;
		/** Page number, starting at 1. */
		page?: number;
	};
	'files.get': {
		/** ID of the File */
		file_id: string;
	};
	'files.list': {
		/** ID of the User who uploaded the file */
		user_id?: string;
		/** ID of applicant with whom this file is associated with */
		applicant_id?: string;
		/** Files creation From Date. Use YYYY-MM-DD format */
		from_creation_date?: string;
		/** Files creation To Date. Use YYYY-MM-DD format */
		to_creation_date?: string;
		/** Page number, starting at 1. */
		page?: number;
	};
	'files.upload': {
		/** ID of applicant with whom this file is associated with */
		applicant_id: string;
		/** Name of file, e.g. john_smith_resume.pdf */
		filename: string;
		/** Base64-encoded version of uploaded file contents */
		file_data: string;
		/** ID of Resumator user uploading file */
		user_id?: string;
		/** Choose file privacy */
		file_privacy?: '0' | '30' | '40';
	};
	'hires.list': {
		/** Page number, starting at 1. */
		page?: number;
	};
	'jobs.create': {
		/** Title of the Job */
		title: string;
		/** Hiring Lead ID */
		hiring_lead_id: string;
		/** Employment Type */
		employment_type:
			| '1'
			| '2'
			| '3'
			| '4'
			| '5'
			| '6'
			| '7'
			| '8'
			| '9'
			| '10'
			| '11';
		/** Minimum Experience */
		minimum_experience: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';
		/** Description - Enter 10 or more characters */
		description: string;
		/** Country */
		country:
			| '1'
			| '72'
			| '73'
			| '74'
			| '319'
			| '75'
			| '76'
			| '77'
			| '78'
			| '79'
			| '80'
			| '81'
			| '82'
			| '83'
			| '66'
			| '85'
			| '86'
			| '87'
			| '88'
			| '89'
			| '90'
			| '91'
			| '92'
			| '93'
			| '94'
			| '95'
			| '96'
			| '97'
			| '98'
			| '99'
			| '100'
			| '101'
			| '316'
			| '102'
			| '103'
			| '104'
			| '105'
			| '106'
			| '107'
			| '108'
			| '62'
			| '110'
			| '111'
			| '112'
			| '113'
			| '114'
			| '115'
			| '116'
			| '117'
			| '118'
			| '119'
			| '120'
			| '121'
			| '122'
			| '123'
			| '124'
			| '125'
			| '126'
			| '127'
			| '128'
			| '129'
			| '130'
			| '131'
			| '132'
			| '133'
			| '134'
			| '135'
			| '136'
			| '137'
			| '138'
			| '139'
			| '140'
			| '141'
			| '11'
			| '142'
			| '143'
			| '144'
			| '145'
			| '146'
			| '147'
			| '148'
			| '149'
			| '150'
			| '151'
			| '152'
			| '153'
			| '65'
			| '154'
			| '155'
			| '156'
			| '157'
			| '14'
			| '159'
			| '160'
			| '161'
			| '162'
			| '163'
			| '164'
			| '165'
			| '166'
			| '167'
			| '168'
			| '169'
			| '170'
			| '171'
			| '172'
			| '173'
			| '174'
			| '175'
			| '176'
			| '177'
			| '67'
			| '179'
			| '68'
			| '181'
			| '182'
			| '183'
			| '184'
			| '185'
			| '186'
			| '187'
			| '188'
			| '189'
			| '190'
			| '191'
			| '192'
			| '193'
			| '194'
			| '195'
			| '196'
			| '197'
			| '198'
			| '199'
			| '200'
			| '201'
			| '202'
			| '203'
			| '204'
			| '205'
			| '206'
			| '315'
			| '24'
			| '207'
			| '208'
			| '209'
			| '210'
			| '69'
			| '212'
			| '213'
			| '214'
			| '215'
			| '216'
			| '217'
			| '218'
			| '219'
			| '220'
			| '221'
			| '222'
			| '223'
			| '224'
			| '314'
			| '225'
			| '226'
			| '320'
			| '227'
			| '228'
			| '229'
			| '230'
			| '231'
			| '40'
			| '321'
			| '232'
			| '313'
			| '323'
			| '233'
			| '311'
			| '234'
			| '44'
			| '235'
			| '236'
			| '237'
			| '238'
			| '239'
			| '240'
			| '241'
			| '242'
			| '243'
			| '317'
			| '46'
			| '245'
			| '312'
			| '246'
			| '247'
			| '248'
			| '249'
			| '250'
			| '251'
			| '252'
			| '253'
			| '254'
			| '255'
			| '256'
			| '257'
			| '258'
			| '259'
			| '318'
			| '260'
			| '261'
			| '262'
			| '263'
			| '264'
			| '265'
			| '266'
			| '267'
			| '268'
			| '269'
			| '270'
			| '271'
			| '324'
			| '70'
			| '273'
			| '274'
			| '275'
			| '276'
			| '277'
			| '278'
			| '279'
			| '280'
			| '281'
			| '282'
			| '283'
			| '284'
			| '285'
			| '286'
			| '287'
			| '288'
			| '289'
			| '290'
			| '291'
			| '292'
			| '293'
			| '294'
			| '295'
			| '296'
			| '297'
			| '298'
			| '61'
			| '300'
			| '301'
			| '302'
			| '303'
			| '304'
			| '305'
			| '54'
			| '306'
			| '307'
			| '308'
			| '322'
			| '309'
			| '310';
		/** Confidential? */
		confidential?: 'true' | 'false';
		/** Private? */
		private?: 'true' | 'false';
		/** Name of department or unit */
		department?: string;
		/** Job Status */
		job_status?: '1' | '3' | '8' | '7' | '2' | '4' | '5' | '6';
		/** State */
		state?: string;
		/** City */
		city?: string;
		/** Postal Code */
		postal_code?: string;
		/** Indicates whether job is syndicated to Indeed, Simply Hired, and other job boards */
		syndication?: 'true' | 'false';
		/** Workflow ID - Use GET /workflows to get a list */
		workflow_id: string;
		/** Address */
		canned_address?: '0' | '1' | '3';
		/** Cover Letter */
		canned_cover_letter?: '0' | '1' | '3';
		/** References */
		canned_references?: '0' | '1' | '3';
		/** What Makes You Unique */
		canned_wmyu?: '0' | '1' | '3';
		/** LinkedIn */
		canned_linked_in?: '0' | '1' | '3';
		/** Website, blog or portfolio */
		canned_website?: '0' | '1' | '3';
		/** Twitter Username */
		canned_twitter_username?: '0' | '1' | '3';
		/** Earliest Start Date */
		canned_start?: '0' | '1' | '3';
		/** Work Weekends */
		canned_weekends?: '0' | '1' | '3';
		/** Work Evenings */
		canned_evenings?: '0' | '1' | '3';
		/** Work Overtime */
		canned_overtime?: '0' | '1' | '3';
		/** Languages Spoken */
		canned_languages?: '0' | '1' | '3';
		/** Desired Salary */
		canned_salary?: '0' | '1' | '3';
		/** Referral Name */
		canned_referral?: '0' | '1' | '3';
		/** Valid Drivers License */
		canned_license?: '0' | '1' | '3';
		/** Commercial Driving License */
		canned_cdl?: '0' | '1' | '3';
		/** Willing to Relocate */
		canned_relocate?: '0' | '1' | '3';
		/** Citizen/Employment Status */
		canned_citizen?: '0' | '1' | '3';
		/** Highest Education Obtained */
		canned_education?: '0' | '1' | '3';
		/** College/University */
		canned_college?: '0' | '1' | '3';
		/** Grade Point Average (GPA) */
		canned_gpa?: '0' | '1' | '3';
		/** Age 18 or Older */
		canned_over18?: '0' | '1' | '3';
		/** Pilot - Flight Hours */
		canned_flighthours?: '0' | '1' | '3';
		/** Pilot - Grade/Ratings */
		canned_flightgrade?: '0' | '1' | '3';
		/** Felony Conviction */
		canned_felony?: '0' | '1' | '3';
		/** Felony Explanation */
		canned_felonyexplain?: '0' | '1' | '3';
		/** Questionnaire ID - Use GET /questionnaires to get a list */
		custom_questions_id?: string;
		/** Internal Job Code */
		internal_job_code?: string;
		/** Job Category */
		eeo_1_job_category?:
			| '1'
			| '2'
			| '3'
			| '4'
			| '5'
			| '6'
			| '7'
			| '8'
			| '9'
			| '10';
		/** Minimum salary */
		approved_salary_range_minimum?: number;
		/** Maximum salary */
		approved_salary_range_maximum?: number;
		/** Job Notes */
		job_notes?: string;
		/** The Date that the Job was originally created. Use YYYY-MM-DD format */
		open_date?: string;
	};
	'jobs.get': {
		/** ID of the Job */
		job_id: string;
	};
	'jobs.list': {
		/** Title of the Job */
		title?: string;
		/** Recruiter of the Job */
		recruiter?: string;
		/** Board Code of the Job */
		board_code?: string;
		/** Department of the Job */
		department?: string;
		/** Hiring Lead of the Job */
		hiring_lead?: string;
		/** Location of Job by State */
		state?: string;
		/** Location of Job by City */
		city?: string;
		/** Filter by job open date. Use YYYY-MM-DD format */
		from_open_date?: string;
		/** Filter by job open date. Use YYYY-MM-DD format */
		to_open_date?: string;
		/** Filter by Job Status */
		status?:
			| 'open'
			| 'on hold'
			| 'approved'
			| 'needs approval'
			| 'drafting'
			| 'filled'
			| 'cancelled'
			| 'closed';
		/** Filter by confidentiality */
		confidential?: 'true' | 'false';
		/** Filter by privacy */
		private?: 'true' | 'false';
		/** Page number, starting at 1. */
		page?: number;
	};
	'notes.create': {
		/** Applicant ID */
		applicant_id: string;
		/** User ID */
		user_id?: string;
		/** Contents */
		contents?: string;
		/** Security */
		security?: '1' | '10' | '30';
	};
	'questionnaireAnswers.create': {
		/** ID of applicant submitting answer */
		applicant_id: string;
		/** ID of questionnaire */
		questionnaire_id: string;
		/** ID of job that questionnaire is associated with, *if* questionnaire is associated with a job (else leave blank) */
		job_id?: string;
		/** The user provided answer */
		answer_value_01?: string;
		/** The user provided answer */
		answer_value_02?: string;
		/** The user provided answer */
		answer_value_03?: string;
		/** The user provided answer */
		answer_value_04?: string;
		/** The user provided answer */
		answer_value_05?: string;
		/** The user provided answer */
		answer_value_06?: string;
		/** The user provided answer */
		answer_value_07?: string;
		/** The user provided answer */
		answer_value_08?: string;
		/** The user provided answer */
		answer_value_09?: string;
		/** The user provided answer */
		answer_value_10?: string;
		/** The user provided answer */
		answer_value_11?: string;
		/** The user provided answer */
		answer_value_12?: string;
		/** The user provided answer */
		answer_value_13?: string;
		/** The user provided answer */
		answer_value_14?: string;
		/** The user provided answer */
		answer_value_15?: string;
		/** The user provided answer */
		answer_value_16?: string;
		/** The user provided answer */
		answer_value_17?: string;
		/** The user provided answer */
		answer_value_18?: string;
		/** The user provided answer */
		answer_value_19?: string;
		/** The user provided answer */
		answer_value_20?: string;
	};
	'questionnaireAnswers.list': {
		/** Questionnnaire Id */
		questionnaire_id?: string;
		/** Applicant ID */
		applicant_id?: string;
		/** Job Id */
		job_id?: string;
		/** Page number, starting at 1. */
		page?: number;
	};
	'questionnaireQuestions.list': {
		/** ID of questionnaire */
		questionnaire_id: string;
		/** Filter by question status */
		question_status?: '1' | '5';
		/** Page number, starting at 1. */
		page?: number;
	};
	'questionnaires.get': {
		/** ID of the Questionnaire, e.g. questionnaire_20250101000000_AAA */
		questionnaire_id: string;
	};
	'questionnaires.list': {
		/** Page number, starting at 1. */
		page?: number;
	};
	'tasks.get': {
		/** ID of the Task */
		task_id: string;
	};
	'tasks.list': {
		/** From Date of the Task */
		from_date?: string;
		/** To Date of the Task */
		to_date?: string;
		/** Status of the Task */
		status?: string;
		/** Page number, starting at 1. */
		page?: number;
	};
	'users.get': {
		/** ID of the User */
		user_id: string;
	};
	'users.list': {
		/** Name of the User */
		name?: string;
		/** Email of the User */
		email?: string;
		/** Type of the User. Accepts case-insensitive labels: Administrator, Manager, User, Recruiter, Employee, Deactivated, Deleted */
		type?: string;
		/** Page number, starting at 1. */
		page?: number;
	};
	'workflows.get': {
		/** ID of the Workflow, e.g. workflow_20250128193941_YPNPSVBH26PCAXZX */
		workflow_id: string;
	};
	'workflows.list': {
		/** Page number, starting at 1. */
		page?: number;
	};
};

export type JazzhrOperationOutputs = {
	'activities.get': Record<string, JazzhrJsonValue>;
	'activities.list': Array<Record<string, JazzhrJsonValue>>;
	'applicants.create':
		| Record<string, JazzhrJsonValue>
		| string
		| number
		| {
				ok?: boolean | null;
				status?: number | null;
				response?: JazzhrJsonValue | null;
		  };
	'applicants.get': Record<string, JazzhrJsonValue>;
	'applicants.list': Array<Record<string, JazzhrJsonValue>>;
	'applications.create':
		| Record<string, JazzhrJsonValue>
		| string
		| number
		| {
				ok?: boolean | null;
				status?: number | null;
				response?: JazzhrJsonValue | null;
		  };
	'applications.get': Record<string, JazzhrJsonValue>;
	'applications.list': Array<Record<string, JazzhrJsonValue>>;
	'categories.create':
		| Record<string, JazzhrJsonValue>
		| string
		| number
		| {
				ok?: boolean | null;
				status?: number | null;
				response?: JazzhrJsonValue | null;
		  };
	'categories.get': Record<string, JazzhrJsonValue>;
	'categories.list': Array<Record<string, JazzhrJsonValue>>;
	'categoryMemberships.create':
		| Record<string, JazzhrJsonValue>
		| string
		| number
		| {
				ok?: boolean | null;
				status?: number | null;
				response?: JazzhrJsonValue | null;
		  };
	'categoryMemberships.get': Record<string, JazzhrJsonValue>;
	'categoryMemberships.list': Array<Record<string, JazzhrJsonValue>>;
	'contacts.get': Record<string, JazzhrJsonValue>;
	'contacts.list': Array<Record<string, JazzhrJsonValue>>;
	'files.get': Record<string, JazzhrJsonValue>;
	'files.list': Array<Record<string, JazzhrJsonValue>>;
	'files.upload':
		| Record<string, JazzhrJsonValue>
		| string
		| number
		| {
				ok?: boolean | null;
				status?: number | null;
				response?: JazzhrJsonValue | null;
		  };
	'hires.list': Array<Record<string, JazzhrJsonValue>>;
	'jobs.create':
		| Record<string, JazzhrJsonValue>
		| string
		| number
		| {
				ok?: boolean | null;
				status?: number | null;
				response?: JazzhrJsonValue | null;
		  };
	'jobs.get': Record<string, JazzhrJsonValue>;
	'jobs.list': Array<Record<string, JazzhrJsonValue>>;
	'notes.create':
		| Record<string, JazzhrJsonValue>
		| string
		| number
		| {
				ok?: boolean | null;
				status?: number | null;
				response?: JazzhrJsonValue | null;
		  };
	'questionnaireAnswers.create':
		| Record<string, JazzhrJsonValue>
		| string
		| number
		| {
				ok?: boolean | null;
				status?: number | null;
				response?: JazzhrJsonValue | null;
		  };
	'questionnaireAnswers.list': Array<Record<string, JazzhrJsonValue>>;
	'questionnaireQuestions.list': Array<Record<string, JazzhrJsonValue>>;
	'questionnaires.get': JazzhrQuestionnaires;
	'questionnaires.list': Array<JazzhrQuestionnaires>;
	'tasks.get': Record<string, JazzhrJsonValue>;
	'tasks.list': Array<Record<string, JazzhrJsonValue>>;
	'users.get': Record<string, JazzhrJsonValue>;
	'users.list': Array<Record<string, JazzhrJsonValue>>;
	'workflows.get': JazzhrWorkflows;
	'workflows.list': Array<JazzhrWorkflows>;
};
