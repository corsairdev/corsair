// Generated from Athenahealth's OpenAPI spec (https://docs.athenahealth.com/v1/api/swagger/portalNavigation/api-documentation,
// fetched 2026-12-11); athenahealth-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type AthenahealthJsonValue =
	| null
	| boolean
	| number
	| string
	| AthenahealthJsonValue[]
	| { [key: string]: AthenahealthJsonValue | undefined };

export const ATHENAHEALTH_OPERATION_IDS = [
	'appointmentNotes.create',
	'appointmentNotes.delete',
	'appointmentNotes.list',
	'appointmentNotes.update',
	'appointmentTypes.get',
	'appointmentTypes.list',
	'appointmentTypes.listCancellationReasons',
	'appointmentTypes.listConfirmationStatuses',
	'appointmentTypes.listExistingPatientReasons',
	'appointmentTypes.listNewPatientReasons',
	'appointmentTypes.listReasons',
	'appointments.book',
	'appointments.cancel',
	'appointments.cancelCheckIn',
	'appointments.checkIn',
	'appointments.checkOut',
	'appointments.createSlot',
	'appointments.deleteOpen',
	'appointments.get',
	'appointments.getCheckIn',
	'appointments.getConfirmation',
	'appointments.listBooked',
	'appointments.listBookedByDepartment',
	'appointments.listBookedByIds',
	'appointments.listOpen',
	'appointments.reschedule',
	'appointments.setFrozen',
	'appointments.startCheckIn',
	'appointments.updateBooked',
	'appointments.updateConfirmation',
	'departments.checkInRequired',
	'departments.get',
	'departments.list',
	'patients.get',
	'patients.list',
	'patients.listAppointments',
	'patients.listInsurance',
	'practice.get',
	'practice.ping',
	'providers.get',
	'providers.getClinical',
	'providers.getReferring',
	'providers.list',
	'providers.listReferring',
	'providers.listSpecialties',
	'providers.listTypes',
	'providers.searchClinical',
	'reference.listCustomFields',
	'reference.listIndustries',
	'reference.listLanguages',
	'reference.listOccupations',
	'reference.listPatientLocations',
	'reference.listReferralSources',
	'reference.listStates',
	'reference.listTopInsurancePackages',
	'subscriptions.create',
	'subscriptions.delete',
	'subscriptions.get',
	'subscriptions.list',
	'subscriptions.listTopics',
	'subscriptions.update',
] as const;

export type AthenahealthOperationId =
	(typeof ATHENAHEALTH_OPERATION_IDS)[number];

export type AthenahealthOperationInputs = {
	'appointmentNotes.create': {
		/** appointmentid */
		appointmentId: number;
		/** The note text. */
		notetext: string;
		/** Add appointment note to homepage display (defaults to false) */
		displayonschedule?: boolean;
	};
	'appointmentNotes.delete': {
		/** appointmentid */
		appointmentId: number;
		/** noteid */
		noteId: number;
	};
	'appointmentNotes.list': {
		/** appointmentid */
		appointmentId: number;
		/** By default, we prevent deleted appointment notes from being returned via the API. This flag allows you to show deleted notes in the set of results returned. */
		showdeleted?: boolean;
		/** Number of entries to return (default 1500, max 5000) */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'appointmentNotes.update': {
		/** appointmentid */
		appointmentId: number;
		/** noteid */
		noteId: number;
		/** The note text. */
		notetext: string;
		/** Add appointment note to homepage display. */
		displayonschedule?: boolean;
	};
	'appointmentTypes.get': {
		/** appointmenttypeid */
		appointmentTypeId: number;
		/** If set to true, returns the appointment type class ID and name for each appointment type. */
		showappointmenttypeclasses?: boolean;
	};
	'appointmentTypes.list': {
		/** By default, we show both generic and non-generic types. Setting this to true will hide the generic types (and show only non-generic types). */
		hidegeneric?: boolean;
		/** If set to true, returns the appointment type class ID and name for each appointment type. */
		showappointmenttypeclasses?: boolean;
		/** A list of providerids which when passed will filter the appointmenttypes having said providers. This is used along with departmentids to fetch department/provider specific appointmenttypes. */
		providerids?: Array<number>;
		/** By default, we show both "template only" and not-template only types. Setting this to true, the results will omit template only types. ("Template only" is a setting that makes the type appear in schedules, but forces users to select a non-template type upon booking.) */
		hidetemplatetypeonly?: boolean;
		/** A list of departmentids which when passed will filter the appointmenttypes having said departments. This is used along with providerids to fetch department/provider specific appointmenttypes. */
		departmentids?: Array<number>;
		/** This defaults to true if not specified, and thus will hide non-patient facing types. Setting this to false would thus show non-patient facing types. */
		hidenonpatient?: boolean;
		/** By default, we show both generic and non-generic types. Setting this to true will hide non-generic types (and show only generic types). */
		hidenongeneric?: boolean;
		/** Number of entries to return (default 1500, max 5000) */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'appointmentTypes.listCancellationReasons': {
		/** Only return values with slotavailable matching this boolean. */
		slotavailable?: boolean;
		/** Number of entries to return (default 100, max 5000)Please note that this endpoint has a different default than normal. */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'appointmentTypes.listConfirmationStatuses': {
		/** Number of entries to return (default 1000, max 10000)Please note that this endpoint has a different default and max than normal. */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'appointmentTypes.listExistingPatientReasons': {
		/** The athenaNet department ID. */
		departmentId: number;
		/** The athenaNet provider ID. */
		providerId: number;
		/** Number of entries to return (default 1500, max 5000) */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'appointmentTypes.listNewPatientReasons': {
		/** The athenaNet department ID. */
		departmentId: number;
		/** The athenaNet provider ID. */
		providerId: number;
		/** Number of entries to return (default 1500, max 5000) */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'appointmentTypes.listReasons': {
		/** The athenaNet department ID. */
		departmentId: number;
		/** The athenaNet provider ID. */
		providerId: number;
		/** Number of entries to return (default 1500, max 5000) */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'appointments.book': {
		/** appointmentid */
		appointmentId: number;
		/** The appointment reason ID to be booked. This field is required for booking appointments for web-based scheduling and is a reason that is retrieved from the /patientappointmentreasons call. */
		reasonid?: number;
		/** Set this field in order to set the urgent flag in athena (if the practice settings allow for this). */
		urgentyn?: boolean;
		/** The athenaNet patient ID. */
		patientid: number;
		/** A note from the patient about why this appointment is being booked */
		bookingnote?: string;
		/** The athenaNet department ID. */
		departmentid?: number;
		/** Patient insurance information, which will be added to the note on the appointment. */
		insuranceinfo?: {
			/** Any extra information provided by the patient about insurance coverage. */
			insurancenote?: string;
			/** The phone number for the insurance company. */
			insurancephone?: string;
			/** The name of the insurance company. */
			insurancecompany?: string;
			/** If available, any identifier for the insurance group. */
			insurancegroupid?: string;
			/** The insurance identifier for this individual patient. */
			insuranceidnumber?: string;
			/** The insurance plan name (e.g. "HMO Blue"). */
			insuranceplanname?: string;
			/** The full name of the insurance policy holder. */
			insurancepolicyholder?: string;
			/** A textual description of the patient's relationship to the policyholder. Recommended: Self, Parent, Spouse, Child, Other. */
			patientrelationshiptopolicyholder?: string;
		};
		/** By default, we create a patient case upon booking an appointment for new patients. Setting this to true bypasses that patient case. */
		nopatientcase?: boolean;
		/** The appointment type to be booked. This field should never be used for booking appointments for web-based scheduling. The use of this field is reserved for digital check-in (aka "kiosk") or an application used by practice staff. One of this or reasonid is required. */
		appointmenttypeid?: number;
		/** Show encounter prep status for the encounter associated with an appointment. */
		showencounterprep?: boolean;
		/** The athenaNet tickler ID. Set this field to associate the tickler with the appoinmtent being booked. */
		appointmentticklerid?: number;
		/** For clients with athenaCommunicator, certain appointment types can be configured to have an appointment confirmation email sent to the patient at time of appointment booking. If this parameter is set to true, that email will not be sent. This should only be used if you plan on sending a… */
		donotsendconfirmationemail?: boolean;
		/** By default, we allow booking of appointments marked as schedulable via the web. This flag allows you to bypass that restriction for booking. */
		ignoreschedulablepermission?: boolean;
	};
	'appointments.cancel': {
		/** appointmentid */
		appointmentId: number;
		/** The athenaNet patient ID. */
		patientid: number;
		/** By default, we create a patient case upon booking an appointment for new patients. Setting this to true bypasses that patient case. */
		nopatientcase?: boolean;
		/** A text explanation why the appointment is being cancelled */
		cancellationreason?: string;
		/** Passing in this parameter will override the default cancel reason. Valid reasons can be retrieved via a call to the GET /appointmentcancelreasons endpoint. */
		appointmentcancelreasonid?: number;
		/** By default, we allow cancellation of all appointments. When set to false, this flag forces the API to respect the web settings for cancellation. */
		ignoreschedulablepermission?: boolean;
	};
	'appointments.cancelCheckIn': {
		/** appointmentid */
		appointmentId: number;
	};
	'appointments.checkIn': {
		/** appointmentid */
		appointmentId: number;
	};
	'appointments.checkOut': {
		/** appointmentid */
		appointmentId: number;
	};
	'appointments.createSlot': {
		/** The appointment reason (/patientappointmentreasons) to be created. Either this or a raw appointment type ID must be provided. */
		reasonid?: number;
		/** The athenaNet provider ID. */
		providerid: number;
		/** The athenaNet department ID. */
		departmentid: number;
		/** The appointment date for the new open appointment slot (mm/dd/yyyy). */
		appointmentdate: string;
		/** The time (hh24:mi) for the new appointment slot. Multiple times (either as a comma delimited list or multiple POSTed values) are allowed. 24 hour time. */
		appointmenttime: Array<string>;
		/** The appointment type ID to be created. Either this or a reason must be provided. */
		appointmenttypeid?: number;
	};
	'appointments.deleteOpen': {
		/** appointmentid */
		appointmentId: number;
	};
	'appointments.get': {
		/** appointmentid */
		appointmentId: number;
		/** Show indicator to include the patient instructions. */
		showpatientinstructions?: boolean;
		/** A comma separated list of confidentiality codes to filter patients by. If not set defaults to include all confidentiality codes. Supported codes: 'N' and 'R'. */
		confidentialitycode?: Array<string>;
		/** Include patient information for each patient associated with an appointment. */
		showpatientdetail?: boolean;
		/** Show indicator for if this is a native athenatelehealth appointment */
		showtelehealth?: boolean;
		/** Show expected procedure codes */
		showexpectedprocedurecodes?: boolean;
		/** Include claim information, if available, associated with the appointment. */
		showclaimdetail?: boolean;
		/** Include patient insurance information. */
		showinsurance?: boolean;
		/** By default, the expected co-pay is returned. For performance purposes, you can set this to false and copay will not be populated. */
		showcopay?: boolean;
		/** Show indicator to include the appointment custom fields. */
		showcustomfields?: boolean;
	};
	'appointments.getCheckIn': {
		/** appointmentid */
		appointmentId: number;
	};
	'appointments.getConfirmation': {
		/** appointmentid */
		appointmentId: number;
	};
	'appointments.listBooked': {
		/** Show indicator to include the patient instructions. */
		showpatientinstructions?: boolean;
		/** Include patient information for each patient associated with an appointment. */
		showpatientdetail?: boolean;
		/** The athenaNet patient ID. If operating in a Provider Group Enterprise practice, this should be the enterprise patient ID. */
		patientId?: number;
		/** Match the appointment provider id to an NPI Canonical Id */
		useprovidernpimatching?: boolean;
		/** Identify appointments modified after this date/time (mm/dd/yyyy hh:mi:ss). Inclusive. */
		startlastmodified?: string;
		/** Show the expetcted procedurecodes. */
		showexpectedprocedurecodes?: boolean;
		/** Show indicator to include the appointment custom fields. */
		showcustomfields?: boolean;
		/** Include appointments that have been cancelled. */
		showcancelled?: boolean;
		/** Filter by appointment type ID. */
		appointmentTypeId?: number;
		/** Filter appointments by status. */
		appointmentstatus?: 'f' | 'x' | '2' | '3' | '4';
		/** The athenaNet department ID. */
		departmentId?: number;
		/** The athenaNet provider ID. Multiple IDs (either as a comma delimited list or multiple POSTed values) are allowed. */
		providerId?: Array<number>;
		/** A comma separated list of confidentiality codes to filter patients by. If not set defaults to include all confidentiality codes. Supported codes: 'N' and 'R'. */
		confidentialitycode?: Array<string>;
		/** Include patient insurance information. Shows insurance packages for the appointment if any are selected, and all patient packages otherwise. */
		showinsurance?: boolean;
		/** Start of the appointment scheduled search date range (mm/dd/yyyy). Inclusive. */
		scheduledstartdate?: string;
		/** Include all remindercall related results, if available, associated with an appointment. */
		showremindercalldetail?: boolean;
		/** Identify appointments modified prior to this date/time (mm/dd/yyyy hh:mi:ss). Inclusive. Note: This can only be used if a startlastmodified value is supplied as well. */
		endlastmodified?: string;
		/** End of the appointment search date range (mm/dd/yyyy). Inclusive. */
		enddate: string;
		/** Include claim information, if available, associated with an appointment. */
		showclaimdetail?: boolean;
		/** By default, the expected co-pay is returned. For performance purposes, you can set this to false and copay will not be populated. */
		showcopay?: boolean;
		/** End of the appointment scheduled search date range (mm/dd/yyyy). Inclusive. */
		scheduledenddate?: string;
		/** Start of the appointment search date range (mm/dd/yyyy). Inclusive. */
		startdate: string;
		/** Number of entries to return (default 1000, max 10000)Please note that this endpoint has a different default and max than normal. */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'appointments.listBookedByDepartment': {
		/** Show indicator to include the patient instructions. */
		showpatientinstructions?: boolean;
		/** Include patient information for each patient associated with an appointment. */
		showpatientdetail?: boolean;
		/** The athenaNet patient ID. If operating in a Provider Group Enterprise practice, this should be the enterprise patient ID. */
		patientId?: number;
		/** Match the appointment provider id to an NPI Canonical Id */
		useprovidernpimatching?: boolean;
		/** Identify appointments modified after this date/time (mm/dd/yyyy hh:mi:ss). Inclusive. */
		startlastmodified?: string;
		/** Show the expetcted procedurecodes. */
		showexpectedprocedurecodes?: boolean;
		/** Show indicator to include the appointment custom fields. */
		showcustomfields?: boolean;
		/** Include appointments that have been cancelled. */
		showcancelled?: boolean;
		/** Filter by appointment type ID. */
		appointmentTypeId?: number;
		/** Filter appointments by status. */
		appointmentstatus?: 'f' | 'x' | '2' | '3' | '4';
		/** The athenaNet department ID. Multiple IDs (either as a comma delimited list or multiple POSTed values) are allowed. */
		departmentId?: Array<number>;
		/** The athenaNet provider ID. Multiple IDs (either as a comma delimited list or multiple POSTed values) are allowed. */
		providerId?: Array<number>;
		/** A comma separated list of confidentiality codes to filter patients by. If not set defaults to include all confidentiality codes. Supported codes: 'N' and 'R'. */
		confidentialitycode?: Array<string>;
		/** Include patient insurance information. Shows insurance packages for the appointment if any are selected, and all patient packages otherwise. */
		showinsurance?: boolean;
		/** Start of the appointment scheduled search date range (mm/dd/yyyy). Inclusive. */
		scheduledstartdate?: string;
		/** Include all remindercall related results, if available, associated with an appointment. */
		showremindercalldetail?: boolean;
		/** Identify appointments modified prior to this date/time (mm/dd/yyyy hh:mi:ss). Inclusive. Note: This can only be used if a startlastmodified value is supplied as well. */
		endlastmodified?: string;
		/** End of the appointment search date range (mm/dd/yyyy). Inclusive. */
		enddate: string;
		/** Include claim information, if available, associated with an appointment. */
		showclaimdetail?: boolean;
		/** By default, the expected co-pay is returned. For performance purposes, you can set this to false and copay will not be populated. */
		showcopay?: boolean;
		/** End of the appointment scheduled search date range (mm/dd/yyyy). Inclusive. */
		scheduledenddate?: string;
		/** Start of the appointment search date range (mm/dd/yyyy). Inclusive. */
		startdate: string;
		/** Number of entries to return (default 1000, max 10000)Please note that this endpoint has a different default and max than normal. */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'appointments.listBookedByIds': {
		/** Show indicator to include the patient instructions. */
		showpatientinstructions?: boolean;
		/** The athenaNet appointment ID. Multiple appointment IDs (either as a comma delimited list or multiple POSTed values) are allowed. Maximum number of input Appointment IDs are limited due to performance constraints. */
		appointmentids: Array<number>;
		/** Include all remindercall related results, if available, associated with an appointment. */
		showremindercalldetail?: boolean;
		/** Include patient information for each patient associated with an appointment. */
		showpatientdetail?: boolean;
		/** A comma separated list of confidentiality codes to filter patients by. If not set defaults to include all confidentiality codes. Supported codes: 'N' and 'R'. */
		confidentialitycode?: Array<string>;
		/** Show the expetcted procedurecodes. */
		showexpectedprocedurecodes?: boolean;
		/** Include claim information, if available, associated with an appointment. */
		showclaimdetail?: boolean;
		/** Include patient insurance information. Shows insurance packages for the appointment if any are selected, and all patient packages otherwise. */
		showinsurance?: boolean;
		/** By default, the expected co-pay is returned. For performance purposes, you can set this to false and copay will not be populated. */
		showcopay?: boolean;
		/** Show indicator to include the appointment custom fields. */
		showcustomfields?: boolean;
		/** Include appointments that have been cancelled. */
		showcancelled?: boolean;
		/** Number of entries to return (default 1000, max 10000)Please note that this endpoint has a different default and max than normal. */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'appointments.listOpen': {
		/** Normally, an appointment reason ID should be used which will map to the correct underlying appointment type in athenaNet. This field will ignore the practice's existing setup for what should be scheduled. Please consult with athenahealth before using. Either an appointmenttypeid or a reasonid… */
		appointmentTypeId?: number;
		/** The athenaNet department ID. */
		departmentId: Array<number>;
		/** The athenaNet provider ID. Required if a reasonid other than -1 is specified. */
		providerId?: Array<number>;
		/** By default, we hide appointments that are frozen from being returned via the API. This flag allows you to show frozen slots in the set of results returned. */
		showfrozenslots?: boolean;
		/** By default, we show only appointments that are are available to scheduled via the API. This flag allows you to bypass that restriction for viewing available appointments (but you still may not be able to schedule based on this permission!). This flag does not, however, show the full schedule… */
		ignoreschedulablepermission?: boolean;
		/** End of the appointment search date range (mm/dd/yyyy). Inclusive. Defaults to seven days from startdate. */
		enddate?: string;
		/** Bypass checks that usually require returned appointments to be some amount of hours in the future (as configured by the practice, defaulting to 24 hours), and also ignores the setting that only shows appointments for a certain number of days in the future (also configurable by the practice,… */
		bypassscheduletimechecks?: boolean;
		/** The athenaNet patient appointment reason ID, from GET /patientappointmentreasons. While this is not technically required due to some unusual use cases, it is highly recommended for most calls. We do allow a special value of -1 for the reasonid. This reasonid will return open, web-schedulable… */
		reasonid?: Array<number>;
		/** Start of the appointment search date range (mm/dd/yyyy). Inclusive. Defaults to today. */
		startdate?: string;
		/** Number of entries to return (default 1000, max 10000)Please note that this endpoint has a different default and max than normal. */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'appointments.reschedule': {
		/** appointmentid */
		appointmentId: number;
		/** The appointment reason ID to be booked. If not provided, the same reason used in the original appointment will be used. Note: when getting open appointment slots, a special reason of -1 will return appointment slots for any reason. This is not recommended, however, because actual availability… */
		reasonid?: number;
		/** The athenaNet patient ID. */
		patientid: number;
		/** By default, we create a patient case upon booking an appointment for new patients. Setting this to true bypasses that patient case. */
		nopatientcase?: boolean;
		/** The appointment ID of the new appointment. (The appointment ID in the URL is the ID of the currently scheduled appointment.) */
		newappointmentid: number;
		/** A text explanation why the appointment is being rescheduled */
		reschedulereason?: string;
		/** The appointment cancel reason id for cancellation of the original appointment. Use GET /appointmentcancelreasons to retrieve a list of cancel reasons. */
		appointmentcancelreasonid?: number;
		/** By default, we allow booking of appointments marked as schedulable via the web. This flag allows you to bypass that restriction for booking. */
		ignoreschedulablepermission?: boolean;
	};
	'appointments.setFrozen': {
		/** appointmentid */
		appointmentId: number;
		/** If true, slot will be frozen, if false, slot will be unfrozen */
		freeze: boolean;
		/** Whether the freeze is scoped by provider, department, or provider NPI */
		includeoverlapping?: 'by provider' | 'by department' | 'by providernpi';
		/** If true, appointment can be cancelled, if false, cannot cancel the appointment */
		requirescancellation?: boolean;
		/** Required and only allowed if includeoverlapping is set */
		excludebookedappointments?: boolean;
	};
	'appointments.startCheckIn': {
		/** appointmentid */
		appointmentId: number;
	};
	'appointments.updateBooked': {
		/** appointmentid */
		appointmentId: number;
		/** New rendering provider for this appointment. */
		providerid?: number;
		/** New department ID for this appointment. */
		departmentid?: number;
		/** New appointment type ID for this appointment. */
		appointmenttypeid?: number;
		/** New scheduling provider ID for this appointment. */
		schedulingproviderid?: number;
		/** New supervisingprovider ID for this appointment. */
		supervisingproviderid?: number;
	};
	'appointments.updateConfirmation': {
		/** appointmentid */
		appointmentId: number;
		/** The appointment's confirmation status. */
		appointmentconfirmationid: number;
	};
	'departments.checkInRequired': {
		/** departmentid */
		departmentId: number;
	};
	'departments.get': {
		/** departmentid */
		departmentId: number;
		/** If set to true, list providers who see patients in this department. Default is false. */
		providerlist?: boolean;
		/** By default, departments hidden in the portal do not appear. When this is set to true, that restriction is not applied. Default is false. */
		showalldepartments?: boolean;
		/** If set to true, include deleted departments in the result set. Default is false. */
		showdeleted?: boolean;
	};
	'departments.list': {
		/** If set to true, list providers who see patients in this department. Note that only providers that have booked appointments in the department will be listed. Default is false. */
		providerlist?: boolean;
		/** If set to true, return hospital only departments. */
		hospitalonly?: boolean;
		/** By default, departments hidden in the portal do not appear. When this is set to true, that restriction is not applied. Default is false. */
		showalldepartments?: boolean;
		/** If set to true, list providers who are configured to be able to see patients in this department. This list is most accurate when the department-providers configuration is actively maintained. This list is dependent on valid configuration. Warning: the configured list may be very large. Default… */
		fullproviderlist?: boolean;
		/** Number of entries to return (default 1500, max 5000) */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'patients.get': {
		/** patientid */
		patientId: number;
		/** This is the ID for the department of the patient you are retrieving. If you are calling this on an enterprise practice with multiple financial groups (also called "provider groups"), this will ensure you are retrieving the correct patient and not a copy that is in a different department. */
		departmentId?: number;
		/** Include an array of all departments the patient is a part of along with all statuses for those departments. */
		showallpatientdepartmentstatus?: boolean;
		/** If set, will return local patient id tied to the passed in DepartmentID. */
		limitlocalpatientid?: boolean;
		/** If set, validate that the session user has access to the patient record. May only be used in conjunction with INTERNALUSE and SESSIONUSER, and DEPARTMENTID. DEPARTMENTID is required because user access is department-specific. If the user does not have access to the patient record, returns a 403… */
		checkuseraccess?: boolean;
		/** Include privacy custom fields for the patient when SHOWCUSTOMFIELDS also set to true. */
		showprivacycustomfields?: boolean;
		/** A comma separated list of confidentiality codes to filter patients by. If not set defaults to include all confidentiality codes. Supported codes: 'N' and 'R'. */
		confidentialitycode?: Array<string>;
		/** If set, will include portal enrollment status in response. */
		showportalstatus?: boolean;
		/** Include information on claims where there is no outstanding patient balance. (Only to be used when showbalancedetails is selected.) */
		showallclaims?: boolean;
		/** Include patient insurance information. */
		showinsurance?: boolean;
		/** Use 2015 Ed. CEHRT compliant strings for describing gender identity and sexual orientation. */
		show2015edcehrtvalues?: boolean;
		/** If set, will return the privacy information of the patient. */
		showprivacyinfo?: boolean;
		/** If set, will show local patient id. */
		showlocalpatientid?: boolean;
		/** Show detailed information on patient balances. */
		showbalancedetails?: boolean;
		/** If set, will show the previous patient ID this patient was merged from. */
		showpreviouspatientids?: boolean;
		/** If set, will show full SSN instead of a masked number. */
		showfullssn?: boolean;
		/** Include custom fields for the patient. */
		showcustomfields?: boolean;
		/** User name of the patient in the third party application. */
		THIRDPARTYUSERNAME?: string;
		/** When 'true' is passed we will collect relevant data and store in our database. */
		PATIENTFACINGCALL?: boolean;
	};
	'patients.list': {
		/** The patient's mobile phone number. On input, 'declined' can be used to indicate no number. (Alternatively, hasmobile can also be set to false. "declined" simply does this for you.) Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number… */
		mobilephone?: string;
		/** Patient's email address. 'declined' can be used to indicate just that. */
		email?: string;
		/** If set, the patient has indicated a preference to get or not get "billing" communications delivered via phone. Note that this will not be present if the practice or patient has not set it. */
		contactpreference_billing_phone?: boolean;
		/** When true, 2015 Ed. CEHRT compliant strings will be returned for describing gender identity and sexual orientation. */
		show2015edcehrtvalues?: boolean;
		/** Emergency contact relationship (one of SPOUSE, PARENT, CHILD, SIBLING, FRIEND, COUSIN, GUARDIAN, OTHER) */
		contactrelationship?:
			| 'CHILD'
			| 'COUSIN'
			| 'FRIEND'
			| 'GUARDIAN'
			| 'OTHER'
			| 'PARENT'
			| 'SIBLING'
			| 'SPOUSE';
		/** Used to identify this patient as an agricultural worker. Only settable if client has Social Determinant fields turned on. */
		agriculturalworker?: 'N' | 'P' | 'Y';
		/** Guarantor's country code (ISO 3166-1) (Max length: 20) */
		guarantorcountrycode3166?: string;
		/** The ID of the mobile carrier, from /mobilecarriers or the list below. */
		mobilecarrierid?: string;
		/** The middle name of the patient's guardian. */
		guardianmiddlename?: string;
		/** The patient's work phone number. Generally not used to contact a patient. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify… */
		workphone?: string;
		/** Patient's city (Max length: 30) */
		city?: string;
		/** For patients that are homeless, provides more detail regarding the patient's homeless situation. Only settable if client has Social Determinant fields turned on. */
		homelesstype?:
			| 'DOUBLINGUP'
			| 'SHELTER'
			| 'OTHER'
			| 'PERMANENT'
			| 'STREET'
			| 'TRANSITIONAL'
			| 'UNKNOWN'
			| 'UNSPECIFIED';
		/** Primary (registration) department ID. A special value of -1 can be used to search for cases where, due to an unusual import or other reasons, the registration department is not set. */
		departmentId?: number;
		/** Used to identify this patient as school-based health center patient. Only settable if client has Social Determinant fields turned on. */
		schoolbasedhealthcenter?: 'N' | 'P' | 'Y';
		/** If set, the patient has indicated a preference to get or not get "billing" communications delivered via SMS. Note that this will not be present if the practice or patient has not set it.For SMS, there is specific terms of service language that must be used when displaying this as an option to be… */
		contactpreference_billing_sms?: boolean;
		/** The MU-required field for "preferred contact method". This is not used by any automated systems. */
		contactpreference?:
			| 'HOMEPHONE'
			| 'MAIL'
			| 'MOBILEPHONE'
			| 'PORTAL'
			| 'WORKPHONE';
		/** The flag is used to record the consent of a patient to receive text messages per FCC requirements. In order for this to be true, a valid mobile phone number must be set and the practice setting "Hide SMS Opt-in option" must be set to Off. */
		consenttotext?: boolean;
		/** Ethnicity of the patient, using the 2.16.840.1.113883.5.50 codeset. See http://www.hl7.org/implement/standards/fhir/terminologies-v3.html Special case: use "declined" to indicate that the patient declined to answer. */
		ethnicitycode?: string;
		/** Patient's address - 1st line (Max length: 100) */
		address1?: string;
		/** Patient's DOB (mm/dd/yyyy) */
		dob?: string;
		/** The patient's preferred name (i.e. nickname). */
		preferredname?: string;
		/** Emergency contact home phone. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify patient identity and for using this data in… */
		contacthomephone?: string;
		/** The patient's "current" department. This field is not always set by the practice. */
		primarydepartmentid?: string;
		/** Guarantor's zip */
		guarantorzip?: string;
		ssn?: string;
		/** If set, the patient has indicated a preference to get or not get "announcement" communications delivered via email. Note that this will not be present if the practice or patient has not set it.For completeness, turning email off is supported via the API, but it is discouraged. When email is off,… */
		contactpreference_announcement_email?: boolean;
		/** The patient's employer's phone number. Normally, this is set by setting employerid. However, setting this value can be used to override this on an individual patient. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be… */
		employerphone?: string;
		/** Guarantor's first name (Max length: 20) */
		guarantorfirstname?: string;
		/** The suffix of the patient's guardian. */
		guardiansuffix?: string;
		/** The ID of the department associated with the upcoming appointment. */
		appointmentdepartmentid?: number;
		/** If set, the patient has indicated a preference to get or not get "announcement" communications delivered via phone. Note that this will not be present if the practice or patient has not set it. */
		contactpreference_announcement_phone?: boolean;
		/** The number of the patient's driver's license (Max length: 20) */
		driverslicensenumber?: string;
		/** Guarantor's phone number. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify patient identity and for using this data in accordance… */
		guarantorphone?: string;
		/** The flag is used to record the consent of a patient to receive automated calls per FCC requirements. The requested legal language is 'Entry of any telephone contact number constitutes written consent to receive any automated, prerecorded, and artificial voice telephone calls initiated by the… */
		consenttocall?: boolean;
		/** Indicates whether or not the patient declines to provide an income level. */
		povertylevelincomerangedeclined?: boolean;
		/** If set, the patient has indicated a preference to get or not get "appointment" communications delivered via phone. Note that this will not be present if the practice or patient has not set it. */
		contactpreference_appointment_phone?: boolean;
		/** Patient's last name (Max length: 20) */
		lastname?: string;
		/** If set, the patient has indicated a preference to get or not get "billing" communications delivered via email. Note that this will not be present if the practice or patient has not set it.For completeness, turning email off is supported via the API, but it is discouraged. When email is off,… */
		contactpreference_billing_email?: boolean;
		/** The expiration date of the patient's driver's license. */
		driverslicenseexpirationdate?: string;
		/** Used to identify this patient as homeless. Only settable if client has Social Determinant fields turned on. */
		homeless?: 'N' | 'P' | 'Y';
		/** A comma separated list of patientids to search for. */
		patientidlist?: string;
		/** Patient's pay period (used for determining poverty level). Only settable if client has Federal Poverty Level fields turned on. */
		povertylevelincomepayperiod?: 'BIWEEK' | 'MONTH' | 'WEEK' | 'YEAR';
		/** The full name of the next of kin. */
		nextkinname?: string;
		/** Industry of the patient. The full set of supported codes can be found using the GET '/industries' endpoint. */
		industrycode?: string;
		/** The patient's preference for care summary delivery. */
		caresummarydeliverypreference?: string;
		/** The next of kin phone number. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify patient identity and for using this data in… */
		nextkinphone?: string;
		/** Date the patient was registered. */
		registrationdate?: string;
		/** Guarantor's city (Max length: 30) */
		guarantorcity?: string;
		/** Guarantor's last name (Max length: 20) */
		guarantorlastname?: string;
		/** If set, the patient has indicated a preference to get or not get "appointment" communications delivered via SMS. Note that this will not be present if the practice or patient has not set it.For SMS, there is specific terms of service language that must be used when displaying this as an option… */
		contactpreference_appointment_sms?: boolean;
		/** The state of the patient's driver's license. This is in the form of a 2 letter state code. (Max length: 20) */
		driverslicensestateid?: string;
		/** Patient's address - 2nd line (Max length: 100) */
		address2?: string;
		/** Patient's family size (used for determining poverty level). Only settable if client has Federal Poverty Level fields turned on. */
		povertylevelfamilysize?: number;
		/** Patient's name suffix (Max length: 20) */
		suffix?: string;
		/** Patient's zip. Matching occurs on first 5 characters. */
		zip?: string;
		/** If set, the patient has indicated a preference to get or not get "announcement" communications delivered via SMS. Note that this will not be present if the practice or patient has not set it.For SMS, there is specific terms of service language that must be used when displaying this as an option… */
		contactpreference_announcement_sms?: boolean;
		/** The last name of the patient's guardian. */
		guardianlastname?: string;
		/** Guarantor's middle name (Max length: 20) */
		guarantormiddlename?: string;
		/** Guarantor's DOB (mm/dd/yyyy) */
		guarantordob?: string;
		/** Ethnicity of the patient, using the 2.16.840.1.113883.5.50 codeset. See http://www.hl7.org/implement/standards/fhir/terminologies-v3.html Special case: use "declined" to indicate that the patient declined to answer. Multiple values or a tab-seperated list of codes is acceptable for multiple… */
		ethnicitycodes?: string;
		/** The first name of the patient's guardian. */
		guardianfirstname?: string;
		/** If the patient is homebound, this is true. */
		homeboundyn?: boolean;
		/** The patient race hierarchical code (Max length: 20) */
		hierarchicalcode?: string;
		/** When true, current patient balances will not be calculated and the "balances" parameters will be omitted, speeding up the /patients endpoint. */
		omitbalances?: boolean;
		/** The next of kin relationship (one of SPOUSE, PARENT, CHILD, SIBLING, FRIEND, COUSIN, GUARDIAN, OTHER) */
		nextkinrelationship?:
			| 'CHILD'
			| 'COUSIN'
			| 'FRIEND'
			| 'GUARDIAN'
			| 'OTHER'
			| 'PARENT'
			| 'SIBLING'
			| 'SPOUSE';
		/** When true, current patient photo information will not be determined (and "patientphoto" and "patientphotourl" will be omitted), speeding up the /patients endpoint. */
		omitphotoinformation?: boolean;
		/** The guarantor's relationship to the patient */
		guarantorrelationshiptopatient?: string;
		/** Indicates if the patient delcines to provide "povertylevelfamilysize". Should be set to Yes if the patient declines. */
		povertylevelfamilysizedeclined?: boolean;
		/** Patient's legal first name (Max length: 20) */
		firstname?: string;
		/** A comma separated list of confidentiality codes to filter patients by. If not set defaults to include all confidentiality codes. Supported codes: 'N' and 'R'. */
		confidentialitycode?: Array<string>;
		/** This flag is set if the patient has been given access to the portal. This may be set by the API user if a patient has been given access to the portal "by providing a preprinted brochure or flyer showing the URL where patients can access their Patient Care Summaries." The practiceinfo endpoint… */
		portalaccessgiven?: string;
		/** When true, the default NCPDPID for patients will not be determined (and "defaultpharmacyncpdpid' will be omitted), speeding up the /patients endpoint. */
		omitdefaultpharmacy?: boolean;
		/** Guarantor's name suffix (Max length: 20) */
		guarantorsuffix?: string;
		/** Used to identify this patient as living in public housing. Only settable if client has Social Determinant fields turned on. */
		publichousing?: 'N' | 'P' | 'Y';
		/** Language of the patient, using the ISO 639.2 code. (http://www.loc.gov/standards/iso639-2/php/code_list.php; "T" or terminology code) Special case: use "declined" to indicate that the patient declined to answer. */
		language6392code?: string;
		/** Occupation of the patient. The full set of supported codes can be found using the GET '/occupations' endpoint. */
		occupationcode?: string;
		/** If set, the patient has indicated a preference to get or not get "lab" communications delivered via SMS. Note that this will not be present if the practice or patient has not set it.For SMS, there is specific terms of service language that must be used when displaying this as an option to be… */
		contactpreference_lab_sms?: boolean;
		/** Guarantor's address (Max length: 100) */
		guarantoraddress1?: string;
		/** Patient's income per specified pay period (used for determining poverty level). Only settable if client has Federal Poverty Level fields turned on. */
		povertylevelincomeperpayperiod?: number;
		/** The referral / "how did you hear about us" ID. */
		referralsourceid?: string;
		/** The "primary" provider for this patient, if set. */
		primaryproviderid?: string;
		/** The NCPDP ID of the patient's preferred pharmacy. See http://www.ncpdp.org/ for details. Note: if updating this field, please make sure to have a CLINICALORDERTYPEGROUPID field as well. */
		defaultpharmacyncpdpid?: string;
		/** The patient's employer's ID (from /employers call) */
		employerid?: number;
		/** Marital Status (D=Divorced, M=Married, S=Single, U=Unknown, W=Widowed, X=Separated, P=Partner) */
		maritalstatus?: 'D' | 'M' | 'P' | 'X' | 'S' | 'U' | 'W';
		/** The "status" of the patient, one of active, inactive, prospective, or deleted. */
		status?: 'a' | 'd' | 'i' | 'p';
		/** The patient race, using the 2.16.840.1.113883.5.104 codeset. See http://www.hl7.org/implement/standards/fhir/terminologies-v3.html Special case: use "declined" to indicate that the patient declined to answer. Multiple values or a tab-seperated list of codes is acceptable for multiple races for… */
		race?: string;
		/** Patient's sex (M/F) */
		sex?: 'F' | 'M';
		/** For patients that are agricultural workers, identifies the type of worker. Only settable if client has Social Determinant fields turned on. */
		agriculturalworkertype?: 'MIGRANT' | 'SEASONAL' | 'UNSPECIFIED';
		/** If set, the patient has indicated a preference to get or not get "appointment" communications delivered via email. Note that this will not be present if the practice or patient has not set it.For completeness, turning email off is supported via the API, but it is discouraged. When email is off,… */
		contactpreference_appointment_email?: boolean;
		/** If set, the patient has indicated a preference to get or not get "lab" communications delivered via email. Note that this will not be present if the practice or patient has not set it.For completeness, turning email off is supported via the API, but it is discouraged. When email is off, patients… */
		contactpreference_lab_email?: boolean;
		/** The patient's home phone number. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify patient identity and for using this data in… */
		homephone?: string;
		/** Guarantor's state (2 letter abbreviation) */
		guarantorstate?: string;
		/** The ID of the provider associated with the upcoming appointment. */
		appointmentproviderid?: string;
		/** Guarantor's address - line 2 (Max length: 100) */
		guarantoraddress2?: string;
		/** Patient's middle name (Max length: 20) */
		middlename?: string;
		/** First name the patient uses - may differ from legal first name (Max length: 20) */
		firstnameused?: string;
		/** If set, the patient has indicated a preference to get or not get "lab" communications delivered via phone. Note that this will not be present if the practice or patient has not set it. */
		contactpreference_lab_phone?: boolean;
		/** Patient's poverty level (% of the Federal Poverty Level), as calculated from family size, income per pay period, pay period, and state. Typically only valued if client has Federal Poverty Level fields turned on. */
		povertylevelcalculated?: '100' | '125' | '175' | '250';
		/** Guarantor's SSN */
		guarantorssn?: string;
		/** Guarantor's email address */
		guarantoremail?: string;
		/** The name of the (emergency) person to contact about the patient. The contactname, contactrelationship, contacthomephone, and contactmobilephone fields are all related to the emergency contact for the patient. They are NOT related to the contractpreference_* fields. (Max length: 20) */
		contactname?: string;
		/** Set to false if a client has declined a phone number. */
		hasmobileyn?: string;
		/** Set to true if a patient wishes to get e-statements instead of paper statements. Should only be set for patients with an email address and clients with athenaCommunicator. The language we use in the portal is, "Future billing statements will be sent to you securely via your Patient Portal… */
		onlinestatementonlyyn?: string;
		/** Notes associated with this patient. */
		notes?: string;
		/** Patient's country code (ISO 3166-1) (Max length: 20) */
		countrycode3166?: string;
		/** Indicates if the patient delcines to provide "povertylevelincomeperpayperiod". Should be set to Yes if the patient declines. */
		povertylevelincomedeclined?: boolean;
		/** Patient's state (2 letter abbreviation) */
		state?: string;
		/** Any phone number for the patient. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify patient identity and for using this data in accordance with applicable law, including HIPAA. */
		anyphone?: string;
		/** The guaranror's employer's ID (from /employers call) */
		guarantoremployerid?: number;
		/** Emergency contact mobile phone. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify patient identity and for using this data in… */
		contactmobilephone?: string;
		/** The clinical order type group of the clinical provider (Prescription: 10, Lab: 11, Vaccinations: 16). */
		clinicalordertypegroupid?: string;
		/** If present, the date on which a patient died. */
		deceaseddate?: string;
		/** Used to identify patients with appointments scheduled within the upcoming input hours (maximum 24). Also includes results from the previous 2 hours. */
		upcomingappointmenthours?: number;
		/** Used to identify this patient as a veteran. Only settable if client has Social Determinant fields turned on. */
		veteran?: 'N' | 'P' | 'Y';
		/** Number of entries to return (default 10, max 1000)Please note that this endpoint has a different default and max than normal. */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'patients.listAppointments': {
		/** patientid */
		patientId: number;
		/** Show indicator to include the patient instructions */
		showpatientinstructions?: boolean;
		/** Show appointments that were before today */
		showpast?: 'false' | 'true';
		/** Show indicator for if this is a native athenatelehealth appointment */
		showtelehealth?: boolean;
		/** Sort order by appointment date */
		sortorder?: 'datetime';
		/** End of the appointment search date range (mm/dd/yyyy). Inclusive. */
		enddate?: string;
		/** Show expected procedure codes. */
		showexpectedprocedurecodes?: 'false' | 'true';
		/** By default, the expected co-pay is returned. For performance purposes, you can set this to false and copay will not be populated. */
		showcopay?: boolean;
		/** Show cancelled appointments */
		showcancelled?: 'false' | 'true';
		/** Start of the appointment search date range (mm/dd/yyyy). Inclusive. */
		startdate?: string;
		/** Number of entries to return (default 1500, max 5000) */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'patients.listInsurance': {
		/** patientid */
		patientId: number;
		/** If set, we will use the department id in an attempt to find the local patient. */
		departmentId?: number;
		/** If set, will show full SSN instead of a masked number. */
		showfullssn?: boolean;
		/** If set, include cancelled and expired insurances. */
		showcancelled?: boolean;
		/** Number of entries to return (default 100, max 5000)Please note that this endpoint has a different default than normal. */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'practice.get': {
		/** Number of entries to return (default 1500, max 5000) */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'practice.ping': Record<string, never>;
	'providers.get': {
		/** providerid */
		providerId: number;
		/** When set to true, deleted providers will be included. */
		showdeletedproviders?: boolean;
		/** Include the provider's federal ID number in results. */
		showfederalidnumber?: number;
		/** In athenaNet's internal data structures, a single provider can be represented by multiple IDs. These IDs are used in certain external messages (e.g. HL7) and thus these IDs may need to be known by the API user as well. When set to true, a list of all of these ancillary IDs will be provided. */
		showallproviderids?: boolean;
		/** There are situations where determining where a provider "normally" practices is desired. Unfortuantely, there is no such concept in athenaNet since providers often practice in multiple locations. However, we can use some intelligence to determine this by looking back over the previous few months… */
		showusualdepartmentguessthreshold?: number;
	};
	'providers.getClinical': {
		/** clinicalproviderid */
		clinicalProviderId: number;
		/** Include NPI in output. */
		shownpi?: number;
		/** By default, a deleted clinical provider is not returned. Set to return if deleted. */
		showdeleted?: boolean;
		/** Include federal ID number in output. */
		showfederalidnumber?: number;
	};
	'providers.getReferring': {
		/** referringproviderid */
		referringProviderId: number;
	};
	'providers.list': {
		/** In athenaNet's internal data structures, a single provider can be represented by multiple IDs that share the same NPI. By default, this API collapses these into a single representative provider ID (with 'showallproviderids' surfacing the others only as metadata on that row). When set to true,… */
		disableprovidercollapse?: boolean;
		/** The provider type to filter the results on. Valid provider type values can be found by using GET /reference/providertypes. */
		providertype?: string;
		name?: string;
		/** In athenaNet's internal data structures, a single provider can be represented by multiple IDs. These IDs are used in certain external messages (e.g. HL7) and thus these IDs may need to be known by the API user as well. When set to true, a list of all of these ancillary IDs will be provided. */
		showallproviderids?: boolean;
		/** There are situations where determining where a provider "normally" practices is desired. Unfortuantely, there is no such concept in athenaNet since providers often practice in multiple locations. However, we can use some intelligence to determine this by looking back over the previous few months… */
		showusualdepartmentguessthreshold?: number;
		/** Number of entries to return (default 1500, max 5000) */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'providers.listReferring': {
		/** The referring provider IDs to fetch, as a repeated parameter or a comma delimited list. When supplied, the response contains only the requested IDs that exist rather than the full collection. */
		referringproviderids?: Array<number>;
		/** Number of entries to return (default 1500, max 5000) */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'providers.listSpecialties': {
		/** Number of entries to return (default 1500, max 5000) */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'providers.listTypes': {
		/** Number of entries to return (default 1500, max 5000) */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'providers.searchClinical': {
		/** Last name of the clinical provider. First name is also required if this field is passed. Last name must match exactly. */
		lastname?: string;
		/** First name of the clinical provider. Last name is also required if this field is passed. First name must match exactly. */
		firstname?: string;
		/** The zip code of the clinical provider on file. Required if DISTANCE is provided. */
		zip?: number;
		/** The phone number of the clinical provider on file. */
		phone?: string;
		/** The NPI ID of the provider, if applicable. */
		clinicalprovidernpi?: number;
		/** The type of facility to search for. */
		ordertype?:
			| 'DME'
			| 'IMAGING'
			| 'LAB'
			| 'OTHER'
			| 'PRESCRIPTION'
			| 'PROCEDURE'
			| 'SURGERY'
			| 'VACCINE'
			| 'CONSULT'
			| 'GLASSES'
			| 'CONTACTLENSES';
		/** The state of the clinical provider on file. This should only be the two letter state abbreviation. CITY is also required if this field is passed and ZIP is not specified. */
		state?: string;
		/** Name of the provider. This field should be used for non-person entities. */
		name?: string;
		/** The distance in miles to filter results by. */
		distance?: number;
		/** The fax phone number of the clinical provider on file. */
		fax?: string;
		/** The address of the clinical provider on file. This should only be the street address and not include city/state/zip. This field must also have a minimum of three non-whitespace characters. */
		address?: string;
		/** The city of the clinical provider on file. STATE is also required if this field is passed and ZIP is not specified. */
		city?: string;
		/** Number of entries to return (default 1500, max 5000) */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'reference.listCustomFields': Record<string, never>;
	'reference.listIndustries': Record<string, never>;
	'reference.listLanguages': Record<string, never>;
	'reference.listOccupations': Record<string, never>;
	'reference.listPatientLocations': Record<string, never>;
	'reference.listReferralSources': {
		/** Number of entries to return (default 1500, max 5000) */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'reference.listStates': Record<string, never>;
	'reference.listTopInsurancePackages': {
		/** Only look at patients who are associated with this department's provider group in determining which insurance packages to list. Note that insurance packages do not "belong" to a department and thus department ID is not returned in the output. The same insurance packages will (and often do)… */
		departmentId?: number;
		/** Number of entries to return (default 1500, max 5000) */
		limit?: number;
		/** Starting point of entries; 0-indexed */
		offset?: number;
	};
	'subscriptions.create': {
		/** Subscription */
		resourceType: 'Subscription';
		/** Metadata about the resource */
		meta?: {
			/** Profile URL for backport subscription */
			profile?: Array<string>;
		};
		/** Subscription status */
		status: 'requested' | 'active' | 'error' | 'off';
		/** Brief description of the business purpose for which the subscription was created */
		reason: string;
		/** URL of the SubscriptionTopic (e.g., https://api.platform.athenahealth.com/fhir/r4/SubscriptionTopic/Patient.update) */
		criteria: string;
		/** Extensions for subscription filter criteria */
		_criteria: {
			/** One extension per search parameter (ah-practice is required, others optional) */
			extension: Array<{
				/** Fixed value: "http://hl7.org/fhir/uv/subscriptions-backport/StructureDefinition/backport-filter-criteria" */
				url: string;
				/** Examples: "ah-practice=Organization/a-1.Practice-195900,Organization/a-2.Practice-195901" or "ah-department=Organization/a-195900.Department-1,Organization/a-195901.Department-*" */
				valueString: string;
			}>;
		};
		/** The channel on which to send notifications */
		channel: {
			/** Channel type */
			type: 'rest-hook';
			/** HTTPS URL of your webhook endpoint */
			endpoint: string;
			/** Optional array of custom HTTP headers */
			header?: Array<string>;
			/** MIME type of the payload */
			payload?: 'application/fhir+json';
			/** Payload content extensions */
			_payload: {
				/** Payload configuration */
				extension: Array<{
					/** http://hl7.org/fhir/uv/subscriptions-backport/StructureDefinition/backport-payload-content */
					url: string;
					/** Payload content type */
					valueCode: 'id-only';
				}>;
			};
		};
	};
	'subscriptions.delete': {
		/** Unique identifier of the subscription to delete */
		id: string;
	};
	'subscriptions.get': {
		/** Unique identifier of the subscription to retrieve */
		id: string;
	};
	'subscriptions.list': {
		/** The current state of the subscription */
		status?: 'requested' | 'active' | 'error' | 'off';
		/** The topic that was subscribed to */
		criteria?: string;
	};
	'subscriptions.listTopics': Record<string, never>;
	'subscriptions.update': {
		/** Unique identifier of the subscription to update */
		id: string;
		/** Subscription */
		resourceType: 'Subscription';
		/** Metadata about the resource */
		meta?: {
			/** Profile URL for backport subscription */
			profile?: Array<string>;
		};
		/** Subscription status */
		status: 'requested' | 'active' | 'error' | 'off';
		/** Brief description of the business purpose for which the subscription was created */
		reason: string;
		/** URL of the SubscriptionTopic (e.g., https://api.platform.athenahealth.com/fhir/r4/SubscriptionTopic/Patient.update) */
		criteria: string;
		/** Extensions for subscription filter criteria */
		_criteria: {
			/** One extension per search parameter (ah-practice is required, others optional) */
			extension: Array<{
				/** Fixed value: "http://hl7.org/fhir/uv/subscriptions-backport/StructureDefinition/backport-filter-criteria" */
				url: string;
				/** Examples: "ah-practice=Organization/a-1.Practice-195900,Organization/a-2.Practice-195901" or "ah-department=Organization/a-195900.Department-1,Organization/a-195901.Department-*" */
				valueString: string;
			}>;
		};
		/** The channel on which to send notifications */
		channel: {
			/** Channel type */
			type: 'rest-hook';
			/** HTTPS URL of your webhook endpoint */
			endpoint: string;
			/** Optional array of custom HTTP headers */
			header?: Array<string>;
			/** MIME type of the payload */
			payload?: 'application/fhir+json';
			/** Payload content extensions */
			_payload: {
				/** Payload configuration */
				extension: Array<{
					/** http://hl7.org/fhir/uv/subscriptions-backport/StructureDefinition/backport-payload-content */
					url: string;
					/** Payload content type */
					valueCode: 'id-only';
				}>;
			};
		};
	};
};

export type AthenahealthOperationOutputs = {
	'appointmentNotes.create':
		| {
				/** Returns true/false if the operation was successful */
				success?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointmentNotes.delete':
		| {
				/** Returns true/false if the operation was successful */
				success?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointmentNotes.list':
		| {
				/** URL for the next page of results, if any. */
				next?: string | null;
				notes?: Array<{
					/** The time this note was created (mm/dd/yyyy hh24:mi:ss) */
					created?: string | null;
					/** The user that created this note. */
					createdby?: string | null;
					/** The time this note was deleted (mm/dd/yyyy hh24:mi:ss). Not present if not deleted. */
					deleted?: string | null;
					/** If deleted, the username who deleted this note. */
					deletedby?: string | null;
					/** Determines if an appointment note displays on the homepage schedule view. */
					displayonschedule?: boolean | null;
					/** The time this note was updated (mm/dd/yyyy hh24:mi:ss), if the note has been updated. */
					lastmodified?: string | null;
					/** If the note has been modified, the username who last modified this note. */
					lastmodifiedby?: string | null;
					/** The ID for this note, for use with DELETE and PUT calls. */
					noteid?: string | null;
					/** The text of the note itself. */
					notetext?: string | null;
				}> | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointmentNotes.update':
		| {
				/** Returns true/false if the operation was successful */
				success?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointmentTypes.get':
		| {
				/** ID of the class which this appointment type falls under. Only returned if SHOWAPPOINTMENTTYPECLASSES is marked true. */
				appointmenttypeclassid?: string | null;
				/** Name of the class which this appointment type falls under. Only returned if SHOWAPPOINTMENTTYPECLASSES is marked true. */
				appointmenttypeclassname?: string | null;
				/** The appointment type ID. */
				appointmenttypeid?: number | null;
				/** The minimum number of hours before an appointment that a patient can schedule or cancel for a specific practice. Note that this data is valued in hours. */
				'block schedule'?: number | null;
				/** If true, then this appointments of this type will generated an encounter when checked in, with certain conditions. It's rather complex, but the rendering provider on the appointment must also have the create encounter feature set, the department must have athena Clinicals enabled, and other… */
				createencounteroncheckin?: boolean | null;
				/** ID of the department. */
				departmentid?: number | null;
				/** Expected duration of the appointment in minutes. */
				duration?: number | null;
				/** If true, this type is a "generic" type able to be filled with other types of appointments. */
				generic?: boolean | null;
				/** If true, this is a group appointment type. */
				group?: boolean | null;
				/** The name of the appointment type. */
				name?: string | null;
				/** If true, this type is a patient-facing type. */
				patient?: boolean | null;
				/** Patient friendly appointment type name. Defaults to regular name. */
				patientdisplayname?: string | null;
				/** ID of the provider. */
				providerid?: number | null;
				/** The short name code of the appointment type. */
				shortname?: string | null;
				/** If true, this type is a "template-only" type, and must be filled with a different appointment type upon booking. */
				templatetypeonly?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointmentTypes.list':
		| {
				appointmenttypes?: Array<{
					/** ID of the class which this appointment type falls under. Only returned if SHOWAPPOINTMENTTYPECLASSES is marked true. */
					appointmenttypeclassid?: string | null;
					/** Name of the class which this appointment type falls under. Only returned if SHOWAPPOINTMENTTYPECLASSES is marked true. */
					appointmenttypeclassname?: string | null;
					/** The appointment type ID. */
					appointmenttypeid?: number | null;
					/** The minimum number of hours before an appointment that a patient can schedule or cancel for a specific practice. Note that this data is valued in hours. */
					'block schedule'?: number | null;
					/** If true, then this appointments of this type will generated an encounter when checked in, with certain conditions. It's rather complex, but the rendering provider on the appointment must also have the create encounter feature set, the department must have athena Clinicals enabled, and other… */
					createencounteroncheckin?: boolean | null;
					/** ID of the department. */
					departmentid?: number | null;
					/** Expected duration of the appointment in minutes. */
					duration?: number | null;
					/** If true, this type is a "generic" type able to be filled with other types of appointments. */
					generic?: boolean | null;
					/** If true, this is a group appointment type. */
					group?: boolean | null;
					/** The name of the appointment type. */
					name?: string | null;
					/** If true, this type is a patient-facing type. */
					patient?: boolean | null;
					/** Patient friendly appointment type name. Defaults to regular name. */
					patientdisplayname?: string | null;
					/** ID of the provider. */
					providerid?: number | null;
					/** The short name code of the appointment type. */
					shortname?: string | null;
					/** If true, this type is a "template-only" type, and must be filled with a different appointment type upon booking. */
					templatetypeonly?: boolean | null;
				}> | null;
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointmentTypes.listCancellationReasons':
		| {
				appointmentcancelreasons?: Array<{
					/** The cancel reason ID. */
					appointmentcancelreasonid?: number | null;
					/** The reason for cancellation. */
					name?: string | null;
					/** The patient was a no-show. */
					noshow?: boolean | null;
					/** The patient rescheduled this appointment. */
					patientrescheduled?: boolean | null;
					/** The provider is unavailable for this appointment. */
					providerunavailable?: boolean | null;
					/** If true, using this cancel reason will create a new appointment slot at the same time as the original appointment. */
					slotavailable?: boolean | null;
				}> | null;
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointmentTypes.listConfirmationStatuses':
		| {
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				status?: Array<{
					/** Appointment Confirmation Status. */
					name?: string | null;
					/** Status Id */
					statusid?: number | null;
				}> | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointmentTypes.listExistingPatientReasons':
		| {
				/** URL for the next page of results, if any. */
				next?: string | null;
				patientappointmentreasons?: Array<{
					/** The patient-friendly name to accompany the reason. */
					description?: string | null;
					/** The patient-friendly reason used to select an appointment type. This is meant to assist the patient in narrowing down what type of appointment should be selected and, in athenaNet, maps to the appropriate appointment type for a particular department/provider combination. */
					reason?: string | null;
					/** The ID for this reason. Used to request open appointment slots. */
					reasonid?: number | null;
					/** Appointment reasons can be for new patients, existing patients, or all. Values are "new", "existing", or "all". */
					reasontype?: string | null;
					/** The maximum number of days before an appointment that a patient can schedule for a specific practice. */
					schedulingmaxdays?: number | null;
					/** The minimum number of hours before an appointment that a patient can schedule or cancel for a specific practice. */
					schedulingminhours?: number | null;
				}> | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointmentTypes.listNewPatientReasons':
		| {
				/** URL for the next page of results, if any. */
				next?: string | null;
				patientappointmentreasons?: Array<{
					/** The patient-friendly name to accompany the reason. */
					description?: string | null;
					/** The patient-friendly reason used to select an appointment type. This is meant to assist the patient in narrowing down what type of appointment should be selected and, in athenaNet, maps to the appropriate appointment type for a particular department/provider combination. */
					reason?: string | null;
					/** The ID for this reason. Used to request open appointment slots. */
					reasonid?: number | null;
					/** Appointment reasons can be for new patients, existing patients, or all. Values are "new", "existing", or "all". */
					reasontype?: string | null;
					/** The maximum number of days before an appointment that a patient can schedule for a specific practice. */
					schedulingmaxdays?: number | null;
					/** The minimum number of hours before an appointment that a patient can schedule or cancel for a specific practice. */
					schedulingminhours?: number | null;
				}> | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointmentTypes.listReasons':
		| {
				/** URL for the next page of results, if any. */
				next?: string | null;
				patientappointmentreasons?: Array<{
					/** The patient-friendly name to accompany the reason. */
					description?: string | null;
					/** The patient-friendly reason used to select an appointment type. This is meant to assist the patient in narrowing down what type of appointment should be selected and, in athenaNet, maps to the appropriate appointment type for a particular department/provider combination. */
					reason?: string | null;
					/** The ID for this reason. Used to request open appointment slots. */
					reasonid?: number | null;
					/** Appointment reasons can be for new patients, existing patients, or all. Values are "new", "existing", or "all". */
					reasontype?: string | null;
					/** The maximum number of days before an appointment that a patient can schedule for a specific practice. */
					schedulingmaxdays?: number | null;
					/** The minimum number of hours before an appointment that a patient can schedule or cancel for a specific practice. */
					schedulingminhours?: number | null;
				}> | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.book':
		| {
				/** Detailed information about the copay for this appointment. Gives more detail than the COPAY field. Note: this information is not yet available in all practices, we are rolling this out slowly. */
				appointmentcopay?: {
					/** Copay payments that have already been collected for this specific appointment. */
					collectedforappointment?: number | null;
					/** Copay payments that have already been collected for this patient, but that have not yet been applied to any specific appointment. */
					collectedforother?: number | null;
					/** The expected copay based on the patient's primary insurance and appointment type. */
					insurancecopay?: number | null;
				} | null;
				/** Appointment ID of the booked appointment */
				appointmentid?: string | null;
				/** The athenaNet appointment status. There are several possible statuses. x=cancelled. f=filled. (It can include appointments where were never checked in, even if the appointment date is in the past. It is up to a practice to cancel appointments as a no show when appropriate to do so.) o=open.… */
				appointmentstatus?: string | null;
				/** The practice-friendly (not patient friendly) name for this appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
				appointmenttype?: string | null;
				/** This is the ID for the appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
				appointmenttypeid?: string | null;
				/** This field will tell if an appointment has been marked as not requiring change entry. */
				chargeentrynotrequired?: boolean | null;
				/** This field will give the reason that an appointment has been marked as not requiring charge entry. */
				chargeentrynotrequiredreason?: string | null;
				/** As detailed in /claims, if requested. */
				claims?: Array<{
					/** The appointment ID associated with this claim. */
					appointmentid?: string | null;
					/** The provider ID of the billing provider for this claim. */
					billedproviderid?: string | null;
					/** The billed date of service. */
					billedservicedate?: string | null;
					/** The total amount billed for all services from this claim. */
					chargeamount?: string | null;
					/** The date the claim was created. */
					claimcreateddate?: string | null;
					/** athenaNet's internal ID for this claim, specific to the practice. */
					claimid?: string | null;
					/** <p>Diagnoses is an array of all diagnoses. Each entry in the array is a hash with several fields. /ccda is a better clinical representation. These fields are:</p> */
					diagnoses?: Array<{
						/** In certain cases, diagnoses may be added and then removed from a particular claim. In normal circumstances, this will be false. However, if a diagnosis was removed, this will be true. */
						deleteddiagnosis?: string | null;
						/** The category for this diagnosis. */
						diagnosiscategory?: string | null;
						/** Either ICD9 or ICD10. */
						diagnosiscodeset?: string | null;
						/** A description of this diagnosis. */
						diagnosisdescription?: string | null;
						/** A unique ID related to this diagnosis. */
						diagnosisid?: string | null;
						/** The raw ICD-9 code. This will migrate to ICD-10 in the future. */
						diagnosisrawcode?: string | null;
					}> | null;
					/** The status and notes of a responsible payer. This payer is the patient. */
					patientpayer?: string | null;
					/** The status and notes of a responsible payer. This payer is the primary insurace. */
					primaryinsurancepayer?: string | null;
					/** <p>Procedures is an array of all procedures. /ccda is a better clinical representation. These fields are:</p> */
					procedures?: Array<{
						/** The total amount expected from payer for all services from this procedure. */
						allowableamount?: string | null;
						/** The maximum amount expected from payer for all services from this procedure. */
						allowablemax?: string | null;
						/** The minimum amount expected from payer for all services from this procedure. */
						allowablemin?: string | null;
						/** The amount charged for this procedure. */
						chargeamount?: string | null;
						/** The category name associated with this procedure. */
						procedurecategory?: string | null;
						/** The CPT code associated with this procedure. */
						procedurecode?: string | null;
						/** A description of this procedure. */
						proceduredescription?: string | null;
						/** The ID of the last transaction associated with the claim. */
						transactionid?: string | null;
					}> | null;
					/** The referring provider ID for this claim. See /referringproviders. This is not the same as the ID from the /providers call. */
					referringproviderid?: number | null;
					/** The status and notes of a responsible payer. This payer is the secondary insurace. */
					secondaryinsurancepayer?: string | null;
					/** A hash of ids ("transactionid") to amounts; these should sum to the chargeamount. Please note that this has been deprecated in lieu of the data being available in the procedures section. */
					transactiondetails?: string | null;
					/** A unique ID for the primary transaction this claim represents. May be useful for debugging. */
					transactionid?: string | null;
				}> | null;
				/** Expected copay for this appointment. Based on the appointment type, the patient's primary insurance, and any copays collected. To see the amounts used in this calculated value, see the APPOINTMENTCOPAY fields. */
				copay?: string | null;
				/** The appointment date. */
				date?: string | null;
				departmentid?: string | null;
				/** In minutes */
				duration?: number | null;
				/** The encounter id associated with this appointment, useful for certain other calls. Only present for appointments with Clinicals that have been checked in. */
				encounterid?: string | null;
				/** If true, encounter prep has been started for the encounter associated with this appointment. */
				encounterprep?: boolean | null;
				/** The status of the clinical encounter associated with this appointment (OPEN, CLOSED, DELETED, PEND, etc.). This differs from encounterstatus, which refers to the status of the patient in the encounter. */
				encounterstate?: string | null;
				/** The status of this patient in the encounter (READYFORSTAFF, WITHSTAFF, READFORPROVIDER, CHECKEDOUT). Only present for appointments with Clinicals that have been checked in. */
				encounterstatus?: string | null;
				/** If true, this appointment slot is frozen */
				frozen?: boolean | null;
				/** This is the raw provider ID that should be used ONLY if using this appointment in conjunction with an HL7 message and with athenahealth's prior guidance. It is only available in some situations. */
				hl7providerid?: number | null;
				/** List of active patient insurance packages. Only shown for single or multiple booked appointments if SHOWINSURANCE is set. */
				insurances?: Array<{
					/** CASE POLICY FIELD - Fax for the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
					adjusterfax?: string | null;
					/** CASE POLICY FIELD - First name of the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
					adjusterfirstname?: string | null;
					/** CASE POLICY FIELD - Last name of the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
					adjusterlastname?: string | null;
					/** CASE POLICY FIELD - Phone number/other contact info for the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
					adjusterphone?: string | null;
					/** CASE POLICY FIELD - Boolean field indicating if another party was responsible for this accident. */
					anotherpartyresponsible?: boolean | null;
					/** CASE POLICY FIELD - Two-letter abbreviation for the state in which the auto accident took place. Only meaningful for auto insurance case policies. */
					autoaccidentstate?: string | null;
					/** The date in which the insurance was marked cancelled. */
					cancelled?: string | null;
					/** The username of the user who cancelled this insurance in athenanet. */
					cancelledby?: string | null;
					/** CASE POLICY FIELD - Date of the injury. Required for auto insurance, legal, and worker's comp case policies. */
					caseinjurydate?: string | null;
					/** CASE POLICY FIELD - The name of this type of case policy. */
					casepolicytypename?: string | null;
					/** Status ID of current CCM enrollment. */
					ccmstatusid?: number | null;
					/** The name of current CCM enrollment status. */
					ccmstatusname?: string | null;
					/** The coinsurance percentage for this insurance. If you've just POSTed a new insurance you will have to wait for the auto eligbility check before this field populates. */
					coinsurancepercent?: number | null;
					/** Gives the confidentiality code for the patient. */
					confidentialitycode?: string | null;
					/** Details about the copays for this insurance package. If you've just POSTed a new insurance you will have to wait for the auto eligbility check before these populate. */
					copays?: string | null;
					/** Details about the coverage type for this insurance package. This information is available according to the access level from the session user. */
					coveragetype?: string | null;
					/** The date in which the insurance was created. */
					created?: string | null;
					/** The username of the user who created this insurance in athenanet. */
					createdby?: string | null;
					/** The athenaNet insurance notes added while cancelling the insurance. */
					deletednote?: string | null;
					/** CASE POLICY FIELD - A description of the injury. Only available for auto insurance and worker's comp case policies. */
					descriptionofinjury?: string | null;
					/** Date the eligibility was last checked. */
					eligibilitylastchecked?: string | null;
					/** The message, usually from our engine, of the eligibility check. */
					eligibilitymessage?: string | null;
					/** The source of the current status. Athena is our eligibility engine. */
					eligibilityreason?: string | null;
					/** Current eligibility status of this insurance package. */
					eligibilitystatus?: string | null;
					/** The employer ID associated with the patient's insurance. */
					employerid?: string | null;
					/** Date the insurance expires. */
					expirationdate?: string | null;
					/** CASE POLICY FIELD - See documentation for ICD9CODES. */
					icd10codes?: string | null;
					/** CASE POLICY FIELD - A list of ICD9 accepted diagnosis codes. Only available for worker's comp case policies. */
					icd9codes?: string | null;
					/** CASE POLICY FIELD - Text field for describing the injured body part. Only available for auto insurance and worker's comp case policies. */
					injuredbodypart?: string | null;
					/** CASE POLICY FIELD - The auto insurance claim number or the worker's comp claim number. */
					insuranceclaimnumber?: string | null;
					/** The athena insurance policy ID. */
					insuranceid?: string | null;
					/** The insurance policy ID number (as presented on the insurance card itself). */
					insuranceidnumber?: string | null;
					/** Address 1 for the AthenaNet insurance Package. */
					insurancepackageaddress1?: string | null;
					/** Address 2 for the AthenaNet insurance Package. */
					insurancepackageaddress2?: string | null;
					/** City for the AthenaNet insurance Package. */
					insurancepackagecity?: string | null;
					/** The athenaNet insurance package ID. */
					insurancepackageid?: number | null;
					/** Insurance Package Payer ID (EMC Code) */
					insurancepackagepayerid?: string | null;
					/** State of the AthenaNet insurance package */
					insurancepackagestate?: string | null;
					/** Zip code of the AthenaNet insurance package */
					insurancepackagezip?: string | null;
					/** Name of the payer specific insurance package. */
					insurancepayername?: string | null;
					/** The phone number for the insurance company. Note: This defaults to the insurance package phone number. If this is set, it will override it. Likewise if blanked out, it will go back to default. */
					insurancephone?: string | null;
					/** Superpackagename of the specific insurance package. */
					insuranceplandisplayname?: string | null;
					/** Name of the specific insurance package. */
					insuranceplanname?: string | null;
					/** The full name of the insurance policy holder. */
					insurancepolicyholder?: string | null;
					/** The first address line of the insurance policy holder. */
					insurancepolicyholderaddress1?: string | null;
					/** The second address line of the insurance policy holder. */
					insurancepolicyholderaddress2?: string | null;
					/** The city of the insurance policy holder. */
					insurancepolicyholdercity?: string | null;
					/** The country code (3 letter) of the insurance policy holder. */
					insurancepolicyholdercountrycode?: string | null;
					/** The <a href="http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO 3166</a> country code of the insurance policy holder. */
					insurancepolicyholdercountryiso3166?: string | null;
					/** The DOB of the insurance policy holder (mm/dd/yyyy). */
					insurancepolicyholderdob?: string | null;
					/** The first name of the insurance policy holder. Except for self-pay, required for new policies. */
					insurancepolicyholderfirstname?: string | null;
					/** The last name of the insurance policy holder. Except for self-pay, required for new policies. */
					insurancepolicyholderlastname?: string | null;
					/** The middle name of the insurance policy holder. */
					insurancepolicyholdermiddlename?: string | null;
					/** The sex of the insurance policy holder. Except for self-pay, required for new policies. */
					insurancepolicyholdersex?: string | null;
					/** The SSN of the insurance policy holder. If set, it should be either 9 digits or masked 9 chars(* followed by digits). */
					insurancepolicyholderssn?: string | null;
					/** The state of the insurance policy holder. */
					insurancepolicyholderstate?: string | null;
					/** The suffix of the insurance policy holder. */
					insurancepolicyholdersuffix?: string | null;
					/** The zip of the insurance policy holder. */
					insurancepolicyholderzip?: string | null;
					/** The athenaNet insurance product type. */
					insuranceproducttype?: string | null;
					/** Type of insurance. E.g., Medicare Part B, Group Policy, HMO, etc. */
					insurancetype?: string | null;
					/** The ID of the entity type for this insurance. */
					insuredentitytypeid?: number | null;
					/** The insurance policy ID number of insured. */
					insuredidnumber?: string | null;
					insuredpcp?: string | null;
					/** The primary care physician ID that is associated with the insurance. */
					insuredpcpid?: number | null;
					/** The national provider id of the primary care physcian assicated with the insurance. */
					insuredpcpnpi?: number | null;
					/** The referring provider that is associated with the insurance. */
					insuredreferringprovider?: string | null;
					/** The referring provider ID that is associated with the insurance. */
					insuredreferringproviderid?: number | null;
					/** Insurance category / company internal ID */
					ircid?: number | null;
					/** Insurance category / company. E.g., United Healthcare, BCBS-MA, etc. */
					ircname?: string | null;
					/** Date the insurance was issued. */
					issuedate?: string | null;
					/** Date on which patient record was last updated. */
					lastupdated?: string | null;
					/** User who last updated the patient record. */
					lastupdatedby?: string | null;
					/** The athenaNet insurance notes. */
					note?: string | null;
					/** Expiration date of insurance package. */
					packageexpirationdate?: string | null;
					/** The payment plan id associated with patient's insurance. */
					paymentplanid?: number | null;
					/** The insurance package id of pending insurance package. */
					pendinginsurancepackageid?: number | null;
					/** The insurance package name of pending insurance package. */
					pendinginsurancepackagename?: string | null;
					/** The insurance group number. This is sometimes present on an insurance card. */
					policynumber?: string | null;
					/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to an auto accident. */
					relatedtoautoaccident?: boolean | null;
					/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to the patient's employer. */
					relatedtoemployment?: boolean | null;
					/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to another accident. Only available for worker's comp case policies. */
					relatedtootheraccident?: boolean | null;
					/** This patient's relationship to the policy holder (text). */
					relationshiptoinsured?: string | null;
					/** This patient's relationship to the policy holder (as an ID). See <a href="/workflows/patient-relationship-mapping">the mapping</a>. */
					relationshiptoinsuredid?: number | null;
					/** CASE POLICY FIELD - Name for the repricer. Only available for worker's comp case policies. */
					repricername?: string | null;
					/** CASE POLICY FIELD - Phone number for the repricer. Only available for worker's comp case policies. */
					repricerphone?: string | null;
					/** 1 = primary, 2 = secondary, 3 = tertiary, etc. Must have a primary before a secondary and a secondary before a tertiary, etc. */
					sequencenumber?: number | null;
					/** If the patient is on a sliding fee plan, this is the ID of that plan. See /slidingfeeplans. */
					slidingfeeplanid?: number | null;
					/** CASE POLICY FIELD - Two-letter state abbreviation for the state this injury was reported in. Only available for worker's comp case policies. */
					stateofreportedinjury?: string | null;
					/** CASE POLICY FIELD - Worker Compensation Board Number. Only available for worker's comp case policies. */
					workcompboardnumber?: string | null;
				}> | null;
				/** As detailed in /patients, if requested. */
				patient?: string | null;
				/** The patient-friendly name for this appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
				patientappointmenttypename?: string | null;
				/** The athenaNet patient ID for this appointment */
				patientid?: string | null;
				/** The location of the patient. See /patientlocation for practice list. Only present for appointments with Clinicals that have been checked in. */
				patientlocationid?: string | null;
				providerid?: string | null;
				/** The referring provider ID. */
				referringproviderid?: string | null;
				/** The rendering provider ID. */
				renderingproviderid?: string | null;
				/** When an appointment is rescheduled, this is the ID of the replacement appointment. */
				rescheduledappointmentid?: string | null;
				/** The timestamp when the appointment started the check in process. If this is set while an appointment is still in status 'f', it means that the check-in process has begun but is not yet completed. */
				startcheckin?: string | null;
				/** As HH:MM (where HH is the 0-23 hour and MM is the minute). This time is local to the department. */
				starttime?: string | null;
				/** The timestamp when the check-in process was finished for this appointment. */
				stopcheckin?: string | null;
				/** The timestamp when the process was finished for this appointment. */
				stopexamdatetime?: string | null;
				/** The timestamp when the sign-off process was finished for this appointment. The STOPSIGNOFF property will only be visible if the following rollout toggle is ENABLED : CLUCT_315_MDP_UCTB */
				stopsignoff?: string | null;
				/** The supervising provider ID. */
				supervisingproviderid?: string | null;
				/** Urgent flag for the appointment. */
				urgent?: boolean | null;
				/** An array of expected procedure codes attached to this appointment. */
				useexpectedprocedurecodes?: Array<{
					/** The ID of the code. */
					procedurecode?: string | null;
					/** The description of the code. */
					procedurecodedescription?: string | null;
				}> | null;
				/** Visit Id of the appointment. */
				visitid?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.cancel':
		| {
				/** The status of this appointment after the operation (generally "x"). */
				status?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.cancelCheckIn':
		| {
				/** Debugging in case of failure. */
				message?: string | null;
				/** See documentation for /appointments/{appointmentid}/startcheckin. This is very similar, except this endpoint is used for canceling the check-in process rather than starting it. */
				success?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.checkIn':
		| {
				/** Shows which section caused the check-in to fail. */
				message?: string | null;
				/** Indicates whether the check-in was successful. */
				success?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.checkOut':
		| {
				/** If the update was not successful, a string explaining why. */
				errormessage?: string | null;
				/** If update was successful, returns true. */
				success?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.createSlot':
		| {
				/** An hash of appointment IDs to the time requested. */
				appointmentids?: Record<string, AthenahealthJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.deleteOpen':
		| {
				/** The appointment ID that was deleted. */
				appointmentid?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.get':
		| Array<{
				/** Detailed information about the copay for this appointment. Gives more detail than the COPAY field. Note: this information is not yet available in all practices, we are rolling this out slowly. */
				appointmentcopay?: Record<string, AthenahealthJsonValue> | null;
				/** Appointment ID of the booked appointment */
				appointmentid?: string | null;
				/** The message to the patient that is associated with the appointment. */
				appointmentmessage?: string | null;
				/** The athenaNet appointment status. There are several possible statuses. x=cancelled. f=filled. (It can include appointments where were never checked in, even if the appointment date is in the past. It is up to a practice to cancel appointments as a no show when appropriate to do so.) o=open.… */
				appointmentstatus?: string | null;
				/** The practice-friendly (not patient friendly) name for this appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
				appointmenttype?: string | null;
				/** This is the ID for the appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
				appointmenttypeid?: string | null;
				/** This field will tell if an appointment has been marked as not requiring change entry. */
				chargeentrynotrequired?: boolean | null;
				/** This field will give the reason that an appointment has been marked as not requiring charge entry. */
				chargeentrynotrequiredreason?: string | null;
				/** As detailed in /claims, if requested. */
				claims?: Array<{
					/** The appointment ID associated with this claim. */
					appointmentid?: string | null;
					/** The provider ID of the billing provider for this claim. */
					billedproviderid?: string | null;
					/** The billed date of service. */
					billedservicedate?: string | null;
					/** The total amount billed for all services from this claim. */
					chargeamount?: string | null;
					/** The date the claim was created. */
					claimcreateddate?: string | null;
					/** athenaNet's internal ID for this claim, specific to the practice. */
					claimid?: string | null;
					/** <p>Diagnoses is an array of all diagnoses. Each entry in the array is a hash with several fields. /ccda is a better clinical representation. These fields are:</p> */
					diagnoses?: Array<{
						/** In certain cases, diagnoses may be added and then removed from a particular claim. In normal circumstances, this will be false. However, if a diagnosis was removed, this will be true. */
						deleteddiagnosis?: string | null;
						/** The category for this diagnosis. */
						diagnosiscategory?: string | null;
						/** Either ICD9 or ICD10. */
						diagnosiscodeset?: string | null;
						/** A description of this diagnosis. */
						diagnosisdescription?: string | null;
						/** A unique ID related to this diagnosis. */
						diagnosisid?: string | null;
						/** The raw ICD-9 code. This will migrate to ICD-10 in the future. */
						diagnosisrawcode?: string | null;
					}> | null;
					/** The status and notes of a responsible payer. This payer is the patient. */
					patientpayer?: string | null;
					/** The status and notes of a responsible payer. This payer is the primary insurace. */
					primaryinsurancepayer?: string | null;
					/** <p>Procedures is an array of all procedures. /ccda is a better clinical representation. These fields are:</p> */
					procedures?: Array<{
						/** The total amount expected from payer for all services from this procedure. */
						allowableamount?: string | null;
						/** The maximum amount expected from payer for all services from this procedure. */
						allowablemax?: string | null;
						/** The minimum amount expected from payer for all services from this procedure. */
						allowablemin?: string | null;
						/** The amount charged for this procedure. */
						chargeamount?: string | null;
						/** The category name associated with this procedure. */
						procedurecategory?: string | null;
						/** The CPT code associated with this procedure. */
						procedurecode?: string | null;
						/** A description of this procedure. */
						proceduredescription?: string | null;
						/** The ID of the last transaction associated with the claim. */
						transactionid?: string | null;
					}> | null;
					/** The referring provider ID for this claim. See /referringproviders. This is not the same as the ID from the /providers call. */
					referringproviderid?: number | null;
					/** The status and notes of a responsible payer. This payer is the secondary insurace. */
					secondaryinsurancepayer?: string | null;
					/** A hash of ids ("transactionid") to amounts; these should sum to the chargeamount. Please note that this has been deprecated in lieu of the data being available in the procedures section. */
					transactiondetails?: string | null;
					/** A unique ID for the primary transaction this claim represents. May be useful for debugging. */
					transactionid?: string | null;
				}> | null;
				/** Expected copay for this appointment. Based on the appointment type, the patient's primary insurance, and any copays collected. To see the amounts used in this calculated value, see the APPOINTMENTCOPAY fields. */
				copay?: number | null;
				/** The custom fields associated with the appointments. */
				customfields?: Array<{
					/** Corresponds to the /customfields customfieldid. */
					customfieldid?: string | null;
					/** For a non-select custom field, the value. */
					customfieldvalue?: string | null;
					/** For a select custom field, the selectid value (from /customfield's selectlist). */
					optionid?: string | null;
					/** For a referring provider custom field, the referring provider's ID. */
					referringproviderid?: string | null;
				}> | null;
				/** The appointment date. */
				date?: string | null;
				departmentid?: string | null;
				/** In minutes */
				duration?: number | null;
				/** The encounter id associated with this appointment, useful for certain other calls. Only present for appointments with Clinicals that have been checked in. */
				encounterid?: string | null;
				/** If true, encounter prep has been started for the encounter associated with this appointment. */
				encounterprep?: boolean | null;
				/** The status of the clinical encounter associated with this appointment (OPEN, CLOSED, DELETED, PEND, etc.). This differs from encounterstatus, which refers to the status of the patient in the encounter. */
				encounterstate?: string | null;
				/** The status of this patient in the encounter (READYFORSTAFF, WITHSTAFF, READFORPROVIDER, CHECKEDOUT). Only present for appointments with Clinicals that have been checked in. */
				encounterstatus?: string | null;
				/** If true, this appointment slot is frozen */
				frozen?: boolean | null;
				/** This is the raw provider ID that should be used ONLY if using this appointment in conjunction with an HL7 message and with athenahealth's prior guidance. It is only available in some situations. */
				hl7providerid?: number | null;
				/** List of active patient insurance packages. Only shown for single or multiple booked appointments if SHOWINSURANCE is set. */
				insurances?: Array<{
					/** CASE POLICY FIELD - Fax for the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
					adjusterfax?: string | null;
					/** CASE POLICY FIELD - First name of the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
					adjusterfirstname?: string | null;
					/** CASE POLICY FIELD - Last name of the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
					adjusterlastname?: string | null;
					/** CASE POLICY FIELD - Phone number/other contact info for the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
					adjusterphone?: string | null;
					/** CASE POLICY FIELD - Boolean field indicating if another party was responsible for this accident. */
					anotherpartyresponsible?: boolean | null;
					/** CASE POLICY FIELD - Two-letter abbreviation for the state in which the auto accident took place. Only meaningful for auto insurance case policies. */
					autoaccidentstate?: string | null;
					/** The date in which the insurance was marked cancelled. */
					cancelled?: string | null;
					/** The username of the user who cancelled this insurance in athenanet. */
					cancelledby?: string | null;
					/** CASE POLICY FIELD - Date of the injury. Required for auto insurance, legal, and worker's comp case policies. */
					caseinjurydate?: string | null;
					/** CASE POLICY FIELD - The name of this type of case policy. */
					casepolicytypename?: string | null;
					/** Status ID of current CCM enrollment. */
					ccmstatusid?: number | null;
					/** The name of current CCM enrollment status. */
					ccmstatusname?: string | null;
					/** The coinsurance percentage for this insurance. If you've just POSTed a new insurance you will have to wait for the auto eligbility check before this field populates. */
					coinsurancepercent?: number | null;
					/** Gives the confidentiality code for the patient. */
					confidentialitycode?: string | null;
					/** Details about the copays for this insurance package. If you've just POSTed a new insurance you will have to wait for the auto eligbility check before these populate. */
					copays?: string | null;
					/** Details about the coverage type for this insurance package. This information is available according to the access level from the session user. */
					coveragetype?: string | null;
					/** The date in which the insurance was created. */
					created?: string | null;
					/** The username of the user who created this insurance in athenanet. */
					createdby?: string | null;
					/** The athenaNet insurance notes added while cancelling the insurance. */
					deletednote?: string | null;
					/** CASE POLICY FIELD - A description of the injury. Only available for auto insurance and worker's comp case policies. */
					descriptionofinjury?: string | null;
					/** Date the eligibility was last checked. */
					eligibilitylastchecked?: string | null;
					/** The message, usually from our engine, of the eligibility check. */
					eligibilitymessage?: string | null;
					/** The source of the current status. Athena is our eligibility engine. */
					eligibilityreason?: string | null;
					/** Current eligibility status of this insurance package. */
					eligibilitystatus?: string | null;
					/** The employer ID associated with the patient's insurance. */
					employerid?: string | null;
					/** Date the insurance expires. */
					expirationdate?: string | null;
					/** CASE POLICY FIELD - See documentation for ICD9CODES. */
					icd10codes?: string | null;
					/** CASE POLICY FIELD - A list of ICD9 accepted diagnosis codes. Only available for worker's comp case policies. */
					icd9codes?: string | null;
					/** CASE POLICY FIELD - Text field for describing the injured body part. Only available for auto insurance and worker's comp case policies. */
					injuredbodypart?: string | null;
					/** CASE POLICY FIELD - The auto insurance claim number or the worker's comp claim number. */
					insuranceclaimnumber?: string | null;
					/** The athena insurance policy ID. */
					insuranceid?: string | null;
					/** The insurance policy ID number (as presented on the insurance card itself). */
					insuranceidnumber?: string | null;
					/** Address 1 for the AthenaNet insurance Package. */
					insurancepackageaddress1?: string | null;
					/** Address 2 for the AthenaNet insurance Package. */
					insurancepackageaddress2?: string | null;
					/** City for the AthenaNet insurance Package. */
					insurancepackagecity?: string | null;
					/** The athenaNet insurance package ID. */
					insurancepackageid?: number | null;
					/** Insurance Package Payer ID (EMC Code) */
					insurancepackagepayerid?: string | null;
					/** State of the AthenaNet insurance package */
					insurancepackagestate?: string | null;
					/** Zip code of the AthenaNet insurance package */
					insurancepackagezip?: string | null;
					/** Name of the payer specific insurance package. */
					insurancepayername?: string | null;
					/** The phone number for the insurance company. Note: This defaults to the insurance package phone number. If this is set, it will override it. Likewise if blanked out, it will go back to default. */
					insurancephone?: string | null;
					/** Superpackagename of the specific insurance package. */
					insuranceplandisplayname?: string | null;
					/** Name of the specific insurance package. */
					insuranceplanname?: string | null;
					/** The full name of the insurance policy holder. */
					insurancepolicyholder?: string | null;
					/** The first address line of the insurance policy holder. */
					insurancepolicyholderaddress1?: string | null;
					/** The second address line of the insurance policy holder. */
					insurancepolicyholderaddress2?: string | null;
					/** The city of the insurance policy holder. */
					insurancepolicyholdercity?: string | null;
					/** The country code (3 letter) of the insurance policy holder. */
					insurancepolicyholdercountrycode?: string | null;
					/** The <a href="http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO 3166</a> country code of the insurance policy holder. */
					insurancepolicyholdercountryiso3166?: string | null;
					/** The DOB of the insurance policy holder (mm/dd/yyyy). */
					insurancepolicyholderdob?: string | null;
					/** The first name of the insurance policy holder. Except for self-pay, required for new policies. */
					insurancepolicyholderfirstname?: string | null;
					/** The last name of the insurance policy holder. Except for self-pay, required for new policies. */
					insurancepolicyholderlastname?: string | null;
					/** The middle name of the insurance policy holder. */
					insurancepolicyholdermiddlename?: string | null;
					/** The sex of the insurance policy holder. Except for self-pay, required for new policies. */
					insurancepolicyholdersex?: string | null;
					/** The SSN of the insurance policy holder. If set, it should be either 9 digits or masked 9 chars(* followed by digits). */
					insurancepolicyholderssn?: string | null;
					/** The state of the insurance policy holder. */
					insurancepolicyholderstate?: string | null;
					/** The suffix of the insurance policy holder. */
					insurancepolicyholdersuffix?: string | null;
					/** The zip of the insurance policy holder. */
					insurancepolicyholderzip?: string | null;
					/** The athenaNet insurance product type. */
					insuranceproducttype?: string | null;
					/** Type of insurance. E.g., Medicare Part B, Group Policy, HMO, etc. */
					insurancetype?: string | null;
					/** The ID of the entity type for this insurance. */
					insuredentitytypeid?: number | null;
					/** The insurance policy ID number of insured. */
					insuredidnumber?: string | null;
					insuredpcp?: string | null;
					/** The primary care physician ID that is associated with the insurance. */
					insuredpcpid?: number | null;
					/** The national provider id of the primary care physcian assicated with the insurance. */
					insuredpcpnpi?: number | null;
					/** The referring provider that is associated with the insurance. */
					insuredreferringprovider?: string | null;
					/** The referring provider ID that is associated with the insurance. */
					insuredreferringproviderid?: number | null;
					/** Insurance category / company internal ID */
					ircid?: number | null;
					/** Insurance category / company. E.g., United Healthcare, BCBS-MA, etc. */
					ircname?: string | null;
					/** Date the insurance was issued. */
					issuedate?: string | null;
					/** Date on which patient record was last updated. */
					lastupdated?: string | null;
					/** User who last updated the patient record. */
					lastupdatedby?: string | null;
					/** The athenaNet insurance notes. */
					note?: string | null;
					/** Expiration date of insurance package. */
					packageexpirationdate?: string | null;
					/** The payment plan id associated with patient's insurance. */
					paymentplanid?: number | null;
					/** The insurance package id of pending insurance package. */
					pendinginsurancepackageid?: number | null;
					/** The insurance package name of pending insurance package. */
					pendinginsurancepackagename?: string | null;
					/** The insurance group number. This is sometimes present on an insurance card. */
					policynumber?: string | null;
					/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to an auto accident. */
					relatedtoautoaccident?: boolean | null;
					/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to the patient's employer. */
					relatedtoemployment?: boolean | null;
					/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to another accident. Only available for worker's comp case policies. */
					relatedtootheraccident?: boolean | null;
					/** This patient's relationship to the policy holder (text). */
					relationshiptoinsured?: string | null;
					/** This patient's relationship to the policy holder (as an ID). See <a href="/workflows/patient-relationship-mapping">the mapping</a>. */
					relationshiptoinsuredid?: number | null;
					/** CASE POLICY FIELD - Name for the repricer. Only available for worker's comp case policies. */
					repricername?: string | null;
					/** CASE POLICY FIELD - Phone number for the repricer. Only available for worker's comp case policies. */
					repricerphone?: string | null;
					/** 1 = primary, 2 = secondary, 3 = tertiary, etc. Must have a primary before a secondary and a secondary before a tertiary, etc. */
					sequencenumber?: number | null;
					/** If the patient is on a sliding fee plan, this is the ID of that plan. See /slidingfeeplans. */
					slidingfeeplanid?: number | null;
					/** CASE POLICY FIELD - Two-letter state abbreviation for the state this injury was reported in. Only available for worker's comp case policies. */
					stateofreportedinjury?: string | null;
					/** CASE POLICY FIELD - Worker Compensation Board Number. Only available for worker's comp case policies. */
					workcompboardnumber?: string | null;
				}> | null;
				/** If true, then this is a native athenatelehealth appointment. */
				nativeathenatelehealth?: boolean | null;
				/** As detailed in /patients, if requested. */
				patient?: string | null;
				/** The patient-friendly name for this appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
				patientappointmenttypename?: string | null;
				/** The athenaNet patient ID for this appointment */
				patientid?: string | null;
				/** The location of the patient. See /patientlocation for practice list. Only present for appointments with Clinicals that have been checked in. */
				patientlocationid?: string | null;
				providerid?: string | null;
				/** The referring provider ID. */
				referringproviderid?: string | null;
				/** The rendering provider ID. */
				renderingproviderid?: string | null;
				/** When an appointment is rescheduled, this is the ID of the replacement appointment. */
				rescheduledappointmentid?: string | null;
				/** The timestamp when the appointment started the check in process. If this is set while an appointment is still in status 'f', it means that the check-in process has begun but is not yet completed. */
				startcheckin?: string | null;
				/** As HH:MM (where HH is the 0-23 hour and MM is the minute). This time is local to the department. */
				starttime?: string | null;
				/** The timestamp when the check-in process was finished for this appointment. */
				stopcheckin?: string | null;
				/** The timestamp when the process was finished for this appointment. */
				stopexamdatetime?: string | null;
				/** The timestamp when the sign-off process was finished for this appointment. The STOPSIGNOFF property will only be visible if the following rollout toggle is ENABLED : CLUCT_315_MDP_UCTB */
				stopsignoff?: string | null;
				/** The supervising provider ID. */
				supervisingproviderid?: string | null;
				/** Urgent flag for the appointment. */
				urgent?: boolean | null;
				/** An array of expected procedure codes attached to this appointment. */
				useexpectedprocedurecodes?: Array<{
					/** The ID of the code. */
					procedurecode?: string | null;
					/** The description of the code. */
					procedurecodedescription?: string | null;
				}> | null;
				/** Visit Id of the appointment. */
				visitid?: string | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'appointments.getCheckIn':
		| Array<{
				/** Whether the requirements for this section have been successfully completed. */
				complete?: boolean | null;
				/** Detailed information about the requirements for each section and their status. */
				fields?:
					| (
							| Array<{
									/** If the demographic field failed validate, this contains the error why (empty or failed validation). */
									error?: string | null;
									/** Name of the required or validated demographic field */
									field?: string | null;
									/** Name of the health history or privacy form */
									formname?: string | null;
									/** Check in status (Before or During Check In), the Privacy Form status (Complete or Incomplete), or the percent complete of the health history form. */
									status?: string | null;
									/** Whether the required demographic field was valid. */
									valid?: boolean | null;
							  }>
							| Record<string, AthenahealthJsonValue>
					  )
					| null;
				/** Name of the group of requirements. Can be Demographics, Insurance, Privacy Forms, Check In, and Health History Forms. The Check In section just gives you the current status. */
				name?: string | null;
				/** Whether this section is required to be completed before check in will be allowed. */
				required?: boolean | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'appointments.getConfirmation':
		| {
				/** Description of appointment confirmation status. */
				confirmationname?: string | null;
				/** If defined then the status is a positive confirmation. */
				shortname?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.listBooked':
		| {
				appointments?: Array<{
					/** If there is an appointment confirmation result for this appointment, the numeric ID (global to athenaNet). */
					appointmentconfirmationid?: string | null;
					/** If there is an appointment confirmation result for this appointment, the name (global to athenaNet). */
					appointmentconfirmationname?: string | null;
					/** Detailed information about the copay for this appointment. Gives more detail than the COPAY field. Note: this information is not yet available in all practices, we are rolling this out slowly. */
					appointmentcopay?: {
						/** Copay payments that have already been collected for this specific appointment. */
						collectedforappointment?: number | null;
						/** Copay payments that have already been collected for this patient, but that have not yet been applied to any specific appointment. */
						collectedforother?: number | null;
						/** The expected copay based on the patient's primary insurance and appointment type. */
						insurancecopay?: number | null;
					} | null;
					/** Appointment ID of the booked appointment */
					appointmentid?: string | null;
					/** The message to the patient that is associated with the appointment. */
					appointmentmessage?: string | null;
					/** An array of appointment notes for this appointment. */
					appointmentnotes?: Array<{
						/** Whether the note should be displayed on the schedule. */
						displayonschedule?: boolean | null;
						/** The id of the appointment note. */
						id?: number | null;
						/** The note associated with the appointment. */
						text?: string | null;
					}> | null;
					/** The athenaNet appointment status. There are several possible statuses. x=cancelled. f=filled. (It can include appointments where were never checked in, even if the appointment date is in the past. It is up to a practice to cancel appointments as a no show when appropriate to do so.) o=open.… */
					appointmentstatus?: string | null;
					/** The practice-friendly (not patient friendly) name for this appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
					appointmenttype?: string | null;
					/** This is the ID for the appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
					appointmenttypeid?: string | null;
					/** If the appointment has been cancelled, the username who cancelled the appointment. */
					cancelledby?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss; Eastern time) that this appointment was cancelled (if cancelled) */
					cancelleddatetime?: string | null;
					/** If the appointment was cancelled, the numeric ID (local to the practice) for the cancel reason. */
					cancelreasonid?: string | null;
					/** If the appointment was cancelled, the name (local to the practice) for the cancel reason. */
					cancelreasonname?: string | null;
					/** If the appointment was cancelled, if the cancel reason is marked as a no show reason. */
					cancelreasonnoshow?: boolean | null;
					/** If the appointment was cancelled, if the cancel reason is marked as a slot available reason. */
					cancelreasonslotavailable?: boolean | null;
					/** This field will tell if an appointment has been marked as not requiring change entry. */
					chargeentrynotrequired?: boolean | null;
					/** This field will give the reason that an appointment has been marked as not requiring charge entry. */
					chargeentrynotrequiredreason?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss) that the appointment was checked in. */
					checkindatetime?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss) that the appointment was checked out. */
					checkoutdatetime?: string | null;
					/** As detailed in /claims, if requested. */
					claims?: Array<{
						/** The appointment ID associated with this claim. */
						appointmentid?: string | null;
						/** The provider ID of the billing provider for this claim. */
						billedproviderid?: string | null;
						/** The billed date of service. */
						billedservicedate?: string | null;
						/** The total amount billed for all services from this claim. */
						chargeamount?: string | null;
						/** The date the claim was created. */
						claimcreateddate?: string | null;
						/** athenaNet's internal ID for this claim, specific to the practice. */
						claimid?: string | null;
						/** <p>Diagnoses is an array of all diagnoses. Each entry in the array is a hash with several fields. /ccda is a better clinical representation. These fields are:</p> */
						diagnoses?: Array<{
							/** In certain cases, diagnoses may be added and then removed from a particular claim. In normal circumstances, this will be false. However, if a diagnosis was removed, this will be true. */
							deleteddiagnosis?: string | null;
							/** The category for this diagnosis. */
							diagnosiscategory?: string | null;
							/** Either ICD9 or ICD10. */
							diagnosiscodeset?: string | null;
							/** A description of this diagnosis. */
							diagnosisdescription?: string | null;
							/** A unique ID related to this diagnosis. */
							diagnosisid?: string | null;
							/** The raw ICD-9 code. This will migrate to ICD-10 in the future. */
							diagnosisrawcode?: string | null;
						}> | null;
						/** The status and notes of a responsible payer. This payer is the patient. */
						patientpayer?: string | null;
						/** The status and notes of a responsible payer. This payer is the primary insurace. */
						primaryinsurancepayer?: string | null;
						/** <p>Procedures is an array of all procedures. /ccda is a better clinical representation. These fields are:</p> */
						procedures?: Array<{
							/** The total amount expected from payer for all services from this procedure. */
							allowableamount?: string | null;
							/** The maximum amount expected from payer for all services from this procedure. */
							allowablemax?: string | null;
							/** The minimum amount expected from payer for all services from this procedure. */
							allowablemin?: string | null;
							/** The amount charged for this procedure. */
							chargeamount?: string | null;
							/** The category name associated with this procedure. */
							procedurecategory?: string | null;
							/** The CPT code associated with this procedure. */
							procedurecode?: string | null;
							/** A description of this procedure. */
							proceduredescription?: string | null;
							/** The ID of the last transaction associated with the claim. */
							transactionid?: string | null;
						}> | null;
						/** The referring provider ID for this claim. See /referringproviders. This is not the same as the ID from the /providers call. */
						referringproviderid?: number | null;
						/** The status and notes of a responsible payer. This payer is the secondary insurace. */
						secondaryinsurancepayer?: string | null;
						/** A hash of ids ("transactionid") to amounts; these should sum to the chargeamount. Please note that this has been deprecated in lieu of the data being available in the procedures section. */
						transactiondetails?: string | null;
						/** A unique ID for the primary transaction this claim represents. May be useful for debugging. */
						transactionid?: string | null;
					}> | null;
					/** If true, the appointment was booked through athenaCoordinator Enterprise. */
					coordinatorenterprise?: boolean | null;
					/** Expected copay for this appointment. Based on the appointment type, the patient's primary insurance, and any copays collected. To see the amounts used in this calculated value, see the APPOINTMENTCOPAY fields. */
					copay?: string | null;
					/** The custom fields associated with the appointments. */
					customfields?: Array<{
						/** Corresponds to the /customfields customfieldid. */
						customfieldid?: string | null;
						/** For a non-select custom field, the value. */
						customfieldvalue?: string | null;
						/** For a select custom field, the selectid value (from /customfield's selectlist). */
						optionid?: string | null;
						/** For a referring provider custom field, the referring provider's ID. */
						referringproviderid?: string | null;
					}> | null;
					/** The appointment date. */
					date?: string | null;
					departmentid?: string | null;
					/** In minutes */
					duration?: number | null;
					/** The encounter id associated with this appointment, useful for certain other calls. Only present for appointments with Clinicals that have been checked in. */
					encounterid?: string | null;
					/** The status of the clinical encounter associated with this appointment (OPEN, CLOSED, DELETED, PEND, etc.). This differs from encounterstatus, which refers to the status of the patient in the encounter. */
					encounterstate?: string | null;
					/** The status of this patient in the encounter (READYFORSTAFF, WITHSTAFF, READFORPROVIDER, CHECKEDOUT). Only present for appointments with Clinicals that have been checked in. */
					encounterstatus?: string | null;
					/** If true, this appointment slot is frozen */
					frozen?: boolean | null;
					/** This is the raw provider ID that should be used ONLY if using this appointment in conjunction with an HL7 message and with athenahealth's prior guidance. It is only available in some situations. */
					hl7providerid?: number | null;
					/** List of active patient insurance packages. Only shown for single or multiple booked appointments if SHOWINSURANCE is set. */
					insurances?: Array<{
						/** CASE POLICY FIELD - Fax for the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
						adjusterfax?: string | null;
						/** CASE POLICY FIELD - First name of the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
						adjusterfirstname?: string | null;
						/** CASE POLICY FIELD - Last name of the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
						adjusterlastname?: string | null;
						/** CASE POLICY FIELD - Phone number/other contact info for the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
						adjusterphone?: string | null;
						/** CASE POLICY FIELD - Boolean field indicating if another party was responsible for this accident. */
						anotherpartyresponsible?: boolean | null;
						/** CASE POLICY FIELD - Two-letter abbreviation for the state in which the auto accident took place. Only meaningful for auto insurance case policies. */
						autoaccidentstate?: string | null;
						/** The date in which the insurance was marked cancelled. */
						cancelled?: string | null;
						/** The username of the user who cancelled this insurance in athenanet. */
						cancelledby?: string | null;
						/** CASE POLICY FIELD - Date of the injury. Required for auto insurance, legal, and worker's comp case policies. */
						caseinjurydate?: string | null;
						/** CASE POLICY FIELD - The name of this type of case policy. */
						casepolicytypename?: string | null;
						/** Status ID of current CCM enrollment. */
						ccmstatusid?: number | null;
						/** The name of current CCM enrollment status. */
						ccmstatusname?: string | null;
						/** The coinsurance percentage for this insurance. If you've just POSTed a new insurance you will have to wait for the auto eligbility check before this field populates. */
						coinsurancepercent?: number | null;
						/** Gives the confidentiality code for the patient. */
						confidentialitycode?: string | null;
						/** Details about the copays for this insurance package. If you've just POSTed a new insurance you will have to wait for the auto eligbility check before these populate. */
						copays?: string | null;
						/** Details about the coverage type for this insurance package. This information is available according to the access level from the session user. */
						coveragetype?: string | null;
						/** The date in which the insurance was created. */
						created?: string | null;
						/** The username of the user who created this insurance in athenanet. */
						createdby?: string | null;
						/** The athenaNet insurance notes added while cancelling the insurance. */
						deletednote?: string | null;
						/** CASE POLICY FIELD - A description of the injury. Only available for auto insurance and worker's comp case policies. */
						descriptionofinjury?: string | null;
						/** Date the eligibility was last checked. */
						eligibilitylastchecked?: string | null;
						/** The message, usually from our engine, of the eligibility check. */
						eligibilitymessage?: string | null;
						/** The source of the current status. Athena is our eligibility engine. */
						eligibilityreason?: string | null;
						/** Current eligibility status of this insurance package. */
						eligibilitystatus?: string | null;
						/** The employer ID associated with the patient's insurance. */
						employerid?: string | null;
						/** Date the insurance expires. */
						expirationdate?: string | null;
						/** CASE POLICY FIELD - See documentation for ICD9CODES. */
						icd10codes?: string | null;
						/** CASE POLICY FIELD - A list of ICD9 accepted diagnosis codes. Only available for worker's comp case policies. */
						icd9codes?: string | null;
						/** CASE POLICY FIELD - Text field for describing the injured body part. Only available for auto insurance and worker's comp case policies. */
						injuredbodypart?: string | null;
						/** CASE POLICY FIELD - The auto insurance claim number or the worker's comp claim number. */
						insuranceclaimnumber?: string | null;
						/** The athena insurance policy ID. */
						insuranceid?: string | null;
						/** The insurance policy ID number (as presented on the insurance card itself). */
						insuranceidnumber?: string | null;
						/** Address 1 for the AthenaNet insurance Package. */
						insurancepackageaddress1?: string | null;
						/** Address 2 for the AthenaNet insurance Package. */
						insurancepackageaddress2?: string | null;
						/** City for the AthenaNet insurance Package. */
						insurancepackagecity?: string | null;
						/** The athenaNet insurance package ID. */
						insurancepackageid?: number | null;
						/** Insurance Package Payer ID (EMC Code) */
						insurancepackagepayerid?: string | null;
						/** State of the AthenaNet insurance package */
						insurancepackagestate?: string | null;
						/** Zip code of the AthenaNet insurance package */
						insurancepackagezip?: string | null;
						/** Name of the payer specific insurance package. */
						insurancepayername?: string | null;
						/** The phone number for the insurance company. Note: This defaults to the insurance package phone number. If this is set, it will override it. Likewise if blanked out, it will go back to default. */
						insurancephone?: string | null;
						/** Superpackagename of the specific insurance package. */
						insuranceplandisplayname?: string | null;
						/** Name of the specific insurance package. */
						insuranceplanname?: string | null;
						/** The full name of the insurance policy holder. */
						insurancepolicyholder?: string | null;
						/** The first address line of the insurance policy holder. */
						insurancepolicyholderaddress1?: string | null;
						/** The second address line of the insurance policy holder. */
						insurancepolicyholderaddress2?: string | null;
						/** The city of the insurance policy holder. */
						insurancepolicyholdercity?: string | null;
						/** The country code (3 letter) of the insurance policy holder. */
						insurancepolicyholdercountrycode?: string | null;
						/** The <a href="http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO 3166</a> country code of the insurance policy holder. */
						insurancepolicyholdercountryiso3166?: string | null;
						/** The DOB of the insurance policy holder (mm/dd/yyyy). */
						insurancepolicyholderdob?: string | null;
						/** The first name of the insurance policy holder. Except for self-pay, required for new policies. */
						insurancepolicyholderfirstname?: string | null;
						/** The last name of the insurance policy holder. Except for self-pay, required for new policies. */
						insurancepolicyholderlastname?: string | null;
						/** The middle name of the insurance policy holder. */
						insurancepolicyholdermiddlename?: string | null;
						/** The sex of the insurance policy holder. Except for self-pay, required for new policies. */
						insurancepolicyholdersex?: string | null;
						/** The SSN of the insurance policy holder. If set, it should be either 9 digits or masked 9 chars(* followed by digits). */
						insurancepolicyholderssn?: string | null;
						/** The state of the insurance policy holder. */
						insurancepolicyholderstate?: string | null;
						/** The suffix of the insurance policy holder. */
						insurancepolicyholdersuffix?: string | null;
						/** The zip of the insurance policy holder. */
						insurancepolicyholderzip?: string | null;
						/** The athenaNet insurance product type. */
						insuranceproducttype?: string | null;
						/** Type of insurance. E.g., Medicare Part B, Group Policy, HMO, etc. */
						insurancetype?: string | null;
						/** The ID of the entity type for this insurance. */
						insuredentitytypeid?: number | null;
						/** The insurance policy ID number of insured. */
						insuredidnumber?: string | null;
						insuredpcp?: string | null;
						/** The primary care physician ID that is associated with the insurance. */
						insuredpcpid?: number | null;
						/** The national provider id of the primary care physcian assicated with the insurance. */
						insuredpcpnpi?: number | null;
						/** The referring provider that is associated with the insurance. */
						insuredreferringprovider?: string | null;
						/** The referring provider ID that is associated with the insurance. */
						insuredreferringproviderid?: number | null;
						/** Insurance category / company internal ID */
						ircid?: number | null;
						/** Insurance category / company. E.g., United Healthcare, BCBS-MA, etc. */
						ircname?: string | null;
						/** Date the insurance was issued. */
						issuedate?: string | null;
						/** Date on which patient record was last updated. */
						lastupdated?: string | null;
						/** User who last updated the patient record. */
						lastupdatedby?: string | null;
						/** The athenaNet insurance notes. */
						note?: string | null;
						/** Expiration date of insurance package. */
						packageexpirationdate?: string | null;
						/** The payment plan id associated with patient's insurance. */
						paymentplanid?: number | null;
						/** The insurance package id of pending insurance package. */
						pendinginsurancepackageid?: number | null;
						/** The insurance package name of pending insurance package. */
						pendinginsurancepackagename?: string | null;
						/** The insurance group number. This is sometimes present on an insurance card. */
						policynumber?: string | null;
						/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to an auto accident. */
						relatedtoautoaccident?: boolean | null;
						/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to the patient's employer. */
						relatedtoemployment?: boolean | null;
						/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to another accident. Only available for worker's comp case policies. */
						relatedtootheraccident?: boolean | null;
						/** This patient's relationship to the policy holder (text). */
						relationshiptoinsured?: string | null;
						/** This patient's relationship to the policy holder (as an ID). See <a href="/workflows/patient-relationship-mapping">the mapping</a>. */
						relationshiptoinsuredid?: number | null;
						/** CASE POLICY FIELD - Name for the repricer. Only available for worker's comp case policies. */
						repricername?: string | null;
						/** CASE POLICY FIELD - Phone number for the repricer. Only available for worker's comp case policies. */
						repricerphone?: string | null;
						/** 1 = primary, 2 = secondary, 3 = tertiary, etc. Must have a primary before a secondary and a secondary before a tertiary, etc. */
						sequencenumber?: number | null;
						/** If the patient is on a sliding fee plan, this is the ID of that plan. See /slidingfeeplans. */
						slidingfeeplanid?: number | null;
						/** CASE POLICY FIELD - Two-letter state abbreviation for the state this injury was reported in. Only available for worker's comp case policies. */
						stateofreportedinjury?: string | null;
						/** CASE POLICY FIELD - Worker Compensation Board Number. Only available for worker's comp case policies. */
						workcompboardnumber?: string | null;
					}> | null;
					/** The date/time when the appointment was last modified. Note: It may be possible for the lastmodified field to be updated without any other field in the API call being changed. This occurs when appointment fields not included in the API output are updated. */
					lastmodified?: string | null;
					/** The user who last modified the appointment. */
					lastmodifiedby?: string | null;
					/** See /patients for details */
					patient?: string | null;
					/** The patient-friendly name for this appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
					patientappointmenttypename?: string | null;
					/** The athenaNet patient ID for this appointment */
					patientid?: string | null;
					/** The location of the patient. See /patientlocation for practice list. Only present for appointments with Clinicals that have been checked in. */
					patientlocationid?: string | null;
					providerid?: string | null;
					/** The referring provider ID. */
					referringproviderid?: string | null;
					/** Detailed ReminderCall information made for this appointment. */
					reminderdetails?: Array<{
						/** Date and time of the call attempt. */
						calltime?: string | null;
						/** Id of the message attempt. */
						messageresultid?: string | null;
						/** The type of message that was attempted. */
						messagetype?: string | null;
						/** A description of what happened during the call attempt. */
						result?: string | null;
					}> | null;
					/** The rendering provider ID. */
					renderingproviderid?: string | null;
					/** When an appointment is rescheduled, this is the ID of the replacement appointment. */
					rescheduledappointmentid?: string | null;
					/** The username who scheduled the appointment. */
					scheduledby?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss; Eastern time) that this appointment was scheduled. */
					scheduleddatetime?: string | null;
					/** The timestamp when the appointment started the check in process. If this is set while an appointment is still in status 'f', it means that the check-in process has begun but is not yet completed. */
					startcheckin?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss) that the appointment check-out was started. */
					startcheckoutdatetime?: string | null;
					/** As HH:MM (where HH is the 0-23 hour and MM is the minute). This time is local to the department. */
					starttime?: string | null;
					/** The timestamp when the check-in process was finished for this appointment. */
					stopcheckin?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss) that the exam was completed. */
					stopexamdatetime?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss) that the intake process was completed. */
					stopintakedatetime?: string | null;
					/** The timestamp when the sign-off process was finished for this appointment. The STOPSIGNOFF property will only be visible if the following rollout toggle is ENABLED : CLUCT_315_MDP_UCTB */
					stopsignoff?: string | null;
					/** High risk score for Smart Scheduling */
					suggestedoverbooking?: string | null;
					/** The supervising provider ID. */
					supervisingproviderid?: number | null;
					/** The original appointment ID. This is useful if an appointment has been cancelled and you want to find the original ID. */
					templateappointmentid?: string | null;
					/** The original appointment type for this slot. This can change for generic appointments. */
					templateappointmenttypeid?: string | null;
					/** Urgent flag for the appointment. */
					urgent?: boolean | null;
					/** An array of expected procedure codes attached to this appointment. */
					useexpectedprocedurecodes?: Array<{
						/** The ID of the code. */
						procedurecode?: string | null;
						/** The description of the code. */
						procedurecodedescription?: string | null;
					}> | null;
					/** Visit Id of the appointment. */
					visitid?: string | null;
				}> | null;
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.listBookedByDepartment':
		| {
				appointments?: Array<{
					/** If there is an appointment confirmation result for this appointment, the numeric ID (global to athenaNet). */
					appointmentconfirmationid?: string | null;
					/** If there is an appointment confirmation result for this appointment, the name (global to athenaNet). */
					appointmentconfirmationname?: string | null;
					/** Detailed information about the copay for this appointment. Gives more detail than the COPAY field. Note: this information is not yet available in all practices, we are rolling this out slowly. */
					appointmentcopay?: {
						/** Copay payments that have already been collected for this specific appointment. */
						collectedforappointment?: number | null;
						/** Copay payments that have already been collected for this patient, but that have not yet been applied to any specific appointment. */
						collectedforother?: number | null;
						/** The expected copay based on the patient's primary insurance and appointment type. */
						insurancecopay?: number | null;
					} | null;
					/** Appointment ID of the booked appointment */
					appointmentid?: string | null;
					/** The message to the patient that is associated with the appointment. */
					appointmentmessage?: string | null;
					/** An array of appointment notes for this appointment. */
					appointmentnotes?: Array<{
						/** Whether the note should be displayed on the schedule. */
						displayonschedule?: boolean | null;
						/** The id of the appointment note. */
						id?: number | null;
						/** The note associated with the appointment. */
						text?: string | null;
					}> | null;
					/** The athenaNet appointment status. There are several possible statuses. x=cancelled. f=filled. (It can include appointments where were never checked in, even if the appointment date is in the past. It is up to a practice to cancel appointments as a no show when appropriate to do so.) o=open.… */
					appointmentstatus?: string | null;
					/** The practice-friendly (not patient friendly) name for this appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
					appointmenttype?: string | null;
					/** This is the ID for the appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
					appointmenttypeid?: string | null;
					/** If the appointment has been cancelled, the username who cancelled the appointment. */
					cancelledby?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss; Eastern time) that this appointment was cancelled (if cancelled) */
					cancelleddatetime?: string | null;
					/** If the appointment was cancelled, the numeric ID (local to the practice) for the cancel reason. */
					cancelreasonid?: string | null;
					/** If the appointment was cancelled, the name (local to the practice) for the cancel reason. */
					cancelreasonname?: string | null;
					/** If the appointment was cancelled, if the cancel reason is marked as a no show reason. */
					cancelreasonnoshow?: boolean | null;
					/** If the appointment was cancelled, if the cancel reason is marked as a slot available reason. */
					cancelreasonslotavailable?: boolean | null;
					/** This field will tell if an appointment has been marked as not requiring change entry. */
					chargeentrynotrequired?: boolean | null;
					/** This field will give the reason that an appointment has been marked as not requiring charge entry. */
					chargeentrynotrequiredreason?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss) that the appointment was checked in. */
					checkindatetime?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss) that the appointment was checked out. */
					checkoutdatetime?: string | null;
					/** As detailed in /claims, if requested. */
					claims?: Array<{
						/** The appointment ID associated with this claim. */
						appointmentid?: string | null;
						/** The provider ID of the billing provider for this claim. */
						billedproviderid?: string | null;
						/** The billed date of service. */
						billedservicedate?: string | null;
						/** The total amount billed for all services from this claim. */
						chargeamount?: string | null;
						/** The date the claim was created. */
						claimcreateddate?: string | null;
						/** athenaNet's internal ID for this claim, specific to the practice. */
						claimid?: string | null;
						/** <p>Diagnoses is an array of all diagnoses. Each entry in the array is a hash with several fields. /ccda is a better clinical representation. These fields are:</p> */
						diagnoses?: Array<{
							/** In certain cases, diagnoses may be added and then removed from a particular claim. In normal circumstances, this will be false. However, if a diagnosis was removed, this will be true. */
							deleteddiagnosis?: string | null;
							/** The category for this diagnosis. */
							diagnosiscategory?: string | null;
							/** Either ICD9 or ICD10. */
							diagnosiscodeset?: string | null;
							/** A description of this diagnosis. */
							diagnosisdescription?: string | null;
							/** A unique ID related to this diagnosis. */
							diagnosisid?: string | null;
							/** The raw ICD-9 code. This will migrate to ICD-10 in the future. */
							diagnosisrawcode?: string | null;
						}> | null;
						/** The status and notes of a responsible payer. This payer is the patient. */
						patientpayer?: string | null;
						/** The status and notes of a responsible payer. This payer is the primary insurace. */
						primaryinsurancepayer?: string | null;
						/** <p>Procedures is an array of all procedures. /ccda is a better clinical representation. These fields are:</p> */
						procedures?: Array<{
							/** The total amount expected from payer for all services from this procedure. */
							allowableamount?: string | null;
							/** The maximum amount expected from payer for all services from this procedure. */
							allowablemax?: string | null;
							/** The minimum amount expected from payer for all services from this procedure. */
							allowablemin?: string | null;
							/** The amount charged for this procedure. */
							chargeamount?: string | null;
							/** The category name associated with this procedure. */
							procedurecategory?: string | null;
							/** The CPT code associated with this procedure. */
							procedurecode?: string | null;
							/** A description of this procedure. */
							proceduredescription?: string | null;
							/** The ID of the last transaction associated with the claim. */
							transactionid?: string | null;
						}> | null;
						/** The referring provider ID for this claim. See /referringproviders. This is not the same as the ID from the /providers call. */
						referringproviderid?: number | null;
						/** The status and notes of a responsible payer. This payer is the secondary insurace. */
						secondaryinsurancepayer?: string | null;
						/** A hash of ids ("transactionid") to amounts; these should sum to the chargeamount. Please note that this has been deprecated in lieu of the data being available in the procedures section. */
						transactiondetails?: string | null;
						/** A unique ID for the primary transaction this claim represents. May be useful for debugging. */
						transactionid?: string | null;
					}> | null;
					/** If true, the appointment was booked through athenaCoordinator Enterprise. */
					coordinatorenterprise?: boolean | null;
					/** Expected copay for this appointment. Based on the appointment type, the patient's primary insurance, and any copays collected. To see the amounts used in this calculated value, see the APPOINTMENTCOPAY fields. */
					copay?: string | null;
					/** The custom fields associated with the appointments. */
					customfields?: Array<{
						/** Corresponds to the /customfields customfieldid. */
						customfieldid?: string | null;
						/** For a non-select custom field, the value. */
						customfieldvalue?: string | null;
						/** For a select custom field, the selectid value (from /customfield's selectlist). */
						optionid?: string | null;
						/** For a referring provider custom field, the referring provider's ID. */
						referringproviderid?: string | null;
					}> | null;
					/** The appointment date. */
					date?: string | null;
					departmentid?: string | null;
					/** In minutes */
					duration?: number | null;
					/** The encounter id associated with this appointment, useful for certain other calls. Only present for appointments with Clinicals that have been checked in. */
					encounterid?: string | null;
					/** The status of the clinical encounter associated with this appointment (OPEN, CLOSED, DELETED, PEND, etc.). This differs from encounterstatus, which refers to the status of the patient in the encounter. */
					encounterstate?: string | null;
					/** The status of this patient in the encounter (READYFORSTAFF, WITHSTAFF, READFORPROVIDER, CHECKEDOUT). Only present for appointments with Clinicals that have been checked in. */
					encounterstatus?: string | null;
					/** If true, this appointment slot is frozen */
					frozen?: boolean | null;
					/** This is the raw provider ID that should be used ONLY if using this appointment in conjunction with an HL7 message and with athenahealth's prior guidance. It is only available in some situations. */
					hl7providerid?: number | null;
					/** List of active patient insurance packages. Only shown for single or multiple booked appointments if SHOWINSURANCE is set. */
					insurances?: Array<{
						/** CASE POLICY FIELD - Fax for the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
						adjusterfax?: string | null;
						/** CASE POLICY FIELD - First name of the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
						adjusterfirstname?: string | null;
						/** CASE POLICY FIELD - Last name of the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
						adjusterlastname?: string | null;
						/** CASE POLICY FIELD - Phone number/other contact info for the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
						adjusterphone?: string | null;
						/** CASE POLICY FIELD - Boolean field indicating if another party was responsible for this accident. */
						anotherpartyresponsible?: boolean | null;
						/** CASE POLICY FIELD - Two-letter abbreviation for the state in which the auto accident took place. Only meaningful for auto insurance case policies. */
						autoaccidentstate?: string | null;
						/** The date in which the insurance was marked cancelled. */
						cancelled?: string | null;
						/** The username of the user who cancelled this insurance in athenanet. */
						cancelledby?: string | null;
						/** CASE POLICY FIELD - Date of the injury. Required for auto insurance, legal, and worker's comp case policies. */
						caseinjurydate?: string | null;
						/** CASE POLICY FIELD - The name of this type of case policy. */
						casepolicytypename?: string | null;
						/** Status ID of current CCM enrollment. */
						ccmstatusid?: number | null;
						/** The name of current CCM enrollment status. */
						ccmstatusname?: string | null;
						/** The coinsurance percentage for this insurance. If you've just POSTed a new insurance you will have to wait for the auto eligbility check before this field populates. */
						coinsurancepercent?: number | null;
						/** Gives the confidentiality code for the patient. */
						confidentialitycode?: string | null;
						/** Details about the copays for this insurance package. If you've just POSTed a new insurance you will have to wait for the auto eligbility check before these populate. */
						copays?: string | null;
						/** Details about the coverage type for this insurance package. This information is available according to the access level from the session user. */
						coveragetype?: string | null;
						/** The date in which the insurance was created. */
						created?: string | null;
						/** The username of the user who created this insurance in athenanet. */
						createdby?: string | null;
						/** The athenaNet insurance notes added while cancelling the insurance. */
						deletednote?: string | null;
						/** CASE POLICY FIELD - A description of the injury. Only available for auto insurance and worker's comp case policies. */
						descriptionofinjury?: string | null;
						/** Date the eligibility was last checked. */
						eligibilitylastchecked?: string | null;
						/** The message, usually from our engine, of the eligibility check. */
						eligibilitymessage?: string | null;
						/** The source of the current status. Athena is our eligibility engine. */
						eligibilityreason?: string | null;
						/** Current eligibility status of this insurance package. */
						eligibilitystatus?: string | null;
						/** The employer ID associated with the patient's insurance. */
						employerid?: string | null;
						/** Date the insurance expires. */
						expirationdate?: string | null;
						/** CASE POLICY FIELD - See documentation for ICD9CODES. */
						icd10codes?: string | null;
						/** CASE POLICY FIELD - A list of ICD9 accepted diagnosis codes. Only available for worker's comp case policies. */
						icd9codes?: string | null;
						/** CASE POLICY FIELD - Text field for describing the injured body part. Only available for auto insurance and worker's comp case policies. */
						injuredbodypart?: string | null;
						/** CASE POLICY FIELD - The auto insurance claim number or the worker's comp claim number. */
						insuranceclaimnumber?: string | null;
						/** The athena insurance policy ID. */
						insuranceid?: string | null;
						/** The insurance policy ID number (as presented on the insurance card itself). */
						insuranceidnumber?: string | null;
						/** Address 1 for the AthenaNet insurance Package. */
						insurancepackageaddress1?: string | null;
						/** Address 2 for the AthenaNet insurance Package. */
						insurancepackageaddress2?: string | null;
						/** City for the AthenaNet insurance Package. */
						insurancepackagecity?: string | null;
						/** The athenaNet insurance package ID. */
						insurancepackageid?: number | null;
						/** Insurance Package Payer ID (EMC Code) */
						insurancepackagepayerid?: string | null;
						/** State of the AthenaNet insurance package */
						insurancepackagestate?: string | null;
						/** Zip code of the AthenaNet insurance package */
						insurancepackagezip?: string | null;
						/** Name of the payer specific insurance package. */
						insurancepayername?: string | null;
						/** The phone number for the insurance company. Note: This defaults to the insurance package phone number. If this is set, it will override it. Likewise if blanked out, it will go back to default. */
						insurancephone?: string | null;
						/** Superpackagename of the specific insurance package. */
						insuranceplandisplayname?: string | null;
						/** Name of the specific insurance package. */
						insuranceplanname?: string | null;
						/** The full name of the insurance policy holder. */
						insurancepolicyholder?: string | null;
						/** The first address line of the insurance policy holder. */
						insurancepolicyholderaddress1?: string | null;
						/** The second address line of the insurance policy holder. */
						insurancepolicyholderaddress2?: string | null;
						/** The city of the insurance policy holder. */
						insurancepolicyholdercity?: string | null;
						/** The country code (3 letter) of the insurance policy holder. */
						insurancepolicyholdercountrycode?: string | null;
						/** The <a href="http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO 3166</a> country code of the insurance policy holder. */
						insurancepolicyholdercountryiso3166?: string | null;
						/** The DOB of the insurance policy holder (mm/dd/yyyy). */
						insurancepolicyholderdob?: string | null;
						/** The first name of the insurance policy holder. Except for self-pay, required for new policies. */
						insurancepolicyholderfirstname?: string | null;
						/** The last name of the insurance policy holder. Except for self-pay, required for new policies. */
						insurancepolicyholderlastname?: string | null;
						/** The middle name of the insurance policy holder. */
						insurancepolicyholdermiddlename?: string | null;
						/** The sex of the insurance policy holder. Except for self-pay, required for new policies. */
						insurancepolicyholdersex?: string | null;
						/** The SSN of the insurance policy holder. If set, it should be either 9 digits or masked 9 chars(* followed by digits). */
						insurancepolicyholderssn?: string | null;
						/** The state of the insurance policy holder. */
						insurancepolicyholderstate?: string | null;
						/** The suffix of the insurance policy holder. */
						insurancepolicyholdersuffix?: string | null;
						/** The zip of the insurance policy holder. */
						insurancepolicyholderzip?: string | null;
						/** The athenaNet insurance product type. */
						insuranceproducttype?: string | null;
						/** Type of insurance. E.g., Medicare Part B, Group Policy, HMO, etc. */
						insurancetype?: string | null;
						/** The ID of the entity type for this insurance. */
						insuredentitytypeid?: number | null;
						/** The insurance policy ID number of insured. */
						insuredidnumber?: string | null;
						insuredpcp?: string | null;
						/** The primary care physician ID that is associated with the insurance. */
						insuredpcpid?: number | null;
						/** The national provider id of the primary care physcian assicated with the insurance. */
						insuredpcpnpi?: number | null;
						/** The referring provider that is associated with the insurance. */
						insuredreferringprovider?: string | null;
						/** The referring provider ID that is associated with the insurance. */
						insuredreferringproviderid?: number | null;
						/** Insurance category / company internal ID */
						ircid?: number | null;
						/** Insurance category / company. E.g., United Healthcare, BCBS-MA, etc. */
						ircname?: string | null;
						/** Date the insurance was issued. */
						issuedate?: string | null;
						/** Date on which patient record was last updated. */
						lastupdated?: string | null;
						/** User who last updated the patient record. */
						lastupdatedby?: string | null;
						/** The athenaNet insurance notes. */
						note?: string | null;
						/** Expiration date of insurance package. */
						packageexpirationdate?: string | null;
						/** The payment plan id associated with patient's insurance. */
						paymentplanid?: number | null;
						/** The insurance package id of pending insurance package. */
						pendinginsurancepackageid?: number | null;
						/** The insurance package name of pending insurance package. */
						pendinginsurancepackagename?: string | null;
						/** The insurance group number. This is sometimes present on an insurance card. */
						policynumber?: string | null;
						/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to an auto accident. */
						relatedtoautoaccident?: boolean | null;
						/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to the patient's employer. */
						relatedtoemployment?: boolean | null;
						/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to another accident. Only available for worker's comp case policies. */
						relatedtootheraccident?: boolean | null;
						/** This patient's relationship to the policy holder (text). */
						relationshiptoinsured?: string | null;
						/** This patient's relationship to the policy holder (as an ID). See <a href="/workflows/patient-relationship-mapping">the mapping</a>. */
						relationshiptoinsuredid?: number | null;
						/** CASE POLICY FIELD - Name for the repricer. Only available for worker's comp case policies. */
						repricername?: string | null;
						/** CASE POLICY FIELD - Phone number for the repricer. Only available for worker's comp case policies. */
						repricerphone?: string | null;
						/** 1 = primary, 2 = secondary, 3 = tertiary, etc. Must have a primary before a secondary and a secondary before a tertiary, etc. */
						sequencenumber?: number | null;
						/** If the patient is on a sliding fee plan, this is the ID of that plan. See /slidingfeeplans. */
						slidingfeeplanid?: number | null;
						/** CASE POLICY FIELD - Two-letter state abbreviation for the state this injury was reported in. Only available for worker's comp case policies. */
						stateofreportedinjury?: string | null;
						/** CASE POLICY FIELD - Worker Compensation Board Number. Only available for worker's comp case policies. */
						workcompboardnumber?: string | null;
					}> | null;
					/** The date/time when the appointment was last modified. Note: It may be possible for the lastmodified field to be updated without any other field in the API call being changed. This occurs when appointment fields not included in the API output are updated. */
					lastmodified?: string | null;
					/** The user who last modified the appointment. */
					lastmodifiedby?: string | null;
					/** See /patients for details */
					patient?: string | null;
					/** The patient-friendly name for this appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
					patientappointmenttypename?: string | null;
					/** The athenaNet patient ID for this appointment */
					patientid?: string | null;
					/** The location of the patient. See /patientlocation for practice list. Only present for appointments with Clinicals that have been checked in. */
					patientlocationid?: string | null;
					providerid?: string | null;
					/** The referring provider ID. */
					referringproviderid?: string | null;
					/** Detailed ReminderCall information made for this appointment. */
					reminderdetails?: Array<{
						/** Date and time of the call attempt. */
						calltime?: string | null;
						/** Id of the message attempt. */
						messageresultid?: string | null;
						/** The type of message that was attempted. */
						messagetype?: string | null;
						/** A description of what happened during the call attempt. */
						result?: string | null;
					}> | null;
					/** The rendering provider ID. */
					renderingproviderid?: string | null;
					/** When an appointment is rescheduled, this is the ID of the replacement appointment. */
					rescheduledappointmentid?: string | null;
					/** The username who scheduled the appointment. */
					scheduledby?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss; Eastern time) that this appointment was scheduled. */
					scheduleddatetime?: string | null;
					/** The timestamp when the appointment started the check in process. If this is set while an appointment is still in status 'f', it means that the check-in process has begun but is not yet completed. */
					startcheckin?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss) that the appointment check-out was started. */
					startcheckoutdatetime?: string | null;
					/** As HH:MM (where HH is the 0-23 hour and MM is the minute). This time is local to the department. */
					starttime?: string | null;
					/** The timestamp when the check-in process was finished for this appointment. */
					stopcheckin?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss) that the exam was completed. */
					stopexamdatetime?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss) that the intake process was completed. */
					stopintakedatetime?: string | null;
					/** The timestamp when the sign-off process was finished for this appointment. The STOPSIGNOFF property will only be visible if the following rollout toggle is ENABLED : CLUCT_315_MDP_UCTB */
					stopsignoff?: string | null;
					/** High risk score for Smart Scheduling */
					suggestedoverbooking?: string | null;
					/** The supervising provider ID. */
					supervisingproviderid?: number | null;
					/** The original appointment ID. This is useful if an appointment has been cancelled and you want to find the original ID. */
					templateappointmentid?: string | null;
					/** The original appointment type for this slot. This can change for generic appointments. */
					templateappointmenttypeid?: string | null;
					/** Urgent flag for the appointment. */
					urgent?: boolean | null;
					/** An array of expected procedure codes attached to this appointment. */
					useexpectedprocedurecodes?: Array<{
						/** The ID of the code. */
						procedurecode?: string | null;
						/** The description of the code. */
						procedurecodedescription?: string | null;
					}> | null;
					/** Visit Id of the appointment. */
					visitid?: string | null;
				}> | null;
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.listBookedByIds':
		| {
				appointments?: Array<{
					/** If there is an appointment confirmation result for this appointment, the numeric ID (global to athenaNet). */
					appointmentconfirmationid?: string | null;
					/** If there is an appointment confirmation result for this appointment, the name (global to athenaNet). */
					appointmentconfirmationname?: string | null;
					/** Detailed information about the copay for this appointment. Gives more detail than the COPAY field. Note: this information is not yet available in all practices, we are rolling this out slowly. */
					appointmentcopay?: {
						/** Copay payments that have already been collected for this specific appointment. */
						collectedforappointment?: number | null;
						/** Copay payments that have already been collected for this patient, but that have not yet been applied to any specific appointment. */
						collectedforother?: number | null;
						/** The expected copay based on the patient's primary insurance and appointment type. */
						insurancecopay?: number | null;
					} | null;
					/** Appointment ID of the booked appointment */
					appointmentid?: string | null;
					/** The message to the patient that is associated with the appointment. */
					appointmentmessage?: string | null;
					/** An array of appointment notes for this appointment. */
					appointmentnotes?: Array<{
						/** Whether the note should be displayed on the schedule. */
						displayonschedule?: boolean | null;
						/** The id of the appointment note. */
						id?: number | null;
						/** The note associated with the appointment. */
						text?: string | null;
					}> | null;
					/** The athenaNet appointment status. There are several possible statuses. x=cancelled. f=filled. (It can include appointments where were never checked in, even if the appointment date is in the past. It is up to a practice to cancel appointments as a no show when appropriate to do so.) o=open.… */
					appointmentstatus?: string | null;
					/** The practice-friendly (not patient friendly) name for this appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
					appointmenttype?: string | null;
					/** This is the ID for the appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
					appointmenttypeid?: string | null;
					/** If the appointment has been cancelled, the username who cancelled the appointment. */
					cancelledby?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss; Eastern time) that this appointment was cancelled (if cancelled) */
					cancelleddatetime?: string | null;
					/** If the appointment was cancelled, the numeric ID (local to the practice) for the cancel reason. */
					cancelreasonid?: string | null;
					/** If the appointment was cancelled, the name (local to the practice) for the cancel reason. */
					cancelreasonname?: string | null;
					/** If the appointment was cancelled, if the cancel reason is marked as a no show reason. */
					cancelreasonnoshow?: boolean | null;
					/** If the appointment was cancelled, if the cancel reason is marked as a slot available reason. */
					cancelreasonslotavailable?: boolean | null;
					/** This field will tell if an appointment has been marked as not requiring change entry. */
					chargeentrynotrequired?: boolean | null;
					/** This field will give the reason that an appointment has been marked as not requiring charge entry. */
					chargeentrynotrequiredreason?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss) that the appointment was checked in. */
					checkindatetime?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss) that the appointment was checked out. */
					checkoutdatetime?: string | null;
					/** As detailed in /claims, if requested. */
					claims?: Array<{
						/** The appointment ID associated with this claim. */
						appointmentid?: string | null;
						/** The provider ID of the billing provider for this claim. */
						billedproviderid?: string | null;
						/** The billed date of service. */
						billedservicedate?: string | null;
						/** The total amount billed for all services from this claim. */
						chargeamount?: string | null;
						/** The date the claim was created. */
						claimcreateddate?: string | null;
						/** athenaNet's internal ID for this claim, specific to the practice. */
						claimid?: string | null;
						/** <p>Diagnoses is an array of all diagnoses. Each entry in the array is a hash with several fields. /ccda is a better clinical representation. These fields are:</p> */
						diagnoses?: Array<{
							/** In certain cases, diagnoses may be added and then removed from a particular claim. In normal circumstances, this will be false. However, if a diagnosis was removed, this will be true. */
							deleteddiagnosis?: string | null;
							/** The category for this diagnosis. */
							diagnosiscategory?: string | null;
							/** Either ICD9 or ICD10. */
							diagnosiscodeset?: string | null;
							/** A description of this diagnosis. */
							diagnosisdescription?: string | null;
							/** A unique ID related to this diagnosis. */
							diagnosisid?: string | null;
							/** The raw ICD-9 code. This will migrate to ICD-10 in the future. */
							diagnosisrawcode?: string | null;
						}> | null;
						/** The status and notes of a responsible payer. This payer is the patient. */
						patientpayer?: string | null;
						/** The status and notes of a responsible payer. This payer is the primary insurace. */
						primaryinsurancepayer?: string | null;
						/** <p>Procedures is an array of all procedures. /ccda is a better clinical representation. These fields are:</p> */
						procedures?: Array<{
							/** The total amount expected from payer for all services from this procedure. */
							allowableamount?: string | null;
							/** The maximum amount expected from payer for all services from this procedure. */
							allowablemax?: string | null;
							/** The minimum amount expected from payer for all services from this procedure. */
							allowablemin?: string | null;
							/** The amount charged for this procedure. */
							chargeamount?: string | null;
							/** The category name associated with this procedure. */
							procedurecategory?: string | null;
							/** The CPT code associated with this procedure. */
							procedurecode?: string | null;
							/** A description of this procedure. */
							proceduredescription?: string | null;
							/** The ID of the last transaction associated with the claim. */
							transactionid?: string | null;
						}> | null;
						/** The referring provider ID for this claim. See /referringproviders. This is not the same as the ID from the /providers call. */
						referringproviderid?: number | null;
						/** The status and notes of a responsible payer. This payer is the secondary insurace. */
						secondaryinsurancepayer?: string | null;
						/** A hash of ids ("transactionid") to amounts; these should sum to the chargeamount. Please note that this has been deprecated in lieu of the data being available in the procedures section. */
						transactiondetails?: string | null;
						/** A unique ID for the primary transaction this claim represents. May be useful for debugging. */
						transactionid?: string | null;
					}> | null;
					/** If true, the appointment was booked through athenaCoordinator Enterprise. */
					coordinatorenterprise?: boolean | null;
					/** Expected copay for this appointment. Based on the appointment type, the patient's primary insurance, and any copays collected. To see the amounts used in this calculated value, see the APPOINTMENTCOPAY fields. */
					copay?: string | null;
					/** The custom fields associated with the appointments. */
					customfields?: Array<{
						/** Corresponds to the /customfields customfieldid. */
						customfieldid?: string | null;
						/** For a non-select custom field, the value. */
						customfieldvalue?: string | null;
						/** For a select custom field, the selectid value (from /customfield's selectlist). */
						optionid?: string | null;
						/** For a referring provider custom field, the referring provider's ID. */
						referringproviderid?: string | null;
					}> | null;
					/** The appointment date. */
					date?: string | null;
					departmentid?: string | null;
					/** In minutes */
					duration?: number | null;
					/** The encounter id associated with this appointment, useful for certain other calls. Only present for appointments with Clinicals that have been checked in. */
					encounterid?: string | null;
					/** The status of the clinical encounter associated with this appointment (OPEN, CLOSED, DELETED, PEND, etc.). This differs from encounterstatus, which refers to the status of the patient in the encounter. */
					encounterstate?: string | null;
					/** The status of this patient in the encounter (READYFORSTAFF, WITHSTAFF, READFORPROVIDER, CHECKEDOUT). Only present for appointments with Clinicals that have been checked in. */
					encounterstatus?: string | null;
					/** If true, this appointment slot is frozen */
					frozen?: boolean | null;
					/** This is the raw provider ID that should be used ONLY if using this appointment in conjunction with an HL7 message and with athenahealth's prior guidance. It is only available in some situations. */
					hl7providerid?: number | null;
					/** List of active patient insurance packages. Only shown for single or multiple booked appointments if SHOWINSURANCE is set. */
					insurances?: Array<{
						/** CASE POLICY FIELD - Fax for the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
						adjusterfax?: string | null;
						/** CASE POLICY FIELD - First name of the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
						adjusterfirstname?: string | null;
						/** CASE POLICY FIELD - Last name of the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
						adjusterlastname?: string | null;
						/** CASE POLICY FIELD - Phone number/other contact info for the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
						adjusterphone?: string | null;
						/** CASE POLICY FIELD - Boolean field indicating if another party was responsible for this accident. */
						anotherpartyresponsible?: boolean | null;
						/** CASE POLICY FIELD - Two-letter abbreviation for the state in which the auto accident took place. Only meaningful for auto insurance case policies. */
						autoaccidentstate?: string | null;
						/** The date in which the insurance was marked cancelled. */
						cancelled?: string | null;
						/** The username of the user who cancelled this insurance in athenanet. */
						cancelledby?: string | null;
						/** CASE POLICY FIELD - Date of the injury. Required for auto insurance, legal, and worker's comp case policies. */
						caseinjurydate?: string | null;
						/** CASE POLICY FIELD - The name of this type of case policy. */
						casepolicytypename?: string | null;
						/** Status ID of current CCM enrollment. */
						ccmstatusid?: number | null;
						/** The name of current CCM enrollment status. */
						ccmstatusname?: string | null;
						/** The coinsurance percentage for this insurance. If you've just POSTed a new insurance you will have to wait for the auto eligbility check before this field populates. */
						coinsurancepercent?: number | null;
						/** Gives the confidentiality code for the patient. */
						confidentialitycode?: string | null;
						/** Details about the copays for this insurance package. If you've just POSTed a new insurance you will have to wait for the auto eligbility check before these populate. */
						copays?: string | null;
						/** Details about the coverage type for this insurance package. This information is available according to the access level from the session user. */
						coveragetype?: string | null;
						/** The date in which the insurance was created. */
						created?: string | null;
						/** The username of the user who created this insurance in athenanet. */
						createdby?: string | null;
						/** The athenaNet insurance notes added while cancelling the insurance. */
						deletednote?: string | null;
						/** CASE POLICY FIELD - A description of the injury. Only available for auto insurance and worker's comp case policies. */
						descriptionofinjury?: string | null;
						/** Date the eligibility was last checked. */
						eligibilitylastchecked?: string | null;
						/** The message, usually from our engine, of the eligibility check. */
						eligibilitymessage?: string | null;
						/** The source of the current status. Athena is our eligibility engine. */
						eligibilityreason?: string | null;
						/** Current eligibility status of this insurance package. */
						eligibilitystatus?: string | null;
						/** The employer ID associated with the patient's insurance. */
						employerid?: string | null;
						/** Date the insurance expires. */
						expirationdate?: string | null;
						/** CASE POLICY FIELD - See documentation for ICD9CODES. */
						icd10codes?: string | null;
						/** CASE POLICY FIELD - A list of ICD9 accepted diagnosis codes. Only available for worker's comp case policies. */
						icd9codes?: string | null;
						/** CASE POLICY FIELD - Text field for describing the injured body part. Only available for auto insurance and worker's comp case policies. */
						injuredbodypart?: string | null;
						/** CASE POLICY FIELD - The auto insurance claim number or the worker's comp claim number. */
						insuranceclaimnumber?: string | null;
						/** The athena insurance policy ID. */
						insuranceid?: string | null;
						/** The insurance policy ID number (as presented on the insurance card itself). */
						insuranceidnumber?: string | null;
						/** Address 1 for the AthenaNet insurance Package. */
						insurancepackageaddress1?: string | null;
						/** Address 2 for the AthenaNet insurance Package. */
						insurancepackageaddress2?: string | null;
						/** City for the AthenaNet insurance Package. */
						insurancepackagecity?: string | null;
						/** The athenaNet insurance package ID. */
						insurancepackageid?: number | null;
						/** Insurance Package Payer ID (EMC Code) */
						insurancepackagepayerid?: string | null;
						/** State of the AthenaNet insurance package */
						insurancepackagestate?: string | null;
						/** Zip code of the AthenaNet insurance package */
						insurancepackagezip?: string | null;
						/** Name of the payer specific insurance package. */
						insurancepayername?: string | null;
						/** The phone number for the insurance company. Note: This defaults to the insurance package phone number. If this is set, it will override it. Likewise if blanked out, it will go back to default. */
						insurancephone?: string | null;
						/** Superpackagename of the specific insurance package. */
						insuranceplandisplayname?: string | null;
						/** Name of the specific insurance package. */
						insuranceplanname?: string | null;
						/** The full name of the insurance policy holder. */
						insurancepolicyholder?: string | null;
						/** The first address line of the insurance policy holder. */
						insurancepolicyholderaddress1?: string | null;
						/** The second address line of the insurance policy holder. */
						insurancepolicyholderaddress2?: string | null;
						/** The city of the insurance policy holder. */
						insurancepolicyholdercity?: string | null;
						/** The country code (3 letter) of the insurance policy holder. */
						insurancepolicyholdercountrycode?: string | null;
						/** The <a href="http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO 3166</a> country code of the insurance policy holder. */
						insurancepolicyholdercountryiso3166?: string | null;
						/** The DOB of the insurance policy holder (mm/dd/yyyy). */
						insurancepolicyholderdob?: string | null;
						/** The first name of the insurance policy holder. Except for self-pay, required for new policies. */
						insurancepolicyholderfirstname?: string | null;
						/** The last name of the insurance policy holder. Except for self-pay, required for new policies. */
						insurancepolicyholderlastname?: string | null;
						/** The middle name of the insurance policy holder. */
						insurancepolicyholdermiddlename?: string | null;
						/** The sex of the insurance policy holder. Except for self-pay, required for new policies. */
						insurancepolicyholdersex?: string | null;
						/** The SSN of the insurance policy holder. If set, it should be either 9 digits or masked 9 chars(* followed by digits). */
						insurancepolicyholderssn?: string | null;
						/** The state of the insurance policy holder. */
						insurancepolicyholderstate?: string | null;
						/** The suffix of the insurance policy holder. */
						insurancepolicyholdersuffix?: string | null;
						/** The zip of the insurance policy holder. */
						insurancepolicyholderzip?: string | null;
						/** The athenaNet insurance product type. */
						insuranceproducttype?: string | null;
						/** Type of insurance. E.g., Medicare Part B, Group Policy, HMO, etc. */
						insurancetype?: string | null;
						/** The ID of the entity type for this insurance. */
						insuredentitytypeid?: number | null;
						/** The insurance policy ID number of insured. */
						insuredidnumber?: string | null;
						insuredpcp?: string | null;
						/** The primary care physician ID that is associated with the insurance. */
						insuredpcpid?: number | null;
						/** The national provider id of the primary care physcian assicated with the insurance. */
						insuredpcpnpi?: number | null;
						/** The referring provider that is associated with the insurance. */
						insuredreferringprovider?: string | null;
						/** The referring provider ID that is associated with the insurance. */
						insuredreferringproviderid?: number | null;
						/** Insurance category / company internal ID */
						ircid?: number | null;
						/** Insurance category / company. E.g., United Healthcare, BCBS-MA, etc. */
						ircname?: string | null;
						/** Date the insurance was issued. */
						issuedate?: string | null;
						/** Date on which patient record was last updated. */
						lastupdated?: string | null;
						/** User who last updated the patient record. */
						lastupdatedby?: string | null;
						/** The athenaNet insurance notes. */
						note?: string | null;
						/** Expiration date of insurance package. */
						packageexpirationdate?: string | null;
						/** The payment plan id associated with patient's insurance. */
						paymentplanid?: number | null;
						/** The insurance package id of pending insurance package. */
						pendinginsurancepackageid?: number | null;
						/** The insurance package name of pending insurance package. */
						pendinginsurancepackagename?: string | null;
						/** The insurance group number. This is sometimes present on an insurance card. */
						policynumber?: string | null;
						/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to an auto accident. */
						relatedtoautoaccident?: boolean | null;
						/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to the patient's employer. */
						relatedtoemployment?: boolean | null;
						/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to another accident. Only available for worker's comp case policies. */
						relatedtootheraccident?: boolean | null;
						/** This patient's relationship to the policy holder (text). */
						relationshiptoinsured?: string | null;
						/** This patient's relationship to the policy holder (as an ID). See <a href="/workflows/patient-relationship-mapping">the mapping</a>. */
						relationshiptoinsuredid?: number | null;
						/** CASE POLICY FIELD - Name for the repricer. Only available for worker's comp case policies. */
						repricername?: string | null;
						/** CASE POLICY FIELD - Phone number for the repricer. Only available for worker's comp case policies. */
						repricerphone?: string | null;
						/** 1 = primary, 2 = secondary, 3 = tertiary, etc. Must have a primary before a secondary and a secondary before a tertiary, etc. */
						sequencenumber?: number | null;
						/** If the patient is on a sliding fee plan, this is the ID of that plan. See /slidingfeeplans. */
						slidingfeeplanid?: number | null;
						/** CASE POLICY FIELD - Two-letter state abbreviation for the state this injury was reported in. Only available for worker's comp case policies. */
						stateofreportedinjury?: string | null;
						/** CASE POLICY FIELD - Worker Compensation Board Number. Only available for worker's comp case policies. */
						workcompboardnumber?: string | null;
					}> | null;
					/** The date/time when the appointment was last modified. Note: It may be possible for the lastmodified field to be updated without any other field in the API call being changed. This occurs when appointment fields not included in the API output are updated. */
					lastmodified?: string | null;
					/** The user who last modified the appointment. */
					lastmodifiedby?: string | null;
					/** See /patients for details */
					patient?: string | null;
					/** The patient-friendly name for this appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
					patientappointmenttypename?: string | null;
					/** The athenaNet patient ID for this appointment */
					patientid?: string | null;
					/** The location of the patient. See /patientlocation for practice list. Only present for appointments with Clinicals that have been checked in. */
					patientlocationid?: string | null;
					providerid?: string | null;
					/** The referring provider ID. */
					referringproviderid?: string | null;
					/** Detailed ReminderCall information made for this appointment. */
					reminderdetails?: Array<{
						/** Date and time of the call attempt. */
						calltime?: string | null;
						/** Id of the message attempt. */
						messageresultid?: string | null;
						/** The type of message that was attempted. */
						messagetype?: string | null;
						/** A description of what happened during the call attempt. */
						result?: string | null;
					}> | null;
					/** The rendering provider ID. */
					renderingproviderid?: string | null;
					/** When an appointment is rescheduled, this is the ID of the replacement appointment. */
					rescheduledappointmentid?: string | null;
					/** The username who scheduled the appointment. */
					scheduledby?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss; Eastern time) that this appointment was scheduled. */
					scheduleddatetime?: string | null;
					/** The timestamp when the appointment started the check in process. If this is set while an appointment is still in status 'f', it means that the check-in process has begun but is not yet completed. */
					startcheckin?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss) that the appointment check-out was started. */
					startcheckoutdatetime?: string | null;
					/** As HH:MM (where HH is the 0-23 hour and MM is the minute). This time is local to the department. */
					starttime?: string | null;
					/** The timestamp when the check-in process was finished for this appointment. */
					stopcheckin?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss) that the exam was completed. */
					stopexamdatetime?: string | null;
					/** The time (mm/dd/yyyy hh24:mi:ss) that the intake process was completed. */
					stopintakedatetime?: string | null;
					/** The timestamp when the sign-off process was finished for this appointment. The STOPSIGNOFF property will only be visible if the following rollout toggle is ENABLED : CLUCT_315_MDP_UCTB */
					stopsignoff?: string | null;
					/** High risk score for Smart Scheduling */
					suggestedoverbooking?: string | null;
					/** The supervising provider ID. */
					supervisingproviderid?: number | null;
					/** The original appointment ID. This is useful if an appointment has been cancelled and you want to find the original ID. */
					templateappointmentid?: string | null;
					/** The original appointment type for this slot. This can change for generic appointments. */
					templateappointmenttypeid?: string | null;
					/** Urgent flag for the appointment. */
					urgent?: boolean | null;
					/** An array of expected procedure codes attached to this appointment. */
					useexpectedprocedurecodes?: Array<{
						/** The ID of the code. */
						procedurecode?: string | null;
						/** The description of the code. */
						procedurecodedescription?: string | null;
					}> | null;
					/** Visit Id of the appointment. */
					visitid?: string | null;
				}> | null;
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.listOpen':
		| {
				appointments?: Array<{
					/** This is the ID of the appointment to use when booking. To be clear about the behind-the-scenes functionality, this is technically the first ID that will be used. Because of the ability to combine multiple "generic" slots into a single appointment, this may be first ID used. This is important… */
					appointmentid?: number | null;
					/** The practice-friendly (not patient friendly) name for this appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
					appointmenttype?: string | null;
					/** This is the ID for the appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
					appointmenttypeid?: number | null;
					/** The appointment date. */
					date?: string | null;
					/** The athenaNet department ID for the appointment */
					departmentid?: number | null;
					/** Duration of the input appointment type, or duration of the appointment if appointment type is not given as input */
					duration?: number | null;
					/** If true, this appointment slot is frozen */
					frozen?: boolean | null;
					/** The local athenaNet ID for the provider of the appointment. */
					localproviderid?: number | null;
					/** The patient-friendly name for this appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
					patientappointmenttypename?: string | null;
					/** The athenaNet ID for the provider of the appointment. */
					providerid?: number | null;
					/** A list of reason IDs that could be used for this slot. Only present if multiple reason IDs are requested. */
					reasonid?: number | null;
					/** The rendering provider ID. */
					renderingproviderid?: number | null;
					/** As HH:MM (where HH is the 0-23 hour and MM is the minute). This time is local to the department. */
					starttime?: string | null;
					/** A list of Appointment Type IDs that are valid to be booked in this slot. This will only be included if "New Schedule Admin" is enabled for the practice. */
					validappointmenttypeids?: number | null;
				}> | null;
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.reschedule':
		| {
				/** Detailed information about the copay for this appointment. Gives more detail than the COPAY field. Note: this information is not yet available in all practices, we are rolling this out slowly. */
				appointmentcopay?: {
					/** Copay payments that have already been collected for this specific appointment. */
					collectedforappointment?: number | null;
					/** Copay payments that have already been collected for this patient, but that have not yet been applied to any specific appointment. */
					collectedforother?: number | null;
					/** The expected copay based on the patient's primary insurance and appointment type. */
					insurancecopay?: number | null;
				} | null;
				/** Appointment ID of the booked appointment */
				appointmentid?: string | null;
				/** The athenaNet appointment status. There are several possible statuses. x=cancelled. f=filled. (It can include appointments where were never checked in, even if the appointment date is in the past. It is up to a practice to cancel appointments as a no show when appropriate to do so.) o=open.… */
				appointmentstatus?: string | null;
				/** The practice-friendly (not patient friendly) name for this appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
				appointmenttype?: string | null;
				/** This is the ID for the appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
				appointmenttypeid?: string | null;
				/** As detailed in /claims, if requested. */
				claims?: Array<{
					/** The appointment ID associated with this claim. */
					appointmentid?: string | null;
					/** The provider ID of the billing provider for this claim. */
					billedproviderid?: string | null;
					/** The billed date of service. */
					billedservicedate?: string | null;
					/** The total amount billed for all services from this claim. */
					chargeamount?: string | null;
					/** The date the claim was created. */
					claimcreateddate?: string | null;
					/** athenaNet's internal ID for this claim, specific to the practice. */
					claimid?: string | null;
					/** <p>Diagnoses is an array of all diagnoses. Each entry in the array is a hash with several fields. /ccda is a better clinical representation. These fields are:</p> */
					diagnoses?: Array<{
						/** In certain cases, diagnoses may be added and then removed from a particular claim. In normal circumstances, this will be false. However, if a diagnosis was removed, this will be true. */
						deleteddiagnosis?: string | null;
						/** The category for this diagnosis. */
						diagnosiscategory?: string | null;
						/** Either ICD9 or ICD10. */
						diagnosiscodeset?: string | null;
						/** A description of this diagnosis. */
						diagnosisdescription?: string | null;
						/** A unique ID related to this diagnosis. */
						diagnosisid?: string | null;
						/** The raw ICD-9 code. This will migrate to ICD-10 in the future. */
						diagnosisrawcode?: string | null;
					}> | null;
					/** The status and notes of a responsible payer. This payer is the patient. */
					patientpayer?: string | null;
					/** The status and notes of a responsible payer. This payer is the primary insurace. */
					primaryinsurancepayer?: string | null;
					/** <p>Procedures is an array of all procedures. /ccda is a better clinical representation. These fields are:</p> */
					procedures?: Array<{
						/** The total amount expected from payer for all services from this procedure. */
						allowableamount?: string | null;
						/** The maximum amount expected from payer for all services from this procedure. */
						allowablemax?: string | null;
						/** The minimum amount expected from payer for all services from this procedure. */
						allowablemin?: string | null;
						/** The amount charged for this procedure. */
						chargeamount?: string | null;
						/** The category name associated with this procedure. */
						procedurecategory?: string | null;
						/** The CPT code associated with this procedure. */
						procedurecode?: string | null;
						/** A description of this procedure. */
						proceduredescription?: string | null;
						/** The ID of the last transaction associated with the claim. */
						transactionid?: string | null;
					}> | null;
					/** The referring provider ID for this claim. See /referringproviders. This is not the same as the ID from the /providers call. */
					referringproviderid?: number | null;
					/** The status and notes of a responsible payer. This payer is the secondary insurace. */
					secondaryinsurancepayer?: string | null;
					/** A hash of ids ("transactionid") to amounts; these should sum to the chargeamount. Please note that this has been deprecated in lieu of the data being available in the procedures section. */
					transactiondetails?: string | null;
					/** A unique ID for the primary transaction this claim represents. May be useful for debugging. */
					transactionid?: string | null;
				}> | null;
				/** Expected copay for this appointment. Based on the appointment type, the patient's primary insurance, and any copays collected. To see the amounts used in this calculated value, see the APPOINTMENTCOPAY fields. */
				copay?: string | null;
				/** The appointment date. */
				date?: string | null;
				departmentid?: string | null;
				/** In minutes */
				duration?: number | null;
				/** If true, this appointment slot is frozen */
				frozen?: boolean | null;
				/** This is the raw provider ID that should be used ONLY if using this appointment in conjunction with an HL7 message and with athenahealth's prior guidance. It is only available in some situations. */
				hl7providerid?: number | null;
				/** As detailed in /patients, if requested. */
				patient?: string | null;
				/** The patient-friendly name for this appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
				patientappointmenttypename?: string | null;
				/** The athenaNet patient ID for this appointment */
				patientid?: string | null;
				providerid?: string | null;
				/** The referring provider ID. */
				referringproviderid?: string | null;
				/** The rendering provider ID. */
				renderingproviderid?: string | null;
				/** When an appointment is rescheduled, this is the ID of the replacement appointment. */
				rescheduledappointmentid?: string | null;
				/** The timestamp when the appointment started the check in process. If this is set while an appointment is still in status 'f', it means that the check-in process has begun but is not yet completed. */
				startcheckin?: string | null;
				/** As HH:MM (where HH is the 0-23 hour and MM is the minute). This time is local to the department. */
				starttime?: string | null;
				/** The timestamp when the check-in process was finished for this appointment. */
				stopcheckin?: string | null;
				/** The timestamp when the process was finished for this appointment. */
				stopexamdatetime?: string | null;
				/** The timestamp when the sign-off process was finished for this appointment. The STOPSIGNOFF property will only be visible if the following rollout toggle is ENABLED : CLUCT_315_MDP_UCTB */
				stopsignoff?: string | null;
				/** The supervising provider ID. */
				supervisingproviderid?: string | null;
				/** Urgent flag for the appointment. */
				urgent?: boolean | null;
				/** An array of expected procedure codes attached to this appointment. */
				useexpectedprocedurecodes?: Array<{
					/** The ID of the code. */
					procedurecode?: string | null;
					/** The description of the code. */
					procedurecodedescription?: string | null;
				}> | null;
				/** Visit Id of the appointment. */
				visitid?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.setFrozen':
		| {
				/** Count of booked appointments that were affected by the freeze/unfreeze operation. */
				appointmentsaffected?: number | null;
				/** Count of booked appointments found. Only returned when INCLUDEOVERLAPPING or EXCLUDEBOOKEDAPPOINTMENTS parameters are used. */
				appointmentsfound?: number | null;
				/** If success is not true, this will detail the error that occurred. */
				errormessage?: string | null;
				/** Count of open slots that were affected by the freeze/unfreeze operation. */
				slotsaffected?: number | null;
				/** Count of open slots found. */
				slotsfound?: number | null;
				/** Returns true if the call to freeze/unfreeze appointment was successful. */
				success?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.startCheckIn':
		| {
				/** Debugging text in case of failure. */
				message?: string | null;
				/** Indicates that this call was successful. Processing should still continue even if there was an error with this call. Generally, this will only be false if the appointment is in a good state to start the process, but the startcheckin call was already used. Other errors may occur, similar to… */
				success?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.updateBooked':
		| {
				/** This subroutine will return 1 on success, and will otherwise return an error message. */
				status?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.updateConfirmation':
		| {
				/** Whether the operation was successful. */
				success?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'departments.checkInRequired':
		| {
				fieldlist?: Array<string> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'departments.get':
		| Array<{
				/** The address for this department. */
				address?: string | null;
				/** The address (line 2) for this department. */
				address2?: string | null;
				/** The chart sharing group ID puts departments (that are enabled for Clinicals) into groups with regards to clinical information. Any chart related GET calls with department IDs that are in the same chart sharing group generally return the same set of information. For example, if department IDs 1… */
				chartsharinggroupid?: string | null;
				/** The city for this department. */
				city?: string | null;
				/** This is the department's fax number for receiving orders. */
				clinicalproviderfax?: string | null;
				/** Is Clinicals turned on for this department. Possible values are "ON", "OFF", "DOCUMENTSONLY" (which means that they accept documents, but generally not doing encounters in Clinicals) or "ADMINONLY" which for most purposes is the same as "OFF", though means that it is in the middle of implementation. */
				clinicals?: string | null;
				/** The ID of the patient-facing brand this department belongs to. */
				communicatorbrandid?: string | null;
				/** An array of credit card types accepted in this department (for retail transactions). If not present, credit cards can not be processed for this department for retail transactions. */
				creditcardtypes?: string | null;
				/** The department ID. This ID is local to each practice. */
				departmentid?: string | null;
				/** Set to true if this practice does not observe daylight savings time. */
				doesnotobservedst?: boolean | null;
				ecommercecreditcardtypes?: Array<string> | null;
				/** This is the department's fax number. Sometimes this is not configured even though the department can receive faxes. This happens when the main clinical provider has their fax number set up but the department does not. You should check both this field and the "clinicalproviderfax" field when… */
				fax?: string | null;
				/** This is the Federal Tax id number. */
				federaltaxid?: string | null;
				/** Flag denoting if this department is a hospital department. */
				ishospitaldepartment?: boolean | null;
				/** The latitude may be set by the practice to correct any bad public mapping data. In degrees, with a decimal component. */
				latitude?: string | null;
				/** The longitude may be set by the practice to correct any bad public mapping data. In degrees, with a decimal component. */
				longitude?: string | null;
				/** Should medication history consent be asked in this practice. This is a practice-wide setting at the end of the day; if it is on for one Clinicals department (of status "ON"), it will be on for all Clinicals departments. */
				medicationhistoryconsent?: boolean | null;
				/** The department's name. */
				name?: string | null;
				/** For a year long payment contract, the practice's suggested maximum amount for this department. */
				oneyearcontractmax?: string | null;
				/** The patient-friendly name for this department, if set by the practice. */
				patientdepartmentname?: string | null;
				/** This number is not always patient-facing; it may be a "back line". */
				phone?: string | null;
				/** Is this department a "facility" or not */
				placeofservicefacility?: boolean | null;
				/** An athena-internal ID for the type of service location (e.g. office vs. hospital) */
				placeofservicetypeid?: string | null;
				/** The name describing the type of service location (e.g. office vs. hospital) */
				placeofservicetypename?: string | null;
				/** The URL for the practice or the portal, if available, for this department. This may be the practice's website where they have a link to the portal. */
				portalurl?: string | null;
				/** The ID of the financial group this department belongs to. Not all practices have distinct financial groups. */
				providergroupid?: string | null;
				/** The name of the financial group this department belongs to. Not all practices have distinct financial groups. */
				providergroupname?: string | null;
				/** If providerlist is passed in (set to true), a list of provider IDs */
				providerlist?: string | null;
				/** Indicates if this is a department where billable services are performed (i.e. a department where you can create claims). */
				servicedepartment?: boolean | null;
				/** For a single appointment payment contract, the practice's suggested maximum amount for this department. */
				singleappointmentcontractmax?: string | null;
				/** The state for this department. */
				state?: string | null;
				/** The timezone for this department, offset from UTC/GMT. */
				timezone?: number | null;
				/** Timezone name of the department. */
				timezonename?: string | null;
				/** The "normal" timezone offset from UTC/GMT. The "timezone" combines this and "doesnotobservedst". During daylight savings, this is 1 less than "timezone". */
				timezoneoffset?: number | null;
				/** This is the name of type of bill for the department. */
				typeofbill?: string | null;
				/** The zip code for this department. */
				zip?: string | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'departments.list':
		| {
				departments?: Array<{
					/** The address for this department. */
					address?: string | null;
					/** The address (line 2) for this department. */
					address2?: string | null;
					/** The chart sharing group ID puts departments (that are enabled for Clinicals) into groups with regards to clinical information. Any chart related GET calls with department IDs that are in the same chart sharing group generally return the same set of information. For example, if department IDs 1… */
					chartsharinggroupid?: string | null;
					/** The city for this department. */
					city?: string | null;
					/** This is the department's fax number for receiving orders. */
					clinicalproviderfax?: string | null;
					/** Is Clinicals turned on for this department. Possible values are "ON", "OFF", "DOCUMENTSONLY" (which means that they accept documents, but generally not doing encounters in Clinicals) or "ADMINONLY" which for most purposes is the same as "OFF", though means that it is in the middle of implementation. */
					clinicals?: string | null;
					/** The ID of the patient-facing brand this department belongs to. */
					communicatorbrandid?: string | null;
					creditcardtypes?: Array<string> | null;
					/** The department ID. This ID is local to each practice. */
					departmentid?: string | null;
					/** Set to true if this practice does not observe daylight savings time. */
					doesnotobservedst?: boolean | null;
					ecommercecreditcardtypes?: Array<string> | null;
					/** This is the department's fax number. Sometimes this is not configured even though the department can receive faxes. This happens when the main clinical provider has their fax number set up but the department does not. You should check both this field and the "clinicalproviderfax" field when… */
					fax?: string | null;
					/** This is the Federal Tax id number. */
					federaltaxid?: string | null;
					/** Flag denoting if this department is a hospital department. */
					ishospitaldepartment?: boolean | null;
					/** The latitude may be set by the practice to correct any bad public mapping data. In degrees, with a decimal component. */
					latitude?: string | null;
					/** The longitude may be set by the practice to correct any bad public mapping data. In degrees, with a decimal component. */
					longitude?: string | null;
					/** Should medication history consent be asked in this practice. This is a practice-wide setting at the end of the day; if it is on for one Clinicals department (of status "ON"), it will be on for all Clinicals departments. */
					medicationhistoryconsent?: boolean | null;
					/** The department's name. */
					name?: string | null;
					/** For a year long payment contract, the practice's suggested maximum amount for this department. */
					oneyearcontractmax?: string | null;
					/** The patient-friendly name for this department, if set by the practice. */
					patientdepartmentname?: string | null;
					/** This number is not always patient-facing; it may be a "back line". */
					phone?: string | null;
					/** Is this department a "facility" or not */
					placeofservicefacility?: boolean | null;
					/** An athena-internal ID for the type of service location (e.g. office vs. hospital) */
					placeofservicetypeid?: string | null;
					/** The name describing the type of service location (e.g. office vs. hospital) */
					placeofservicetypename?: string | null;
					/** The URL for the practice or the portal, if available, for this department. This may be the practice's website where they have a link to the portal. */
					portalurl?: string | null;
					/** The ID of the financial group this department belongs to. Not all practices have distinct financial groups. */
					providergroupid?: string | null;
					/** The name of the financial group this department belongs to. Not all practices have distinct financial groups. */
					providergroupname?: string | null;
					/** If providerlist is passed in (set to true), a list of provider IDs */
					providerlist?: string | null;
					/** Indicates if this is a department where billable services are performed (i.e. a department where you can create claims). */
					servicedepartment?: boolean | null;
					/** For a single appointment payment contract, the practice's suggested maximum amount for this department. */
					singleappointmentcontractmax?: string | null;
					/** The state for this department. */
					state?: string | null;
					/** The timezone for this department, offset from UTC/GMT. */
					timezone?: number | null;
					/** Timezone name of the department. */
					timezonename?: string | null;
					/** The "normal" timezone offset from UTC/GMT. The "timezone" combines this and "doesnotobservedst". During daylight savings, this is 1 less than "timezone". */
					timezoneoffset?: number | null;
					/** This is the name of type of bill for the department. */
					typeofbill?: string | null;
					/** The zip code for this department. */
					zip?: string | null;
				}> | null;
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'patients.get':
		| Array<{
				/** Patient's address - 1st line */
				address1?: string | null;
				/** Patient's address - 2nd line */
				address2?: string | null;
				/** Used to identify this patient as an agricultural worker. Only settable if client has Social Determinant fields turned on. */
				agriculturalworker?: string | null;
				/** For patients that are agricultural workers, identifies the type of worker. Only settable if client has Social Determinant fields turned on. */
				agriculturalworkertype?: string | null;
				allpatientstatuses?: Array<{
					/** The ID of a department that this patient is registered in. */
					departmentid?: number | null;
					/** The "primary" provider for this patient, if set. */
					primaryproviderid?: string | null;
					/** The "status" of the patient, one of active, inactive, prospective, or deleted. */
					status?: string | null;
				}> | null;
				/** Alternate first name that differs from legal name. */
				altfirstname?: string | null;
				/** Sex that this patient was assigned at birth. */
				assignedsexatbirth?: string | null;
				/** List of balances owed by the patient, broken down by provider (financial) group. */
				balances?: Array<{
					/** Balance for this provider group. */
					balance?: string | null;
					/** Indicates whether the balance is associated with a contract, payment plan, or collections agency. */
					cleanbalance?: boolean | null;
					/** The outstanding amount associated with a collections agency. */
					collectionsbalance?: string | null;
					/** Active credit card contracts directly linked to claims with outstanding patient balances. */
					contracts?: Array<{
						/** The available balance on this contract. */
						availablebalance?: string | null;
						/** The type of contract. For example, "ONEYEAR," */
						contractclass?: string | null;
						/** The maximum allowed amount for this contract. */
						maxamount?: string | null;
					}> | null;
					/** Comma separated list of department IDs that belong to this group */
					departmentlist?: string | null;
					/** The outstanding amount associated with a payment plan. */
					paymentplanbalance?: string | null;
					/** Athena ID for this financial group. */
					providergroupid?: number | null;
				}> | null;
				/** The patient's preference for care summary delivery. */
				caresummarydeliverypreference?: string | null;
				/** Patient's city */
				city?: string | null;
				/** Claim level details on patient balances. (This is only included when SHOWBALANCEDETAILS is set.) */
				claimbalancedetails?: Array<{
					/** Information related to claims for the patient. */
					claimdetails?: Array<{
						/** The amount billed for the claim. */
						amount?: number | null;
						/** Detailed information on charges associated with the claim. */
						chargeleveldetail?: Array<{
							/** The billed amount for the charge. */
							amount?: number | null;
							/** Description of the service. */
							description?: string | null;
							/** The athenaNet ID of the charge. */
							id?: number | null;
							/** The CPT code associated with this charge. */
							procedurecode?: string | null;
							/** The modifiers for the procedure code. */
							procedurecodeothermodifier?: string | null;
							/** The procedure code that would be submitted as part of the claim. */
							procedurecodesubmitted?: string | null;
							/** Date of service for the charge. */
							servicedate?: string | null;
							/** Detailed information on transactions associated with the charge. */
							transactions?: Array<{
								/** The amount associated with the transaction. */
								amount?: number | null;
								/** The date of the transaction. */
								date?: string | null;
								/** Information related to the type of transaction. (For example, a co-pay.). */
								description?: number | null;
								/** The epayment ID of the payment receipt associated with this payment transaction. Applicable only for e-payments. */
								epaymentid?: number | null;
								/** The athenaNet ID of the transaction. */
								id?: number | null;
								/** The party responsible for the parent charge of this transaction. For example, '1' (primary), '2' (secondary), or 'p' (patient). */
								transfertype?: string | null;
								/** The type of the transaction. For charge, payment, adjustment, etc. */
								type?: string | null;
							}> | null;
						}> | null;
						/** The ID of the claim. */
						claimid?: number | null;
						/** Indicates whether the balance is associated with a contract or payment plan. */
						cleanbalance?: boolean | null;
						/** The ID of the department where the service was rendered. */
						departmentid?: number | null;
						/** The outstanding amount owed by the patient. */
						patientbalance?: number | null;
						/** The date the service was rendered. */
						servicedate?: string | null;
						/** The ID of the supervising provider who rendered the service. */
						supervisingproviderid?: number | null;
					}> | null;
					/** Comma separated list of department IDs that belong to this provider group */
					departmentids?: string | null;
					/** The ID of the provider group for the claim. */
					providergroupid?: number | null;
				}> | null;
				/** Gives the confidentiality code for the patient. */
				confidentialitycode?: string | null;
				/** The flag is used to record the consent of a patient to receive automated calls per FCC requirements. The requested legal language is 'Entry of any telephone contact number constitutes written consent to receive any automated, prerecorded, and artificial voice telephone calls initiated by the… */
				consenttocall?: boolean | null;
				/** The flag is used to record the consent of a patient to receive text messages per FCC requirements. In order for this to be true, a valid mobile phone number must be set and the practice setting "Hide SMS Opt-in option" must be set to Off. */
				consenttotext?: boolean | null;
				/** Emergency contact home phone. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify patient identity and for using this data in… */
				contacthomephone?: string | null;
				/** Emergency contact mobile phone. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify patient identity and for using this data in… */
				contactmobilephone?: string | null;
				/** The name of the (emergency) person to contact about the patient. The contactname, contactrelationship, contacthomephone, and contactmobilephone fields are all related to the emergency contact for the patient. They are NOT related to the contractpreference_* fields. */
				contactname?: string | null;
				/** The MU-required field for "preferred contact method". This is not used by any automated systems. */
				contactpreference?: string | null;
				/** If set, the patient has indicated a preference to get or not get "announcement" communications delivered via email. Note that this will not be present if the practice or patient has not set it.For completeness, turning email off is supported via the API, but it is discouraged. When email is off,… */
				contactpreference_announcement_email?: boolean | null;
				/** If set, the patient has indicated a preference to get or not get "announcement" communications delivered via phone. Note that this will not be present if the practice or patient has not set it. */
				contactpreference_announcement_phone?: boolean | null;
				/** If set, the patient has indicated a preference to get or not get "announcement" communications delivered via SMS. Note that this will not be present if the practice or patient has not set it.For SMS, there is specific terms of service language that must be used when displaying this as an option… */
				contactpreference_announcement_sms?: boolean | null;
				/** If set, the patient has indicated a preference to get or not get "appointment" communications delivered via email. Note that this will not be present if the practice or patient has not set it.For completeness, turning email off is supported via the API, but it is discouraged. When email is off,… */
				contactpreference_appointment_email?: boolean | null;
				/** If set, the patient has indicated a preference to get or not get "appointment" communications delivered via phone. Note that this will not be present if the practice or patient has not set it. */
				contactpreference_appointment_phone?: boolean | null;
				/** If set, the patient has indicated a preference to get or not get "appointment" communications delivered via SMS. Note that this will not be present if the practice or patient has not set it.For SMS, there is specific terms of service language that must be used when displaying this as an option… */
				contactpreference_appointment_sms?: boolean | null;
				/** If set, the patient has indicated a preference to get or not get "billing" communications delivered via email. Note that this will not be present if the practice or patient has not set it.For completeness, turning email off is supported via the API, but it is discouraged. When email is off,… */
				contactpreference_billing_email?: boolean | null;
				/** If set, the patient has indicated a preference to get or not get "billing" communications delivered via phone. Note that this will not be present if the practice or patient has not set it. */
				contactpreference_billing_phone?: boolean | null;
				/** If set, the patient has indicated a preference to get or not get "billing" communications delivered via SMS. Note that this will not be present if the practice or patient has not set it.For SMS, there is specific terms of service language that must be used when displaying this as an option to be… */
				contactpreference_billing_sms?: boolean | null;
				/** If set, the patient has indicated a preference to get or not get "lab" communications delivered via email. Note that this will not be present if the practice or patient has not set it.For completeness, turning email off is supported via the API, but it is discouraged. When email is off, patients… */
				contactpreference_lab_email?: boolean | null;
				/** If set, the patient has indicated a preference to get or not get "lab" communications delivered via phone. Note that this will not be present if the practice or patient has not set it. */
				contactpreference_lab_phone?: boolean | null;
				/** If set, the patient has indicated a preference to get or not get "lab" communications delivered via SMS. Note that this will not be present if the practice or patient has not set it.For SMS, there is specific terms of service language that must be used when displaying this as an option to be… */
				contactpreference_lab_sms?: boolean | null;
				/** Emergency contact relationship (one of SPOUSE, PARENT, CHILD, SIBLING, FRIEND, COUSIN, GUARDIAN, OTHER) */
				contactrelationship?: string | null;
				/** Patient's country code */
				countrycode?: string | null;
				/** Patient's country code (ISO 3166-1) */
				countrycode3166?: string | null;
				/** Same as /patients/{patientid}/customfields call, but without the department ID. Depending on setup, and only in large practices, the custom field values may or may not be the same between departments. If this is a concern, using the /patients/{patientid}/customfields call is preferred. Only for… */
				customfields?: Array<{
					/** Corresponds to the /customfields customfieldid. */
					customfieldid?: string | null;
					/** For a non-select custom field, the value. */
					customfieldvalue?: string | null;
					/** For a select custom field, the selectid value (from /customfield's selectlist). */
					optionid?: string | null;
				}> | null;
				/** If present, the date on which a patient died. */
				deceaseddate?: string | null;
				/** The NCPDP ID of the patient's preferred pharmacy. See http://www.ncpdp.org/ for details. Note: if updating this field, please make sure to have a CLINICALORDERTYPEGROUPID field as well. */
				defaultpharmacyncpdpid?: string | null;
				/** Primary (registration) department ID. */
				departmentid?: string | null;
				/** Includes Patients privacy information */
				detailedprivacyinfo?: {
					/** the number of checkboxes configured at the practice */
					checkboxesconfigured?: number | null;
					/** a hashref with the insured signature info */
					insuredsignature?: {
						/** the number of checkboxes configured at the practice */
						insuredsignatureeffectivedate?: string | null;
						/** Insured signatures expiration date */
						insuredsignatureexpirationdate?: string | null;
						/** Insured signature on the file */
						isinsuredsignatureonfile?: boolean | null;
					} | null;
					/** a hashref with the insured signature info */
					patientsignature?: {
						/** Patient signature on the file */
						ispatientsignatureonfile?: boolean | null;
						/** Patient signature effective date */
						patientsignatureeffectivedate?: string | null;
						/** Patient signatures expiration date */
						patientsignatureexpirationdate?: string | null;
					} | null;
					/** a hashref with the privacynotice info */
					privacynotice?: {
						/** Privacy notice on the file */
						isprivacynoticeonfile?: boolean | null;
						/** Privacy notice given date */
						privacynoticegivendate?: string | null;
						/** Privacy notice not given note */
						privacynoticenotgivennote?: string | null;
						/** Privacy notice not given reason */
						privacynoticenotgivenreason?: string | null;
					} | null;
				} | null;
				/** Patient's DOB (mm/dd/yyyy) */
				dob?: string | null;
				/** Warning! This patient will not receive any communication from the practice if this field is set to true. */
				donotcall?: boolean | null;
				/** True if the patient has a driver's license uploaded */
				driverslicense?: boolean | null;
				/** The expiration date of the patient's driver's license. */
				driverslicenseexpirationdate?: string | null;
				/** The state of the patient's driver's license. This is in the form of a 2 letter state code. */
				driverslicensestateid?: string | null;
				/** The URL to the patient's driver's license */
				driverslicenseurl?: string | null;
				/** Patient's email address. 'declined' can be used to indicate just that. */
				email?: string | null;
				/** True if email exists. False if patient declined. Null if status is unknown. */
				emailexists?: boolean | null;
				/** The patient's employer's address. */
				employeraddress?: string | null;
				/** The patient's employer's city. */
				employercity?: string | null;
				/** The patient's employer's fax. */
				employerfax?: string | null;
				/** The patient's employer's ID (from /employers call) */
				employerid?: string | null;
				/** The patient's employer's name. */
				employername?: string | null;
				/** The patient's employer's phone number. Normally, this is set by setting employerid. However, setting this value can be used to override this on an individual patient. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be… */
				employerphone?: string | null;
				/** The patient's employer's state. */
				employerstate?: string | null;
				/** The patient's employer's zip. */
				employerzip?: string | null;
				/** Ethnicity of the patient, using the 2.16.840.1.113883.5.50 codeset. See http://www.hl7.org/implement/standards/fhir/terminologies-v3.html Special case: use "declined" to indicate that the patient declined to answer. */
				ethnicitycode?: string | null;
				ethnicitycodes?: Array<string> | null;
				/** The first appointment for this patient, excluding cancelled or no-show appointments. (mm/dd/yyyy h24:mi) */
				firstappointment?: string | null;
				/** Patient's first name */
				firstname?: string | null;
				/** Gender with which this patient identifies. */
				genderidentity?: string | null;
				/** If a patient does not identify with any prescribed gender identity choice, this field stores the patient-provided description of gender identity. */
				genderidentityother?: string | null;
				/** Guarantor's address */
				guarantoraddress1?: string | null;
				/** Guarantor's address - line 2 */
				guarantoraddress2?: string | null;
				/** The address of the guarantor is the same as the patient. */
				guarantoraddresssameaspatient?: boolean | null;
				/** Guarantor's city */
				guarantorcity?: string | null;
				/** Guarantor's country code */
				guarantorcountrycode?: string | null;
				/** Guarantor's country code (ISO 3166-1) */
				guarantorcountrycode3166?: string | null;
				/** Guarantor's DOB (mm/dd/yyyy) */
				guarantordob?: string | null;
				/** Guarantor's email address */
				guarantoremail?: string | null;
				/** The guaranror's employer's ID (from /employers call) */
				guarantoremployerid?: string | null;
				/** Guarantor's first name */
				guarantorfirstname?: string | null;
				/** Guarantor's last name */
				guarantorlastname?: string | null;
				/** Guarantor's middle name */
				guarantormiddlename?: string | null;
				/** Guarantor's phone number. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify patient identity and for using this data in accordance… */
				guarantorphone?: string | null;
				/** The guarantor's relationship to the patient */
				guarantorrelationshiptopatient?: string | null;
				/** Guarantor's state (2 letter abbreviation) */
				guarantorstate?: string | null;
				/** Guarantor's name suffix */
				guarantorsuffix?: string | null;
				/** Guarantor's zip */
				guarantorzip?: string | null;
				/** The first name of the patient's guardian. */
				guardianfirstname?: string | null;
				/** The last name of the patient's guardian. */
				guardianlastname?: string | null;
				/** The middle name of the patient's guardian. */
				guardianmiddlename?: string | null;
				/** The suffix of the patient's guardian. */
				guardiansuffix?: string | null;
				/** Set to false if a client has declined a phone number. */
				hasmobile?: boolean | null;
				/** If the patient is homebound, this is true. */
				homebound?: boolean | null;
				/** Used to identify this patient as homeless. Only settable if client has Social Determinant fields turned on. */
				homeless?: string | null;
				/** For patients that are homeless, provides more detail regarding the patient's homeless situation. Only settable if client has Social Determinant fields turned on. */
				homelesstype?: string | null;
				/** The patient's home phone number. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify patient identity and for using this data in… */
				homephone?: string | null;
				/** Industry of the patient. The full set of supported codes can be found using the GET '/industries' endpoint. */
				industrycode?: string | null;
				/** List of active patient insurance packages. Only shown for a single patient and if SHOWINSURANCE is set. */
				insurances?: Array<{
					/** CASE POLICY FIELD - Fax for the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
					adjusterfax?: string | null;
					/** CASE POLICY FIELD - First name of the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
					adjusterfirstname?: string | null;
					/** CASE POLICY FIELD - Last name of the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
					adjusterlastname?: string | null;
					/** CASE POLICY FIELD - Phone number/other contact info for the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
					adjusterphone?: string | null;
					/** CASE POLICY FIELD - Boolean field indicating if another party was responsible for this accident. */
					anotherpartyresponsible?: boolean | null;
					/** CASE POLICY FIELD - Two-letter abbreviation for the state in which the auto accident took place. Only meaningful for auto insurance case policies. */
					autoaccidentstate?: string | null;
					/** The date in which the insurance was marked cancelled. */
					cancelled?: string | null;
					/** BETA FIELD: The username of the user who cancelled this insurance in athenanet. */
					cancelledby?: string | null;
					/** CASE POLICY FIELD - Date of the injury. Required for auto insurance, legal, and worker's comp case policies. */
					caseinjurydate?: string | null;
					/** CASE POLICY FIELD - The name of this type of case policy. */
					casepolicytypename?: string | null;
					/** Status ID of current CCM enrollment. */
					ccmstatusid?: number | null;
					/** The name of current CCM enrollment status. */
					ccmstatusname?: string | null;
					/** The coinsurance percentage for this insurance. If you've just POSTed a new insurance you will have to wait for the auto eligbility check before this field populates. */
					coinsurancepercent?: number | null;
					/** Gives the confidentiality code for the patient. */
					confidentialitycode?: string | null;
					/** Details about the copays for this insurance package. If you've just POSTed a new insurance you will have to wait for the auto eligbility check before these populate. */
					copays?: Array<{
						/** The amount of the copay. */
						copayamount?: string | null;
						/** What the copay amount applies to. */
						copaytype?: number | null;
					}> | null;
					/** Details about the coverage type for this insurance package. This information is available according to the access level from the session user. */
					coveragetype?: Array<{
						/** Coverage type code for this insurance. */
						coveragetypecode?: number | null;
						/** Coverage type description for this insurance. */
						coveragetypedescription?: string | null;
					}> | null;
					/** BETA FIELD: The date in which the insurance was created. */
					created?: string | null;
					/** BETA FIELD: The username of the user who created this insurance in athenanet. */
					createdby?: string | null;
					/** BETA FIELD: The athenaNet insurance notes added while cancelling the insurance. */
					deletednote?: string | null;
					/** CASE POLICY FIELD - A description of the injury. Only available for auto insurance and worker's comp case policies. */
					descriptionofinjury?: string | null;
					/** Date the eligibility was last checked. */
					eligibilitylastchecked?: string | null;
					/** The message, usually from our engine, of the eligibility check. */
					eligibilitymessage?: string | null;
					/** The source of the current status. Athena is our eligibility engine. */
					eligibilityreason?: string | null;
					/** Current eligibility status of this insurance package. */
					eligibilitystatus?: string | null;
					/** The employer ID associated with the patient's insurance. */
					employerid?: string | null;
					/** Date the insurance expires. */
					expirationdate?: string | null;
					/** CASE POLICY FIELD - See documentation for ICD9CODES. */
					icd10codes?: Array<string> | null;
					/** CASE POLICY FIELD - A list of ICD9 accepted diagnosis codes. Only available for worker's comp case policies. */
					icd9codes?: Array<number> | null;
					/** CASE POLICY FIELD - Text field for describing the injured body part. Only available for auto insurance and worker's comp case policies. */
					injuredbodypart?: string | null;
					/** CASE POLICY FIELD - The auto insurance claim number or the worker's comp claim number. */
					insuranceclaimnumber?: string | null;
					/** The athena insurance policy ID. */
					insuranceid?: string | null;
					/** The insurance policy ID number (as presented on the insurance card itself). */
					insuranceidnumber?: string | null;
					/** Address 1 for the AthenaNet insurance Package. */
					insurancepackageaddress1?: string | null;
					/** Address 2 for the AthenaNet insurance Package. */
					insurancepackageaddress2?: string | null;
					/** City for the AthenaNet insurance Package. */
					insurancepackagecity?: string | null;
					/** The athenaNet insurance package ID. */
					insurancepackageid?: number | null;
					/** Insurance Package Payer ID (EMC Code) */
					insurancepackagepayerid?: string | null;
					/** State of the AthenaNet insurance package */
					insurancepackagestate?: string | null;
					/** Zip code of the AthenaNet insurance package */
					insurancepackagezip?: string | null;
					/** BETA FIELD: Name of the payer specific insurance package. */
					insurancepayername?: string | null;
					/** The phone number for the insurance company. Note: This defaults to the insurance package phone number. If this is set, it will override it. Likewise if blanked out, it will go back to default. */
					insurancephone?: string | null;
					/** Superpackagename of the specific insurance package. */
					insuranceplandisplayname?: string | null;
					/** Name of the specific insurance package. */
					insuranceplanname?: string | null;
					/** The full name of the insurance policy holder. */
					insurancepolicyholder?: string | null;
					/** The first address line of the insurance policy holder. */
					insurancepolicyholderaddress1?: string | null;
					/** The second address line of the insurance policy holder. */
					insurancepolicyholderaddress2?: string | null;
					/** The city of the insurance policy holder. */
					insurancepolicyholdercity?: string | null;
					/** The country code (3 letter) of the insurance policy holder. */
					insurancepolicyholdercountrycode?: string | null;
					/** The <a href="http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO 3166</a> country code of the insurance policy holder. */
					insurancepolicyholdercountryiso3166?: string | null;
					/** The DOB of the insurance policy holder (mm/dd/yyyy). */
					insurancepolicyholderdob?: string | null;
					/** The first name of the insurance policy holder. Except for self-pay, required for new policies. */
					insurancepolicyholderfirstname?: string | null;
					/** The last name of the insurance policy holder. Except for self-pay, required for new policies. */
					insurancepolicyholderlastname?: string | null;
					/** The middle name of the insurance policy holder. */
					insurancepolicyholdermiddlename?: string | null;
					/** The sex of the insurance policy holder. Except for self-pay, required for new policies. */
					insurancepolicyholdersex?: string | null;
					/** The SSN of the insurance policy holder. If set, it should be either 9 digits or masked 9 chars(* followed by digits). */
					insurancepolicyholderssn?: string | null;
					/** The state of the insurance policy holder. */
					insurancepolicyholderstate?: string | null;
					/** The suffix of the insurance policy holder. */
					insurancepolicyholdersuffix?: string | null;
					/** The zip of the insurance policy holder. */
					insurancepolicyholderzip?: string | null;
					/** The athenaNet insurance product type. */
					insuranceproducttype?: string | null;
					/** Type of insurance. E.g., Medicare Part B, Group Policy, HMO, etc. */
					insurancetype?: string | null;
					/** The ID of the entity type for this insurance. */
					insuredentitytypeid?: number | null;
					/** The insurance policy ID number of insured. */
					insuredidnumber?: string | null;
					insuredpcp?: string | null;
					/** The primary care physician ID that is associated with the insurance. */
					insuredpcpid?: number | null;
					/** The national provider id of the primary care physcian assicated with the insurance. */
					insuredpcpnpi?: number | null;
					/** The referring provider that is associated with the insurance. */
					insuredreferringprovider?: string | null;
					/** The referring provider ID that is associated with the insurance. */
					insuredreferringproviderid?: number | null;
					/** Insurance category / company internal ID */
					ircid?: number | null;
					/** Insurance category / company. E.g., United Healthcare, BCBS-MA, etc. */
					ircname?: string | null;
					/** Date the insurance was issued. */
					issuedate?: string | null;
					/** Date on which patient record was last updated. */
					lastupdated?: string | null;
					/** User who last updated the patient record. */
					lastupdatedby?: string | null;
					/** The athenaNet insurance notes. */
					note?: string | null;
					/** BETA FIELD: Expiration date of insurance package. */
					packageexpirationdate?: string | null;
					/** BETA FIELD: The payment plan id associated with patient's insurance. */
					paymentplanid?: number | null;
					/** BETA FIELD: The insurance package id of pending insurance package. */
					pendinginsurancepackageid?: number | null;
					/** BETA FIELD: The insurance package name of pending insurance package. */
					pendinginsurancepackagename?: string | null;
					/** The insurance group number. This is sometimes present on an insurance card. */
					policynumber?: string | null;
					/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to an auto accident. */
					relatedtoautoaccident?: boolean | null;
					/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to the patient's employer. */
					relatedtoemployment?: boolean | null;
					/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to another accident. Only available for worker's comp case policies. */
					relatedtootheraccident?: boolean | null;
					/** This patient's relationship to the policy holder (text). */
					relationshiptoinsured?: string | null;
					/** This patient's relationship to the policy holder (as an ID). See <a href="/workflows/patient-relationship-mapping">the mapping</a>. */
					relationshiptoinsuredid?: number | null;
					/** CASE POLICY FIELD - Name for the repricer. Only available for worker's comp case policies. */
					repricername?: string | null;
					/** CASE POLICY FIELD - Phone number for the repricer. Only available for worker's comp case policies. */
					repricerphone?: string | null;
					/** 1 = primary, 2 = secondary, 3 = tertiary, etc. Must have a primary before a secondary and a secondary before a tertiary, etc. */
					sequencenumber?: number | null;
					/** If the patient is on a sliding fee plan, this is the ID of that plan. See /slidingfeeplans. */
					slidingfeeplanid?: number | null;
					/** CASE POLICY FIELD - Two-letter state abbreviation for the state this injury was reported in. Only available for worker's comp case policies. */
					stateofreportedinjury?: string | null;
					/** CASE POLICY FIELD - Worker Compensation Board Number. Only available for worker's comp case policies. */
					workcompboardnumber?: string | null;
				}> | null;
				/** Language of the patient, using the ISO 639.2 code. (http://www.loc.gov/standards/iso639-2/php/code_list.php; "T" or terminology code) Special case: use "declined" to indicate that the patient declined to answer. */
				language6392code?: string | null;
				/** The last appointment for this patient (before today), excluding cancelled or no-show appointments. (mm/dd/yyyy h24:mi) */
				lastappointment?: string | null;
				/** The last email for this patient on file. */
				lastemail?: string | null;
				/** Patient's last name */
				lastname?: string | null;
				/** Date on which patient record was last updated. */
				lastupdated?: string | null;
				/** User who last updated the patient record. */
				lastupdatedby?: string | null;
				/** 'Given showlocalpatientid is true, comma separated local patient id will be returned, if patient id is enterprise id else given patient id will be displayed.' */
				localpatientid?: string | null;
				/** Marital Status (D=Divorced, M=Married, S=Single, U=Unknown, W=Widowed, X=Separated, P=Partner) */
				maritalstatus?: string | null;
				/** The long version of the marital status. */
				maritalstatusname?: string | null;
				/** Medication history consent status. If a practice doesn't have RXHub or Surescripts enabled, this will be null */
				medicationhistoryconsentverified?: boolean | null;
				/** Patient's middle name */
				middlename?: string | null;
				/** The ID of the mobile carrier, from /mobilecarriers or the list below. */
				mobilecarrierid?: string | null;
				/** The patient's mobile phone number. On input, 'declined' can be used to indicate no number. (Alternatively, hasmobile can also be set to false. "declined" simply does this for you.) Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number… */
				mobilephone?: string | null;
				/** The patient's mother's maiden name. This is only returned when the mother's maiden name rollout is enabled. */
				mothersmaidenname?: string | null;
				/** The full name of the next of kin. */
				nextkinname?: string | null;
				/** The next of kin phone number. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify patient identity and for using this data in… */
				nextkinphone?: string | null;
				/** The next of kin relationship (one of SPOUSE, PARENT, CHILD, SIBLING, FRIEND, COUSIN, GUARDIAN, OTHER) */
				nextkinrelationship?: string | null;
				/** Notes associated with this patient. */
				notes?: string | null;
				/** Occupation of the patient. The full set of supported codes can be found using the GET '/occupations' endpoint. */
				occupationcode?: string | null;
				/** Set to true if a patient wishes to get e-statements instead of paper statements. Should only be set for patients with an email address and clients with athenaCommunicator. The language we use in the portal is, "Future billing statements will be sent to you securely via your Patient Portal… */
				onlinestatementonly?: boolean | null;
				/** Please remember to never disclose this ID to patients since it may result in inadvertant disclosure that a patient exists in a practice already. */
				patientid?: string | null;
				/** The URL to the patient photo */
				patientphotourl?: string | null;
				/** This flag is set if the patient has been given access to the portal. This may be set by the API user if a patient has been given access to the portal "by providing a preprinted brochure or flyer showing the URL where patients can access their Patient Care Summaries." The practiceinfo endpoint… */
				portalaccessgiven?: boolean | null;
				/** This flag is set if the patient's signature is on file */
				portalsignatureonfile?: boolean | null;
				/** Portal status details. See /patients/{patientid}/portalstatus for details. */
				portalstatus?: Array<{
					/** Is this patient blocked from the portal due to failed login attempts. */
					blockedfailedlogins?: boolean | null;
					/** Either "FAMILY" or "PATIENT". */
					entitytodisplay?: string | null;
					/** Is this patient's family blocked from the portal due to failed login attempts. */
					familyblockedfailedlogins?: boolean | null;
					/** Is there a family member registered with access to this patient. */
					familyregistered?: boolean | null;
					/** The last login date. */
					lastlogindate?: string | null;
					/** Either "PATIENT" or "FAMILY", the last entity who accessed this patient. */
					lastloginentity?: string | null;
					/** The privacy setting for blocking the patient from the portal is set. */
					noportal?: boolean | null;
					/** The date the patient registered for the portal. */
					portalregistrationdate?: string | null;
					/** If this patient is registered or not for the portal. */
					registered?: boolean | null;
					/** The status of the patient. Possible statuses: <li>REGISTERED: The patient is registered for the portal. <li>NOTREGISTERED: The patient is not registered for the portal. <li>FAMILYLOGIN: This patient is set up for a family member to login. <li>NOPORTAL: The privacy setting for blocking the… */
					status?: string | null;
					/** Has this patient accepted the portal's Terms and Conditions. This is a good indicator if the patient has actually logged in to the portal or simply is registered without ever having logged in. */
					termsaccepted?: boolean | null;
				}> | null;
				/** Flag determining whether or not the patient has accepted the Terms and Conditions for the patient portal. */
				portaltermsonfile?: boolean | null;
				/** Patient's poverty level (% of the Federal Poverty Level), as calculated from family size, income per pay period, pay period, and state. Typically only valued if client has Federal Poverty Level fields turned on. */
				povertylevelcalculated?: number | null;
				/** Patient's family size (used for determining poverty level). Only settable if client has Federal Poverty Level fields turned on. */
				povertylevelfamilysize?: string | null;
				/** Indicates if the patient delcines to provide "povertylevelfamilysize". Should be set to Yes if the patient declines. */
				povertylevelfamilysizedeclined?: boolean | null;
				/** Indicates if the patient delcines to provide "povertylevelincomeperpayperiod". Should be set to Yes if the patient declines. */
				povertylevelincomedeclined?: boolean | null;
				/** Patient's pay period (used for determining poverty level). Only settable if client has Federal Poverty Level fields turned on. */
				povertylevelincomepayperiod?: string | null;
				/** Patient's income per specified pay period (used for determining poverty level). Only settable if client has Federal Poverty Level fields turned on. */
				povertylevelincomeperpayperiod?: string | null;
				/** Indicates if the patient declines to provide an income range level. True if the patient declines. */
				povertylevelincomerangedeclined?: boolean | null;
				/** The patient's preferred name (i.e. nickname). */
				preferredname?: string | null;
				/** Pronoun this patient uses. */
				preferredpronouns?: string | null;
				/** The patient's previous name, if one is on file. This is only returned when the previous name rollout is enabled. */
				previousname?: {
					/** The patient's previous family (last) name. */
					familyname?: string | null;
					/** The patient's previous given (first) name. */
					givenname?: string | null;
				} | null;
				/** The IDs of the patient this one was merged from. */
				previouspatientids?: Array<number> | null;
				/** The patient's "current" department. This field is not always set by the practice. */
				primarydepartmentid?: string | null;
				/** The "primary" provider for this patient, if set. */
				primaryproviderid?: string | null;
				/** This flag is set if the patient's privacy information has been verified. Privacy information returns True if all of the items referenced in GET /patients/{patientid}/privacyinformationverified are true. Privacy information returns false if any of the items referenced in the GET… */
				privacyinformationverified?: boolean | null;
				/** Used to identify this patient as living in public housing. Only settable if client has Social Determinant fields turned on. */
				publichousing?: string | null;
				race?: Array<string> | null;
				/** The patient race hierarchical code as specified in Race & Ethnicity - CDC * (2.16.840.1.113883.1.11.14914) */
				racecode?: string | null;
				/** The patient's primary race name. See race for more complete details. */
				racename?: string | null;
				/** The referral / "how did you hear about us" ID. */
				referralsourceid?: string | null;
				/** If choosing "other" for referral source, this is the text field that can be filled out. */
				referralsourceother?: string | null;
				/** Date the patient was registered. */
				registrationdate?: string | null;
				/** Used to identify this patient as school-based health center patient. Only settable if client has Social Determinant fields turned on. */
				schoolbasedhealthcenter?: string | null;
				/** Patient's sex (M/F) */
				sex?: string | null;
				/** Sexual orientation of this patient. */
				sexualorientation?: string | null;
				/** If a patient does not identify with any prescribed sexual orientation choice, this field stores the patient-provided description of sexual orientation. */
				sexualorientationother?: string | null;
				/** The date on which the patient's consent to receive text messages as per FCC requirements was recorded. In order for this to be valid, a valid mobile phone number must be set and the practice setting 'Hide SMS Opt-in option' must be set to Off. */
				smsoptindate?: string | null;
				/** Patient's state (2 letter abbreviation) */
				state?: string | null;
				/** The "status" of the patient, one of active, inactive, prospective, or deleted. */
				status?: string | null;
				/** Patient's name suffix */
				suffix?: string | null;
				/** Set to true when this record has been marked as a test patient record. */
				testpatient?: boolean | null;
				/** Used to identify this patient as a veteran. Only settable if client has Social Determinant fields turned on. */
				veteran?: string | null;
				/** The patient's work phone number. Generally not used to contact a patient. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify… */
				workphone?: string | null;
				/** Patient's zip. Matching occurs on first 5 characters. */
				zip?: string | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'patients.list':
		| {
				/** URL for the next page of results, if any. */
				next?: string | null;
				patients?: Array<{
					/** Patient's address - 1st line */
					address1?: string | null;
					/** Patient's address - 2nd line */
					address2?: string | null;
					/** Used to identify this patient as an agricultural worker. Only settable if client has Social Determinant fields turned on. */
					agriculturalworker?: string | null;
					/** For patients that are agricultural workers, identifies the type of worker. Only settable if client has Social Determinant fields turned on. */
					agriculturalworkertype?: string | null;
					/** List of balances owed by the patient, broken down by provider (financial) group. */
					balances?: Array<{
						/** Balance for this provider group. */
						balance?: string | null;
						/** Indicates whether the balance is associated with a contract, payment plan, or collections agency. */
						cleanbalance?: boolean | null;
						/** The outstanding amount associated with a collections agency. */
						collectionsbalance?: string | null;
						/** Active credit card contracts directly linked to claims with outstanding patient balances. */
						contracts?: Array<{
							/** The available balance on this contract. */
							availablebalance?: string | null;
							/** The type of contract. For example, "ONEYEAR," */
							contractclass?: string | null;
							/** The maximum allowed amount for this contract. */
							maxamount?: string | null;
						}> | null;
						/** Comma separated list of department IDs that belong to this group */
						departmentids?: string | null;
						/** The outstanding amount associated with a payment plan. */
						paymentplanbalance?: string | null;
						/** Athena ID for this financial group. */
						providergroupid?: number | null;
					}> | null;
					/** The patient's preference for care summary delivery. */
					caresummarydeliverypreference?: string | null;
					/** Patient's city */
					city?: string | null;
					/** Claim level details on patient balances. (This is only included when SHOWBALANCEDETAILS is set.) */
					claimbalancedetails?: string | null;
					/** Gives the confidentiality code for the patient. */
					confidentialitycode?: string | null;
					/** The flag is used to record the consent of a patient to receive automated calls per FCC requirements. The requested legal language is 'Entry of any telephone contact number constitutes written consent to receive any automated, prerecorded, and artificial voice telephone calls initiated by the… */
					consenttocall?: boolean | null;
					/** The flag is used to record the consent of a patient to receive text messages per FCC requirements. In order for this to be true, a valid mobile phone number must be set and the practice setting "Hide SMS Opt-in option" must be set to Off. */
					consenttotext?: boolean | null;
					/** Emergency contact home phone. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify patient identity and for using this data in… */
					contacthomephone?: string | null;
					/** Emergency contact mobile phone. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify patient identity and for using this data in… */
					contactmobilephone?: string | null;
					/** The name of the (emergency) person to contact about the patient. The contactname, contactrelationship, contacthomephone, and contactmobilephone fields are all related to the emergency contact for the patient. They are NOT related to the contractpreference_* fields. */
					contactname?: string | null;
					/** The MU-required field for "preferred contact method". This is not used by any automated systems. */
					contactpreference?: string | null;
					/** If set, the patient has indicated a preference to get or not get "announcement" communications delivered via email. Note that this will not be present if the practice or patient has not set it.For completeness, turning email off is supported via the API, but it is discouraged. When email is off,… */
					contactpreference_announcement_email?: boolean | null;
					/** If set, the patient has indicated a preference to get or not get "announcement" communications delivered via phone. Note that this will not be present if the practice or patient has not set it. */
					contactpreference_announcement_phone?: boolean | null;
					/** If set, the patient has indicated a preference to get or not get "announcement" communications delivered via SMS. Note that this will not be present if the practice or patient has not set it.For SMS, there is specific terms of service language that must be used when displaying this as an option… */
					contactpreference_announcement_sms?: boolean | null;
					/** If set, the patient has indicated a preference to get or not get "appointment" communications delivered via email. Note that this will not be present if the practice or patient has not set it.For completeness, turning email off is supported via the API, but it is discouraged. When email is off,… */
					contactpreference_appointment_email?: boolean | null;
					/** If set, the patient has indicated a preference to get or not get "appointment" communications delivered via phone. Note that this will not be present if the practice or patient has not set it. */
					contactpreference_appointment_phone?: boolean | null;
					/** If set, the patient has indicated a preference to get or not get "appointment" communications delivered via SMS. Note that this will not be present if the practice or patient has not set it.For SMS, there is specific terms of service language that must be used when displaying this as an option… */
					contactpreference_appointment_sms?: boolean | null;
					/** If set, the patient has indicated a preference to get or not get "billing" communications delivered via email. Note that this will not be present if the practice or patient has not set it.For completeness, turning email off is supported via the API, but it is discouraged. When email is off,… */
					contactpreference_billing_email?: boolean | null;
					/** If set, the patient has indicated a preference to get or not get "billing" communications delivered via phone. Note that this will not be present if the practice or patient has not set it. */
					contactpreference_billing_phone?: boolean | null;
					/** If set, the patient has indicated a preference to get or not get "billing" communications delivered via SMS. Note that this will not be present if the practice or patient has not set it.For SMS, there is specific terms of service language that must be used when displaying this as an option to be… */
					contactpreference_billing_sms?: boolean | null;
					/** If set, the patient has indicated a preference to get or not get "lab" communications delivered via email. Note that this will not be present if the practice or patient has not set it.For completeness, turning email off is supported via the API, but it is discouraged. When email is off, patients… */
					contactpreference_lab_email?: boolean | null;
					/** If set, the patient has indicated a preference to get or not get "lab" communications delivered via phone. Note that this will not be present if the practice or patient has not set it. */
					contactpreference_lab_phone?: boolean | null;
					/** If set, the patient has indicated a preference to get or not get "lab" communications delivered via SMS. Note that this will not be present if the practice or patient has not set it.For SMS, there is specific terms of service language that must be used when displaying this as an option to be… */
					contactpreference_lab_sms?: boolean | null;
					/** Emergency contact relationship (one of SPOUSE, PARENT, CHILD, SIBLING, FRIEND, COUSIN, GUARDIAN, OTHER) */
					contactrelationship?: string | null;
					/** Patient's country code */
					countrycode?: string | null;
					/** Patient's country code (ISO 3166-1) */
					countrycode3166?: string | null;
					/** Same as /patients/{patientid}/customfields call, but without the department ID. Depending on setup, and only in large practices, the custom field values may or may not be the same between departments. If this is a concern, using the /patients/{patientid}/customfields call is preferred. Only for… */
					customfields?: Array<{
						/** Corresponds to the /customfields customfieldid. */
						customfieldid?: string | null;
						/** For a non-select custom field, the value. */
						customfieldvalue?: string | null;
						/** For a select custom field, the selectid value (from /customfield's selectlist). */
						optionid?: string | null;
						/** For a referring provider custom field, the referring provider's ID. */
						referringproviderid?: string | null;
					}> | null;
					/** If present, the date on which a patient died. */
					deceaseddate?: string | null;
					/** The NCPDP ID of the patient's preferred pharmacy. See http://www.ncpdp.org/ for details. Note: if updating this field, please make sure to have a CLINICALORDERTYPEGROUPID field as well. */
					defaultpharmacyncpdpid?: string | null;
					/** Primary (registration) department ID. */
					departmentid?: string | null;
					/** Patient's DOB (mm/dd/yyyy) */
					dob?: string | null;
					/** Warning! This patient will not receive any communication from the practice if this field is set to true. */
					donotcall?: boolean | null;
					/** True if the patient has a driver's license uploaded */
					driverslicense?: boolean | null;
					driverslicenseexpirationdate?: string | null;
					driverslicensestateid?: string | null;
					/** The URL to the patient's driver's license */
					driverslicenseurl?: string | null;
					/** Patient's email address. 'declined' can be used to indicate just that. */
					email?: string | null;
					/** True if email exists. False if patient declined. Null if status is unknown. */
					emailexists?: boolean | null;
					/** The patient's employer's address. */
					employeraddress?: string | null;
					/** The patient's employer's city. */
					employercity?: string | null;
					/** The patient's employer's fax. */
					employerfax?: string | null;
					/** The patient's employer's ID (from /employers call) */
					employerid?: string | null;
					/** The patient's employer's name. */
					employername?: string | null;
					/** The patient's employer's phone number. Normally, this is set by setting employerid. However, setting this value can be used to override this on an individual patient. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be… */
					employerphone?: string | null;
					/** The patient's employer's state. */
					employerstate?: string | null;
					/** The patient's employer's zip. */
					employerzip?: string | null;
					/** Ethnicity of the patient, using the 2.16.840.1.113883.5.50 codeset. See http://www.hl7.org/implement/standards/fhir/terminologies-v3.html Special case: use "declined" to indicate that the patient declined to answer. */
					ethnicitycode?: string | null;
					/** Ethnicity of the patient, using the 2.16.840.1.113883.5.50 codeset. See http://www.hl7.org/implement/standards/fhir/terminologies-v3.html Special case: use "declined" to indicate that the patient declined to answer. Multiple values or a tab-seperated list of codes is acceptable for multiple… */
					ethnicitycodes?: string | null;
					/** The first appointment for this patient, excluding cancelled or no-show appointments. (mm/dd/yyyy h24:mi) */
					firstappointment?: string | null;
					/** Patient's legal first name */
					firstname?: string | null;
					/** First name the patient uses - may differ from legal first name */
					firstnameused?: string | null;
					/** Guarantor's address */
					guarantoraddress1?: string | null;
					/** Guarantor's address - line 2 */
					guarantoraddress2?: string | null;
					/** The address of the guarantor is the same as the patient. */
					guarantoraddresssameaspatient?: boolean | null;
					/** Guarantor's city */
					guarantorcity?: string | null;
					/** Guarantor's country code */
					guarantorcountrycode?: string | null;
					/** Guarantor's country code (ISO 3166-1) */
					guarantorcountrycode3166?: string | null;
					/** Guarantor's DOB (mm/dd/yyyy) */
					guarantordob?: string | null;
					/** Guarantor's email address */
					guarantoremail?: string | null;
					/** The guaranror's employer's ID (from /employers call) */
					guarantoremployerid?: string | null;
					/** Guarantor's first name */
					guarantorfirstname?: string | null;
					/** Guarantor's last name */
					guarantorlastname?: string | null;
					/** Guarantor's middle name */
					guarantormiddlename?: string | null;
					/** Guarantor's phone number. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify patient identity and for using this data in accordance… */
					guarantorphone?: string | null;
					/** The guarantor's relationship to the patient */
					guarantorrelationshiptopatient?: string | null;
					/** Guarantor's state (2 letter abbreviation) */
					guarantorstate?: string | null;
					/** Guarantor's name suffix */
					guarantorsuffix?: string | null;
					/** Guarantor's zip */
					guarantorzip?: string | null;
					/** The first name of the patient's guardian. */
					guardianfirstname?: string | null;
					/** The last name of the patient's guardian. */
					guardianlastname?: string | null;
					/** The middle name of the patient's guardian. */
					guardianmiddlename?: string | null;
					/** The suffix of the patient's guardian. */
					guardiansuffix?: string | null;
					/** Set to false if a client has declined a phone number. */
					hasmobile?: boolean | null;
					/** The patient race hierarchical code */
					hierarchicalcode?: string | null;
					/** If the patient is homebound, this is true. */
					homebound?: boolean | null;
					/** Used to identify this patient as homeless. Only settable if client has Social Determinant fields turned on. */
					homeless?: string | null;
					/** For patients that are homeless, provides more detail regarding the patient's homeless situation. Only settable if client has Social Determinant fields turned on. */
					homelesstype?: string | null;
					/** The patient's home phone number. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify patient identity and for using this data in… */
					homephone?: string | null;
					/** Industry of the patient. The full set of supported codes can be found using the GET '/industries' endpoint. */
					industrycode?: string | null;
					/** List of active patient insurance packages. Only shown for a single patient and if SHOWINSURANCE is set. */
					insurances?: Array<{
						/** CASE POLICY FIELD - Fax for the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
						adjusterfax?: string | null;
						/** CASE POLICY FIELD - First name of the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
						adjusterfirstname?: string | null;
						/** CASE POLICY FIELD - Last name of the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
						adjusterlastname?: string | null;
						/** CASE POLICY FIELD - Phone number/other contact info for the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
						adjusterphone?: string | null;
						/** CASE POLICY FIELD - Boolean field indicating if another party was responsible for this accident. */
						anotherpartyresponsible?: boolean | null;
						/** CASE POLICY FIELD - Two-letter abbreviation for the state in which the auto accident took place. Only meaningful for auto insurance case policies. */
						autoaccidentstate?: string | null;
						/** The date in which the insurance was marked cancelled. */
						cancelled?: string | null;
						/** The username of the user who cancelled this insurance in athenanet. */
						cancelledby?: string | null;
						/** CASE POLICY FIELD - Date of the injury. Required for auto insurance, legal, and worker's comp case policies. */
						caseinjurydate?: string | null;
						/** CASE POLICY FIELD - The name of this type of case policy. */
						casepolicytypename?: string | null;
						/** Status ID of current CCM enrollment. */
						ccmstatusid?: number | null;
						/** The name of current CCM enrollment status. */
						ccmstatusname?: string | null;
						/** The coinsurance percentage for this insurance. If you've just POSTed a new insurance you will have to wait for the auto eligbility check before this field populates. */
						coinsurancepercent?: number | null;
						/** Gives the confidentiality code for the patient. */
						confidentialitycode?: string | null;
						/** Details about the copays for this insurance package. If you've just POSTed a new insurance you will have to wait for the auto eligbility check before these populate. */
						copays?: string | null;
						/** Details about the coverage type for this insurance package. This information is available according to the access level from the session user. */
						coveragetype?: string | null;
						/** The date in which the insurance was created. */
						created?: string | null;
						/** The username of the user who created this insurance in athenanet. */
						createdby?: string | null;
						/** The athenaNet insurance notes added while cancelling the insurance. */
						deletednote?: string | null;
						/** CASE POLICY FIELD - A description of the injury. Only available for auto insurance and worker's comp case policies. */
						descriptionofinjury?: string | null;
						/** Date the eligibility was last checked. */
						eligibilitylastchecked?: string | null;
						/** The message, usually from our engine, of the eligibility check. */
						eligibilitymessage?: string | null;
						/** The source of the current status. Athena is our eligibility engine. */
						eligibilityreason?: string | null;
						/** Current eligibility status of this insurance package. */
						eligibilitystatus?: string | null;
						/** The employer ID associated with the patient's insurance. */
						employerid?: string | null;
						/** Date the insurance expires. */
						expirationdate?: string | null;
						/** CASE POLICY FIELD - See documentation for ICD9CODES. */
						icd10codes?: string | null;
						/** CASE POLICY FIELD - A list of ICD9 accepted diagnosis codes. Only available for worker's comp case policies. */
						icd9codes?: string | null;
						/** CASE POLICY FIELD - Text field for describing the injured body part. Only available for auto insurance and worker's comp case policies. */
						injuredbodypart?: string | null;
						/** CASE POLICY FIELD - The auto insurance claim number or the worker's comp claim number. */
						insuranceclaimnumber?: string | null;
						/** The athena insurance policy ID. */
						insuranceid?: string | null;
						/** The insurance policy ID number (as presented on the insurance card itself). */
						insuranceidnumber?: string | null;
						/** Address 1 for the AthenaNet insurance Package. */
						insurancepackageaddress1?: string | null;
						/** Address 2 for the AthenaNet insurance Package. */
						insurancepackageaddress2?: string | null;
						/** City for the AthenaNet insurance Package. */
						insurancepackagecity?: string | null;
						/** The athenaNet insurance package ID. */
						insurancepackageid?: number | null;
						/** Insurance Package Payer ID (EMC Code) */
						insurancepackagepayerid?: string | null;
						/** State of the AthenaNet insurance package */
						insurancepackagestate?: string | null;
						/** Zip code of the AthenaNet insurance package */
						insurancepackagezip?: string | null;
						/** Name of the payer specific insurance package. */
						insurancepayername?: string | null;
						/** The phone number for the insurance company. Note: This defaults to the insurance package phone number. If this is set, it will override it. Likewise if blanked out, it will go back to default. */
						insurancephone?: string | null;
						/** Superpackagename of the specific insurance package. */
						insuranceplandisplayname?: string | null;
						/** Name of the specific insurance package. */
						insuranceplanname?: string | null;
						/** The full name of the insurance policy holder. */
						insurancepolicyholder?: string | null;
						/** The first address line of the insurance policy holder. */
						insurancepolicyholderaddress1?: string | null;
						/** The second address line of the insurance policy holder. */
						insurancepolicyholderaddress2?: string | null;
						/** The city of the insurance policy holder. */
						insurancepolicyholdercity?: string | null;
						/** The country code (3 letter) of the insurance policy holder. */
						insurancepolicyholdercountrycode?: string | null;
						/** The <a href="http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO 3166</a> country code of the insurance policy holder. */
						insurancepolicyholdercountryiso3166?: string | null;
						/** The DOB of the insurance policy holder (mm/dd/yyyy). */
						insurancepolicyholderdob?: string | null;
						/** The first name of the insurance policy holder. Except for self-pay, required for new policies. */
						insurancepolicyholderfirstname?: string | null;
						/** The last name of the insurance policy holder. Except for self-pay, required for new policies. */
						insurancepolicyholderlastname?: string | null;
						/** The middle name of the insurance policy holder. */
						insurancepolicyholdermiddlename?: string | null;
						/** The sex of the insurance policy holder. Except for self-pay, required for new policies. */
						insurancepolicyholdersex?: string | null;
						/** The SSN of the insurance policy holder. If set, it should be either 9 digits or masked 9 chars(* followed by digits). */
						insurancepolicyholderssn?: string | null;
						/** The state of the insurance policy holder. */
						insurancepolicyholderstate?: string | null;
						/** The suffix of the insurance policy holder. */
						insurancepolicyholdersuffix?: string | null;
						/** The zip of the insurance policy holder. */
						insurancepolicyholderzip?: string | null;
						/** The athenaNet insurance product type. */
						insuranceproducttype?: string | null;
						/** Type of insurance. E.g., Medicare Part B, Group Policy, HMO, etc. */
						insurancetype?: string | null;
						/** The ID of the entity type for this insurance. */
						insuredentitytypeid?: number | null;
						/** The insurance policy ID number of insured. */
						insuredidnumber?: string | null;
						insuredpcp?: string | null;
						/** The primary care physician ID that is associated with the insurance. */
						insuredpcpid?: number | null;
						/** The national provider id of the primary care physcian assicated with the insurance. */
						insuredpcpnpi?: number | null;
						/** The referring provider that is associated with the insurance. */
						insuredreferringprovider?: string | null;
						/** The referring provider ID that is associated with the insurance. */
						insuredreferringproviderid?: number | null;
						/** Insurance category / company internal ID */
						ircid?: number | null;
						/** Insurance category / company. E.g., United Healthcare, BCBS-MA, etc. */
						ircname?: string | null;
						/** Date the insurance was issued. */
						issuedate?: string | null;
						/** Date on which patient record was last updated. */
						lastupdated?: string | null;
						/** User who last updated the patient record. */
						lastupdatedby?: string | null;
						/** The athenaNet insurance notes. */
						note?: string | null;
						/** Expiration date of insurance package. */
						packageexpirationdate?: string | null;
						/** The payment plan id associated with patient's insurance. */
						paymentplanid?: number | null;
						/** The insurance package id of pending insurance package. */
						pendinginsurancepackageid?: number | null;
						/** The insurance package name of pending insurance package. */
						pendinginsurancepackagename?: string | null;
						/** The insurance group number. This is sometimes present on an insurance card. */
						policynumber?: string | null;
						/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to an auto accident. */
						relatedtoautoaccident?: boolean | null;
						/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to the patient's employer. */
						relatedtoemployment?: boolean | null;
						/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to another accident. Only available for worker's comp case policies. */
						relatedtootheraccident?: boolean | null;
						/** This patient's relationship to the policy holder (text). */
						relationshiptoinsured?: string | null;
						/** This patient's relationship to the policy holder (as an ID). See <a href="/workflows/patient-relationship-mapping">the mapping</a>. */
						relationshiptoinsuredid?: number | null;
						/** CASE POLICY FIELD - Name for the repricer. Only available for worker's comp case policies. */
						repricername?: string | null;
						/** CASE POLICY FIELD - Phone number for the repricer. Only available for worker's comp case policies. */
						repricerphone?: string | null;
						/** 1 = primary, 2 = secondary, 3 = tertiary, etc. Must have a primary before a secondary and a secondary before a tertiary, etc. */
						sequencenumber?: number | null;
						/** If the patient is on a sliding fee plan, this is the ID of that plan. See /slidingfeeplans. */
						slidingfeeplanid?: number | null;
						/** CASE POLICY FIELD - Two-letter state abbreviation for the state this injury was reported in. Only available for worker's comp case policies. */
						stateofreportedinjury?: string | null;
						/** CASE POLICY FIELD - Worker Compensation Board Number. Only available for worker's comp case policies. */
						workcompboardnumber?: string | null;
					}> | null;
					/** Language of the patient, using the ISO 639.2 code. (http://www.loc.gov/standards/iso639-2/php/code_list.php; "T" or terminology code) Special case: use "declined" to indicate that the patient declined to answer. */
					language6392code?: string | null;
					/** The last appointment for this patient (before today), excluding cancelled or no-show appointments. (mm/dd/yyyy h24:mi) */
					lastappointment?: string | null;
					/** Tthe last email for this patient on file. */
					lastemail?: string | null;
					/** Patient's last name */
					lastname?: string | null;
					/** Marital Status (D=Divorced, M=Married, S=Single, U=Unknown, W=Widowed, X=Separated, P=Partner) */
					maritalstatus?: string | null;
					/** The long version of the marital status. */
					maritalstatusname?: string | null;
					/** Medication history consent status. If a practice doesn't have RXHub or Surescripts enabled, this will be null */
					medicationhistoryconsentverified?: boolean | null;
					/** Patient's middle name */
					middlename?: string | null;
					/** The ID of the mobile carrier, from /mobilecarriers or the list below. */
					mobilecarrierid?: string | null;
					/** The patient's mobile phone number. On input, 'declined' can be used to indicate no number. (Alternatively, hasmobile can also be set to false. "declined" simply does this for you.) Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number… */
					mobilephone?: string | null;
					/** The patient's mother's maiden name. This is only returned when the mother's maiden name rollout is enabled. */
					mothersmaidenname?: string | null;
					/** The full name of the next of kin. */
					nextkinname?: string | null;
					/** The next of kin phone number. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify patient identity and for using this data in… */
					nextkinphone?: string | null;
					/** The next of kin relationship (one of SPOUSE, PARENT, CHILD, SIBLING, FRIEND, COUSIN, GUARDIAN, OTHER) */
					nextkinrelationship?: string | null;
					/** Notes associated with this patient. */
					notes?: string | null;
					/** Occupation of the patient. The full set of supported codes can be found using the GET '/occupations' endpoint. */
					occupationcode?: string | null;
					/** Set to true if a patient wishes to get e-statements instead of paper statements. Should only be set for patients with an email address and clients with athenaCommunicator. The language we use in the portal is, "Future billing statements will be sent to you securely via your Patient Portal… */
					onlinestatementonly?: boolean | null;
					/** Please remember to never disclose this ID to patients since it may result in inadvertant disclosure that a patient exists in a practice already. */
					patientid?: string | null;
					/** The URL to the patient photo */
					patientphotourl?: string | null;
					/** This flag is set if the patient has been given access to the portal. This may be set by the API user if a patient has been given access to the portal "by providing a preprinted brochure or flyer showing the URL where patients can access their Patient Care Summaries." The practiceinfo endpoint… */
					portalaccessgiven?: boolean | null;
					portalsignatureonfile?: boolean | null;
					/** Portal status details. See /patients/{patientid}/portalstatus for details. */
					portalstatus?: string | null;
					portaltermsonfile?: boolean | null;
					/** Patient's poverty level (% of the Federal Poverty Level), as calculated from family size, income per pay period, pay period, and state. Typically only valued if client has Federal Poverty Level fields turned on. */
					povertylevelcalculated?: string | null;
					/** Patient's family size (used for determining poverty level). Only settable if client has Federal Poverty Level fields turned on. */
					povertylevelfamilysize?: string | null;
					/** Indicates if the patient delcines to provide "povertylevelfamilysize". Should be set to Yes if the patient declines. */
					povertylevelfamilysizedeclined?: boolean | null;
					/** Indicates if the patient delcines to provide "povertylevelincomeperpayperiod". Should be set to Yes if the patient declines. */
					povertylevelincomedeclined?: boolean | null;
					/** Patient's pay period (used for determining poverty level). Only settable if client has Federal Poverty Level fields turned on. */
					povertylevelincomepayperiod?: string | null;
					/** Patient's income per specified pay period (used for determining poverty level). Only settable if client has Federal Poverty Level fields turned on. */
					povertylevelincomeperpayperiod?: string | null;
					/** Indicates whether or not the patient declines to provide an income level. */
					povertylevelincomerangedeclined?: boolean | null;
					/** The patient's preferred name (i.e. nickname). */
					preferredname?: string | null;
					/** The patient's previous name, if one is on file. This is only returned when the previous name rollout is enabled. */
					previousname?: Record<string, AthenahealthJsonValue> | null;
					/** The patient's "current" department. This field is not always set by the practice. */
					primarydepartmentid?: string | null;
					/** The "primary" provider for this patient, if set. */
					primaryproviderid?: string | null;
					/** This flag is set if the patient's privacy information has been verified. Privacy information returns True if all of the items referenced in GET /patients/{patientid}/privacyinformationverified are true. Privacy information returns false if any of the items referenced in the GET… */
					privacyinformationverified?: boolean | null;
					/** Used to identify this patient as living in public housing. Only settable if client has Social Determinant fields turned on. */
					publichousing?: string | null;
					/** The patient race, using the 2.16.840.1.113883.5.104 codeset. See http://www.hl7.org/implement/standards/fhir/terminologies-v3.html Special case: use "declined" to indicate that the patient declined to answer. Multiple values or a tab-seperated list of codes is acceptable for multiple races for… */
					race?: string | null;
					/** The patient's primary race name. See race for more complete details. */
					racename?: string | null;
					/** The referral / "how did you hear about us" ID. */
					referralsourceid?: string | null;
					/** Date the patient was registered. */
					registrationdate?: string | null;
					/** Used to identify this patient as school-based health center patient. Only settable if client has Social Determinant fields turned on. */
					schoolbasedhealthcenter?: string | null;
					/** Patient's sex (M/F) */
					sex?: string | null;
					/** Patient's state (2 letter abbreviation) */
					state?: string | null;
					/** The "status" of the patient, one of active, inactive, prospective, or deleted. */
					status?: string | null;
					/** Patient's name suffix */
					suffix?: string | null;
					/** Set to true when this record has been marked as a test patient record. */
					testpatient?: boolean | null;
					/** Used to identify this patient as a veteran. Only settable if client has Social Determinant fields turned on. */
					veteran?: string | null;
					/** The patient's work phone number. Generally not used to contact a patient. Invalid numbers in a GET/PUT will be ignored. Patient phone numbers and other data may change, and one phone number may be associated with multiple patients. You are responsible for taking additional steps to verify… */
					workphone?: string | null;
					/** Patient's zip. Matching occurs on first 5 characters. */
					zip?: string | null;
				}> | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'patients.listAppointments':
		| {
				appointments?: Array<{
					/** The appointment cancel reason id if the appointment is cancelled */
					appointmentcancelreasonid?: string | null;
					/** Detailed information about the copay for this appointment. Gives more detail than the COPAY field. Note: this information is not yet available in all practices, we are rolling this out slowly. */
					appointmentcopay?: Record<string, AthenahealthJsonValue> | null;
					/** Appointment ID of the booked appointment */
					appointmentid?: string | null;
					/** The message to the patient that is associated with the appointment. */
					appointmentmessage?: string | null;
					/** The athenaNet appointment status. There are several possible statuses. x=cancelled. f=filled. (It can include appointments where were never checked in, even if the appointment date is in the past. It is up to a practice to cancel appointments as a no show when appropriate to do so.) o=open.… */
					appointmentstatus?: string | null;
					/** The practice-friendly (not patient friendly) name for this appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
					appointmenttype?: string | null;
					/** This is the ID for the appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
					appointmenttypeid?: string | null;
					/** The appointment cancel date if the appointment is cancelled */
					cancelleddate?: string | null;
					/** Expected copay for this appointment. Based on the appointment type, the patient's primary insurance, and any copays collected. To see the amounts used in this calculated value, see the APPOINTMENTCOPAY fields. */
					copay?: number | null;
					/** The custom fields associated with the appointments. */
					customfields?: Array<{
						/** Corresponds to the /customfields customfieldid. */
						customfieldid?: string | null;
						/** For a non-select custom field, the value. */
						customfieldvalue?: string | null;
						/** For a select custom field, the selectid value (from /customfield's selectlist). */
						optionid?: string | null;
						/** For a referring provider custom field, the referring provider's ID. */
						referringproviderid?: string | null;
					}> | null;
					/** The appointment date. */
					date?: string | null;
					departmentid?: string | null;
					/** In minutes */
					duration?: number | null;
					/** If true, then this is a native athenatelehealth appointment. */
					nativeathenatelehealth?: boolean | null;
					/** The patient-friendly name for this appointment type. Note that this may <strong>not</strong> be the same as the booked appointment because of "generic" slots. */
					patientappointmenttypename?: string | null;
					providerid?: string | null;
					/** When an appointment is rescheduled, this is the ID of the replacement appointment. */
					rescheduledappointmentid?: string | null;
					/** As HH:MM (where HH is the 0-23 hour and MM is the minute). This time is local to the department. */
					starttime?: string | null;
					/** The timestamp when the process was finished for this appointment. */
					stopexamdatetime?: string | null;
					/** The timestamp when the sign-off process was finished for this appointment. The STOPSIGNOFF property will only be visible if the following rollout toggle is ENABLED : CLUCT_315_MDP_UCTB */
					stopsignoff?: string | null;
					/** An array of expected procedure codes attached to this appointment. */
					useexpectedprocedurecodes?: Array<{
						/** The ID of the code. */
						procedurecode?: string | null;
						/** The description of the code. */
						procedurecodedescription?: string | null;
					}> | null;
				}> | null;
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'patients.listInsurance':
		| {
				insurances?: Array<{
					/** CASE POLICY FIELD - Fax for the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
					adjusterfax?: string | null;
					/** CASE POLICY FIELD - First name of the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
					adjusterfirstname?: string | null;
					/** CASE POLICY FIELD - Last name of the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
					adjusterlastname?: string | null;
					/** CASE POLICY FIELD - Phone number/other contact info for the adjuster on this case policy. Only available for auto insurance or worker's comp case policies. */
					adjusterphone?: string | null;
					/** CASE POLICY FIELD - Boolean field indicating if another party was responsible for this accident. */
					anotherpartyresponsible?: boolean | null;
					/** CASE POLICY FIELD - Two-letter abbreviation for the state in which the auto accident took place. Only meaningful for auto insurance case policies. */
					autoaccidentstate?: string | null;
					/** The date in which the insurance was marked cancelled. */
					cancelled?: string | null;
					/** BETA FIELD: The username of the user who cancelled this insurance in athenanet. */
					cancelledby?: string | null;
					/** CASE POLICY FIELD - Date of the injury. Required for auto insurance, legal, and worker's comp case policies. */
					caseinjurydate?: string | null;
					/** CASE POLICY FIELD - The name of this type of case policy. */
					casepolicytypename?: string | null;
					/** Status ID of current CCM enrollment. */
					ccmstatusid?: number | null;
					/** The name of current CCM enrollment status. */
					ccmstatusname?: string | null;
					/** The coinsurance percentage for this insurance. If you've just POSTed a new insurance you will have to wait for the auto eligbility check before this field populates. */
					coinsurancepercent?: number | null;
					/** Gives the confidentiality code for the patient. */
					confidentialitycode?: string | null;
					/** Details about the copays for this insurance package. If you've just POSTed a new insurance you will have to wait for the auto eligbility check before these populate. */
					copays?: Array<{
						/** The amount of the copay. */
						copayamount?: string | null;
						/** What the copay amount applies to. */
						copaytype?: number | null;
					}> | null;
					/** Details about the coverage type for this insurance package. This information is available according to the access level from the session user. */
					coveragetype?: Array<{
						/** Coverage type code for this insurance. */
						coveragetypecode?: number | null;
						/** Coverage type description for this insurance. */
						coveragetypedescription?: string | null;
					}> | null;
					/** BETA FIELD: The date in which the insurance was created. */
					created?: string | null;
					/** BETA FIELD: The username of the user who created this insurance in athenanet. */
					createdby?: string | null;
					/** BETA FIELD: The athenaNet insurance notes added while cancelling the insurance. */
					deletednote?: string | null;
					/** CASE POLICY FIELD - A description of the injury. Only available for auto insurance and worker's comp case policies. */
					descriptionofinjury?: string | null;
					/** Date the eligibility was last checked. */
					eligibilitylastchecked?: string | null;
					/** The message, usually from our engine, of the eligibility check. */
					eligibilitymessage?: string | null;
					/** The source of the current status. Athena is our eligibility engine. */
					eligibilityreason?: string | null;
					/** Current eligibility status of this insurance package. */
					eligibilitystatus?: string | null;
					/** The employer ID associated with the patient's insurance. */
					employerid?: string | null;
					/** Date the insurance expires. */
					expirationdate?: string | null;
					/** CASE POLICY FIELD - See documentation for ICD9CODES. */
					icd10codes?: Array<string> | null;
					/** CASE POLICY FIELD - A list of ICD9 accepted diagnosis codes. Only available for worker's comp case policies. */
					icd9codes?: Array<number> | null;
					/** CASE POLICY FIELD - Text field for describing the injured body part. Only available for auto insurance and worker's comp case policies. */
					injuredbodypart?: string | null;
					/** CASE POLICY FIELD - The auto insurance claim number or the worker's comp claim number. */
					insuranceclaimnumber?: string | null;
					/** The athena insurance policy ID. */
					insuranceid?: string | null;
					/** The insurance policy ID number (as presented on the insurance card itself). */
					insuranceidnumber?: string | null;
					/** Address 1 for the AthenaNet insurance Package. */
					insurancepackageaddress1?: string | null;
					/** Address 2 for the AthenaNet insurance Package. */
					insurancepackageaddress2?: string | null;
					/** City for the AthenaNet insurance Package. */
					insurancepackagecity?: string | null;
					/** The athenaNet insurance package ID. */
					insurancepackageid?: number | null;
					/** Insurance Package Payer ID (EMC Code) */
					insurancepackagepayerid?: string | null;
					/** State of the AthenaNet insurance package */
					insurancepackagestate?: string | null;
					/** Zip code of the AthenaNet insurance package */
					insurancepackagezip?: string | null;
					/** BETA FIELD: Name of the payer specific insurance package. */
					insurancepayername?: string | null;
					/** The phone number for the insurance company. Note: This defaults to the insurance package phone number. If this is set, it will override it. Likewise if blanked out, it will go back to default. */
					insurancephone?: string | null;
					/** Superpackagename of the specific insurance package. */
					insuranceplandisplayname?: string | null;
					/** Name of the specific insurance package. */
					insuranceplanname?: string | null;
					/** The full name of the insurance policy holder. */
					insurancepolicyholder?: string | null;
					/** The first address line of the insurance policy holder. */
					insurancepolicyholderaddress1?: string | null;
					/** The second address line of the insurance policy holder. */
					insurancepolicyholderaddress2?: string | null;
					/** The city of the insurance policy holder. */
					insurancepolicyholdercity?: string | null;
					/** The country code (3 letter) of the insurance policy holder. */
					insurancepolicyholdercountrycode?: string | null;
					/** The <a href="http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO 3166</a> country code of the insurance policy holder. */
					insurancepolicyholdercountryiso3166?: string | null;
					/** The DOB of the insurance policy holder (mm/dd/yyyy). */
					insurancepolicyholderdob?: string | null;
					/** The first name of the insurance policy holder. Except for self-pay, required for new policies. */
					insurancepolicyholderfirstname?: string | null;
					/** The last name of the insurance policy holder. Except for self-pay, required for new policies. */
					insurancepolicyholderlastname?: string | null;
					/** The middle name of the insurance policy holder. */
					insurancepolicyholdermiddlename?: string | null;
					/** The sex of the insurance policy holder. Except for self-pay, required for new policies. */
					insurancepolicyholdersex?: string | null;
					/** The SSN of the insurance policy holder. If set, it should be either 9 digits or masked 9 chars(* followed by digits). */
					insurancepolicyholderssn?: string | null;
					/** The state of the insurance policy holder. */
					insurancepolicyholderstate?: string | null;
					/** The suffix of the insurance policy holder. */
					insurancepolicyholdersuffix?: string | null;
					/** The zip of the insurance policy holder. */
					insurancepolicyholderzip?: string | null;
					/** The athenaNet insurance product type. */
					insuranceproducttype?: string | null;
					/** Type of insurance. E.g., Medicare Part B, Group Policy, HMO, etc. */
					insurancetype?: string | null;
					/** The ID of the entity type for this insurance. */
					insuredentitytypeid?: number | null;
					/** The insurance policy ID number of insured. */
					insuredidnumber?: string | null;
					insuredpcp?: string | null;
					/** The primary care physician ID that is associated with the insurance. */
					insuredpcpid?: number | null;
					/** The national provider id of the primary care physcian assicated with the insurance. */
					insuredpcpnpi?: number | null;
					/** The referring provider that is associated with the insurance. */
					insuredreferringprovider?: string | null;
					/** The referring provider ID that is associated with the insurance. */
					insuredreferringproviderid?: number | null;
					/** Insurance category / company internal ID */
					ircid?: number | null;
					/** Insurance category / company. E.g., United Healthcare, BCBS-MA, etc. */
					ircname?: string | null;
					/** Date the insurance was issued. */
					issuedate?: string | null;
					/** Date on which patient record was last updated. */
					lastupdated?: string | null;
					/** User who last updated the patient record. */
					lastupdatedby?: string | null;
					/** The athenaNet insurance notes. */
					note?: string | null;
					/** BETA FIELD: Expiration date of insurance package. */
					packageexpirationdate?: string | null;
					/** BETA FIELD: The payment plan id associated with patient's insurance. */
					paymentplanid?: number | null;
					/** BETA FIELD: The insurance package id of pending insurance package. */
					pendinginsurancepackageid?: number | null;
					/** BETA FIELD: The insurance package name of pending insurance package. */
					pendinginsurancepackagename?: string | null;
					/** The insurance group number. This is sometimes present on an insurance card. */
					policynumber?: string | null;
					/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to an auto accident. */
					relatedtoautoaccident?: boolean | null;
					/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to the patient's employer. */
					relatedtoemployment?: boolean | null;
					/** CASE POLICY FIELD - Boolean field indicating whether this case policy is related to another accident. Only available for worker's comp case policies. */
					relatedtootheraccident?: boolean | null;
					/** This patient's relationship to the policy holder (text). */
					relationshiptoinsured?: string | null;
					/** This patient's relationship to the policy holder (as an ID). See <a href="/workflows/patient-relationship-mapping">the mapping</a>. */
					relationshiptoinsuredid?: number | null;
					/** CASE POLICY FIELD - Name for the repricer. Only available for worker's comp case policies. */
					repricername?: string | null;
					/** CASE POLICY FIELD - Phone number for the repricer. Only available for worker's comp case policies. */
					repricerphone?: string | null;
					/** 1 = primary, 2 = secondary, 3 = tertiary, etc. Must have a primary before a secondary and a secondary before a tertiary, etc. */
					sequencenumber?: number | null;
					/** If the patient is on a sliding fee plan, this is the ID of that plan. See /slidingfeeplans. */
					slidingfeeplanid?: number | null;
					/** CASE POLICY FIELD - Two-letter state abbreviation for the state this injury was reported in. Only available for worker's comp case policies. */
					stateofreportedinjury?: string | null;
					/** CASE POLICY FIELD - Worker Compensation Board Number. Only available for worker's comp case policies. */
					workcompboardnumber?: string | null;
				}> | null;
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'practice.get':
		| {
				/** URL for the next page of results, if any. */
				next?: string | null;
				practiceinfo?: Array<{
					/** When called with a Context ID, this will return whether or not Cronic Care Management is enabled for the given practice. Currently, this is only available when querying an individual practice (not practice ID 1). */
					ccmenabled?: boolean | null;
					/** This is a practice setting which is set to one of the following: STREAMLINEDONLY or CLASSICONLY */
					experiencemode?: string | null;
					/** The date that this practice went (or will go) live in athenaNet. Note that, if in the future, this date might change as implementations are moved around. */
					golivedate?: string | null;
					/** Does this practice use athenaClinicals. */
					hasclinicals?: boolean | null;
					/** Does this practice use athenaCollector. */
					hascollector?: boolean | null;
					/** Does this practice use athenaCommunicator. */
					hascommunicator?: boolean | null;
					iscoordinatorreceiver?: boolean | null;
					iscoordinatorsender?: boolean | null;
					/** This will appear only in athena's demo environment, and indicates the context ID (Practice's ID number) of the practice this was copied from. Please note - a master's context ID may change roughly once per week in the future. If you need to refer to a master context in a static manner, see MASTERID. */
					mastercontextid?: string | null;
					/** This will appear only in athena's demo environment, and indicates the name of the practice this was copied from. */
					mastercontextname?: string | null;
					/** This will appear only in athena's demo environment. The MASTERID is the ID for a master, which is static throughout the lifetime of the master. Though a master's schema number (MASTERCONTEXTID) may change, the MASTERID field will never change. The MASTERID is analogous to finishing third in a… */
					masterid?: string | null;
					/** The name athenahealth uses internally for this practice. Note that practices may use different names for patients. */
					name?: string | null;
					/** When called with a Context ID, this will return whether or not New Schedule Admin is enabled for the given practice. */
					nsaenabled?: boolean | null;
					/** The athenaNet practice ID. */
					practiceid?: string | null;
					publicnames?: Array<string> | null;
				}> | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'practice.ping':
		| {
				/** Acknowledgement of request */
				pong?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'providers.get':
		| Array<{
				/** Indicates whether the provider is accepting new patients. This field is currently only for informational purposes, and does not drive any athenaNet functionality. */
				acceptingnewpatients?: boolean | null;
				/** This is the ANSI name with ANSI code for this provider's specialty. */
				ansinamecode?: string | null;
				/** This is the ANSI code for this provider's specialty. */
				ansispecialtycode?: string | null;
				/** Indicates if this is a billable provider. */
				billable?: boolean | null;
				/** If true, appointments scheduled with this provider will create an encounter when the appointment is checked in for encounter supported appointment types. Only applies to the primary providerid. If the provider has other IDs with the same API, please use 'showallproviderids' to see which IDs… */
				createencounteroncheckin?: boolean | null;
				/** A list of provider IDs for this provider NPI that will create an encounter when the appointment is checked in for encounter supported appointment types. Only populated if 'showallproviderids' is set. */
				createencounterprovideridlist?: string | null;
				/** The direct email address for the provider */
				directaddress?: string | null;
				/** The preferred name to use when displaying this provider. */
				displayname?: string | null;
				/** Either "Person" or "Non-Person" (e.g. X-Ray machines) */
				entitytype?: string | null;
				/** The federal ID number for provider, if SHOWFEDERALIDNUMBER is set. */
				federalidnumber?: string | null;
				/** The provider's first name. */
				firstname?: string | null;
				/** If set, this provider does not appear in athenaCommunicator's web portal. */
				hideinportal?: boolean | null;
				/** For certain purposes, this can be considered to be the "home" or default department for a provider. */
				homedepartment?: string | null;
				/** The provider's last name. */
				lastname?: string | null;
				/** The provider's middle initial. */
				middleinitial?: string | null;
				/** The NPI for this provider, if available. */
				npi?: number | null;
				/** When showallproviderids is set to true, a list of all other athenaNet providers IDs that may refer to this same provider. If not present with showallproviderids, there are no other IDs other than the primary ID. */
				otherprovideridlist?: string | null;
				/** The preferred personal pronouns of this provider. */
				personalpronouns?: string | null;
				/** When showallproviderids is set to true, a list of all provider groups that this provider is registered in. Data is only relevant if a practice is using Provider-Group-Based Data Permissions in their practice. */
				providergrouplist?: string | null;
				/** The ID to be used for this provider. Note that in athenaNet, an individual provider (as defined by a unique NPI) may have multiple provider IDs. For the API, we have collapsed these to a single canonical ID. */
				providerid?: number | null;
				/** There is a long potential list of provider type in the form "full name (id)", but "MD", "NP" or "NP S" (Nurse Practitioner (Supervising)), "RES" (resident), "EQUIP", "DO", "PA" or "PASUP" (Physician's Assistant (Supervising)), "TECH", "RN", LPT", "CRNA" or "CRNASUP" (Certified Registered Nurse… */
				providertype?: string | null;
				/** This is just the ID (a text string) such as "NP" or "NP S" for the provider type. */
				providertypeid?: string | null;
				/** The username of the provider. */
				providerusername?: string | null;
				/** Name of the scheduling resource type tied to the provider. */
				scheduleresourcetype?: string | null;
				/** The scheduling name for this provider (as used in athenaNet). */
				schedulingname?: string | null;
				/** The sex of this provider. */
				sex?: string | null;
				/** A friendly name for this provider's specialty. */
				specialty?: string | null;
				/** The ID of the provider's specialty. */
				specialtyid?: number | null;
				/** The ID of the supervising provider. */
				supervisingproviderid?: number | null;
				/** The username of the supervising provider. */
				supervisingproviderusername?: string | null;
				/** The "usual" department for this provider, if SHOWUSUALDEPARTMENTGUESSTHRESHOLD is set. */
				usualdepartmentid?: number | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'providers.getClinical':
		| {
				/** The address of the clinical provider on file. */
				address?: string | null;
				/** The city of the clinical provder on file. */
				city?: string | null;
				/** The CLIA number of the clinical provider on file. */
				clianumber?: string | null;
				/** The clinical provider ID. */
				clinicalproviderid?: number | null;
				/** The deleted state of the clinical provider. */
				deleted?: boolean | null;
				/** The fax phone number of the clinical provider on file. */
				fax?: string | null;
				/** The federal ID number of the clinical provider on file. */
				federalidnumber?: string | null;
				/** First name of the clinical provider. */
				firstname?: string | null;
				/** This flag shows whether a clinical provider has any associated orders types available for placing orders. */
				hascompendium?: boolean | null;
				/** Last name of the clinical provider. */
				lastname?: string | null;
				/** The name of the clinical provider */
				name?: string | null;
				/** The NPI of the clinical provider on file. */
				npi?: string | null;
				/** The phone number of the clinical provider on file. */
				phone?: string | null;
				/** The state of the clinical provider on file. */
				state?: string | null;
				/** The zip code of the clinical provider on file. */
				zip?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'providers.getReferring':
		| {
				/** The address (1st line) of the referring provider. */
				address?: string | null;
				/** The address (2nd line) of the referring provider. */
				address2?: string | null;
				/** This is the ANSI name and code for this referring provider's specialty. */
				ansinamecode?: string | null;
				/** The ANSI speciality code for this referring provider. */
				ansispecialtycode?: string | null;
				/** The city of the referring provider. */
				city?: string | null;
				/** The email of the referring provider. */
				email?: string | null;
				/** Either "Person" or "Non-Person" (e.g. X-Ray machines) */
				entitytype?: string | null;
				/** The fax of the referring provider. */
				fax?: string | null;
				/** The first name of the referring provider. */
				firstname?: string | null;
				/** The last name of the referring provider. */
				lastname?: string | null;
				/** The middle initial of the referring provider. */
				middleinitial?: string | null;
				/** The full name of the referring provider. */
				name?: string | null;
				/** The name suffix of the referring provider. */
				namesuffix?: string | null;
				/** The note associated with the referring provider. */
				note?: string | null;
				/** The NPI number associated with the referring provider. */
				npinumber?: number | null;
				/** The phone of the referring provider. */
				phone?: string | null;
				/** The provider type of the referring provider. */
				providertype?: string | null;
				/** The ID of the referring provider. Note: this is unrelated to /providers. */
				referringproviderid?: string | null;
				/** A friendly name for this provider's specialty. */
				specialty?: string | null;
				/** The state of the referring provider. */
				state?: string | null;
				/** The zip of the referring provider. */
				zip?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'providers.list':
		| {
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				providers?: Array<{
					/** Indicates whether the provider is accepting new patients. This field is currently only for informational purposes, and does not drive any athenaNet functionality. */
					acceptingnewpatients?: boolean | null;
					/** This is the ANSI name with ANSI code for this provider's specialty. */
					ansinamecode?: string | null;
					/** This is the ANSI code for this provider's specialty. */
					ansispecialtycode?: string | null;
					/** Indicates if this is a billable provider. */
					billable?: boolean | null;
					/** If true, appointments scheduled with this provider will create an encounter when the appointment is checked in for encounter supported appointment types. Only applies to the primary providerid. If the provider has other IDs with the same API, please use 'showallproviderids' to see which IDs… */
					createencounteroncheckin?: boolean | null;
					/** A list of provider IDs for this provider NPI that will create an encounter when the appointment is checked in for encounter supported appointment types. Only populated if 'showallproviderids' is set. */
					createencounterprovideridlist?: string | null;
					/** The direct email address for the provider */
					directaddress?: string | null;
					/** The preferred name to use when displaying this provider. */
					displayname?: string | null;
					/** Either "Person" or "Non-Person" (e.g. X-Ray machines) */
					entitytype?: string | null;
					/** The federal ID number for provider, if SHOWFEDERALIDNUMBER is set. */
					federalidnumber?: string | null;
					/** The provider's first name. */
					firstname?: string | null;
					/** If set, this provider does not appear in athenaCommunicator's web portal. */
					hideinportal?: boolean | null;
					/** For certain purposes, this can be considered to be the "home" or default department for a provider. */
					homedepartment?: string | null;
					/** The provider's last name. */
					lastname?: string | null;
					/** The provider's middle initial. */
					middleinitial?: string | null;
					/** The NPI for this provider, if available. */
					npi?: number | null;
					/** When showallproviderids is set to true, a list of all other athenaNet providers IDs that may refer to this same provider. If not present with showallproviderids, there are no other IDs other than the primary ID. */
					otherprovideridlist?: string | null;
					/** The preferred personal pronouns of this provider. */
					personalpronouns?: string | null;
					/** When showallproviderids is set to true, a list of all provider groups that this provider is registered in. Data is only relevant if a practice is using Provider-Group-Based Data Permissions in their practice. */
					providergrouplist?: string | null;
					/** The ID to be used for this provider. Note that in athenaNet, an individual provider (as defined by a unique NPI) may have multiple provider IDs. For the API, we have collapsed these to a single canonical ID. */
					providerid?: number | null;
					/** There is a long potential list of provider type in the form "full name (id)", but "MD", "NP" or "NP S" (Nurse Practitioner (Supervising)), "RES" (resident), "EQUIP", "DO", "PA" or "PASUP" (Physician's Assistant (Supervising)), "TECH", "RN", LPT", "CRNA" or "CRNASUP" (Certified Registered Nurse… */
					providertype?: string | null;
					/** This is just the ID (a text string) such as "NP" or "NP S" for the provider type. */
					providertypeid?: string | null;
					/** The username of the provider. */
					providerusername?: string | null;
					/** Name of the scheduling resource type tied to the provider. */
					scheduleresourcetype?: string | null;
					/** The scheduling name for this provider (as used in athenaNet). */
					schedulingname?: string | null;
					/** The sex of this provider. */
					sex?: string | null;
					/** A friendly name for this provider's specialty. */
					specialty?: string | null;
					/** The ID of the provider's specialty. */
					specialtyid?: (number | string) | null;
					/** The ID of the supervising provider. */
					supervisingproviderid?: number | null;
					/** The username of the supervising provider. */
					supervisingproviderusername?: string | null;
					/** The "usual" department for this provider, if SHOWUSUALDEPARTMENTGUESSTHRESHOLD is set. */
					usualdepartmentid?: number | null;
				}> | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'providers.listReferring':
		| {
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				referringproviders?: Array<{
					/** The address (1st line) of the referring provider. */
					address?: string | null;
					/** The address (2nd line) of the referring provider. */
					address2?: string | null;
					/** This is the ANSI name and code for this referring provider's specialty. */
					ansinamecode?: string | null;
					/** The ANSI speciality code for this referring provider. */
					ansispecialtycode?: string | null;
					/** The city of the referring provider. */
					city?: string | null;
					/** The email of the referring provider. */
					email?: string | null;
					/** Either "Person" or "Non-Person" (e.g. X-Ray machines) */
					entitytype?: string | null;
					/** The fax of the referring provider. */
					fax?: string | null;
					/** The first name of the referring provider. */
					firstname?: string | null;
					/** The last name of the referring provider. */
					lastname?: string | null;
					/** The middle initial of the referring provider. */
					middleinitial?: string | null;
					/** The full name of the referring provider. */
					name?: string | null;
					/** The name suffix of the referring provider. */
					namesuffix?: string | null;
					/** The note associated with the referring provider. */
					note?: string | null;
					/** The NPI number associated with the referring provider. */
					npinumber?: number | null;
					/** The phone of the referring provider. */
					phone?: string | null;
					/** The provider type of the referring provider. */
					providertype?: string | null;
					/** The ID of the referring provider. Note: this is unrelated to /providers. */
					referringproviderid?: string | null;
					/** A friendly name for this provider's specialty. */
					specialty?: string | null;
					/** The state of the referring provider. */
					state?: string | null;
					/** The zip of the referring provider. */
					zip?: string | null;
				}> | null;
				/** Total number of records matching the request. */
				totalcount?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'providers.listSpecialties':
		| {
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				providerspecialties?: Array<{
					specialtyid?: string | null;
					specialtyname?: string | null;
				}> | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'providers.listTypes':
		| {
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				providertypes?: Array<{
					providertype?: string | null;
					providertypeid?: string | null;
				}> | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'providers.searchClinical':
		| {
				clinicalproviders?: Array<{
					/** The address of the clinical provider on file. */
					address?: string | null;
					/** The city of the clinical provder on file. */
					city?: string | null;
					/** The clinical provider ID. */
					clinicalproviderid?: string | null;
					/** The NPI ID of the provider, if applicable. */
					clinicalprovidernpi?: number | null;
					/** How far the provider is from the given zip code in miles. */
					distance?: string | null;
					/** The fax phone number of the clinical provider on file. */
					fax?: string | null;
					/** First name of the clinical provider. */
					firstname?: string | null;
					/** Last name of the clinical provider. */
					lastname?: string | null;
					/** The name of the clinical provider */
					name?: string | null;
					/** The NCPDP ID of the given facility, if applicable. */
					ncpdpid?: number | null;
					/** For pharmacies, whether this is a RETAIL or MAILORDER pharmacy. */
					pharmacytype?: string | null;
					/** The phone number of the clinical provider on file. */
					phone?: string | null;
					/** The state of the clinical provider on file. */
					state?: string | null;
					/** The zip code of the clinical provider on file. */
					zip?: string | null;
				}> | null;
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reference.listCustomFields':
		| Array<{
				/** Is this field case sensitive? */
				casesensitive?: boolean | null;
				/** The custom field ID. */
				customfieldid?: string | null;
				/** Can this field be updated? */
				disallowupdate?: boolean | null;
				/** Maximum length of this field. */
				length?: string | null;
				/** The name of this custom field. */
				name?: string | null;
				/** The ordering in which this field is displayed. */
				ordering?: string | null;
				/** Is this field searchable (e.g. /patients/customfields/{customfieldid}...) */
				searchable?: boolean | null;
				/** Is this field a select list (and thus should have a "selectlist" as well). */
				select?: boolean | null;
				/** An array of options, each one containing selectid and a selectvalue. */
				selectlist?: Array<{
					/** The ID that is used to identify this option. */
					optionid?: string | null;
					/** The value to be displayed. */
					optionvalue?: string | null;
				}> | null;
				/** One of "TEXT", "DATE", "NUMBER", or "REFERRINGPROVIDER". */
				type?: string | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'reference.listIndustries':
		| Array<{
				/** The <a href="https://phinvads.cdc.gov/vads/ViewValueSet.action?oid=2.16.840.1.114222.4.11.7900">industry code</a> */
				code?: string | null;
				/** The industry name */
				name?: string | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'reference.listLanguages':
		| Array<{
				/** The <a href="http://www.loc.gov/standards/iso639-2/php/code_list.php">ISO 6392 code</a> */
				iso6392code?: string | null;
				/** The language name */
				name?: string | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'reference.listOccupations':
		| Array<{
				/** The <a href="https://phinvads.cdc.gov/vads/ViewValueSet.action?oid=2.16.840.1.114222.4.11.7901">occupation code</a> */
				code?: string | null;
				/** The occupation name */
				name?: string | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'reference.listPatientLocations':
		| Array<{
				/** The name used in athenaNet */
				name?: string | null;
				/** The athenaNet ID */
				patientlocationid?: number | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'reference.listReferralSources':
		| {
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				referralsources?: Array<{
					/** The name of this referral source. */
					name?: string | null;
					/** The ordering in which this source is displayed. */
					ordering?: string | null;
					/** The referral source ID. */
					referralsourceid?: string | null;
				}> | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reference.listStates':
		| Array<{
				/** The name used in athenaNet */
				name?: string | null;
				/** The athenaNet ID */
				state?: string | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'reference.listTopInsurancePackages':
		| {
				insurancepackages?: Array<{
					/** The first address line associated with this insurance package, often on the insurance card itself as a place to send claims. */
					address?: string | null;
					/** The second address line associated with this insurance package. */
					address2?: string | null;
					/** The city associated with this insurance package. */
					city?: string | null;
					/** The athenaNet-wide insurance package (also know in the industry as an "insurance product") id. */
					insurancepackageid?: string | null;
					/** The type of product (e.g. PPO, HMO, etc.) */
					insuranceproducttypename?: string | null;
					/** The name of the insurance package. */
					name?: string | null;
					/** The percentage of insurance packages in this practice (or department, if a departmentid is specified in the input) that use this insurance package. */
					percentage?: string | null;
					/** The phone number associated with this insurance package. */
					phone?: string | null;
					/** The ranking of how often this package is used by this practice (or department, if a departmentid is specified in the input). */
					ranking?: string | null;
					/** The state associated with this insurance package. */
					state?: string | null;
					/** The zip code associated with this insurance package. */
					zip?: string | null;
				}> | null;
				/** URL for the next page of results, if any. */
				next?: string | null;
				/** URL for the previous page of results, if any. */
				previous?: string | null;
				/** Total number of records matching the request. */
				totalcount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'subscriptions.create':
		| {
				/** Unique identifier for the created subscription */
				id?: string | null;
				/** Metadata about the resource */
				meta?: {
					/** Profile URL for backport subscription */
					profile?: Array<string> | null;
					/** Version identifier */
					versionId?: string | null;
					/** Last updated timestamp */
					lastUpdated?: string | null;
				} | null;
				/** Brief description of the business purpose for which the subscription was created */
				reason?: string | null;
				/** Subscription status */
				status?: string | null;
				/** The channel on which to send notifications */
				channel?: {
					/** Channel type */
					type?: string | null;
					/** MIME type of the payload */
					payload?: string | null;
					/** Payload content extensions */
					_payload?: {
						/** Payload configuration */
						extension?: Array<{
							/** http://hl7.org/fhir/uv/subscriptions-backport/StructureDefinition/backport-payload-content */
							url?: string | null;
							/** Payload content type */
							valueCode?: string | null;
						}> | null;
					} | null;
				} | null;
				/** URL of the SubscriptionTopic */
				criteria?: string | null;
				/** Extensions for subscription filter criteria */
				_criteria?: {
					/** One extension per search parameter (ah-practice is required, others optional) */
					extension?: Array<{
						/** Fixed value: "http://hl7.org/fhir/uv/subscriptions-backport/StructureDefinition/backport-filter-criteria" */
						url?: string | null;
						/** Examples: "ah-practice=Organization/a-1.Practice-195900,Organization/a-2.Practice-195901" or "ah-department=Organization/a-195900.Department-1,Organization/a-195901.Department-*" */
						valueString?: string | null;
					}> | null;
				} | null;
				/** Subscription */
				resourceType?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'subscriptions.delete':
		| {
				/** OperationOutcome */
				resourceType?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'subscriptions.get':
		| {
				/** Metadata about the resource */
				meta?: {
					/** Profile URL for backport subscription */
					profile?: Array<string> | null;
				} | null;
				/** Brief description of the business purpose for which the subscription was created */
				reason?: string | null;
				/** Subscription status */
				status?: string | null;
				/** The channel on which to send notifications */
				channel?: {
					/** Channel type */
					type?: string | null;
					/** MIME type of the payload */
					payload?: string | null;
					/** Payload content extensions */
					_payload?: {
						/** Payload configuration */
						extension?: Array<{
							/** http://hl7.org/fhir/uv/subscriptions-backport/StructureDefinition/backport-payload-content */
							url?: string | null;
							/** Payload content type */
							valueCode?: string | null;
						}> | null;
					} | null;
				} | null;
				/** URL of the SubscriptionTopic (e.g., https://api.platform.athenahealth.com/fhir/r4/SubscriptionTopic/Patient.update) */
				criteria?: string | null;
				/** Extensions for subscription filter criteria */
				_criteria?: {
					/** One extension per search parameter (ah-practice is required, others optional) */
					extension?: Array<{
						/** Fixed value: "http://hl7.org/fhir/uv/subscriptions-backport/StructureDefinition/backport-filter-criteria" */
						url?: string | null;
						/** Examples: "ah-practice=Organization/a-1.Practice-195900,Organization/a-2.Practice-195901" or "ah-department=Organization/a-195900.Department-1,Organization/a-195901.Department-*" */
						valueString?: string | null;
					}> | null;
				} | null;
				/** Subscription */
				resourceType?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'subscriptions.list':
		| {
				/** Unique identifier for the Bundle */
				id?: string | null;
				/** searchset */
				type?: string | null;
				/** Array of Subscription resources */
				entry?: Array<{
					/** Absolute URL of the Subscription resource */
					fullUrl?: string | null;
					resource?: {
						/** Unique identifier for the subscription */
						id?: string | null;
						/** Metadata about the resource */
						meta?: {
							/** Profile URL for backport subscription */
							profile?: Array<string> | null;
							/** Version identifier */
							versionId?: string | null;
							/** Last updated timestamp */
							lastUpdated?: string | null;
						} | null;
						/** Brief description of the business reason for which the subscription was created */
						reason?: string | null;
						/** Subscription status */
						status?: string | null;
						/** The channel on which to send notifications */
						channel?: {
							/** Channel type (rest-hook) */
							type?: string | null;
							/** MIME type of the payload */
							payload?: string | null;
							/** Payload content extensions */
							_payload?: {
								/** Payload configuration */
								extension?: Array<{
									/** Extension URL for payload content */
									url?: string | null;
									/** Payload content type */
									valueCode?: string | null;
								}> | null;
							} | null;
						} | null;
						/** URL of the SubscriptionTopic */
						criteria?: string | null;
						/** Extensions for subscription filter criteria */
						_criteria?: {
							/** One extension per search parameter (ah-practice is required, others optional) */
							extension?: Array<{
								/** Fixed value: "http://hl7.org/fhir/uv/subscriptions-backport/StructureDefinition/backport-filter-criteria" */
								url?: string | null;
								/** Examples: "ah-practice=Organization/a-1.Practice-195900,Organization/a-2.Practice-195901" or "ah-department=Organization/a-195900.Department-1,Organization/a-195901.Department-*" */
								valueString?: string | null;
							}> | null;
						} | null;
						/** Subscription */
						resourceType?: string | null;
					} | null;
				}> | null;
				/** Total number of subscriptions */
				total?: number | null;
				/** Bundle */
				resourceType?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'subscriptions.listTopics':
		| {
				/** Unique identifier for the Bundle */
				id?: string | null;
				/** searchset */
				type?: string | null;
				/** Array of SubscriptionTopic resources */
				entry?: Array<{
					/** Absolute URL of the SubscriptionTopic resource */
					fullUrl?: string | null;
					resource?: {
						/** Topic identifier (e.g., Patient.create, Appointment.check-in) */
						id?: string | null;
						/** Canonical identifier for this subscription topic */
						url?: string | null;
						/** Publication status (active, draft, retired) */
						status?: string | null;
						/** Properties by which a Subscription can filter notifications for this topic */
						canFilterBy?: Array<{
							/** Modifiers that can be used with this filter */
							modifier?: Array<string> | null;
							/** athena resource type */
							resource?: string | null;
							/** Human-readable description of this filter */
							description?: string | null;
							/** Parameter name to use in backport-filter extension */
							filterParameter?: string | null;
						}> | null;
						/** Human-readable description of the topic */
						description?: string | null;
						/** Whether this is for testing purposes */
						experimental?: boolean | null;
						/** SubscriptionTopic */
						resourceType?: string | null;
					} | null;
				}> | null;
				/** Bundle */
				resourceType?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'subscriptions.update':
		| {
				/** Metadata about the resource */
				meta?: {
					/** Profile URL for backport subscription */
					profile?: Array<string> | null;
				} | null;
				/** Brief description of the business purpose for which the subscription was created */
				reason?: string | null;
				/** Subscription status */
				status?: string | null;
				/** The channel on which to send notifications */
				channel?: {
					/** Channel type */
					type?: string | null;
					/** MIME type of the payload */
					payload?: string | null;
					/** Payload content extensions */
					_payload?: {
						/** Payload configuration */
						extension?: Array<{
							/** http://hl7.org/fhir/uv/subscriptions-backport/StructureDefinition/backport-payload-content */
							url?: string | null;
							/** Payload content type */
							valueCode?: string | null;
						}> | null;
					} | null;
				} | null;
				/** URL of the SubscriptionTopic (e.g., https://api.platform.athenahealth.com/fhir/r4/SubscriptionTopic/Patient.update) */
				criteria?: string | null;
				/** Extensions for subscription filter criteria */
				_criteria?: {
					/** One extension per search parameter (ah-practice is required, others optional) */
					extension?: Array<{
						/** Fixed value: "http://hl7.org/fhir/uv/subscriptions-backport/StructureDefinition/backport-filter-criteria" */
						url?: string | null;
						/** Examples: "ah-practice=Organization/a-1.Practice-195900,Organization/a-2.Practice-195901" or "ah-department=Organization/a-195900.Department-1,Organization/a-195901.Department-*" */
						valueString?: string | null;
					}> | null;
				} | null;
				/** Subscription */
				resourceType?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
};
