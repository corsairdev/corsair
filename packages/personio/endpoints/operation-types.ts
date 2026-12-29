// Generated from Personio's OpenAPI spec (https://developer.personio.de/llms.txt,
// fetched 2026-12-08); personio-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type PersonioJsonValue =
	| null
	| boolean
	| number
	| string
	| PersonioJsonValue[]
	| { [key: string]: PersonioJsonValue | undefined };

export const PERSONIO_OPERATION_IDS = [
	'absencePeriods.create',
	'absencePeriods.delete',
	'absencePeriods.get',
	'absencePeriods.list',
	'absencePeriods.listBreakdowns',
	'absencePeriods.update',
	'absenceTypes.get',
	'absenceTypes.list',
	'applications.create',
	'applications.get',
	'applications.list',
	'applications.listStageTransitions',
	'applications.uploadDocument',
	'attendancePeriods.create',
	'attendancePeriods.delete',
	'attendancePeriods.get',
	'attendancePeriods.list',
	'attendancePeriods.update',
	'candidates.get',
	'candidates.list',
	'categories.get',
	'categories.list',
	'compensationTypes.create',
	'compensationTypes.list',
	'compensations.create',
	'compensations.list',
	'costCenters.list',
	'documents.delete',
	'documents.download',
	'documents.list',
	'documents.update',
	'employments.get',
	'employments.list',
	'employments.update',
	'holidays.list',
	'jobs.get',
	'jobs.list',
	'legalEntities.get',
	'legalEntities.list',
	'orgUnits.get',
	'orgUnits.list',
	'persons.create',
	'persons.delete',
	'persons.get',
	'persons.list',
	'persons.update',
	'projectMembers.create',
	'projectMembers.deleteMany',
	'projectMembers.list',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.update',
	'recruitingJobs.get',
	'recruitingJobs.list',
	'reports.get',
	'reports.list',
	'reports.listAttributes',
	'salaryBands.get',
	'salaryBands.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.listActivity',
	'webhooks.listEvents',
	'webhooks.redeliver',
	'webhooks.rotateSigningSecret',
	'webhooks.sendPing',
	'webhooks.sendTestEvent',
	'webhooks.update',
	'workplaces.list',
] as const;

export type PersonioOperationId = (typeof PERSONIO_OPERATION_IDS)[number];

/** ID of an Absence Type. */
export type PersonioAbsenceTypeIdInput = {
	/** A unique identifier for an Absence Type. */
	id: string;
};

/** A weight assigned to a Cost Center resource. */
export type PersonioCostCenter2b3bc0d9cbInput = {
	/** The unique identifier of the Cost Center. */
	id: string;
	/** The weight in percentage assigned to this Cost Center. The total of all Cost Center weights must be 100. */
	weight: number;
};

/** A weight assigned to a Cost Center resource. */
export type PersonioCostCenterB1d68192dcInput = {
	/** The unique identifier of the Cost Center. */
	id: string;
	/** The weight in percentage assigned to this Cost Center. The total of all Cost Center weights must be 100. */
	weight: number;
};

/** Supported currency following the _ISO-4217_ standard. */
export type PersonioCurrencyInput =
	| 'AED'
	| 'AFN'
	| 'ALL'
	| 'AMD'
	| 'ANG'
	| 'AOA'
	| 'ARS'
	| 'AUD'
	| 'AWG'
	| 'AZN'
	| 'BAM'
	| 'BBD'
	| 'BDT'
	| 'BGN'
	| 'BHD'
	| 'BIF'
	| 'BMD'
	| 'BND'
	| 'BOB'
	| 'BRL'
	| 'BSD'
	| 'BTN'
	| 'BWP'
	| 'BYN'
	| 'BZD'
	| 'CAD'
	| 'CDF'
	| 'CHF'
	| 'CLP'
	| 'CNY'
	| 'COP'
	| 'CRC'
	| 'CUC'
	| 'CUP'
	| 'CVE'
	| 'CZK'
	| 'DJF'
	| 'DKK'
	| 'DOP'
	| 'DZD'
	| 'EGP'
	| 'ERN'
	| 'ETB'
	| 'EUR'
	| 'FJD'
	| 'FKP'
	| 'GBP'
	| 'GEL'
	| 'GHS'
	| 'GIP'
	| 'GMD'
	| 'GNF'
	| 'GTQ'
	| 'GYD'
	| 'HKD'
	| 'HNL'
	| 'HRK'
	| 'HTG'
	| 'HUF'
	| 'IDR'
	| 'ILS'
	| 'INR'
	| 'IQD'
	| 'IRR'
	| 'ISK'
	| 'JMD'
	| 'JOD'
	| 'JPY'
	| 'KES'
	| 'KGS'
	| 'KHR'
	| 'KMF'
	| 'KPW'
	| 'KRW'
	| 'KWD'
	| 'KYD'
	| 'KZT'
	| 'LAK'
	| 'LBP'
	| 'LKR'
	| 'LRD'
	| 'LSL'
	| 'LYD'
	| 'MAD'
	| 'MDL'
	| 'MGA'
	| 'MKD'
	| 'MMK'
	| 'MNT'
	| 'MOP'
	| 'MRU'
	| 'MUR'
	| 'MVR'
	| 'MWK'
	| 'MXN'
	| 'MYR'
	| 'MZN'
	| 'NAD'
	| 'NGN'
	| 'NIO'
	| 'NOK'
	| 'NPR'
	| 'NZD'
	| 'OMR'
	| 'PAB'
	| 'PEN'
	| 'PGK'
	| 'PHP'
	| 'PKR'
	| 'PLN'
	| 'PYG'
	| 'QAR'
	| 'RON'
	| 'RSD'
	| 'RUB'
	| 'RWF'
	| 'SAR'
	| 'SBD'
	| 'SCR'
	| 'SDG'
	| 'SEK'
	| 'SGD'
	| 'SHP'
	| 'SLL'
	| 'SOS'
	| 'SRD'
	| 'SSP'
	| 'STN'
	| 'SYP'
	| 'SZL'
	| 'THB'
	| 'TJS'
	| 'TMT'
	| 'TND'
	| 'TOP'
	| 'TRY'
	| 'TTD'
	| 'TWD'
	| 'TZS'
	| 'UAH'
	| 'UGX'
	| 'USD'
	| 'UYU'
	| 'UZS'
	| 'VES'
	| 'VND'
	| 'VUV'
	| 'WST'
	| 'XAF'
	| 'XCD'
	| 'XOF'
	| 'XPF'
	| 'YER'
	| 'ZAR'
	| 'ZMW';

/** An RFC3339 date and timestamp without a timezone offset. */
export type PersonioDateTimeWithoutTimezone16a1197f94Input = string;

/** An RFC3339 date and timestamp without a timezone offset. */
export type PersonioDateTimeWithoutTimezone892660cdf5Input = string;

/** An RFC3339 date and timestamp without a timezone offset. */
export type PersonioDateTimeWithoutTimezone9b9cae70ecInput = string;

/** An RFC3339 date and timestamp without a timezone offset. */
export type PersonioDateTimeWithoutTimezoneAc082368baInput = string;

/** An RFC3339 date and timestamp without a timezone offset. */
export type PersonioDateTimeWithoutTimezoneF2e1905b30Input = string;

/** An Employment resource. */
export type PersonioEmploymentB1d68192dcInput = {
	/** The `supervisor` object. */
	supervisor?: {
		/** The unique identifier for the `supervisor`. */
		id: string;
	} | null;
	/** The `office` object. */
	office?: {
		/** The unique identifier for the `office`. */
		id: string;
	} | null;
	/** All Org Units, i.e. department and team, that are to be associated with the Employment. */
	org_units?: Array<PersonioOrgUnitB1d68192dcInput> | null;
	subcompany?: {
		/** The unique identifier for the `subcompany`. Note: this field is present only to support the mapping between subcompanies and legal entities. It is not advised to rely on this field. The legal entities should be used instead. */
		id: string;
	} | null;
	legal_entity?: {
		/** The unique identifier for the legal entity. */
		id: string;
	} | null;
	/** The `job` to be associated with the Employment. */
	job?: {
		/** The unique identifier of the `job`. */
		id: string;
	} | null;
	/** The `position` object. */
	position?: {
		/** The title of the `position`. */
		title: string;
	} | null;
	/** Status of employment. */
	status?: 'ACTIVE' | 'INACTIVE' | 'ONBOARDING' | 'LEAVE';
	/** When the employment contract starts. */
	employment_start_date?: string;
	/** The type of employment. */
	type?: 'INTERNAL' | 'EXTERNAL';
	/** When the employment contract ends, if the contract is for temporary employment. */
	contract_end_date?: string | null;
	/** When the probation period ends. Only one of probation_period_length or probation_end_date should be set. */
	probation_end_date?: string | null;
	/** Only one of probation_period_length or probation_end_date should be set. */
	probation_period_length?: number | null;
	/** The number of hours worked weekly. */
	weekly_working_hours?: number | null;
	/** The number of hours per week that is considered full time for the employment. */
	full_time_weekly_working_hours?: number | null;
	/** The weight distribution of this employment between different cost centers, using percentages. */
	cost_centers?: Array<PersonioCostCenterB1d68192dcInput>;
};

/** The unique identifier of the Job. */
export type PersonioJobIdInput = string;

/** The locale/language setting used for the current user. */
export type PersonioLocaleInput = string;

/** The Org Unit schema */
export type PersonioOrgUnit2b3bc0d9cbInput = {
	/** The type of the Org Unit, e.g. team or department, to be associated with the Employment. */
	type: string;
	/** The Internal ID of the Org Unit to be associated with the Employment. */
	id: string;
};

/** The Org Unit schema */
export type PersonioOrgUnitB1d68192dcInput = {
	/** The type of the Org Unit, e.g. team or department, to be associated with the Employment. */
	type: string;
	/** The Internal ID of the Org Unit to be associated with the Employment. */
	id: string;
};

/** ID of a Person. */
export type PersonioPersonIdInput = {
	/** A unique identifier for a Person. */
	id: string;
};

/** - Model of project member entity. - Describes a person assigned to a project. */
export type PersonioProjectMemberInput = {
	/** An object reference for a Person. */
	person: {
		id: string;
	};
};

/** The unique identifier of the Salary Band. */
export type PersonioSalaryBandIdInput = string;

/** An RFC3339 date and timestamp representing an instant in UTC. A trailing `Z` is accepted (but optional for backwards compatibility reasons, UTC is still assumed then); no other timezone offset is supported. */
export type PersonioUtcInstantDateTimeInput = string;

/** The status of the webhook configuration. */
export type PersonioWebhookStatusInput = 'ENABLED' | 'DISABLED';

/** The authentication type used for webhook delivery requests. - NONE: No authentication headers will be sent. - TOKEN: (default) A static token will be sent in the Authorization header. - CUSTOM: Up to 3 custom HTTP headers will be sent as specified in `custom_headers`. */
export type PersonioWebhookPropertiesAuthTypeInput =
	| 'NONE'
	| 'TOKEN'
	| 'CUSTOM';

/** A map of custom HTTP headers to include in webhook delivery requests. Only allowed if `auth_type` is `CUSTOM`. - Maximum of 3 headers (map entries). - Header names (keys) must not match or start with any of the following (case-insensitive): host, content-length, transfer-encoding, connection,… */
export type PersonioWebhookPropertiesCustomHeadersInput = Record<
	string,
	string
>;

/** The description of the webhook configuration. */
export type PersonioWebhookPropertiesDescriptionInput = string;

/** Contains the list of enabled events. */
export type PersonioWebhookPropertiesEnabledEventsInput = Array<string>;

/** The token used to authenticate the request on the webhook's URL. The callback will include this exact value in the Authorization header for authentication. If a specific format is required (e.g., "Bearer" or "Basic"), please include the desired prefix (such as "Bearer " or "Basic ") at the… */
export type PersonioWebhookPropertiesTokenInput = string;

/** The url that should be called once a webhook event is fired. This should be an HTTPS endpoint. */
export type PersonioWebhookPropertiesUrlInput = string;

/** Details about how a single day within an absence period affects absence balance accounting. */
export type PersonioAbsencePeriodBreakdown = {
	/** The day which this breakdown describes, in the timezone referenced by the periods `timezone_id` field. */
	date?: string | null;
	/** The amount of time that is subtracted from the employee's absence balance as a result of this day in the absence period. This number takes into account the working days, hours and public holidays of the employee. For example it will be 0 on Saturdays and Sundays if the employee does not work at… */
	effective_duration?: {
		/** The effective duration of the period, in the units specified by `unit`. */
		value?: number | null;
		/** The units used in the `value` field. * DAY: `value` represents the effective duration as a fractional number of days such as 1.0 or 0.5. * MINUTE: `value` represents the effective duration as a number of minutes, such as 60 or 480 */
		unit?: string | null;
	} | null;
};

/** A period of time with an associated absence type. */
export type PersonioAbsencePeriodAc9e36ae1a = {
	/** A unique identifier for this period. */
	id?: string | null;
	person?: PersonioPersonId | null;
	/** This object represents the beginning of the absence period. The `starts_from` and `ends_at` fields specify the *calendar duration* of the absence period, without any consideration of a person's working schedule or public holidays. There are 3 different ways that this time range is handled: - For… */
	starts_from?: {
		date_time?: PersonioDateTimeWithoutTimezoneAc9e36ae1a | null;
		/** Determines whether this period starts from the first half or second half of the day. See the description of the `starts_from` field for a detailed explanation. */
		type?: string | null;
	} | null;
	/** This object represents the end of the absence period. It may be null for periods which are ongoing and do not have a defined end. For example, `ends_at` will generally be unknown for long term sick leave. */
	ends_at?: {
		date_time?: PersonioDateTimeWithoutTimezoneAc9e36ae1a | null;
		/** Determines whether this period ends after the first half or second half of the day. See the description of the `starts_from` field for a detailed explanation. */
		type?: string | null;
	} | null;
	/** A timezone ID string, as defined in https://www.iana.org/time-zones. The start and end dates of the period are specified in this timezone. */
	timezone_id?: string | null;
	/** A comment attached to this period. */
	comment?: string | null;
	absence_type?: PersonioAbsenceTypeId | null;
	approval?: PersonioApproval | null;
	/** The time at which this period was created. This is a UTC timestamp and is unrelated to the `timezone_id` field. */
	created_at?: string | null;
	/** The time at which this period was last updated. This is a UTC timestamp and is unrelated to the `timezone_id` field. */
	updated_at?: string | null;
};

/** A period of time with an associated absence type. */
export type PersonioAbsencePeriodD8d35b18f9 = {
	/** A unique identifier for this period. */
	id?: string | null;
	person?: PersonioPersonId | null;
	/** This object represents the beginning of the absence period. The `starts_from` and `ends_at` fields specify the *calendar duration* of the absence period, without any consideration of a person's working schedule or public holidays. There are 3 different ways that this time range is handled: - For… */
	starts_from?: {
		date_time?: PersonioDateTimeWithoutTimezoneD8d35b18f9 | null;
		/** Determines whether this period starts from the first half or second half of the day. See the description of the `starts_from` field for a detailed explanation. */
		type?: string | null;
	} | null;
	/** This object represents the end of the absence period. It may be null for periods which are ongoing and do not have a defined end. For example, `ends_at` will generally be unknown for long term sick leave. */
	ends_at?: {
		date_time?: PersonioDateTimeWithoutTimezoneD8d35b18f9 | null;
		/** Determines whether this period ends after the first half or second half of the day. See the description of the `starts_from` field for a detailed explanation. */
		type?: string | null;
	} | null;
	/** A timezone ID string, as defined in https://www.iana.org/time-zones. The start and end dates of the period are specified in this timezone. */
	timezone_id?: string | null;
	/** A comment attached to this period. */
	comment?: string | null;
	absence_type?: PersonioAbsenceTypeId | null;
	approval?: PersonioApproval | null;
	/** The time at which this period was created. This is a UTC timestamp and is unrelated to the `timezone_id` field. */
	created_at?: string | null;
	/** The time at which this period was last updated. This is a UTC timestamp and is unrelated to the `timezone_id` field. */
	updated_at?: string | null;
};

/** AbsenceType represents a classification of absence periods. */
export type PersonioAbsenceType = {
	/** A unique identifier for this absence type. */
	id?: string | null;
	/** The name of the absence type. */
	name?: string | null;
	/** The category of the absence type. */
	category?: string | null;
	/** The units used for measuring this type of absence. See `AbsencePeriod` time range documentation for details about how the absence type unit relates to valid and invalid time ranges for a period. * DAY: Absence periods of this type are specified in days or half days * HOUR: Absence periods of… */
	unit?: string | null;
};

/** ID of an Absence Type. */
export type PersonioAbsenceTypeId = {
	/** A unique identifier for an Absence Type. */
	id?: string | null;
};

/** The address of the legal entity. */
export type PersonioAddress = {
	/** The street name of the address. */
	street_name?: string | null;
	/** The house number of the address. */
	house_number?: string | null;
	/** The postal code of the address. */
	postal_code?: string | null;
	/** The city of the address. */
	city?: string | null;
	/** The state of the address. Must conform with ISO-3166-2 standard. */
	state?: string | null;
};

/** The type of the address. */
export type PersonioAddressType = string | null;

/** Recruiting application. */
export type PersonioApplication = {
	/** The unique identifier of an application. */
	id?: string | null;
	company?: PersonioCompanyRef | null;
	candidate?: PersonioCandidateRef | null;
	job?: PersonioJobRef | null;
	current_stage?: PersonioStage | null;
	/** Date when the application was submitted. */
	application_date?: string | null;
	channel?: PersonioChannel | null;
	/** Flag indicating if the application is anonymized. */
	is_anonymized?: boolean | null;
	/** List of hiring team members assigned to the application. */
	hiring_team?: Array<PersonioHiringTeamMember> | null;
	/** Creation date of an application record in Personio (may differ from `application_date`). */
	created_at?: {
		/** Timestamp with UTC offset. */
		'date-time'?: string | null;
		/** Provide a time zone ID that conforms to the [Time Zone Database](https://www.iana.org/time-zones). */
		timezone?: string | null;
	} | null;
	/** Last modification date of an application. */
	updated_at?: {
		/** Timestamp with UTC offset. */
		'date-time'?: string | null;
		/** Provide a time zone ID that conforms to the [Time Zone Database](https://www.iana.org/time-zones). */
		timezone?: string | null;
	} | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** Recruiting application. */
export type PersonioApplicationRef = {
	/** The unique identifier of an application. */
	id?: string | null;
	/** Date when the application was submitted. */
	application_date?: string | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** The application status and stage transition record. */
export type PersonioApplicationStageTransition = {
	stage?: PersonioStage | null;
	/** Date-time when application entered stage. */
	entered_at?: {
		/** Timestamp with UTC offset. */
		'date-time'?: string | null;
		/** Provide a time zone ID that conforms to the [Time Zone Database](https://www.iana.org/time-zones). */
		timezone?: string | null;
	} | null;
};

/** Information related to the approval status of a period. */
export type PersonioApproval = {
	/** The approval status of this period. * PENDING: This period is awaiting approval. * APPROVED: This period has been approved. * DELETION_PENDING: The creator of this period has deleted it. The deletion has not yet been approved. * SUBSTITUTE_REQUESTED: The creator of this period specified a… */
	status?: string | null;
};

/** Holds information about the number of employees assigned to the legal entity. */
export type PersonioAssignedEmployees = {
	/** The number of active assigned employees. */
	active?: number | null;
	/** The number of total assigned employees. */
	total?: number | null;
};

/** - Model of period entity. - Describes a period of work or break time associated with a person. */
export type PersonioAttendancePeriod16a1197f94 = {
	id?: string | null;
	/** An object reference for a Person. */
	person?: {
		id?: string | null;
	} | null;
	/** Field definition of attendance period types. */
	type?: string | null;
	/** Only applies to break periods. Auto generated periods are created by the system based on customer configured break rules. */
	is_auto_generated?: boolean | null;
	/** An object reference for approval details. */
	approval?: {
		/** Field definition of attendance period status. `EXPIRED` periods had their approval workflow abandoned before being confirmed or rejected, and will never be. */
		status?: string | null;
	} | null;
	/** Local Date time of when the period started. Null if exact time is unknown. Prefer [duration] if you are only interested in the period's duration. */
	start?: {
		date_time?: PersonioDateTimeWithoutTimezone16a1197f94 | null;
	} | null;
	/** Local Date time of when the period ended. Null for open-ended periods or if exact time is unknown. Prefer [duration] if you are only interested in the period's duration. */
	end?: {
		date_time?: PersonioDateTimeWithoutTimezone16a1197f94 | null;
	} | null;
	/** Duration of the period in RFC3339. Null for open-ended periods. Minimum 0, maximum 24h, seconds always 0. */
	duration?: string | null;
	/** The date that the work/break hours of this period are attributed to. This date can be different than both the date of the start and end time of this period, e.g. on overnight shifts. */
	attribution_date?: string | null;
	/** Date time property */
	created_at?: string | null;
	/** Date time property */
	updated_at?: string | null;
	comment?: string | null;
	/** For old periods or created via the V1 API, breaks were modeled as a duration within the work time instead of as separate break periods. This represents a legacy break's duration, in minutes. Omitted entirely when the period has no legacy break. Never present on break type periods. The legacy… */
	legacy_break?: number | null;
	/** Project object reference by ID. */
	project?: {
		id?: string | null;
	} | null;
};

/** - Model of period entity. - Describes a period of work or break time associated with a person. */
export type PersonioAttendancePeriod892660cdf5 = {
	id?: string | null;
	/** An object reference for a Person. */
	person?: {
		id?: string | null;
	} | null;
	/** Field definition of attendance period types. */
	type?: string | null;
	/** Only applies to break periods. Auto generated periods are created by the system based on customer configured break rules. */
	is_auto_generated?: boolean | null;
	/** An object reference for approval details. */
	approval?: {
		/** Field definition of attendance period status. `EXPIRED` periods had their approval workflow abandoned before being confirmed or rejected, and will never be. */
		status?: string | null;
	} | null;
	/** Local Date time of when the period started. Null if exact time is unknown. Prefer [duration] if you are only interested in the period's duration. */
	start?: {
		date_time?: PersonioDateTimeWithoutTimezone892660cdf5 | null;
	} | null;
	/** Local Date time of when the period ended. Null for open-ended periods or if exact time is unknown. Prefer [duration] if you are only interested in the period's duration. */
	end?: {
		date_time?: PersonioDateTimeWithoutTimezone892660cdf5 | null;
	} | null;
	/** Duration of the period in RFC3339. Null for open-ended periods. Minimum 0, maximum 24h, seconds always 0. */
	duration?: string | null;
	/** The date that the work/break hours of this period are attributed to. This date can be different than both the date of the start and end time of this period, e.g. on overnight shifts. */
	attribution_date?: string | null;
	/** Date time property */
	created_at?: string | null;
	/** Date time property */
	updated_at?: string | null;
	comment?: string | null;
	/** For old periods or created via the V1 API, breaks were modeled as a duration within the work time instead of as separate break periods. This represents a legacy break's duration, in minutes. Omitted entirely when the period has no legacy break. Never present on break type periods. The legacy… */
	legacy_break?: number | null;
	/** Project object reference by ID. */
	project?: {
		id?: string | null;
	} | null;
};

/** - Model of period entity. - Describes a period of work or break time associated with a person. */
export type PersonioAttendancePeriod8c3c686fbe = {
	id?: string | null;
	/** An object reference for a Person. */
	person?: {
		id?: string | null;
	} | null;
	/** Field definition of attendance period types. */
	type?: string | null;
	/** Only applies to break periods. Auto generated periods are created by the system based on customer configured break rules. */
	is_auto_generated?: boolean | null;
	/** An object reference for approval details. */
	approval?: {
		/** Field definition of attendance period status. `EXPIRED` periods had their approval workflow abandoned before being confirmed or rejected, and will never be. */
		status?: string | null;
	} | null;
	/** Local Date time of when the period started. Null if exact time is unknown. Prefer [duration] if you are only interested in the period's duration. */
	start?: {
		date_time?: PersonioDateTimeWithoutTimezone8c3c686fbe | null;
	} | null;
	/** Local Date time of when the period ended. Null for open-ended periods or if exact time is unknown. Prefer [duration] if you are only interested in the period's duration. */
	end?: {
		date_time?: PersonioDateTimeWithoutTimezone8c3c686fbe | null;
	} | null;
	/** Duration of the period in RFC3339. Null for open-ended periods. Minimum 0, maximum 24h, seconds always 0. */
	duration?: string | null;
	/** The date that the work/break hours of this period are attributed to. This date can be different than both the date of the start and end time of this period, e.g. on overnight shifts. */
	attribution_date?: string | null;
	/** Date time property */
	created_at?: string | null;
	/** Date time property */
	updated_at?: string | null;
	comment?: string | null;
	/** For old periods or created via the V1 API, breaks were modeled as a duration within the work time instead of as separate break periods. This represents a legacy break's duration, in minutes. Omitted entirely when the period has no legacy break. Never present on break type periods. The legacy… */
	legacy_break?: number | null;
	/** Project object reference by ID. */
	project?: {
		id?: string | null;
	} | null;
};

/** The data type of the attribute (e.g., string, option, date, decimal). */
export type PersonioAttributeDataType = string;

/** The method used to summarize attribute values (e.g., avg, sum, count). */
export type PersonioAttributeSummarizeBy = string;

/** The bank details of the legal entity. */
export type PersonioBankDetails = {
	/** The IBAN of the bank details. */
	iban?: string | null;
	/** The BIC of the bank details. */
	bic?: string | null;
	/** The full name of the account holder of the bank details. */
	account_holder?: string | null;
} | null;

/** Recruiting candidate object (aka 'applicant'). */
export type PersonioCandidate = {
	/** The unique identifier of a candidate. */
	id?: string | null;
	/** The company, the candidate's application is for. */
	company?: {
		/** The unique identifier of a company. */
		id?: string | null;
	} | null;
	applications?: Array<PersonioApplicationRef> | null;
	/** The Candidate's first name. */
	first_name?: string | null;
	/** The Candidate's last name. */
	last_name?: string | null;
	/** The Candidate's email. */
	email?: string | null;
	/** The Candidate's gender. */
	gender?: string | null;
	/** The Candidate's birth date. */
	birthday?: string | null;
	/** The Candidate's phone number. */
	phone?: string | null;
	/** The Candidate's location. */
	location?: string | null;
	/** The Candidate's availability. */
	available_from?: string | null;
	/** The Candidate's link to LinkedIn profile. */
	linkedin_profile?: string | null;
	/** Creation date of a candidate. */
	created_at?: string | null;
	/** Last modification date of a candidate. */
	updated_at?: string | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** Recruiting candidate object (aka 'applicant'). */
export type PersonioCandidateRef = {
	/** The unique identifier of a candidate. */
	id?: string | null;
	/** The Candidate's first name. */
	first_name?: string | null;
	/** The Candidate's last name. */
	last_name?: string | null;
	/** The Candidate's gender. */
	gender?: string | null;
	/** The Candidate's email. */
	email?: string | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** Recruiting category. */
export type PersonioCategory = {
	/** The unique identifier of a category. */
	id?: string | null;
	company?: PersonioCompanyRef | null;
	/** The name of a category. */
	name?: string | null;
	/** Ordered list of recruiting stages for this category. */
	stages?: Array<PersonioStage> | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** The job category minimalized object. */
export type PersonioCategoryRef = {
	/** The unique identifier of a job category. */
	id?: string | null;
	/** The name of a job category. */
	name?: string | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** Application source Recruiting channel. */
export type PersonioChannel = {
	/** The unique identifier of a recruiting channel. */
	id?: string | null;
	/** The given name a recruiting channel. */
	name?: string | null;
};

/** The type of chart used in the report (e.g., treemap, bar, column, donut, line, table). */
export type PersonioChartType = string;

/** The company object. */
export type PersonioCompanyRef = {
	/** The unique identifier of a company. */
	id?: string | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** Compensation Schema. */
export type PersonioCompensation = {
	/** ID of the compensation. */
	id?: string | null;
	person?: {
		id?: string | null;
	} | null;
	legal_entity?: {
		id?: string | null;
	} | null;
	type?: PersonioType | null;
	/** The effective start date of the compensation. */
	effective_from?: string | null;
	amount?: PersonioMonetaryAmount | null;
	/** The payout interval of the compensation. */
	interval?: string | null;
	/** number of hours that the employee is expected to work per week. Available for FIXED_SALARY types. */
	weekly_working_hours?: number | null;
	/** number of hours per week that is considered full time for the employees. Available for FIXED_SALARY types. */
	full_time_weekly_working_hours?: number | null;
};

/** Compensation Type schema. */
export type PersonioCompensationType = {
	/** UUID of the Compensation Type. */
	id?: string | null;
	/** Name given to the Compensation Type. */
	name?: string | null;
	/** Payout frequency of the compensations of this type. FIXED_SALARY is the usual monthly or yearly salary. HOURLY_SALARY is the rate of the hour. ONE_TIME or RECURRING are bonuses and extra payments. */
	category?: string | null;
};

/** The contact person of the legal entity. */
export type PersonioContactPerson = {
	salutation?: PersonioSalutation | null;
	/** The full name of the contact person. */
	full_name?: string | null;
	/** The email address of the contact person. */
	email?: string | null;
	/** The phone number of the contact person. */
	phone?: string | null;
	/** The fax number of the contact person. */
	fax?: string | null;
} | null;

/** Represents a paginated list of cost centers. */
export type PersonioCostCenterListResponse2d9c69a5f5 = {
	/** List of cost centers. */
	_data?: Array<PersonioCostCenter2d9c69a5f5> | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** Cost center schema */
export type PersonioCostCenter12e080228b = {
	/** The unique identifier for the `cost_center`. */
	id?: string | null;
	/** The weight of the `cost_center`. */
	weight?: number | null;
};

/** Represents a cost center in the organization. */
export type PersonioCostCenter2d9c69a5f5 = {
	/** The unique identifier of the cost center. */
	id?: string | null;
	/** The name of the cost center. */
	name?: string | null;
};

/** Cost center schema */
export type PersonioCostCenter709472fefe = {
	/** The unique identifier for the `cost_center`. */
	id?: string | null;
	/** The weight of the `cost_center`. */
	weight?: number | null;
};

/** Compensation Type creation schema payload. */
export type PersonioCreateCompensation = {
	person?: {
		id?: string | null;
	} | null;
	/** The corresponding compensation. See [Compensation Types](https://developer.personio.de/reference/post_v2-compensations) for more details. */
	type?: {
		id?: string | null;
	} | null;
	/** The amount of money in the currencies numeric unit, with up to two decimal places. For example, in case currency is EUR: * 20.50 - Twenty Euro and Fifty cents */
	value?: number | null;
	currency?: PersonioCurrency | null;
	/** The effective start date of the compensation. */
	effective_from?: string | null;
	/** The payout interval of the compensation. This field is ignored for ONE_TIME compensations. For all other compensation types, it is mandatory and the request is rejected with a 400 error if it is omitted. If the interval is YEARLY, the payout month will be the same as the one specified in the… */
	interval?: string | null;
	/** An optional comment about this compensation. */
	comment?: string | null;
};

/** The response object when creating a Person and Employment. */
export type PersonioCreatePersonResponse = {
	/** The id of the created Person. */
	id?: string | null;
	/** A list of ids of created Employments. */
	employments?: Array<{
		/** The id of the created Employment. */
		id?: string | null;
	}> | null;
	_meta?: {
		links?: {
			self?: string | null;
		} | null;
	} | null;
};

/** Supported currency following the _ISO-4217_ standard. */
export type PersonioCurrency = string;

/** The id of the date attribute to use for the point in time and time range filters. If not specified, the query will use the date field associated with the queried metric / attribute. Which is the validity period for the periodic snapshot metrics, the transaction date for the transactional metrics… */
export type PersonioDateField = string;

/** Required if date_range_option is custom. */
export type PersonioDateRange = {
	from?: string | null;
	to?: string | null;
};

/** An RFC3339 date and timestamp without a timezone offset. */
export type PersonioDateTimeWithoutTimezone16a1197f94 = string;

/** An RFC3339 date and timestamp without a timezone offset. */
export type PersonioDateTimeWithoutTimezone892660cdf5 = string;

/** An RFC3339 date and timestamp without a timezone offset. */
export type PersonioDateTimeWithoutTimezone8c3c686fbe = string;

/** An RFC3339 date and timestamp without a timezone offset. */
export type PersonioDateTimeWithoutTimezoneAc9e36ae1a = string;

/** An RFC3339 date and timestamp without a timezone offset. */
export type PersonioDateTimeWithoutTimezoneD8d35b18f9 = string;

/** The company department object. */
export type PersonioDepartmentRef = {
	/** The unique identifier of a department. */
	id?: string | null;
	/** The name of a department. */
	name?: string | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** Document schema */
export type PersonioDocument = {
	/** The identifier for the Document. */
	id?: string | null;
	/** The name of the Document. */
	name?: string | null;
	/** A customisable date field for the Document. Documents will be ordered in Personio according to this date. */
	date?: string | null;
	/** The comment associated with the Document. */
	comment?: string | null;
	/** The category that the Document belongs to. */
	category?: {
		/** ID of the category. */
		id?: string | null;
	} | null;
	/** The owner of the document. */
	owner?: {
		/** The ID of the owner. */
		id?: string | null;
	} | null;
	/** The MIME type of the Document. */
	document_type?: string | null;
	/** The size of the Document in bytes. */
	size?: number | null;
	/** The date/time the Document was created at. */
	created_at?: string | null;
	/** Information related to the virus scanning of the Document. */
	virus_scan?: {
		/** The virus scan status of the Document. If no viruses have been detected, the status will be 'safe'. If a virus has been detected, the status will be 'unsafe'. If the virus scan has not yet completed, the status will be 'unknown'. */
		status?: string | null;
	} | null;
	/** Information related to e-signature requests for the Document. */
	esignature?: {
		/** The status of e-signature requests associated with the Document. */
		status?: string | null;
	} | null;
};

/** Employment schema */
export type PersonioEmployment12e080228b = {
	/** The unique identifier for the `employment`. */
	id?: string | null;
	position?: {
		/** The title of the `position`. */
		title?: string | null;
	} | null;
	/** The status of the employment. Only listed values are valid. */
	status?: string | null;
	/** The total amount of weekly working hours. */
	weekly_working_hours?: number | null;
	/** The number of hours per week that is considered full time for the employment. */
	full_time_weekly_working_hours?: number | null;
	/** The date that marks the end of the probation period. */
	probation_end_date?: string | null;
	/** The date that marks the start of the employment. */
	employment_start_date?: string | null;
	/** The date that marks the end of the employment. */
	employment_end_date?: string | null;
	/** The employment type. Only listed values are valid. */
	type?: string | null;
	/** The date the contract ends for this employment. */
	contract_end_date?: string | null;
	/** The date and time this employment was created in Personio. */
	created_at?: string | null;
	/** The date and time this employment was last updated in Personio. */
	updated_at?: string | null;
	supervisor?: {
		/** The unique identifier for the supervisor. */
		id?: string | null;
	} | null;
	office?: {
		/** The unique identifier for the `office`. */
		id?: string | null;
	} | null;
	/** All Org Units, i.e. department and team, directly associated with the employment. */
	org_units?: Array<PersonioOrgUnit12e080228b> | null;
	person?: {
		/** The unique identifier for the `person`. */
		id?: string | null;
	} | null;
	termination?: PersonioTermination | null;
	/** The list of cost centers this employment is attached to. */
	cost_centers?: Array<PersonioCostCenter12e080228b> | null;
	legal_entity?: {
		/** The unique identifier for the employment legal entity. */
		id?: string | null;
	} | null;
	/** The `job` associated with the employment. */
	job?: {
		/** The unique identifier for the `job`. */
		id?: string | null;
	} | null;
	/** This field is deprecated, use instead the legal entity. */
	sub_company?: {
		/** The unique identifier for the employment sub-company. */
		id?: string | null;
	} | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** Employment schema */
export type PersonioEmployment709472fefe = {
	/** The unique identifier for the `employment`. */
	id?: string | null;
	position?: {
		/** The title of the `position`. */
		title?: string | null;
	} | null;
	/** The status of the employment. Only listed values are valid. */
	status?: string | null;
	/** The total amount of weekly working hours. */
	weekly_working_hours?: number | null;
	/** The number of hours per week that is considered full time for the employment. */
	full_time_weekly_working_hours?: number | null;
	/** The date that marks the end of the probation period. */
	probation_end_date?: string | null;
	/** The date that marks the start of the employment. */
	employment_start_date?: string | null;
	/** The date that marks the end of the employment. */
	employment_end_date?: string | null;
	/** The employment type. Only listed values are valid. */
	type?: string | null;
	/** The date the contract ends for this employment. */
	contract_end_date?: string | null;
	/** The date and time this employment was created in Personio. */
	created_at?: string | null;
	/** The date and time this employment was last updated in Personio. */
	updated_at?: string | null;
	supervisor?: {
		/** The unique identifier for the supervisor. */
		id?: string | null;
	} | null;
	office?: {
		/** The unique identifier for the `office`. */
		id?: string | null;
	} | null;
	/** All Org Units, i.e. department and team, directly associated with the employment. */
	org_units?: Array<PersonioOrgUnit709472fefe> | null;
	person?: {
		/** The unique identifier for the `person`. */
		id?: string | null;
	} | null;
	termination?: PersonioTermination | null;
	/** The list of cost centers this employment is attached to. */
	cost_centers?: Array<PersonioCostCenter709472fefe> | null;
	legal_entity?: {
		/** The unique identifier for the employment legal entity. */
		id?: string | null;
	} | null;
	/** The `job` associated with the employment. */
	job?: {
		/** The unique identifier for the `job`. */
		id?: string | null;
	} | null;
	/** This field is deprecated, use instead the legal entity. */
	sub_company?: {
		/** The unique identifier for the employment sub-company. */
		id?: string | null;
	} | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** The type of comparison conditions to be performed. */
export type PersonioFilterCondition = string;

/** A group of filter items to be used in the report conditions. */
export type PersonioFilterGroup = {
	/** Specifies the logical operator for combining filters within this group. */
	operator?: string | null;
	/** An array that can contain other FilterGroups or individual FilterItems. */
	filters?: Array<PersonioFilterItem | PersonioFilterGroup> | null;
};

/** A single filter item to be used in the report conditions. */
export type PersonioFilterItem = {
	/** The attribute id on which the filter is applied. */
	id?: string | null;
	value?: {
		condition?: PersonioFilterCondition | null;
		/** The value to compare against. Type depends on the FilterCondition and attribute type. */
		value?: Record<string, PersonioJsonValue> | null;
	} | null;
};

/** The response object for retrieving a specific report, including configuration and data. */
export type PersonioGetReportResponse = {
	report_config?: PersonioReportConfig | null;
	/** array of report data rows */
	_data?: Array<PersonioReportRow> | null;
	_meta?: {
		links?: {
			self?: string | null;
			next?: string | null;
		} | null;
		/** meta information of each data column. */
		columns?: Array<{
			name?: string | null;
			display?: string | null;
			type?: PersonioMetaType | null;
		}> | null;
	} | null;
};

/** A summarised view of the Global Grade that the Job is associated with. */
export type PersonioGlobalGrade = {
	id?: PersonioGlobalGradeId | null;
	name?: PersonioGlobalGradeName | null;
};

/** The unique identifier of the Global Grade. */
export type PersonioGlobalGradeId = string;

/** The name of the Global Grade. */
export type PersonioGlobalGradeName = string;

/** Specifies the time interval for grouping report results (e.g., days, weeks, months). */
export type PersonioGroupByTime = string;

/** Hiring team member object. */
export type PersonioHiringTeamMember = {
	person?: PersonioPersonRef | null;
	role?: PersonioRecruitingRoleRef | null;
};

/** Historical report configuration options for tracking changes over time */
export type PersonioHistoricalReportConfig = {
	/** Sort configuration for the historical report */
	sort_bys?: Array<PersonioReportField> | null;
	filter_group?: PersonioFilterGroup | null;
	time_frame_config?: PersonioReportTimeframe | null;
	people_identifiers?: PersonioPeopleIdentifiers | null;
	/** Setting for showing/hiding the "effective_date" column */
	show_effective_date_column?: boolean | null;
	/** Array of attributes to include in the historical report */
	attributes?: Array<PersonioTableQueryColumn> | null;
	/** Group by configuration for the historical report */
	group_bys?: Array<PersonioReportField> | null;
};

/** A holiday that applies to a person on a given date. */
export type PersonioHoliday = {
	/** A unique identifier for this holiday of this person. */
	id?: string | null;
	person?: PersonioPersonId | null;
	/** The date of the holiday. */
	date?: string | null;
	/** The name of the holiday. */
	name?: string | null;
	/** Which part of the day the holiday covers. * FULL_DAY: The whole day. * FIRST_HALF: The first half of the day. * SECOND_HALF: The second half of the day. * UNKNOWN_HALF: Half of the day, but not which half. Holidays set up as half days before the part of the day could be chosen. */
	duration?: string | null;
	/** Who defines the holiday. * PUBLIC: A public holiday, defined by the government or authorities. * CUSTOM: A holiday defined by the company. */
	category?: string | null;
};

/** The industry sector of the legal entity. */
export type PersonioIndustrySector = string | null;

/** A summarised view of the Job Family that the Job belongs to. */
export type PersonioJobFamily = {
	id?: PersonioJobFamilyId | null;
	name?: PersonioJobFamilyName | null;
};

/** The unique identifier of the Job Family. */
export type PersonioJobFamilyId = string;

/** The name of the Job Family. */
export type PersonioJobFamilyName = string;

/** The unique identifier of the Job. */
export type PersonioJobId = string;

/** A summarised view of the Job Level that the Job is associated with. */
export type PersonioJobLevel = {
	id?: PersonioJobLevelId | null;
	name?: PersonioJobLevelName | null;
};

/** The unique identifier of the Job Level. */
export type PersonioJobLevelId = string;

/** The name of the Job Level. */
export type PersonioJobLevelName = string;

/** Represents a paginated list of Jobs. */
export type PersonioJobListResponse22fe038a9a = {
	/** List of Jobs. */
	_data?: Array<PersonioJob22fe038a9a> | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
export type PersonioJobListResponse2bbf30b1b6PropertiesMeta = {
	links?: Record<
		string,
		{
			href?: string | null;
		}
	> | null;
};

/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
export type PersonioJobListResponse438f5ae61ePropertiesMeta = {
	links?: Record<
		string,
		{
			href?: string | null;
		}
	> | null;
};

/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
export type PersonioJobListResponseB7f175eb99PropertiesMeta = {
	links?: Record<
		string,
		{
			href?: string | null;
		}
	> | null;
};

/** The name of the Job. */
export type PersonioJobName = string;

/** Recruiting job object. */
export type PersonioJobRef = {
	/** The unique identifier of a Job. */
	id?: string | null;
	department?: PersonioDepartmentRef | null;
	/** Job title. */
	name?: string | null;
	/** Job category. */
	category?: string | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** A single Job response wrapper. */
export type PersonioJobResponse2bbf30b1b6 = {
	_data?: PersonioJob2bbf30b1b6 | null;
	_meta?: PersonioJobListResponse2bbf30b1b6PropertiesMeta | null;
};

/** A summarised view of the Job Track that the Job is associated with. */
export type PersonioJobTrack = {
	id?: PersonioJobTrackId | null;
	name?: PersonioJobTrackName | null;
};

/** The unique identifier of the Job Track. */
export type PersonioJobTrackId = string;

/** The name of the Job Track. */
export type PersonioJobTrackName = string;

/** Defines a Job. */
export type PersonioJob22fe038a9a = {
	id?: PersonioJobId | null;
	name?: PersonioJobName | null;
	job_family?: PersonioJobFamily | null;
	level?: PersonioJobLevel | null;
	job_track?: PersonioJobTrack | null;
	global_grade?: PersonioGlobalGrade | null;
	/** IDs of the Salary Bands associated with the Job. Empty if the Job has no associated Salary Bands. Use these IDs to retrieve full Salary Band details via `GET /v2/salary-bands`. */
	salary_band_ids?: Array<PersonioSalaryBandId> | null;
};

/** Defines a Job. */
export type PersonioJob2bbf30b1b6 = {
	id?: PersonioJobId | null;
	name?: PersonioJobName | null;
	job_family?: PersonioJobFamily | null;
	level?: PersonioJobLevel | null;
	job_track?: PersonioJobTrack | null;
	global_grade?: PersonioGlobalGrade | null;
	/** IDs of the Salary Bands associated with the Job. Empty if the Job has no associated Salary Bands. Use these IDs to retrieve full Salary Band details via `GET /v2/salary-bands`. */
	salary_band_ids?: Array<PersonioSalaryBandId> | null;
};

/** Recruiting job object. */
export type PersonioJob3053baffda = {
	/** The unique identifier of a Job. */
	id?: string | null;
	department?: PersonioDepartmentRef | null;
	company?: PersonioCompanyRef | null;
	/** Job title. */
	name?: string | null;
	category?: PersonioCategoryRef | null;
	/** List of hiring team members assigned to the job. */
	hiring_team?: Array<PersonioHiringTeamMember> | null;
	/** Creation date of a job. */
	created_at?: {
		/** Timestamp with UTC offset. */
		'date-time'?: string | null;
		/** Provide a time zone ID that conforms to the [Time Zone Database](https://www.iana.org/time-zones). */
		timezone?: string | null;
	} | null;
	/** Last modification date of a job. */
	updated_at?: {
		/** Timestamp with UTC offset. */
		'date-time'?: string | null;
		/** Provide a time zone ID that conforms to the [Time Zone Database](https://www.iana.org/time-zones). */
		timezone?: string | null;
	} | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** Recruiting job object. */
export type PersonioJob88de5109f2 = {
	/** The unique identifier of a Job. */
	id?: string | null;
	department?: PersonioDepartmentRef | null;
	company?: PersonioCompanyRef | null;
	/** Job title. */
	name?: string | null;
	category?: PersonioCategoryRef | null;
	/** List of hiring team members assigned to the job. */
	hiring_team?: Array<PersonioHiringTeamMember> | null;
	/** Creation date of a job. */
	created_at?: {
		/** Timestamp with UTC offset. */
		'date-time'?: string | null;
		/** Provide a time zone ID that conforms to the [Time Zone Database](https://www.iana.org/time-zones). */
		timezone?: string | null;
	} | null;
	/** Last modification date of a job. */
	updated_at?: {
		/** Timestamp with UTC offset. */
		'date-time'?: string | null;
		/** Provide a time zone ID that conforms to the [Time Zone Database](https://www.iana.org/time-zones). */
		timezone?: string | null;
	} | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** Legal Entity schema. */
export type PersonioLegalEntity = {
	/** The ID of the legal entity. */
	id?: string | null;
	status?: PersonioLegalEntityStatus | null;
	/** Whether this is the main legal entity or not. This field is deprecated and will be removed in the next version. */
	is_main?: boolean | null;
	/** Legal entity creation date. */
	valid_from?: string | null;
	assigned_employees?: PersonioAssignedEmployees | null;
	/** The country of the the legal entity. Must conform with ISO 3166 alpha-2 country code standard. */
	country?: string | null;
	/** The name of the legal entity. */
	name?: string | null;
	type?: PersonioLegalEntityType | null;
	/** The company registration number. */
	registration_number?: string | null;
	industry_sector?: PersonioIndustrySector | null;
	/** The email address of the legal entity. */
	email?: string | null;
	/** The phone number of the legal entity. */
	phone?: string | null;
	address?: PersonioAddress | null;
	contact_person?: PersonioContactPerson | null;
	bank_details?: PersonioBankDetails | null;
	mailing_address?: PersonioMailingAddress | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** The status of the legal entity. */
export type PersonioLegalEntityStatus = string;

/** The type of the legal entity. */
export type PersonioLegalEntityType = string | null;

/** The mailing address of the legal entity. */
export type PersonioMailingAddress = {
	/** The street name of the address. */
	street_name?: string | null;
	/** The house number of the address. */
	house_number?: string | null;
	/** The postal code of the address. */
	postal_code?: string | null;
	/** The city of the address. */
	city?: string | null;
	/** The name of the receiver of the mail. */
	name?: string | null;
	/** The additional info of the address. */
	additional_info?: string | null;
	address_type?: PersonioAddressType | null;
	/** The country of the address (which might differ from the LE country). Must conform with ISO 3166 alpha-2 country code standard. */
	country?: string | null;
	/** The post office box number. */
	po_box_number?: string | null;
} | null;

/** The data type of a metadata field in the report schema. */
export type PersonioMetaType = string;

/** Monetary Amount schema containing the value and the currency. */
export type PersonioMonetaryAmount = {
	/** The currency code as defined in ISO-4217. */
	currency?: string | null;
	/** The amount of money in the currencies numeric unit. For example, in case currency is EUR: * 20.50 - Twenty Euro and Fifty cents */
	value?: number | null;
};

/** Response for monetary attributes. */
export type PersonioMonetaryResponse = {
	currency?: string | null;
	monetary_value?: number | null;
};

/** Response for numeric attributes. */
export type PersonioNumericAttributeResponse = {
	number?: number | null;
};

/** Response for option attributes. */
export type PersonioOptionsResponse = {
	options?: Array<PersonioOptionsResponseOptionsInner> | null;
};

export type PersonioOptionsResponseOptionsInner = {
	key?: string | null;
	value?: string | null;
};

/** The abbreviation of this OrgUnit. */
export type PersonioOrgUnitAbbreviation = string;

/** The creation time of this org unit. */
export type PersonioOrgUnitCreateTime = string;

/** The description of this OrgUnit. */
export type PersonioOrgUnitDescription = string;

/** The Internal ID of this OrgUnit. */
export type PersonioOrgUnitId = string;

/** A person leading an Org Unit. */
export type PersonioOrgUnitLead = {
	/** The unique identifier of the person who leads this Org Unit. */
	id?: string | null;
};

/** The leads of this Org Unit, ordered by the time they were assigned. Returned only by the single-resource endpoint. */
export type PersonioOrgUnitLeads = Array<PersonioOrgUnitLead>;

/** The name of this OrgUnit. */
export type PersonioOrgUnitName = string;

/** The ordered Org Unit (all-details) chain starting from the requested Org Unit's parent. */
export type PersonioOrgUnitParentChain = Array<PersonioParentOrgUnit>;

/** The ID of the parent of this org unit. */
export type PersonioOrgUnitParentId = string;

/** The resource link of this OrgUnit. */
export type PersonioOrgUnitResourceUri = string;

/** A summarised view of an Org Unit, as returned in list responses. */
export type PersonioOrgUnitSummary = {
	id?: PersonioOrgUnitId | null;
	type?: PersonioOrgUnitType | null;
	name?: PersonioOrgUnitName | null;
	resource_uri?: PersonioOrgUnitResourceUri | null;
	abbreviation?: PersonioOrgUnitAbbreviation | null;
	description?: PersonioOrgUnitDescription | null;
	parent_id?: PersonioOrgUnitParentId | null;
	create_time?: PersonioOrgUnitCreateTime | null;
	/** The ordered list of ancestor Org Unit IDs, starting from the immediate parent up to the root. */
	parent_chain?: Array<PersonioOrgUnitId> | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** The type of this OrgUnit. Currently supporting team and department. */
export type PersonioOrgUnitType = string;

/** The Org Unit schema */
export type PersonioOrgUnit12e080228b = {
	/** The type of the Org Unit, e.g. team or department. */
	type?: string | null;
	/** The Internal ID of the Org Unit. */
	id?: string | null;
};

/** The Org Unit schema */
export type PersonioOrgUnit709472fefe = {
	/** The type of the Org Unit, e.g. team or department. */
	type?: string | null;
	/** The Internal ID of the Org Unit. */
	id?: string | null;
};

/** Defines a Org Unit. */
export type PersonioOrgUnitEd5f494e7a = {
	id?: PersonioOrgUnitId | null;
	type?: PersonioOrgUnitType | null;
	name?: PersonioOrgUnitName | null;
	resource_uri?: PersonioOrgUnitResourceUri | null;
	abbreviation?: PersonioOrgUnitAbbreviation | null;
	description?: PersonioOrgUnitDescription | null;
	parent_id?: PersonioOrgUnitParentId | null;
	create_time?: PersonioOrgUnitCreateTime | null;
	parent_chain?: PersonioOrgUnitParentChain | null;
	leads?: PersonioOrgUnitLeads | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** Defines a Parent Org Unit. */
export type PersonioParentOrgUnit = {
	id?: PersonioOrgUnitId | null;
	type?: PersonioOrgUnitType | null;
	name?: PersonioOrgUnitName | null;
	resource_uri?: PersonioOrgUnitResourceUri | null;
	abbreviation?: PersonioOrgUnitAbbreviation | null;
	description?: PersonioOrgUnitDescription | null;
	parent_id?: string | null;
	create_time?: PersonioOrgUnitCreateTime | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** Array of attributes that are used for people identification, e.g. ["first_name","last_name"] */
export type PersonioPeopleIdentifiers = Array<{
	/** The attribute name used for identification */
	attribute?: string | null;
}>;

/** Response for percentage attributes. */
export type PersonioPercentageAttributeResponse = {
	percentage?: number | null;
};

/** Reference object to the Persons Employments */
export type PersonioPersonEmploymentResponse = {
	id?: string | null;
};

/** ID of a Person. */
export type PersonioPersonId = {
	/** A unique identifier for a Person. */
	id?: string | null;
};

/** The person object. */
export type PersonioPersonRef = {
	/** The unique identifier of a person. */
	id?: string | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** Person schema example */
export type PersonioPerson1af134577d = {
	/** The unique identifier for the `Person` */
	id?: string | null;
	/** The email address this Person is connected with. The email is unique per Person, and the same Person can hold different Employments sharing the same email. */
	email?: string | null;
	/** The timestamp of when the person was created in UTC */
	created_at?: string | null;
	/** The timestamp of when the person was updated in UTC */
	updated_at?: string | null;
	/** The first name of the person */
	first_name?: string | null;
	/** The last name of the person */
	last_name?: string | null;
	/** The preferred name of the person */
	preferred_name?: string | null;
	/** The gender of the person */
	gender?: string | null;
	/** The person's profile picture */
	profile_picture?: {
		/** The URL of the person's profile picture */
		url?: string | null;
	} | null;
	/** The status of the person that is derived from the status of the latest person's employment. The person status will be set to ACTIVE if the current employment has ACTIVE, LEAVE or ONBOARDING status, otherwise the person status will be set to INACTIVE. Please use employment status to get more fine… */
	status?: string | null;
	custom_attributes?: Array<{
		/** The unique identifier for this `custom_attribute`. */
		id?: string | null;
		/** The type of the custom attribute. Only listed values are valid. */
		type?: string | null;
		/** The global identifier for this attribute. This value is unique and can be set to a selected value at the creation of the custom attribute. */
		global_id?: string | null;
		/** The label defined for this attribute. */
		label?: string | null;
		value?:
			| (string | Array<string> | Array<Record<string, PersonioJsonValue>>)
			| null;
	}> | null;
	employments?: Array<PersonioPersonEmploymentResponse> | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** Person schema example */
export type PersonioPerson23886fe4b4 = {
	/** The unique identifier for the `Person` */
	id?: string | null;
	/** The email address this Person is connected with. The email is unique per Person, and the same Person can hold different Employments sharing the same email. */
	email?: string | null;
	/** The timestamp of when the person was created in UTC */
	created_at?: string | null;
	/** The timestamp of when the person was updated in UTC */
	updated_at?: string | null;
	/** The first name of the person */
	first_name?: string | null;
	/** The last name of the person */
	last_name?: string | null;
	/** The preferred name of the person */
	preferred_name?: string | null;
	/** The gender of the person */
	gender?: string | null;
	/** The person's profile picture */
	profile_picture?: {
		/** The URL of the person's profile picture */
		url?: string | null;
	} | null;
	/** The status of the person that is derived from the status of the latest person's employment. The person status will be set to ACTIVE if the current employment has ACTIVE, LEAVE or ONBOARDING status, otherwise the person status will be set to INACTIVE. Please use employment status to get more fine… */
	status?: string | null;
	custom_attributes?: Array<{
		/** The unique identifier for this `custom_attribute`. */
		id?: string | null;
		/** The type of the custom attribute. Only listed values are valid. */
		type?: string | null;
		/** The global identifier for this attribute. This value is unique and can be set to a selected value at the creation of the custom attribute. */
		global_id?: string | null;
		/** The label defined for this attribute. */
		label?: string | null;
		value?:
			| (string | Array<string> | Array<Record<string, PersonioJsonValue>>)
			| null;
	}> | null;
	employments?: Array<PersonioPersonEmploymentResponse> | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

/** - Model of project entity. - Describes a project that can be associated with an attendance period. */
export type PersonioProject = {
	id?: string | null;
	/** Name of the project. */
	name?: string | null;
	/** Status of the project. */
	status?: string | null;
	/** Optional project code. This field needs to be unique across all projects (regardless of top level or sub project). It can be used as a reference to the projects in another system. */
	project_code?: string | null;
	/** Optional project description. */
	description?: string | null;
	/** Optional cost center ID pointing to an existing Personio cost center ID. */
	cost_center?: {
		id?: string | null;
	} | null;
	/** Flag to assign the project to all employees. Projects assigned to all employees can't have members. If set to true, every employee in the company is able to track time against this project. If set to false, only members of the project can track time against this project. */
	assigned_to_all?: boolean | null;
	/** Optional parent project reference by Personio project ID. Sub projects can't be the parent of another sub project (at most one level of nesting). */
	parent_project?: {
		id?: string | null;
	} | null;
	/** An optional start date of the project (inclusive). */
	start?: {
		date?: string | null;
	} | null;
	/** An optional end date of the project (exclusive). */
	end?: {
		date?: string | null;
	} | null;
	/** Flag to mark project as billable. */
	billable?: boolean | null;
	/** Optional client name for the project. */
	client_name?: string | null;
	/** Optional project type. This is a free text field defined by the customer. */
	project_type?: string | null;
	/** Date and time when the project was created. */
	created_at?: string | null;
	/** Date and time when the project was last updated. */
	updated_at?: string | null;
	/** Total tracked minutes for the project and its subprojects. Rejected periods are not included. This field is only set when explicitly requested in the `include` parameter. */
	tracked_minutes?: number | null;
	/** Total tracked minutes for the project's subprojects. Rejected periods are not included. This field is only set when explicitly requested in the `include` parameter. */
	sub_projects_tracked_minutes?: number | null;
	/** Number of subprojects. This field is only set when explicitly requested in the `include` parameter. */
	sub_projects_count?: number | null;
	/** Number of tracked periods for the project and its subprojects. Attendance periods are counted even if they are rejected. This field is only set when explicitly requested in the `include` parameter. */
	tracked_periods_count?: number | null;
};

/** - Model of project member entity. - Describes a person assigned to a project. */
export type PersonioProjectMember = {
	/** An object reference for a Person. */
	person?: {
		id?: string | null;
	} | null;
};

/** The recruiting role object. */
export type PersonioRecruitingRoleRef = {
	/** The name of a role. */
	name?: string | null;
};

/** The API response object containing a list of available report attributes that can be used in report creation, along with associated metadata such as attribute domains. */
export type PersonioReportAttributesResponse = {
	_data?: Array<PersonioReportsAttributeData> | null;
};

/** Configuration for a single column in the report */
export type PersonioReportColumn = {
	attribute?: string | null;
	summarize_by?: PersonioAttributeSummarizeBy | null;
	/** Name to be displayed in the table header for this column */
	column_name?: string | null;
};

/** Configuration details for a specific report, including its name, title, description, and report-specific settings such as chart type, metrics, and filters. */
export type PersonioReportConfig = {
	name?: string | null;
	title?: string | null;
	description?: string | null;
	config?: PersonioReportConfigDetails | null;
	historical_report?: PersonioHistoricalReportConfig | null;
};

/** Detailed configuration options for report generation, including base attributes, metrics, summarization methods, table settings, segmentation, sorting, filters, and time-based configurations. */
export type PersonioReportConfigDetails = {
	/** Title of the report */
	title?: string | null;
	visualization_type?: PersonioVisualizationType | null;
	timerange?: PersonioReportTimeframe | null;
	/** The columns to be displayed in the chart/table */
	columns?: Array<PersonioReportColumn> | null;
	/** Sort configuration for the chart/table */
	sort_bys?: Array<PersonioReportField> | null;
	group_bys?: Array<PersonioReportField> | null;
	filter_group?: PersonioFilterGroup | null;
	row_calculation?: PersonioTableCalculation | null;
	column_calculation?: PersonioTableCalculation | null;
};

/** A generic field reference used for sorting and grouping */
export type PersonioReportField = {
	id?: string | null;
	desc?: boolean | null;
};

/** Detailed information about a single report, including its unique identifier, name, creation and modification timestamps, chart type, creator, and sharing status. */
export type PersonioReportInfo = {
	id?: string | null;
	name?: string | null;
	edited_at?: {
		/** Timestamp with UTC offset. */
		date_time?: string | null;
		/** Provide a time zone ID that conforms to the [Time Zone Database](https://www.iana.org/time-zones). */
		timezone?: string | null;
	} | null;
	created_at?: {
		/** Timestamp with UTC offset. */
		date_time?: string | null;
		/** Provide a time zone ID that conforms to the [Time Zone Database](https://www.iana.org/time-zones). */
		timezone?: string | null;
	} | null;
	last_viewed_at?: {
		/** Timestamp with UTC offset. */
		date_time?: string | null;
		/** Provide a time zone ID that conforms to the [Time Zone Database](https://www.iana.org/time-zones). */
		timezone?: string | null;
	} | null;
	chart_type?: PersonioChartType | null;
	person?: {
		id?: string | null;
	} | null;
	/** Indicates whether this report is currently shared with anyone else. */
	is_shared_with_anyone?: boolean | null;
};

/** Row for a report results, rows can be grouped by the column selected in the report configuration. */
export type PersonioReportRow = Array<PersonioReportRowItem>;

export type PersonioReportRowItem = {
	attribute_id?: string | null;
	numeric_value?: PersonioNumericAttributeResponse | null;
	percentage_value?: PersonioPercentageAttributeResponse | null;
	string_value?: PersonioStringAttributeResponse | null;
	options_value?: PersonioOptionsResponse | null;
	monetary_value?: PersonioMonetaryResponse | null;
	time_range_value?: PersonioTimeRangeResponse | null;
};

/** Time frame configuration for report */
export type PersonioReportTimeframe = {
	date_range_option?: string | null;
	group_by?: PersonioGroupByTime | null;
	date_range?: PersonioDateRange | null;
	date_field?: PersonioDateField | null;
};

/** Represents a reportable attribute available for selection and configuration in the report builder, including its name, display label, data type, and whether it supports filtering or segmentation. */
export type PersonioReportsAttributeData = {
	name?: string | null;
	display?: string | null;
	description?: string | null;
	data_type?: PersonioAttributeDataType | null;
	filtering?: boolean | null;
	segmenting?: boolean | null;
};

/** An array of individual report information objects, each representing a single report available to the company. */
export type PersonioReportsData = Array<PersonioReportInfo>;

/** Contains metadata related to the reports response, such as total number of reports and pagination links. */
export type PersonioReportsMeta = {
	links?: {
		self?: string | null;
		next?: string | null;
	} | null;
};

/** Represents the API response containing an array of report objects and related metadata, such as pagination details. */
export type PersonioReportsResponse = {
	_data?: PersonioReportsData | null;
	_meta?: PersonioReportsMeta | null;
};

/** A salary band with its compensation range and applicable workplaces. */
export type PersonioSalaryBand = {
	id?: PersonioSalaryBandId | null;
	/** The minimum salary of the band, expressed in the major currency unit (e.g. euros, not cents). */
	min?: number | null;
	/** The maximum salary of the band, expressed in the major currency unit (e.g. euros, not cents). */
	max?: number | null;
	/** The middle salary of the band, expressed in the major currency unit (e.g. euros, not cents). May be `null` when no midpoint is defined. */
	middle?: number | null;
	/** The ISO 4217 currency code (3-letter) for the salary band amounts. */
	currency?: string | null;
	/** The Workplaces this salary band applies to. */
	workplaces?: Array<{
		/** The unique identifier of the Workplace. */
		id?: string | null;
	}> | null;
};

/** The unique identifier of the Salary Band. */
export type PersonioSalaryBandId = string;

/** Represents a paginated list of Salary Bands. */
export type PersonioSalaryBandListResponse438f5ae61e = {
	/** List of Salary Bands. */
	_data?: Array<PersonioSalaryBand> | null;
	_meta?: PersonioJobListResponse438f5ae61ePropertiesMeta | null;
};

/** A single Salary Band response wrapper. */
export type PersonioSalaryBandResponseB7f175eb99 = {
	_data?: PersonioSalaryBand | null;
	_meta?: PersonioJobListResponseB7f175eb99PropertiesMeta | null;
};

/** The salutation of the contact person. */
export type PersonioSalutation = string | null;

/** The newly-installed active secret and, if present, the retiring secret metadata. */
export type PersonioSigningSecretRotation = {
	active_secret?: {
		id?: string | null;
		/** The signing secret value. Returned only once and cannot be retrieved again. */
		value?: string | null;
		created_at?: string | null;
	} | null;
	retiring_secret?: {
		id?: string | null;
		expires_at?: string | null;
	} | null;
};

/** Recruiting pipeline stage for application. */
export type PersonioStage = {
	/** Recruiting stage type. */
	kind?: string | null;
	/** The type of a recruiting stage. */
	type?: string | null;
	/** The name of a custom recruiting stage. Relevant only for custom stages. */
	name?: string | null;
	/** The unique identifier of a custom recruiting stage. Relevant only for custom stages. */
	id?: string | null;
};

/** Response for string attributes. */
export type PersonioStringAttributeResponse = {
	value?: string | null;
};

/** Type of calculation to be performed on table data */
export type PersonioTableCalculation = string;

/** Describes a column in the API response for table queries. */
export type PersonioTableQueryColumn = {
	attribute?: string | null;
	/** (Optional) Name of the column which will be used as key in result object and as sorting id, if not specified - defaults to attribute name. */
	column_name?: string | null;
	display?: string | null;
	description?: string | null;
	data_type?: PersonioAttributeDataType | null;
	summarize_by?: PersonioAttributeSummarizeBy | null;
};

/** Termination schema */
export type PersonioTermination = {
	/** The termination date. */
	termination_date?: string | null;
	/** The last working day date. */
	last_working_day?: string | null;
	/** The date on which an employee submits their resignation or the employer issues a termination notice. */
	terminated_at?: string | null;
	/** The type of termination. Only listed values are valid. */
	type?: string | null;
	/** The reason of the termination. */
	reason?: string | null;
};

/** Response for time range attributes. */
export type PersonioTimeRangeResponse = {
	from?: string | null;
	to?: string | null;
};

/** The Compensation Types include one-time and recurring Compensation Types for salary workers. */
export type PersonioType = {
	/** The title of the compensation. */
	name?: string | null;
	/** FIXED_SALARY is the usual monthly or yearly salary. ONE_TIME or RECURRING are bonuses and extra payments. HOURLY_SALARY is the hourly rate of the compensation. BONUS_PAYOUT is the actual value of the bonus payout */
	category?: string | null;
};

/** The type of visualization used for the report */
export type PersonioVisualizationType = string;

/** Webhook schema */
export type PersonioWebhook = {
	/** The identifier for the webhook. */
	id?: string | null;
	/** The url that should be called once a webhook event is fired. This should be an HTTPS endpoint. */
	url?: string | null;
	/** The description of the webhook configuration. */
	description?: string | null;
	/** The token used to authenticate the request on the webhook's URL. The callback will include this exact value in the Authorization header for authentication. If a specific format is required (e.g., "Bearer" or "Basic"), please include the desired prefix (such as "Bearer " or "Basic ") at the… */
	token?: string | null;
	status?: PersonioWebhookStatus | null;
	/** Contains the list of enabled events. */
	enabled_events?: Array<string> | null;
	/** The timestamp of when the webhook was created in UTC. */
	created_at?: string | null;
	/** The timestamp of when the webhook was last updated in UTC. Carries an initial value of created_at. */
	updated_at?: string | null;
	/** The authentication type used for webhook delivery requests. - NONE: No authentication headers will be sent. - TOKEN: (default) A static token will be sent in the Authorization header. - CUSTOM: Up to 3 custom HTTP headers will be sent as specified in `custom_headers`. */
	auth_type?: string | null;
	/** A map of custom HTTP headers to include in webhook delivery requests. Only allowed if `auth_type` is `CUSTOM`. - Maximum of 3 headers (map entries). - Header names (keys) must not match or start with any of the following (case-insensitive): host, content-length, transfer-encoding, connection,… */
	custom_headers?: Record<string, string> | null;
	/** Signing secret metadata for the webhook. Omitted when signing is not configured; secret values are never returned here. */
	signing?: {
		active_secret?: {
			id?: string | null;
			created_at?: string | null;
		} | null;
		retiring_secret?: {
			id?: string | null;
			expires_at?: string | null;
		} | null;
	} | null;
};

/** Webhook activity schema. */
export type PersonioWebhookActivity = {
	/** The timestamp of when the delivery attempt was completed in UTC. */
	completed_at?: string | null;
	/** The name of the event. Refer to the [event catalog](https://developer.personio.de/v2.0/reference/webhooks#event-catalog) for a list of valid event names. */
	event_name?: string | null;
	/** Indicates whether the delivery was successful. */
	is_delivered?: boolean | null;
	/** The number of attempts made to deliver the webhook. */
	attempts?: number | null;
	/** The status code of the last delivery attempt, if available. */
	status_code?: number | null;
	/** The ID of the redelivery operation that generated the new delivery activity. This value is returned as part of the response from the `/redelivery` endpoint when a redelivery request is accepted. It is used to track the redelivery process and link the new delivery activity to a previous… */
	redelivery_id?: string | null;
};

/** Webhook event schema. Refer to the [event payload structure](https://developer.personio.de/v2.0/reference/webhooks#event-payload-structure). */
export type PersonioWebhookEvent = {
	/** The unique identifier for the company associated with the event. */
	company_id?: string | null;
	/** The timestamp of when the event occurred was completed in UTC. */
	occurred_at?: string | null;
	/** The core data associated with the webhook event. */
	payload?: Record<string, PersonioJsonValue> | null;
	/** Metadata providing additional context about the webhook event. */
	meta?: Record<string, PersonioJsonValue> | null;
	/** The name of the event, identifying its type (e.g., 'employee.created'). */
	event_name?: string | null;
};

/** The status of the webhook configuration. */
export type PersonioWebhookStatus = string;

/** Represents a workplace in the organization. */
export type PersonioWorkplace = {
	/** The unique identifier of the workplace. */
	id?: string | null;
	/** The name of the workplace. */
	name?: string | null;
};

/** Represents a paginated list of workplaces. */
export type PersonioWorkplaceListResponse = {
	/** List of workplaces. */
	_data?: Array<PersonioWorkplace> | null;
	/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
	_meta?: {
		links?: Record<
			string,
			{
				href?: string | null;
			}
		> | null;
	} | null;
};

export type PersonioOperationInputs = {
	'absencePeriods.create': {
		/** If true, skip any approval that this write request would otherwise require. */
		skip_approval?: boolean;
		person: PersonioPersonIdInput;
		/** This object represents the beginning of the absence period. See the documentation of the `AbsencePeriod` response for a full description of these fields. In particular, note that: * the validity of a particular time range depends on the `unit` of the `AbsenceType` (hourly or daily) * The times… */
		starts_from: {
			date_time: PersonioDateTimeWithoutTimezoneF2e1905b30Input;
			/** Determines whether this period starts from the first half or second half of the day. See the description of the `starts_from` field for a detailed explanation. */
			type?: 'FIRST_HALF' | 'SECOND_HALF' | null;
		};
		/** This object represents the end of the absence period. It may be null for periods which are ongoing and do not have a defined end. For example, `ends_at` will generally be unknown for long term sick leave. */
		ends_at?: {
			date_time: PersonioDateTimeWithoutTimezoneF2e1905b30Input;
			/** Determines whether this period ends after the first half or second half of the day. See the description of the `starts_from` field for a detailed explanation. */
			type?: 'FIRST_HALF' | 'SECOND_HALF' | null;
		} | null;
		/** A comment attached to this period. */
		comment?: string | null;
		absence_type: PersonioAbsenceTypeIdInput;
		/** The person who will be covering for the person taking this absence. This field is only meaningful if the policy of the absence type allows substitutes. */
		substitute?: {
			/** A unique identifier for a Person. */
			id?: string;
		} | null;
	};
	'absencePeriods.delete': {
		/** The ID of the absence period. */
		id: string;
	};
	'absencePeriods.get': {
		/** The ID of the absence period. */
		id: string;
	};
	'absencePeriods.list': {
		/** The maximum number of absence periods returned per request. */
		limit?: number;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
		/** Filter results matching any of the provided absence periods' ids. */
		id?: string;
		/** Filter results matching any of the provided absence types' ids. */
		'absence_type.id'?: string;
		/** Filter results matching any of the provided persons' ids. */
		'person.id'?: string;
		/** Matches absence periods starting from (inclusive) the provided date-time. */
		'starts_from.date_time.gte'?: string;
		/** Matches absence periods starting before or at the provided date-time. */
		'starts_from.date_time.lte'?: string;
		/** Matches absence periods ending before or at the provided date-time. */
		'ends_at.date_time.lte'?: string;
		/** Matches absence periods ending after or at the provided date-time. */
		'ends_at.date_time.gte'?: string;
		/** Filter out absence periods updated before the provided date-time. */
		'updated_at.gte'?: string;
		/** Filter out absence periods updated after the provided date-time. */
		'updated_at.lte'?: string;
	};
	'absencePeriods.listBreakdowns': {
		/** The ID of the absence period. */
		id: string;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
		/** The number of period breakdowns returned per request. */
		limit?: number;
	};
	'absencePeriods.update': {
		/** The ID of the absence period. */
		id: string;
		/** If true, skip any approval that this write request would otherwise require. */
		skip_approval?: boolean;
		/** This object represents the beginning of the absence period. See the documentation of `AbsencePeriod` for a full description of these fields. */
		starts_from?: {
			date_time: PersonioDateTimeWithoutTimezone9b9cae70ecInput;
			/** Determines whether this period starts from the first half or second half of the day. See the description of the `starts_from` field for a detailed explanation. */
			type?: 'FIRST_HALF' | 'SECOND_HALF' | null;
		} | null;
		/** This object represents the end of the absence period. See the documentation of `AbsencePeriod` for a full description of these fields. */
		ends_at?: {
			date_time: PersonioDateTimeWithoutTimezone9b9cae70ecInput;
			/** Determines whether this period ends after the first half or second half of the day. See the description of the `starts_from` field for a detailed explanation. */
			type?: 'FIRST_HALF' | 'SECOND_HALF' | null;
		} | null;
		/** A comment attached to this period. */
		comment?: string | null;
	};
	'absenceTypes.get': {
		/** The ID of the absence type. */
		id: string;
	};
	'absenceTypes.list': {
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
		/** The maximum number of absence types returned per request. */
		limit?: number;
	};
	'applications.create': {
		/** Validates the submission without creating the application. */
		dryRun?: boolean;
		/** The unique identifier of the job position to apply for. */
		job_position_id: number;
		/** The applicant's first name. */
		first_name: string;
		/** The applicant's last name. */
		last_name: string;
		/** The applicant's email address. */
		email: string;
		/** The unique identifier of the recruiting channel this application came through. */
		recruiting_channel_id?: number;
		/** The external identifier of the job posting this application came through. */
		external_posting_id?: string;
		/** Custom application attributes. */
		attributes?: Array<{
			/** The identifier of the custom attribute. */
			id: string;
			/** The value of the custom attribute. */
			value: string;
		}>;
		/** Documents to attach to the application, referencing files previously uploaded via `POST /v2/recruiting/applications/documents`. */
		files?: Array<{
			/** The unique identifier of the uploaded file, returned by the document upload endpoint. */
			uuid: string;
			/** The original filename of the uploaded file. */
			original_filename: string;
			/** The category of the uploaded document, e.g. `cv` or `cover-letter`. */
			category: string;
		}>;
		/** A message from the applicant. */
		message?: string;
		/** Tags to associate with the application. */
		tags?: Array<string>;
		/** The date the application was submitted. Defaults to today if omitted. */
		application_date?: string;
		/** The initial pipeline phase to place the application in. Defaults to the job's initial phase if omitted. */
		phase?:
			| {
					/** Use `system` for a predefined phase, or `custom` for a custom-defined phase. */
					type: 'system';
					/** The system phase identifier. */
					id: 'unassigned' | 'rejected' | 'declined' | 'offer' | 'accepted';
			  }
			| {
					/** Use `system` for a predefined phase, or `custom` for a custom-defined phase. */
					type: 'custom';
					/** The unique identifier of the custom phase. */
					id: number;
			  };
	};
	'applications.get': {
		/** ID of application. */
		id: string;
	};
	'applications.list': {
		/** The amount of resources to be returned per one request. It can range between 1 and 200, and the default is 100. */
		limit?: number;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
		/** Return applications updated before given time. Mutually exclusive with `updated_at.gt`. */
		'updated_at.lt'?: string;
		/** Return applications updated after given time. Mutually exclusive with `updated_at.lt`. */
		'updated_at.gt'?: string;
		/** Return applications for candidate with given email. */
		'candidate.email'?: string;
	};
	'applications.listStageTransitions': {
		/** ID of the application. */
		id: string;
	};
	'applications.uploadDocument': {
		/** The document to upload. Maximum size 20 MB. */
		file: FileInput;
	};
	'attendancePeriods.create': {
		/** If true, skip any approval that this write request would otherwise require. */
		skip_approval?: boolean;
		/** Person reference by object ID */
		person: {
			id: string;
		};
		/** Required valid attendance period type. */
		type: 'WORK' | 'BREAK';
		/** Date time property. */
		start?: {
			date_time: PersonioDateTimeWithoutTimezone892660cdf5Input;
		};
		/** Date time property. */
		end?: {
			date_time: PersonioDateTimeWithoutTimezone892660cdf5Input;
		} | null;
		/** Optional comment to associate with attendance period */
		comment?: string;
		/** Project reference by object ID. Projects need to have status=ACTIVE. Periods with type=BREAK can't have a project. */
		project?: {
			id: string;
		};
		/** Duration of the period in RFC3339. Minimum 0, maximum 24h. */
		duration?: string;
		/** The date this period is attributed to. */
		attribution_date?: string;
	};
	'attendancePeriods.delete': {
		id: string;
	};
	'attendancePeriods.get': {
		id: string;
	};
	'attendancePeriods.list': {
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
		/** The maximum number of attendance periods returned per request. */
		limit?: number;
		/** Filter results matching any of the provided attendance periods' ids. */
		id?: Array<string>;
		/** Filter results matching any of the provided persons' ids. */
		'person.id'?: Array<string>;
		/** Matches attendance periods starting from (inclusive) the provided date-time. */
		'start.date_time.gte'?: PersonioDateTimeWithoutTimezone16a1197f94Input;
		/** Matches attendance periods starting before or at the provided date-time. */
		'start.date_time.lte'?: PersonioDateTimeWithoutTimezone16a1197f94Input;
		/** Matches attendance periods ending before or at the provided date-time. */
		'end.date_time.lte'?: PersonioDateTimeWithoutTimezone16a1197f94Input;
		/** Matches attendance periods ending after or at the provided date-time. */
		'end.date_time.gte'?: PersonioDateTimeWithoutTimezone16a1197f94Input;
		/** Filter out attendance periods updated before the provided date-time. */
		'updated_at.gte'?: PersonioUtcInstantDateTimeInput;
		/** Filter out attendance periods updated after the provided date-time. */
		'updated_at.lte'?: PersonioUtcInstantDateTimeInput;
		/** Matches attendance periods that are attributed to or after the provided date. */
		'attribution_date.gte'?: string;
		/** Matches attendance periods that are attributed to or before the provided date. */
		'attribution_date.lte'?: string;
		/** Matches attendance periods associated with any of the provided project IDs. */
		'project.id'?: Array<string>;
		/** Status of attendance periods to filter by. `EXPIRED` periods had their approval workflow abandoned before being confirmed or rejected. */
		status?: 'PENDING' | 'CONFIRMED' | 'REJECTED' | 'EXPIRED';
		/** Filter attendance periods by how their time was tracked. `TIME_RANGE` matches periods that have a start time (including periods without an end time yet), `DURATION_ONLY` matches periods that only have a duration and an attribution date, `ALL` matches both. Default value is `TIME_RANGE`. Note… */
		duration_type?: 'TIME_RANGE' | 'DURATION_ONLY' | 'ALL';
		/** Comma-separated list of fields to sort by. Prefix a field with `-` for descending order. Ascending has nulls last and DESC has nulls first Allowed fields: `person.id`, `start.date_time`, `end.date_time`, `updated_at`, `status`. Default sort order is `person.id,start.date_time,end.date_time` (all… */
		sort?: string;
	};
	'attendancePeriods.update': {
		id: string;
		/** If true, skip any approval that this write request would otherwise require. */
		skip_approval?: boolean;
		body: {
			/** Date time property */
			start?: {
				date_time: PersonioDateTimeWithoutTimezoneAc082368baInput;
			};
			/** Date time property */
			end?: {
				date_time: PersonioDateTimeWithoutTimezoneAc082368baInput;
			} | null;
			/** Duration of the period in RFC3339. Only modifiable on a period that doesn't have a known start date. Minimum 0, maximum 24h. */
			duration?: string | null;
			/** The date a period is attributed to. Only modifiable on a period that doesn't have a known start date. */
			attribution_date?: string | null;
			comment?: string | null;
			/** Project reference by object ID. Projects need to have status=ACTIVE. Periods with type=BREAK can't have project. */
			project?: {
				id: string;
			} | null;
		};
	};
	'candidates.get': {
		/** ID of candidate. */
		id: string;
	};
	'candidates.list': {
		/** The amount of resources to be returned per one request. It can range between 1 and 200, and the default is 100. */
		limit?: number;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
		/** Return candidates updated before given time. Mutually exclusive with `updated_at.gt`. */
		'updated_at.lt'?: string;
		/** Return candidates updated after given time. Mutually exclusive with `updated_at.lt`. */
		'updated_at.gt'?: string;
		/** Return candidates with given email. */
		email?: string;
	};
	'categories.get': {
		/** ID of category. */
		id: string;
	};
	'categories.list': Record<string, never>;
	'compensationTypes.create': {
		/** Name of the Compensation Type. */
		name: string;
		/** Payout frequency of the compensations of this type. ONE_TIME or RECURRING are bonuses and extra payments. */
		category: 'RECURRING' | 'ONE_TIME';
	};
	'compensationTypes.list': {
		/** The amount of resources to be returned per one request. It can range between 1 and 100, and the default is 100. */
		limit?: number;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
	};
	'compensations.create': {
		person: {
			id?: string;
		};
		/** The corresponding compensation. See [Compensation Types](https://developer.personio.de/reference/post_v2-compensations) for more details. */
		type: {
			id?: string;
		};
		/** The amount of money in the currencies numeric unit, with up to two decimal places. For example, in case currency is EUR: * 20.50 - Twenty Euro and Fifty cents */
		value: number;
		currency?: PersonioCurrencyInput;
		/** The effective start date of the compensation. */
		effective_from: string;
		/** The payout interval of the compensation. This field is ignored for ONE_TIME compensations. For all other compensation types, it is mandatory and the request is rejected with a 400 error if it is omitted. If the interval is YEARLY, the payout month will be the same as the one specified in the… */
		interval?: 'MONTHLY' | 'QUARTERLY' | 'HALF-YEARLY' | 'YEARLY';
		/** An optional comment about this compensation. */
		comment?: string;
	};
	'compensations.list': {
		/** A start date from which compensations are run. The duration (end_date - start_date) must be equal to or smaller than a month. The format is ISO-8601. Default is the first day of the current month in case end_date is not provided, or the first day of the month of the provided end_date. */
		start_date?: string;
		/** An end date to which compensations are run. The duration (end_date - start_date) must be equal or smaller than a month. Format is ISO-8601. Default is the last day of the current month in case start_date is not provided, or the last day of the month of the provided start_date. */
		end_date?: string;
		/** Filter results matching one or more provided person ids that belong to the company. */
		'person.id'?: string;
		/** Filter results matching one or more provided legal entity ids that belong to the company. */
		'legal_entity.id'?: string;
		/** The amount of resources to be returned per one request. It can range between 1 and 100, and the default is 100. */
		limit?: number;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
	};
	'costCenters.list': {
		/** Filter results matching one or more provided cost center IDs. Multiple IDs should be comma-separated. */
		id?: string;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
		/** The maximum number of results to return per page. */
		limit?: number;
		/** Filter results matching one or more provided cost center names. Multiple names should be comma-separated. */
		name?: string;
		/** Defines the sort order of results. - Use field names for ascending (e.g., `name`) - Use a minus sign for descending (e.g., `-name`) - If no sort is provided, results are returned sorted by `id` in ascending order. */
		sort?: string;
	};
	'documents.delete': {
		/** Document ID of document to delete. */
		document_id: string;
	};
	'documents.download': {
		/** Document ID of document to download. */
		document_id: string;
	};
	'documents.list': {
		/** The ID of the owner of the Documents whose metadata is to be returned. */
		owner_id: string;
		/** The ID of the category in which the Documents whose metadata is to be returned belong. */
		category_id?: string;
		/** This is a date filter to return documents with a 'created_at' date greater than or equal to the provided date (in YYYY-MM-DD format). Documents created on this date will be included in the response. */
		'created_at.gte'?: string;
		/** This is a date filter to return documents with a 'created_at' date less than the provided date (in YYYY-MM-DD format). Documents created on this date will not be included in the response. */
		'created_at.lt'?: string;
		/** The amount of resources to be returned per one request. It can range between 1 and 200, and the default is 100. */
		limit?: number;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
	};
	'documents.update': {
		/** Document ID of document to update metadata. */
		document_id: string;
		/** The name of the Document. */
		name?: string;
		/** A customisable date field for the Document. Documents will be ordered in Personio according to this date. */
		date?: string;
		/** The comment associated with the Document. */
		comment?: string;
		/** The category that the Document belongs to. */
		category?: {
			/** ID of the category. */
			id?: string;
		};
	};
	'employments.get': {
		/** The identifier of the person. */
		person_id: string;
		/** The identifier of the employment. */
		id: string;
	};
	'employments.list': {
		/** The identifier of the person. */
		person_id: string;
		/** The amount of resources to be returned per one request. It can range between 1 and 50, and the default is 10. */
		limit?: number;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
		/** Filter results matching one or more provided employment ids. */
		id?: string;
		/** Filter employments by updated date. */
		updated_at?: string;
		/** Filter employments updated after the provided date. */
		'updated_at.gt'?: string;
		/** Filter employments updated before the provided date. */
		'updated_at.lt'?: string;
	};
	'employments.update': {
		/** The ID of the target Person. */
		person_id: string;
		/** The ID of the target Employment. */
		employment_id: string;
		/** The `supervisor` object. */
		supervisor?: {
			/** The unique identifier for the `supervisor`. */
			id: string;
		} | null;
		/** The `office` object. */
		office?: {
			/** The unique identifier for the `office`. */
			id: string;
		} | null;
		/** All Org Units, i.e. department and team, that are to be associated with the Employment. */
		org_units?: Array<PersonioOrgUnit2b3bc0d9cbInput> | null;
		subcompany?: {
			/** The unique identifier for the `subcompany`. Note: this field is present only to support the mapping between subcompanies and legal entities. It is not advised to rely on this field. The legal entities should be used instead. */
			id: string;
		} | null;
		legal_entity?: {
			/** The unique identifier for the legal entity. */
			id: string;
		} | null;
		/** The `job` to be associated with the Employment. */
		job?: {
			/** The unique identifier of the `job`. */
			id: string;
		} | null;
		/** The `position` object. */
		position?: {
			/** The title of the `position`. */
			title: string;
		} | null;
		/** Status of employment. */
		status?: 'ACTIVE' | 'INACTIVE' | 'ONBOARDING' | 'LEAVE';
		/** When the employment contract starts. */
		employment_start_date?: string;
		/** The type of employment. */
		type?: 'INTERNAL' | 'EXTERNAL';
		/** When the employment contract ends, if the contract is for temporary employment. */
		contract_end_date?: string | null;
		/** When the probation period ends. Only one of probation_period_length or probation_end_date should be set. */
		probation_end_date?: string | null;
		/** Only one of probation_period_length or probation_end_date should be set. */
		probation_period_length?: number | null;
		/** The number of hours worked weekly. */
		weekly_working_hours?: number | null;
		/** The number of hours per week that is considered full time for the employment. */
		full_time_weekly_working_hours?: number | null;
		/** The weight distribution of this employment between different cost centers, using percentages. */
		cost_centers?: Array<PersonioCostCenter2b3bc0d9cbInput>;
	};
	'holidays.list': {
		/** The maximum number of holidays returned per request. */
		limit?: number;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
		/** Filter results matching any of the provided persons' ids. Repeat the parameter for several persons, for example `person.id=123&person.id=456`. Up to 50 ids. Required unless `cursor` is given. */
		'person.id'?: Array<string>;
		/** Matches holidays on or after (inclusive) the provided date, at most 2 years ago. Required unless `cursor` is given. */
		'date.gte'?: string;
		/** Matches holidays on or before (inclusive) the provided date, at most 1 year from today. Required unless `cursor` is given. */
		'date.lte'?: string;
	};
	'jobs.get': {
		/** The unique identifier (UUID) of the Job to be retrieved. */
		id: PersonioJobIdInput;
	};
	'jobs.list': {
		/** Filter results matching one or more provided Job IDs. Multiple IDs should be comma-separated. */
		id?: string;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
		/** The maximum number of results to return per page. */
		limit?: number;
		/** Filter results matching one or more provided Job names. Multiple names should be comma-separated. */
		name?: string;
		/** Defines the sort order of results. - Use field names for ascending (e.g., `name`) - Use a minus sign for descending (e.g., `-name`) - If no sort is provided, results are returned sorted by `ID` in descending order. */
		sort?: string;
	};
	'legalEntities.get': {
		/** The ID of the legal entity. */
		id: string;
	};
	'legalEntities.list': {
		/** Filter results matching one or more provided legal entity IDs. */
		id?: Array<number>;
		/** Filter legal entities matching the given country. This filter applies to the country of the legal entity, and not to the country on the legal entity address. */
		country?: Array<string>;
		/** The number of entities to be returned per one request. It can range between 1 and 100, and the default is 20. */
		limit?: number;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
	};
	'orgUnits.get': {
		/** The ID of the Org Unit to be retrieved, e.g. the Org Unit ID associated with an Employment OR the Parent ID of another Org Unit. */
		id: number;
		/** The type of the Org Unit to be retrieved, e.g. team or department. */
		type: string;
		/** - Whether or not to include the Parent Org Unit Chain of the requested Org Unit in the response. - When used on the single-resource endpoint, each Org Unit in the chain includes full details (e.g. name, description, abbreviation). When used on the list endpoint, only the Org Unit IDs are… */
		include_parent_chain?: boolean;
	};
	'orgUnits.list': {
		/** The type of the Org Unit to be retrieved, e.g. team or department. */
		type: string;
		/** - Whether or not to include the Parent Org Unit Chain of the requested Org Unit in the response. - When used on the single-resource endpoint, each Org Unit in the chain includes full details (e.g. name, description, abbreviation). When used on the list endpoint, only the Org Unit IDs are… */
		include_parent_chain?: boolean;
		/** Defines the sort order of results. - Use field names for ascending (e.g., `name`) - Use a minus sign for descending (e.g., `-name`) - Supported sort fields are `name` and `id`. - If no sort is provided, results are returned sorted by `id` in ascending order. */
		sort?: 'name' | '-name' | 'id' | '-id';
		/** The number of Org Units to be returned per request. It can range between 1 and 100, and the default is 20. */
		limit?: number;
		/** The pagination cursor to navigate to the next list of resources. If cursor is missing, the first page is returned. */
		cursor?: string;
	};
	'persons.create': {
		/** Email of the employee. The email must be unique : 2+ employees cannot have the same email. */
		email?: string;
		/** First name of the employee. */
		first_name: string;
		/** The preferred name of the employee, if relevant. */
		preferred_name?: string;
		/** Last name of the employee. */
		last_name: string;
		/** Gender of the employee. */
		gender?: 'MALE' | 'FEMALE' | 'DIVERSE' | 'UNKNOWN' | 'UNDEFINED' | null;
		/** Main language of the employee. */
		language_code?: 'en' | 'de' | 'es' | 'fr' | 'nl' | 'it' | 'sv' | 'fi';
		/** List of custom attributes for the employee. */
		custom_attributes?: Array<{
			/** The ID for the attribute. */
			id?: string;
			value?: string | Array<string>;
		}>;
		employments?: Array<PersonioEmploymentB1d68192dcInput>;
	};
	'persons.delete': {
		/** The ID of the target Person. */
		person_id: string;
	};
	'persons.get': {
		/** The identifier of the person. */
		id: string;
	};
	'persons.list': {
		/** The amount of resources to be returned per one request. It can range between 1 and 50, and the default is 10. */
		limit?: number;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
		/** Filter results matching one or more provided person ids. */
		id?: string;
		/** Filter persons matching one or more provided email addresses */
		email?: string;
		/** Filter persons matching the provided `first_name`. */
		first_name?: string;
		/** Filter persons matching the provided `last_name`. */
		last_name?: string;
		/** Filter persons matching provided `preferred_name`. */
		preferred_name?: string;
		/** Filter persons by creation date. */
		created_at?: string;
		/** Filter persons created after the provided date. */
		'created_at.gt'?: string;
		/** Filter persons created before the provided date. */
		'created_at.lt'?: string;
		/** Filter persons by updated date. */
		updated_at?: string;
		/** Filter persons updated after the provided date. */
		'updated_at.gt'?: string;
		/** Filter persons updated before the provided date. */
		'updated_at.lt'?: string;
		/** Filter persons by status. ACTIVE includes persons whose latest employment status is active, leave, or onboarding. INACTIVE includes persons whose latest employment status is inactive. */
		status?: 'ACTIVE' | 'INACTIVE';
	};
	'persons.update': {
		/** The ID of the target Person. */
		person_id: string;
		/** Email of the employee. The email must be unique : 2+ employees cannot have the same email. */
		email?: string;
		/** First name of the employee. */
		first_name?: string;
		/** The preferred name of the employee, if relevant. */
		preferred_name?: string;
		/** Last name of the employee. */
		last_name?: string;
		/** Gender of the employee. */
		gender?: 'MALE' | 'FEMALE' | 'DIVERSE' | 'UNKNOWN' | 'UNDEFINED' | null;
		/** Main language of the employee. */
		language_code?: 'en' | 'de' | 'es' | 'fr' | 'nl' | 'it' | 'sv' | 'fi';
		/** List of custom attributes for the employee. */
		custom_attributes?: Array<{
			/** The ID for the attribute. */
			id?: string;
			value?: string | Array<string>;
		}>;
	};
	'projectMembers.create': {
		id: string;
		body: Array<PersonioProjectMemberInput>;
	};
	'projectMembers.deleteMany': {
		id: string;
		/** Person ID to remove from the project. */
		person_id?: Array<string>;
	};
	'projectMembers.list': {
		id: string;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
		/** The maximum number of project members returned per request. */
		limit?: number;
	};
	'projects.create': {
		/** Name of the project. */
		name: string;
		/** Status of the project. */
		status: 'ACTIVE' | 'ARCHIVED';
		/** Optional project code. This field needs to be unique across all projects (regardless of top level or sub project). It can be used as a reference to the projects in another system. */
		project_code?: string | null;
		/** Optional project description. */
		description?: string;
		/** Optional cost center ID pointing to an existing Personio cost center ID. Sub projects (projects with a parent project) can't have a cost center. */
		cost_center?: {
			id: string;
		} | null;
		/** Flag to assign the project to all employees. Projects assigned to all employees can't have members. If set to true, every employee in the company is able to track time against this project. If set to false, only members of the project can track time against this project. If not provided, the… */
		assigned_to_all?: boolean | null;
		/** Optional parent project reference by Personio project ID. Sub projects can't be the parent of another sub project (at most one level of nesting). */
		parent_project?: {
			id: string;
		} | null;
		/** An optional start date of the project (inclusive). */
		start?: {
			date: string;
		} | null;
		/** An optional end date of the project (exclusive). */
		end?: {
			date: string;
		} | null;
		/** Flag to mark project as billable. If not provided, the default value is false. Sub projects (projects with a parent project) always have the same billable flag as their parent project. This field shouldn't be provided for sub projects. */
		billable?: boolean | null;
		/** Optional client name for the project. Sub projects (projects with a parent project) can't have a client name. */
		client_name?: string | null;
		/** Optional project type. This is a free text field defined by the customer. Sub projects (projects with a parent project) can't have a project type. */
		project_type?: string | null;
	};
	'projects.delete': {
		id: string;
	};
	'projects.get': {
		id: string;
		/** Include additional information in the response. Multiple values should be comma-separated. These fields are not included by default for performance reasons. */
		include?: Array<
			| 'tracked_minutes'
			| 'sub_projects_tracked_minutes'
			| 'sub_projects_count'
			| 'tracked_periods_count'
		>;
	};
	'projects.list': {
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
		/** The maximum number of projects returned per request. */
		limit?: number;
		/** Filter results matching any of the provided projects' ids. */
		id?: Array<string>;
		/** Filter results matching any of the provided project names. Multiple names should be comma-separated. */
		name?: Array<string>;
		/** The status of the projects to filter by. */
		status?: 'ACTIVE' | 'ARCHIVED';
		/** Filter results matching any of the provided project codes. Multiple codes should be comma-separated. */
		project_code?: Array<string>;
		/** Filter results matching any of the provided parent project ids. Multiple ids should be comma-separated. */
		'parent_project.id'?: Array<string>;
		/** Filter results to only include top level projects (Projects without a parent project). */
		top_level_only?: boolean;
		/** Include additional information in the response. Multiple values should be comma-separated. These fields are not included by default for performance reasons. */
		include?: Array<
			| 'tracked_minutes'
			| 'sub_projects_tracked_minutes'
			| 'sub_projects_count'
			| 'tracked_periods_count'
		>;
	};
	'projects.update': {
		id: string;
		/** Name of the project. */
		name?: string | null;
		/** Status of the project. */
		status?: 'ACTIVE' | 'ARCHIVED' | null;
		/** Optional project code. This field needs to be unique across all projects (regardless of top level or sub project). It can be used as a reference to the projects in another system. */
		project_code?: string | null;
		/** Optional project description. */
		description?: string | null;
		/** Optional cost center ID pointing to an existing Personio cost center ID. Sub projects (projects with a parent project) can't have a cost center. */
		cost_center?: {
			id: string | null;
		} | null;
		/** Flag to assign the project to all employees. Projects assigned to all employees can't have members. If set to true, every employee in the company is able to track time against this project. If set to false, only members of the project can track time against this project. When this field is… */
		assigned_to_all?: boolean | null;
		/** An optional start date of the project (inclusive). */
		start?: {
			date: string | null;
		} | null;
		/** An optional end date of the project (exclusive). */
		end?: {
			date: string | null;
		} | null;
		/** Flag to mark project as billable. Sub projects (projects with a parent project) always have the same billable flag as their parent project. This field shouldn't be provided for sub projects. */
		billable?: boolean | null;
		/** Optional client name for the project. Sub projects (projects with a parent project) can't have a client name. */
		client_name?: string | null;
		/** Optional project type. This is a free text field defined by the customer. Sub projects (projects with a parent project) can't have a project type. */
		project_type?: string | null;
	};
	'recruitingJobs.get': {
		/** ID of job. */
		id: string;
	};
	'recruitingJobs.list': {
		/** The amount of resources to be returned per one request. It can range between 1 and 200, and the default is 100. */
		limit?: number;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
		/** Return jobs updated before given time. Mutually exclusive with `updated_at.gt`. */
		'updated_at.lt'?: string;
		/** Return jobs updated after given time. Mutually exclusive with `updated_at.lt`. */
		'updated_at.gt'?: string;
	};
	'reports.get': {
		id: string;
		/** Locale of current user */
		locale?: PersonioLocaleInput;
		/** An encoded opaque value containing row, timerange, columns, filters, grouping and sorting parameters. Either a cursor or body containing these parameters should be specified at one time. */
		cursor?: string;
		/** Max number of table rows returned in the response. If absent, all rows are returned. */
		limit?: number;
	};
	'reports.list': {
		/** Search clause to filter by report name. */
		name?: string;
		/** An encoded opaque value containing sorting, filtering and pagination parameters. If query parameters are provided in addition to the cursor and limit the request will fail. */
		cursor?: string;
		/** Max number of reports returned in the response. Limit <= 0 returns all reports. */
		limit?: number;
	};
	'reports.listAttributes': {
		/** Locale of current user. */
		locale?: PersonioLocaleInput;
	};
	'salaryBands.get': {
		/** The unique identifier (UUID) of the Salary Band to be retrieved. */
		id: PersonioSalaryBandIdInput;
	};
	'salaryBands.list': {
		/** Filter results matching one or more provided Salary Band IDs. Multiple IDs should be comma-separated. */
		id?: string;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
		/** The maximum number of results to return per page. */
		limit?: number;
	};
	'webhooks.create': {
		url: PersonioWebhookPropertiesUrlInput;
		description: PersonioWebhookPropertiesDescriptionInput;
		status?: PersonioWebhookStatusInput & PersonioJsonValue;
		auth_type?: PersonioWebhookPropertiesAuthTypeInput;
		token?: PersonioWebhookPropertiesTokenInput;
		custom_headers?: PersonioWebhookPropertiesCustomHeadersInput;
		enabled_events: PersonioWebhookPropertiesEnabledEventsInput;
	};
	'webhooks.delete': {
		/** The unique identifier of the webhook to be deleted. */
		id: string;
	};
	'webhooks.get': {
		/** The unique identifier of the webhook to be retrieved. */
		id: string;
	};
	'webhooks.list': {
		/** Enables filtering by event. Suitable to fetch a list of webhooks configured for a specific event. */
		enabled_events?: string;
		/** Enables filtering by status. Suitable to fetch a list of webhooks in a particular status. For eg., all enabled webhooks. */
		status?: PersonioWebhookStatusInput;
		/** The amount of resources to be returned per one request. It can range between 1 and 200, and the default is 100. */
		limit?: number;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
	};
	'webhooks.listActivity': {
		/** The unique identifier of the webhook whose delivery activity is to be retrieved. */
		id: string;
		/** The start date for filtering activities by completion date. Only activities completed on or after this date will be included. */
		'completed_at.gte'?: string;
		/** The end date for filtering activities by completion date. Only activities completed on or before this date will be included. */
		'completed_at.lte'?: string;
		/** Enables filtering by event name. Refer to the [event catalog](https://developer.personio.de/v2.0/reference/webhooks#event-catalog) for a list of valid event names. */
		event_name?: string;
		/** Enables filtering by delivery status. Set to true for delivered events (received 2xx HTTP status code) and false for undelivered events (non-2xx status codes or delivery failures). */
		is_delivered?: boolean;
		/** Filters activities by the redelivery ID. Only activities with the specified redelivery ID will be included. */
		redelivery_id?: string;
		/** The amount of resources to be returned per one request. It can range between 1 and 200, and the default is 100. */
		limit?: number;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
	};
	'webhooks.listEvents': {
		/** The unique identifier of the webhook whose events are to be retrieved. */
		id: string;
		/** The start date for filtering events by occurred date. Only events occurred on or after this date will be included. */
		'occurred_at.gte'?: string;
		/** The end date for filtering events by occurred date. Only events occurred on or before this date will be included. */
		'occurred_at.lte'?: string;
		/** Enables filtering by event name. Refer to the [event catalog](https://developer.personio.de/v2.0/reference/webhooks#event-catalog) for a list of valid event names. */
		event_name?: string;
		/** The amount of resources to be returned per one request. It can range between 1 and 200, and the default is 100. */
		limit?: number;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
	};
	'webhooks.redeliver': {
		/** The unique identifier of the webhook whose events are to be redelivered. */
		id: string;
		/** The end date for selecting events by occurred date. Only events occurred on or after this date will be included. */
		'occurred_at.gte'?: string;
		/** The start date for selecting events by occurred date. Only events occurred on or after this date will be included. */
		'occurred_at.lte'?: string;
		/** Enables selecting by event name. Refer to the [event catalog](https://developer.personio.de/v2.0/reference/webhooks#event-catalog) for a list of valid event names. */
		event_name?: string;
	};
	'webhooks.rotateSigningSecret': {
		/** The unique identifier of the webhook. */
		id: string;
		/** Customer-supplied secret value. When omitted, a secret is generated. */
		value?: string;
	};
	'webhooks.sendPing': {
		/** The unique identifier of the webhook to send the test event to. */
		id: string;
	};
	'webhooks.sendTestEvent': {
		/** The unique identifier of the webhook to send the test event to. */
		id: string;
		/** The name of the event to send (e.g., "person.created", "person.updated"). Must be one of the events enabled for this webhook. */
		event_name: string;
		/** Key-value pairs using dot notation for nested fields (e.g., "person.id" becomes {"person": {"id": "value"}}). Required fields vary by event type (e.g., person events need "person.id", document events need "document.id" and "document.owner.id"). Refer to the [event… */
		payload_data?: Record<string, string>;
	};
	'webhooks.update': {
		/** The unique identifier of the webhook to be updated. */
		id: string;
		url?: PersonioWebhookPropertiesUrlInput;
		description?: PersonioWebhookPropertiesDescriptionInput;
		status?: PersonioWebhookStatusInput;
		auth_type?: PersonioWebhookPropertiesAuthTypeInput;
		token?: PersonioWebhookPropertiesTokenInput;
		custom_headers?: PersonioWebhookPropertiesCustomHeadersInput;
		enabled_events?: PersonioWebhookPropertiesEnabledEventsInput;
	};
	'workplaces.list': {
		/** Filter results matching one or more provided workplace IDs. Multiple IDs should be comma-separated. */
		id?: string;
		/** The pagination cursor to navigate over to the next list of resources. If you pass a specific limit to your request, or you rely on the default value of the number of resources to be returned, then your subsequent call has to include the cursor in order to retrieve the next list of resources. If… */
		cursor?: string;
		/** The maximum number of results to return per page. */
		limit?: number;
		/** Filter results matching one or more provided workplace names. Multiple names should be comma-separated. */
		name?: string;
		/** Defines the sort order of results. - Use field names for ascending (e.g., `name`) - Use a minus sign for descending (e.g., `-name`) - If no sort is provided, results are returned sorted by `id` in ascending order. */
		sort?: string;
	};
};

export type PersonioOperationOutputs = {
	'absencePeriods.create': {
		/** The id of the created resource. */
		id?: string | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'absencePeriods.delete': {
		/** Personio accepted the call; it answered with no body. */
		success: true;
	};
	'absencePeriods.get': PersonioAbsencePeriodD8d35b18f9;
	'absencePeriods.list': {
		_data?: Array<PersonioAbsencePeriodAc9e36ae1a> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'absencePeriods.listBreakdowns': {
		_data?: Array<PersonioAbsencePeriodBreakdown> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'absencePeriods.update': {
		/** Personio accepted the call; it answered with no body. */
		success: true;
	};
	'absenceTypes.get': PersonioAbsenceType;
	'absenceTypes.list': {
		_data?: Array<PersonioAbsenceType> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'applications.create': {
		/** Personio accepted the call; it answered with no body. */
		success: true;
	};
	'applications.get': PersonioApplication;
	'applications.list': {
		_data?: Array<PersonioApplication> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'applications.listStageTransitions': {
		_data?: Array<PersonioApplicationStageTransition> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'applications.uploadDocument': {
		uuid?: string | null;
		size?: number | null;
		mimetype?: string | null;
		original_filename?: string | null;
		extension?: string | null;
	};
	'attendancePeriods.create': {
		/** id of the created or updated period, or id of the first created or updated period when more than one period is touched */
		id?: string | null;
		/** list of all created and updated periods as part of this call */
		affected_periods?: Array<PersonioAttendancePeriod892660cdf5> | null;
	};
	'attendancePeriods.delete': {
		/** Personio accepted the call; it answered with no body. */
		success: true;
	};
	'attendancePeriods.get': PersonioAttendancePeriod8c3c686fbe;
	'attendancePeriods.list': {
		_data?: Array<PersonioAttendancePeriod16a1197f94> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'attendancePeriods.update': {
		/** Personio accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.get': PersonioCandidate & {
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'candidates.list': {
		_data?: Array<PersonioCandidate> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'categories.get': PersonioCategory;
	'categories.list': {
		_data?: Array<PersonioCategory> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'compensationTypes.create': PersonioCompensationType & {
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'compensationTypes.list': {
		_data?: Array<PersonioCompensationType> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'compensations.create': PersonioCreateCompensation & {
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'compensations.list': {
		_data?: Array<PersonioCompensation> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'costCenters.list': PersonioCostCenterListResponse2d9c69a5f5;
	'documents.delete': {
		/** Personio accepted the call; it answered with no body. */
		success: true;
	};
	'documents.download': FileOutput;
	'documents.list': {
		_data?: Array<PersonioDocument> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'documents.update': {
		/** Personio accepted the call; it answered with no body. */
		success: true;
	};
	'employments.get': PersonioEmployment12e080228b;
	'employments.list': {
		_data?: Array<PersonioEmployment709472fefe> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'employments.update': {
		/** Personio accepted the call; it answered with no body. */
		success: true;
	};
	'holidays.list': {
		/** The holidays on this page. */
		_data?: Array<PersonioHoliday> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'jobs.get': PersonioJobResponse2bbf30b1b6;
	'jobs.list': PersonioJobListResponse22fe038a9a;
	'legalEntities.get': PersonioLegalEntity;
	'legalEntities.list': {
		_data?: Array<PersonioLegalEntity> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'orgUnits.get': PersonioOrgUnitEd5f494e7a;
	'orgUnits.list': {
		_data?: Array<PersonioOrgUnitSummary> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'persons.create': PersonioCreatePersonResponse;
	'persons.delete': {
		/** Personio accepted the call; it answered with no body. */
		success: true;
	};
	'persons.get': PersonioPerson23886fe4b4;
	'persons.list': {
		_data?: Array<PersonioPerson1af134577d> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'persons.update': {
		/** Personio accepted the call; it answered with no body. */
		success: true;
	};
	'projectMembers.create': {
		_data?: Array<PersonioProjectMember> | null;
	};
	'projectMembers.deleteMany': {
		/** Personio accepted the call; it answered with no body. */
		success: true;
	};
	'projectMembers.list': {
		_data?: Array<PersonioProjectMember> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'projects.create': {
		/** The id of the created resource. */
		id?: string | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'projects.delete': {
		/** Personio accepted the call; it answered with no body. */
		success: true;
	};
	'projects.get': PersonioProject;
	'projects.list': {
		_data?: Array<PersonioProject> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'projects.update': {
		/** Personio accepted the call; it answered with no body. */
		success: true;
	};
	'recruitingJobs.get': PersonioJob88de5109f2;
	'recruitingJobs.list': {
		_data?: Array<PersonioJob3053baffda> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'reports.get': PersonioGetReportResponse;
	'reports.list': PersonioReportsResponse;
	'reports.listAttributes': PersonioReportAttributesResponse;
	'salaryBands.get': PersonioSalaryBandResponseB7f175eb99;
	'salaryBands.list': PersonioSalaryBandListResponse438f5ae61e;
	'webhooks.create': {
		id?: string | null;
		/** Signing secret metadata for the webhook. Secret value is returned exactly once, at creation time. */
		signing?: {
			active_secret?: {
				id?: string | null;
				/** The signing secret value. Returned only once and cannot be retrieved again. */
				value?: string | null;
				created_at?: string | null;
			} | null;
		} | null;
	};
	'webhooks.delete': {
		/** Personio accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': PersonioWebhook;
	'webhooks.list': {
		_data?: Array<PersonioWebhook> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'webhooks.listActivity': {
		_data?: Array<PersonioWebhookActivity> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'webhooks.listEvents': {
		_data?: Array<PersonioWebhookEvent> | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'webhooks.redeliver': {
		/** The ID of the redelivery operation. */
		redelivery_id?: string | null;
		/** The occurred date of the earliest event to be redelivered in UTC. */
		earliest_occurred_at?: string | null;
		/** The occurred date of the latest event to be redelivered in UTC. */
		latest_occurred_at?: string | null;
		/** The total number of events to be redelivered. */
		total?: number | null;
	};
	'webhooks.rotateSigningSecret': PersonioSigningSecretRotation;
	'webhooks.sendPing': {
		/** The timestamp of when the delivery attempt was completed in UTC. */
		completed_at?: string | null;
		/** The name of the event, which will be `ping` for this endpoint. */
		event_name?: string | null;
		/** Indicates whether the delivery was successful. */
		is_delivered?: boolean | null;
		/** The number of attempts made to deliver the webhook. */
		attempts?: number | null;
		/** The status code of the last delivery attempt, if available. */
		status_code?: number | null;
	};
	'webhooks.sendTestEvent': {
		/** The timestamp of when the delivery attempt was completed in UTC. */
		completed_at?: string | null;
		/** The name of the event that was sent. */
		event_name?: string | null;
		/** Indicates whether the delivery was successful. */
		is_delivered?: boolean | null;
		/** The number of attempts made to deliver the webhook. */
		attempts?: number | null;
		/** The status code of the last delivery attempt, if available. */
		status_code?: number | null;
	};
	'webhooks.update': {
		/** The id of the created resource. */
		id?: string | null;
		/** This object represents the metadata information for an object. It's a set of arbitrary key/value attributes such as `links`. */
		_meta?: {
			links?: Record<
				string,
				{
					href?: string | null;
				}
			> | null;
		} | null;
	};
	'workplaces.list': PersonioWorkplaceListResponse;
};
