// Generated from ModMed's OpenAPI spec (https://portal.api.modmed.com/llms.txt,
// fetched 2026-12-11); modmed-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type ModMedJsonValue =
	| null
	| boolean
	| number
	| string
	| ModMedJsonValue[]
	| { [key: string]: ModMedJsonValue | undefined };

export const MODMED_OPERATION_IDS = [
	'accounts.search',
	'allergyIntolerances.create',
	'allergyIntolerances.get',
	'allergyIntolerances.search',
	'allergyIntolerances.update',
	'appointments.create',
	'appointments.get',
	'appointments.search',
	'appointments.update',
	'conditions.create',
	'conditions.get',
	'conditions.search',
	'conditions.update',
	'coverage.create',
	'coverage.get',
	'coverage.search',
	'coverage.update',
	'diagnosticReports.get',
	'diagnosticReports.search',
	'encounters.get',
	'encounters.search',
	'familyHistory.get',
	'familyHistory.search',
	'insurancePlans.get',
	'insurancePlans.search',
	'locations.get',
	'locations.search',
	'medicationStatements.create',
	'medicationStatements.get',
	'medicationStatements.search',
	'medicationStatements.update',
	'metadata.get',
	'organizations.create',
	'organizations.get',
	'organizations.search',
	'patients.create',
	'patients.get',
	'patients.search',
	'patients.update',
	'practitioners.create',
	'practitioners.get',
	'practitioners.search',
	'procedures.create',
	'procedures.get',
	'procedures.search',
	'relatedPeople.get',
	'serviceRequests.get',
	'serviceRequests.search',
	'slots.search',
	'tasks.create',
	'tasks.get',
	'tasks.listNames',
	'tasks.search',
	'tasks.update',
] as const;

export type ModMedOperationId = (typeof MODMED_OPERATION_IDS)[number];

export type ModMedOperationInputs = {
	'accounts.search': {
		/** Account resources can be searched by patient id, which is a required field. */
		patient: string;
	};
	'allergyIntolerances.create': {
		resource: {
			resourceType: 'AllergyIntolerance';
			id?: string;
			clinicalStatus?: Record<string, ModMedJsonValue>;
			patient?: Record<string, ModMedJsonValue>;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
	'allergyIntolerances.get': {
		/** The resource ID */
		id: string;
	};
	'allergyIntolerances.search': {
		/** Returns statements for a specific patient. */
		patient?: string;
	};
	'allergyIntolerances.update': {
		/** The resource ID */
		id: string;
		resource: {
			resourceType: 'AllergyIntolerance';
			id?: string;
			clinicalStatus?: Record<string, ModMedJsonValue>;
			patient?: Record<string, ModMedJsonValue>;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
	'appointments.create': {
		resource: {
			resourceType: 'Appointment';
			id?: string;
			status: string;
			appointmentType?: Record<string, ModMedJsonValue>;
			start: string;
			end: string;
			participant: Array<Record<string, ModMedJsonValue>>;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
	'appointments.get': {
		/** The resource ID */
		id: string;
		/** Optional header. `Referral` adds Referral Contact and Referral Source information to the Appointment payload. */
		contentFlag?: 'Referral';
	};
	'appointments.search': {
		/** Number of records to use as the page size for paginated search. The maximum page size for this Resource is 50 */
		count?: number;
		/** This is an Optional Date in the format _lastUpdated=gtDATE, _lastUpdated=eqDATE and _lastUpdated=leDATE in the format yyyy-mm-dd */
		lastUpdated?: string;
		/** The style of appointment or patient that has been booked in the slot (not service type) */
		appointmentType?: string;
		/** Created date in format of yyyy-MM-dd'T'HH:mm:ss.SSSSSSSZ */
		created?: string;
		/** Appointment date/time. */
		date?: string;
		/** This location is listed in the participants of the appointment */
		location?: string;
		/** Page to be used for paginated search */
		page?: number;
		/** One of the individuals of the appointment is this patient */
		patient?: string;
		/** One of the individuals of the appointment is this practitioner */
		practitioner?: string;
		/** The overall status of the appointment */
		status?: string;
		/** Additional information to support the appointment */
		supportingInfo?: string;
		/** Optional header. `Referral` adds Referral Contact and Referral Source information to the Appointment payload. */
		contentFlag?: 'Referral' | 'Pagination_optimization_disabled';
	};
	'appointments.update': {
		/** The resource ID */
		id: string;
		resource: {
			resourceType: 'Appointment';
			id?: string;
			status?: string;
			appointmentType?: Record<string, ModMedJsonValue>;
			start?: string;
			end?: string;
			participant?: Array<Record<string, ModMedJsonValue>>;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
	'conditions.create': {
		resource: {
			resourceType: 'Condition';
			id?: string;
			code?: Record<string, ModMedJsonValue>;
			subject?: Record<string, ModMedJsonValue>;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
	'conditions.get': {
		/** The resource ID */
		id: string;
	};
	'conditions.search': {
		/** Returns statements for a specific patient. */
		patient?: string;
		/** This is an Optional Date in the format _lastUpdated=gtDATE, _lastUpdated=eqDATE and _lastUpdated=leDATE in the format yyyy-mm-dd */
		lastUpdated?: string;
		/** Filter by clipboard section, in the form identifier=condition-type|<code>. Valid codes: PROB (Problem List, default if this param is omitted), PMC, Ocular, EAADH, EAASH, GYHP, GYNCH, GYNBH, MSHDH, MSHSH, PDDH, PDSH, PLSH, SKDH — see the Condition page for what each code means. An unrecognized… */
		identifier?: string;
	};
	'conditions.update': {
		/** The Condition ID */
		id: string;
		resource: {
			resourceType: 'Condition';
			id?: string;
			code?: Record<string, ModMedJsonValue>;
			subject?: Record<string, ModMedJsonValue>;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
	'coverage.create': {
		resource: {
			resourceType: 'Coverage';
			id?: string;
			status?: string;
			beneficiary?: Record<string, ModMedJsonValue>;
			payor?: Array<Record<string, ModMedJsonValue>>;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
	'coverage.get': {
		/** The resource ID */
		id: string;
	};
	'coverage.search': {
		/** Number of records to use as the page size for paginated search. The maximum page size for this Resource is 100 */
		count?: number;
		/** This is an Optional Date in the format _lastUpdated=gtDATE, _lastUpdated=eqDATE and _lastUpdated=leDATE in the format yyyy-mm-dd */
		lastUpdated?: string;
		/** The order of the insurance policy, it can be 1= Primary , 2= Secondary 3 = Tertiary */
		order?: string;
		/** Page to be used for paginated search */
		page?: number;
		/** The unique Patient Identifier */
		patient?: string;
		/** Reconciliation Id Received from a successful Coverage CREATE call */
		reconciliationId?: string;
	};
	'coverage.update': {
		/** The resource ID */
		id: string;
		resource: {
			resourceType: 'Coverage';
			id?: string;
			status?: string;
			beneficiary?: Record<string, ModMedJsonValue>;
			payor?: Array<Record<string, ModMedJsonValue>>;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
	'diagnosticReports.get': {
		/** The resource ID */
		id: string;
	};
	'diagnosticReports.search': {
		/** Number of records to use as the page size for paginated search. The maximum page size for this Resource is 50 */
		count?: number;
		/** This is an Optional Date in the format _lastUpdated=gtDATE, _lastUpdated=eqDATE and _lastUpdated=leDATE in the format yyyy-mm-dd */
		lastUpdated?: string;
		/** An encounter in which this request is made */
		encounter?: string;
		/** Page to be used for paginated search */
		page?: number;
		/** Search by subject - a patient */
		patient?: string;
		/** Composite Request ID */
		requisition?: string;
		/** Diagnostic Report Type Search Parameter. */
		type?: string;
	};
	'encounters.get': {
		/** The resource ID */
		id: string;
	};
	'encounters.search': {
		/** Number of records to use as the page size for paginated search. The maximum page size for this Resource is 50 */
		count?: number;
		/** This is an Optional Date in the format _lastUpdated=gtDATE, _lastUpdated=eqDATE and _lastUpdated=leDATE in the format yyyy-mm-dd */
		lastUpdated?: string;
		/** The appointment that scheduled this encounter */
		appointment?: string;
		/** A date within the period the Encounter lasted */
		date?: string;
		/** Page to be used for paginated search */
		page?: number;
		/** The patient or group present at the encounter */
		patient?: string;
		/** planned | arrived | triaged | in-progress | onleave | finished | cancelled + */
		status?: string;
	};
	'familyHistory.get': {
		/** The resource ID */
		id: string;
	};
	'familyHistory.search': {
		/** Number of records to use as the page size for paginated search. The maximum page size for this Resource is 50 */
		count?: number;
		/** Page to be used for paginated search */
		page?: number;
		/** The identity of a subject to list family member history items for */
		patient?: string;
	};
	'insurancePlans.get': {
		/** The resource ID */
		id: string;
	};
	'insurancePlans.search': {
		/** Number of records to use as the page size for paginated search. The maximum page size for this Resource is 100 */
		count?: number;
		/** This is an Optional Date in the format _lastUpdated=gtDATE, _lastUpdated=eqDATE and _lastUpdated=leDATE in the format yyyy-mm-dd */
		lastUpdated?: string;
		/** An organization of which this organization forms a part */
		ownedBy?: string;
		/** Page to be used for paginated search */
		page?: number;
		/** Is the Organization record active */
		status?: string;
	};
	'locations.get': {
		/** The resource ID */
		id: string;
	};
	'locations.search': {
		/** Number of records to use as the page size for paginated search. The maximum page size for this Resource is 100 */
		count?: number;
		/** This is an Optional Date in the format _lastUpdated=gtDATE, _lastUpdated=eqDATE and _lastUpdated=leDATE in the format yyyy-mm-dd */
		lastUpdated?: string;
		/** A city specified in an address */
		addressCity?: string;
		/** A country specified in an address */
		addressCountry?: string;
		/** Is the Organization record active */
		postalCode?: string;
		/** A state specified in an address */
		addressState?: string;
		/** A portion of the location's name or alias */
		name?: string;
		/** Page to be used for paginated search */
		page?: number;
		/** Searches for locations with a specific kind of status */
		status?: string;
	};
	'medicationStatements.create': {
		resource: {
			resourceType: 'MedicationStatement';
			id?: string;
			status?: string;
			medicationCodeableConcept?: Record<string, ModMedJsonValue>;
			subject?: Record<string, ModMedJsonValue>;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
	'medicationStatements.get': {
		/** The resource ID */
		id: string;
	};
	'medicationStatements.search': {
		/** Number of records to use as the page size for paginated search. The maximum page size for this Resource is 50 */
		count?: number;
		/** Page to be used for paginated search */
		page?: number;
		/** Returns statements for a specific patient. */
		patient?: string;
	};
	'medicationStatements.update': {
		/** The resource ID */
		id: string;
		resource: {
			resourceType: 'MedicationStatement';
			id?: string;
			status?: string;
			medicationCodeableConcept?: Record<string, ModMedJsonValue>;
			subject?: Record<string, ModMedJsonValue>;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
	'metadata.get': Record<string, never>;
	'organizations.create': {
		resource: {
			resourceType: 'Organization';
			id?: string;
			name?: string;
			active?: boolean;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
	'organizations.get': {
		/** The resource ID append id with pay| or prov| */
		id: string;
	};
	'organizations.search': {
		/** Number of records to use as the page size for paginated search. The maximum page size for this Resource is 100 */
		count?: number;
		/** This is an Optional Date in the format _lastUpdated=gtDATE, _lastUpdated=eqDATE and _lastUpdated=leDATE in the format yyyy-mm-dd */
		lastUpdated?: string;
		/** Is the Organization record active */
		active?: string;
		/** Any identifier for the organization (not the accreditation issuer's identifier) */
		identifier?: string;
		/** A portion of the organization's name or alias */
		name?: string;
		/** Page to be used for paginated search */
		page?: number;
		/** A code for the type of organization use pay or prov */
		type: 'pay' | 'prov';
	};
	'patients.create': {
		resource: {
			resourceType: 'Patient';
			id?: string;
			name: Array<Record<string, ModMedJsonValue>>;
			gender?: string;
			birthDate?: string;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
	'patients.get': {
		/** The resource ID */
		id: string;
		/** Optional header. `Referral` adds Referral Contact and Referral Source information to the Patient payload. */
		contentFlag?: 'Referral';
	};
	'patients.search': {
		/** Number of records to use as the page size for paginated search. The maximum page size for this Resource is 50 */
		count?: number;
		/** This is an Optional Date in the format _lastUpdated=gtDATE, _lastUpdated=eqDATE and _lastUpdated=leDATE in the format yyyy-mm-dd */
		lastUpdated?: string;
		/** A postalCode specified in an address */
		postalCode?: string;
		/** Whether the patient record is active (true|false) */
		active?: string;
		/** This is the patient's Date of birth - Valid format yyyy-MM-dd */
		birthdate?: string;
		/** A value in an email contact */
		email?: string;
		/** This is the patient's last name - Supports exact matches */
		family?: string;
		/** This is the patient's gender - male, female, or unknown */
		gender?: string;
		/** Patient's nominated general practitioner, not the organization that manages the record */
		generalPractitioner?: string;
		/** A portion of the given name of the patient */
		given?: string;
		/** This is a List of Identifiers for a Patient. Valid Identifier Systems are MRN with a system value of https://www.hl7.org/fhir/v2/0203/index.html#v2-0203-MR, SSN with a system value of http://hl7.org/fhir/sid/us-ssn, or PMS to be used for the PMS Id */
		identifier?: string;
		/** Language code (irrespective of use value) */
		language?: string;
		/** Page to be used for paginated search */
		page?: number;
		/** A value in a phone contact */
		phone?: string;
		/** Returns patients with an ethnicity extension matching the specified code. Detailed Extension specification can be found at: http://hl7.org/fhir/us/core/StructureDefinition/us-core-ethnicity. */
		usCoreEthnicity?: string;
		/** Returns patients with a race extension matching the specified code. Detailed Extension specification can be found at: http://hl7.org/fhir/us/core/StructureDefinition/us-core-race. */
		usCoreRace?: string;
		/** If the Patient has been assigned a Referral Source in MMPM, this will be a reference to that ID. Referral Sources can be found by querying the following Value Set: {base url}/{firm_url_prefix}/ema/fhir/v2/ValueSet/referral-source */
		referralSource?: string;
		/** Optional header. `Referral` adds Referral Contact and Referral Source information to the Patient payload. */
		contentFlag?: 'Referral' | 'Pagination_optimization_disabled';
	};
	'patients.update': {
		/** The resource ID */
		id: string;
		resource: {
			resourceType: 'Patient';
			id?: string;
			name?: Array<Record<string, ModMedJsonValue>>;
			gender?: string;
			birthDate?: string;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
	'practitioners.create': {
		resource: {
			resourceType: 'Practitioner';
			id?: string;
			active?: boolean;
			name?: Array<Record<string, ModMedJsonValue>>;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
	'practitioners.get': {
		/** The resource ID */
		id: string;
	};
	'practitioners.search': {
		/** Number of records to use as the page size for paginated search. The maximum page size for this Resource is 100 */
		count?: number;
		/** This is an Optional Date in the format _lastUpdated=gtDATE, _lastUpdated=eqDATE and _lastUpdated=leDATE in the format yyyy-mm-dd */
		lastUpdated?: string;
		/** Whether the practitioner record is active */
		active?: string;
		/** A value in an email contact */
		email?: string;
		/** A portion of the family name */
		family?: string;
		/** A portion of the given name */
		given?: string;
		/** A practitioner's Identifier */
		identifier?: string;
		/** Page to be used for paginated search */
		page?: number;
		/** A value in a phone contact */
		phone?: string;
		/** type=‘ref’ (to find referring providers) */
		type?: string;
	};
	'procedures.create': {
		resource: {
			resourceType: 'Procedure';
			id?: string;
			status: string;
			subject: Record<string, ModMedJsonValue>;
			code: Record<string, ModMedJsonValue>;
			identifier: Array<Record<string, ModMedJsonValue>>;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
	'procedures.get': {
		/** The resource ID, in the form PSX|<integer> or OSX|<integer> */
		id: string;
	};
	'procedures.search': {
		/** The unique Patient Identifier. Required. */
		patient: string;
		/** Required. Filter by section, in the form identifier=procedure-type|PSX or identifier=procedure-type|OSX. No other values are accepted. */
		identifier: string;
		/** Number of records to use as the page size for paginated search. */
		count?: number;
		/** Page to be used for paginated search */
		page?: number;
	};
	'relatedPeople.get': {
		/** The resource ID */
		id: string;
	};
	'serviceRequests.get': {
		/** The resource ID */
		id: string;
	};
	'serviceRequests.search': {
		/** Number of records to use as the page size for paginated search. The maximum page size for this Resource is 50 */
		count?: number;
		/** This is an Optional Date in the format _lastUpdated=gtDATE, _lastUpdated=eqDATE and _lastUpdated=leDATE in the format yyyy-mm-dd */
		lastUpdated?: string;
		/** Date request signed */
		authored?: string;
		/** Classification of service */
		category?: string;
		/** Page to be used for paginated search */
		page?: number;
		/** Search by subject - a patient */
		patient?: string;
		/** An encounter in which this request is made */
		encounter?: string;
		/** Who/what is requesting service */
		requester?: string;
		/** Composite Request ID */
		requisition?: string;
		/** draft | active | suspended | completed | entered-in-error | cancelled */
		status?: string;
	};
	'slots.search': {
		/** The style of appointment or patient that may be booked in the slot */
		appointmentType: string;
		/** The param "date" supports date with prefix of eq in yyyy-MM-dd'T'HH:mm:ss.SSSSSSSZ format AND date range with start date with ge prefix and yyyy-MM-dd'T'HH:mm:ss.SSSSSSSZ format and end date with le prefix and yyyy-MM-dd'T'HH:mm:ss.SSSSSSSZ format */
		date?: string;
		/** List of identifiers to search by for Slots. Valid Identifier Systems are PRN with a system value of https://www.hl7.org/fhir/v2/0203/index.html#v2-0203-PRN which is used for Provider id, FI with a system value of https://www.hl7.org/fhir/v2/0203/index.html#v2-0203-FI which is used for Location id */
		identifier?: string;
	};
	'tasks.create': {
		resource: {
			resourceType: 'Task';
			id?: string;
			description: string;
			location: Record<string, ModMedJsonValue>;
			priority: string;
			input: Array<Record<string, ModMedJsonValue>>;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
	'tasks.get': {
		/** The resource ID */
		id: string;
	};
	'tasks.listNames': Record<string, never>;
	'tasks.search': {
		/** Number of records to use as the page size for paginated search. The maximum page size for this Resource is 50 */
		count?: number;
		/** This is an Optional Date in the format _lastUpdated=gtDATE, _lastUpdated=eqDATE and _lastUpdated=leDATE in the format yyyy-mm-dd. For EMA tasks this searches the task's last-modified date; for PM Recalls it also matches against recall activity timestamps. */
		lastUpdated?: string;
		/** Search by the date the task was created (Task.authoredOn). */
		authoredOn?: string;
		/** Search by the ServiceRequest (lab order) this task is based on. The ServiceRequest must resolve to a lab request/order belonging to the authenticated firm; if it doesn't, the search returns zero results. */
		basedOn?: string;
		/** Selects which task type to search: TASK (default) for general EMA tasks, or PMRECALL for PM Recalls. Does not filter within a type. Any other value returns an OperationOutcome error (400/422) listing the valid values. */
		code?: string;
		/** Search by the visit (Encounter) associated with the task. */
		encounter?: string;
		/** Search by the facility (Location) assigned to the task. */
		location?: string;
		/** Search by the task's last-modified timestamp. Distinct from _lastUpdated. */
		modified?: string;
		/** Page to be used for paginated search */
		page?: number;
		/** Search by the patient (Task.for). */
		patient?: string;
		/** Search by assignee. Accepts either a Practitioner reference (an individual assignee) or a CT-GRP|{id} CareTeam identifier (a staff-group assignee). */
		performer?: string;
		/** Search by the task's due date (Task.executionPeriod.end). This is a single due-date match, not a start/end range. */
		period?: string;
		/** Search by the staff member who created or last modified the task (Task.requester). */
		requester?: string;
		/** ready | received | completed | cancelled */
		status?: string;
	};
	'tasks.update': {
		/** The resource ID, in the form TASK|<integer> */
		id: string;
		resource: {
			resourceType: 'Task';
			id: string;
			description: string;
			location?: Record<string, ModMedJsonValue>;
			priority?: string;
			input: Array<Record<string, ModMedJsonValue>>;
			[field: string]: ModMedJsonValue | undefined;
		};
	};
};

export type ModMedOperationOutputs = {
	'accounts.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'allergyIntolerances.create':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'allergyIntolerances.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'allergyIntolerances.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'allergyIntolerances.update':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.create':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'appointments.update':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'conditions.create':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'conditions.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'conditions.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'conditions.update':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'coverage.create':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'coverage.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'coverage.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'coverage.update':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'diagnosticReports.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'diagnosticReports.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'encounters.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'encounters.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'familyHistory.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'familyHistory.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'insurancePlans.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'insurancePlans.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locations.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locations.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'medicationStatements.create':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'medicationStatements.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'medicationStatements.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'medicationStatements.update':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'metadata.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'organizations.create':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'organizations.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'organizations.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'patients.create':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'patients.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'patients.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'patients.update':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'practitioners.create':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'practitioners.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'practitioners.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'procedures.create':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'procedures.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'procedures.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'relatedPeople.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'serviceRequests.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'serviceRequests.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'slots.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.create':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.get':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.listNames':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.search':
		| {
				resourceType?: string | null;
				id?: string | null;
				type?: string | null;
				total?: number | null;
				link?: Array<{
					relation?: string | null;
					url?: string | null;
				}> | null;
				entry?: Array<{
					resource?: Record<string, ModMedJsonValue> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.update':
		| {
				resourceType?: string | null;
				id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
};
