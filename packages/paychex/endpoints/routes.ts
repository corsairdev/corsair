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
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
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
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** A finished change answers with at least one of these fields. */
	tells?: readonly string[];
	/** The list a finished delete answers with, empty or not. */
	emptied?: string;
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** The version of the reply and of the request that the reference documents. */
	media?: string;
	sends?: string;
	/** The version for checks that are processed, when the input says so. */
	processed?: string;
	/** State taxes change through a JSON Patch, which the client makes. */
	stateTax?: true;
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'companies.list': {
		method: 'GET',
		path: '/companies',
		query: ['displayid', 'offset', 'limit'],
		riskLevel: 'read',
		description:
			'List the companies this app can reach, with their IDs. Every other call starts from one of these. Give offset and limit to read them in pages: metadata.pagination.itemCount is the number of all.',
		media: 'application/vnd.paychex.companies.v1+json',
	},
	'companies.get': {
		method: 'GET',
		path: '/companies/{companyId}',
		query: ['includelineage'],
		riskLevel: 'read',
		description:
			'Read one company with address, contacts and tax ID. includelineage adds the companies it came from and those it became. Tax IDs come back as their last 4 digits.',
		media: 'application/vnd.paychex.company.v1+json',
	},
	'jobs.list': {
		method: 'GET',
		path: '/companies/{companyId}/jobs',
		query: ['asof'],
		riskLevel: 'read',
		description:
			'List the jobs of a company, which hours and pay can be booked to. asof shows it as it was on a date.',
		media: 'application/vnd.paychex.company.jobs.v1+json',
	},
	'jobTitles.list': {
		method: 'GET',
		path: '/companies/{companyId}/jobtitles',
		query: [],
		riskLevel: 'read',
		description: 'List the job titles of a company.',
		media: 'application/vnd.paychex.company.jobtitles.v1+json',
	},
	'laborAssignments.list': {
		method: 'GET',
		path: '/companies/{companyId}/laborassignments',
		query: ['asof'],
		riskLevel: 'read',
		description:
			'List the labor assignments of a company. asof shows it as it was on a date.',
		media: 'application/vnd.paychex.company.laborassignments.v1+json',
	},
	'locations.list': {
		method: 'GET',
		path: '/companies/{companyId}/locations',
		query: ['asof'],
		riskLevel: 'read',
		description:
			'List the locations of a company. asof shows it as it was on a date.',
		media: 'application/vnd.paychex.company.locations.v1+json',
	},
	'organizations.list': {
		method: 'GET',
		path: '/companies/{companyId}/organizations',
		query: ['asof'],
		riskLevel: 'read',
		description:
			'List the organization units of a company, such as departments. asof shows it as it was on a date.',
		media: 'application/vnd.paychex.company.organizations.v1+json',
	},
	'workerStatuses.list': {
		method: 'GET',
		path: '/companies/{companyId}/workerstatuses',
		query: [],
		riskLevel: 'read',
		description:
			'List the statuses and reasons a worker can have. workers.setStatus needs an ID from here.',
		media: 'application/vnd.paychex.company.workerstatuses.v1+json',
	},
	'jobs.get': {
		method: 'GET',
		path: '/companies/{companyId}/jobs/{jobId}',
		query: ['asof'],
		riskLevel: 'read',
		description: 'Read one job.',
		media: 'application/vnd.paychex.company.job.v1+json',
	},
	'jobTitles.get': {
		method: 'GET',
		path: '/companies/{companyId}/jobtitles/{jobTitleId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one job title.',
		media: 'application/vnd.paychex.company.jobtitle.v1+json',
	},
	'laborAssignments.get': {
		method: 'GET',
		path: '/companies/{companyId}/laborassignments/{laborAssignmentId}',
		query: ['asof'],
		riskLevel: 'read',
		description: 'Read one labor assignment.',
		media: 'application/vnd.paychex.company.laborassignment.v1+json',
	},
	'locations.get': {
		method: 'GET',
		path: '/companies/{companyId}/locations/{locationId}',
		query: ['asof'],
		riskLevel: 'read',
		description: 'Read one location.',
		media: 'application/vnd.paychex.company.location.v1+json',
	},
	'organizations.get': {
		method: 'GET',
		path: '/companies/{companyId}/organizations/{organizationId}',
		query: ['asof'],
		riskLevel: 'read',
		description: 'Read one organization unit.',
		media: 'application/vnd.paychex.company.organization.v1+json',
	},
	'workerStatuses.get': {
		method: 'GET',
		path: '/companies/{companyId}/workerstatuses/{workerStatusId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one worker status.',
		media: 'application/vnd.paychex.company.workerstatus.v1+json',
	},
	'jobs.create': {
		method: 'POST',
		path: '/companies/{companyId}/jobs',
		query: [],
		riskLevel: 'write',
		description:
			'Add a job that hours and pay can be booked to. When the company splits job numbers into segments, jobs.getSegments has their number and length.',
		media: 'application/vnd.paychex.company.jobs.v1+json',
		sends: 'application/vnd.paychex.company.jobs.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'jobs.update': {
		method: 'PATCH',
		path: '/companies/{companyId}/jobs/{jobId}',
		query: [],
		riskLevel: 'write',
		description: 'Change the name, number or dates of a job.',
		media: 'application/vnd.paychex.company.jobs.v1+json',
		sends: 'application/vnd.paychex.company.jobs.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'jobs.getSegments': {
		method: 'GET',
		path: '/companies/{companyId}/jobsegments',
		query: [],
		riskLevel: 'read',
		description:
			'Read how the company builds its job numbers. Only for companies that split them into segments.',
		media: 'application/vnd.paychex.company.jobsegments.v1+json',
	},
	'companies.listStateTaxes': {
		method: 'GET',
		path: '/companies/{companyId}/statetaxes',
		query: [],
		riskLevel: 'read',
		description: 'List the states in which the company withholds income tax.',
	},
	'companies.listEmploymentTypes': {
		method: 'GET',
		path: '/companies/{companyId}/customemploymenttypes',
		query: [],
		riskLevel: 'read',
		description: 'List the employment types the company made itself.',
	},
	'companies.listContactTypes': {
		method: 'GET',
		path: '/companies/{companyId}/contacttypes',
		query: [],
		riskLevel: 'read',
		description:
			'List the kinds of contact and relationship a worker can have, with the IDs contacts.create needs.',
		media: 'application/vnd.paychex.company.contacttypes.v1+json',
	},
	'companies.listDocumentCategories': {
		method: 'GET',
		path: '/companies/{companyId}/documentcategories',
		query: [],
		riskLevel: 'read',
		description:
			'List the document categories, with the IDs documents.upload needs.',
	},
	'payPeriods.list': {
		method: 'GET',
		path: '/companies/{companyId}/payperiods',
		query: ['status', 'from', 'to'],
		riskLevel: 'read',
		description:
			'List pay periods with their dates, check date and status. A check can only be added to one that has not been processed. Give from and to together.',
		lists: 'csv',
		media: 'application/vnd.paychex.payroll.periods.v1+json',
	},
	'payPeriods.get': {
		method: 'GET',
		path: '/companies/{companyId}/payperiods/{payperiodId}',
		query: [],
		riskLevel: 'read',
		description: 'Read the dates, check date and status of one pay period.',
		media: 'application/vnd.paychex.payroll.period.v1+json',
	},
	'payPeriods.listFrequencies': {
		method: 'GET',
		path: '/companies/{companyId}/payfrequencies',
		query: ['payfrequency'],
		riskLevel: 'read',
		description: 'List how often workers can be paid, such as weekly.',
		media: 'application/vnd.paychex.payroll.payfrequencies.v1+json',
	},
	'companyPayComponents.list': {
		method: 'GET',
		path: '/companies/{companyId}/paycomponents',
		query: ['effectonpay', 'asof', 'classificationtype', 'name'],
		riskLevel: 'read',
		description:
			'List the earnings, deductions and other pay components the company has set up. Checks and workers use their componentId. asof shows it as it was on a date.',
		media: 'application/vnd.paychex.payroll.paycomponents.v1+json',
	},
	'companyPayComponents.get': {
		method: 'GET',
		path: '/companies/{companyId}/paycomponents/{paycomponentId}',
		query: ['asof'],
		riskLevel: 'read',
		description:
			'Read one pay component of the company. asof shows it as it was on a date.',
		media: 'application/vnd.paychex.payroll.paycomponent.v1+json',
	},
	'companyPayComponents.listCalculationBases': {
		method: 'GET',
		path: '/companies/{companyId}/calculationbases',
		query: [],
		riskLevel: 'read',
		description: 'List what a percentage or a rate can be calculated from.',
		media: 'application/vnd.paychex.payroll.calculationbases.v1+json',
	},
	'customFields.list': {
		method: 'GET',
		path: '/companies/{companyId}/customfields',
		query: [],
		riskLevel: 'read',
		description: 'List the fields the company added to worker records.',
		media: 'application/vnd.paychex.company.customfields.v1+json',
	},
	'customFields.get': {
		method: 'GET',
		path: '/companies/{companyId}/customfields/{customFieldId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one field the company added.',
		media: 'application/vnd.paychex.company.customfield.v1+json',
	},
	'customFields.create': {
		method: 'POST',
		path: '/companies/{companyId}/customfields',
		query: [],
		riskLevel: 'write',
		description:
			'Add a field to worker records. checkStub prints it on the pay stub.',
		media: 'application/vnd.paychex.company.customfields.v1+json',
		sends: 'application/vnd.paychex.company.customfields.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'customFields.update': {
		method: 'PATCH',
		path: '/companies/{companyId}/customfields/{customfieldid}',
		query: [],
		riskLevel: 'write',
		description: 'Change a field of worker records.',
		media: 'application/vnd.paychex.company.customfield.v1+json',
		sends: 'application/vnd.paychex.company.customfield.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'customFields.delete': {
		method: 'DELETE',
		path: '/companies/{companyId}/customfields/{customfieldid}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a field of worker records.',
		empty: true,
		headers: { 'X-payx-client-correlationId': 'requestId' },
	},
	'customFieldCategories.list': {
		method: 'GET',
		path: '/companies/{companyId}/customfieldscategories',
		query: [],
		riskLevel: 'read',
		description: 'List the categories that group custom fields.',
		media: 'application/vnd.paychex.company.customfieldscategories.v1+json',
	},
	'customFieldCategories.get': {
		method: 'GET',
		path: '/companies/{companyId}/customfieldscategories/{categoryId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one category of custom fields.',
		media: 'application/vnd.paychex.company.customfieldscategory.v1+json',
	},
	'customFieldCategories.create': {
		method: 'POST',
		path: '/companies/{companyId}/customfieldscategories',
		query: [],
		riskLevel: 'write',
		description: 'Add a category for custom fields.',
		media: 'application/vnd.paychex.company.customfieldscategories.v1+json',
		sends: 'application/vnd.paychex.company.customfieldscategories.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'customFieldCategories.update': {
		method: 'PATCH',
		path: '/companies/{companyId}/customfieldscategories/{categoryid}',
		query: [],
		riskLevel: 'write',
		description: 'Rename a category of custom fields.',
		media: 'application/vnd.paychex.company.customfieldscategories.v1+json',
		sends: 'application/vnd.paychex.company.customfieldscategory.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'customFieldCategories.delete': {
		method: 'DELETE',
		path: '/companies/{companyId}/customfieldscategories/{categoryid}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a category of custom fields.',
		empty: true,
		headers: { 'X-payx-client-correlationId': 'requestId' },
	},
	'workers.list': {
		method: 'GET',
		path: '/companies/{companyId}/workers',
		query: [
			'givenname',
			'familyname',
			'legallastfour',
			'employeeid',
			'from',
			'to',
			'locationid',
			'status',
			'offset',
			'limit',
		],
		riskLevel: 'read',
		description:
			'List the workers of a company. A large company can take too long in one call, so give offset and limit: 100 a page is what Paychex recommends, and metadata.pagination.itemCount is the number of all. Or find workers by one kind of filter: name with the last 4 digits of the tax ID, the days the record was made (from and to), employee ID, location or status. Paychex takes no other mix, and no filter beside offset and limit. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.workers.v1+json',
	},
	'workers.get': {
		method: 'GET',
		path: '/workers/{workerId}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one worker: name, birth date, status, job, supervisor and contact details. The tax ID comes back as its last 4 digits. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.worker.v1+json',
	},
	'workers.listStatuses': {
		method: 'GET',
		path: '/workers/{workerId}/status',
		query: [],
		riskLevel: 'read',
		description:
			'List the past, present and future statuses of a worker. A reason can say that someone is on medical or disability leave. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.company.workerstatuses.v1+json',
	},
	'workers.create': {
		method: 'POST',
		path: '/companies/{companyId}/workers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add one or more workers as IN_PROGRESS. Paychex contacts each new person by itself: when communications has an EMAIL (BUSINESS first, then PERSONAL) or else a BUSINESS MOBILE_PHONE, it sends an invitation there to finish onboarding in Flex. Tell the approver who gets one, or leave those out and nobody is contacted. New workers are not paid until all their details are complete. Give each a workerCorrelationId when you add several: some can fail while others are added.',
		media: 'application/vnd.paychex.workers.v1+json',
		sends: 'application/vnd.paychex.workers.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'workers.update': {
		method: 'PATCH',
		path: '/workers/{workerId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the record of a worker, such as name, job or supervisor. The tax ID of an active worker cannot be changed. Use workers.setStatus for the status.',
		media: 'application/vnd.paychex.worker.v1+json',
		sends: 'application/vnd.paychex.worker.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'workers.setStatus': {
		method: 'PATCH',
		path: '/workers/{workerId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the status of a worker, such as TERMINATED or ACTIVE, from a date. Someone who is terminated is no longer paid in regular payrolls. A supervisor cannot be terminated. Their direct deposits end unless keepDirectDeposits is true. The status counts from effectiveDate on.',
		media: 'application/vnd.paychex.worker.v1+json',
		sends: 'application/vnd.paychex.worker.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'workers.deleteInProgress': {
		method: 'DELETE',
		path: '/workers/{workerId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a worker who is still in progress. Active workers cannot be deleted.',
		empty: true,
		headers: { 'X-payx-client-correlationId': 'requestId' },
	},
	'workers.getI9Status': {
		method: 'GET',
		path: '/workers/{workerId}/i-nine/status',
		query: [],
		riskLevel: 'read',
		description:
			'Read whether the I-9 form of a worker is done. The reply holds personal data: repeat only what was asked for.',
	},
	'workers.listTimeOff': {
		method: 'GET',
		path: '/workers/{workerId}/timeoff',
		query: [],
		riskLevel: 'read',
		description:
			'List the time off balances of a worker, one for each kind of leave, which can include sick leave. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.worker.timeoff.v1+json',
	},
	'workers.listAssignmentDistributions': {
		method: 'GET',
		path: '/workers/{workerId}/assignmentdistributions',
		query: [],
		riskLevel: 'read',
		description:
			'List how the pay of a worker is spread over labor assignments and jobs.',
		media: 'application/vnd.paychex.worker.assignmentdistributions.v1+json',
	},
	'communications.list': {
		method: 'GET',
		path: '/workers/{workerId}/communications',
		query: [],
		riskLevel: 'read',
		description:
			'List the addresses, phone numbers and email addresses of a worker. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.worker.communications.v1+json',
	},
	'communications.get': {
		method: 'GET',
		path: '/workers/{workerId}/communications/{communicationId}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one address, phone number or email address of a worker. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.worker.communication.v1+json',
	},
	'communications.create': {
		method: 'POST',
		path: '/workers/{workerId}/communications',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add an address, phone number or email address to a worker. Pay papers can go to a mailing address, and the home address can change which taxes apply.',
		media: 'application/vnd.paychex.worker.communication.v1+json',
		sends: 'application/vnd.paychex.worker.communication.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'communications.update': {
		method: 'PATCH',
		path: '/workers/{workerId}/communications/{communicationId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an address, phone number or email address of a worker. Pay papers can go to a mailing address, and the home address can change which taxes apply.',
		media: 'application/vnd.paychex.worker.communication.v1+json',
		sends: 'application/vnd.paychex.worker.communication.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'communications.delete': {
		method: 'DELETE',
		path: '/workers/{workerId}/communications/{communicationId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove a phone number or email address of a worker. A street address or PO box cannot be removed.',
		media: 'application/vnd.paychex.worker.communications.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'contacts.list': {
		method: 'GET',
		path: '/workers/{workerId}/contacts',
		query: [],
		riskLevel: 'read',
		description:
			'List the emergency and other contacts of a worker. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.worker.contacts.v1+json',
	},
	'contacts.get': {
		method: 'GET',
		path: '/workers/{workerId}/contacts/{contactId}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one contact of a worker. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.worker.contact.v1+json',
	},
	'contacts.create': {
		method: 'POST',
		path: '/workers/{workerId}/contacts',
		query: [],
		riskLevel: 'write',
		description:
			'Add contacts to a worker, each a person or an organization with a phone number, address or email address. One contact of each type is primary: a new primary one replaces the old one.',
		media: 'application/vnd.paychex.worker.contacts.v1+json',
		sends: 'application/vnd.paychex.worker.contacts.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'contacts.update': {
		method: 'PATCH',
		path: '/workers/{workerId}/contacts/{contactId}',
		query: [],
		riskLevel: 'write',
		description: 'Change a contact of a worker.',
		media: 'application/vnd.paychex.worker.contacts.v1+json',
		sends: 'application/vnd.paychex.worker.contacts.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content', 'relationship'],
	},
	'contacts.delete': {
		method: 'DELETE',
		path: '/workers/{workerId}/contacts/{contactId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a contact of a worker.',
		empty: true,
		headers: { 'X-payx-client-correlationId': 'requestId' },
	},
	'workerCustomFields.list': {
		method: 'GET',
		path: '/workers/{workerId}/customfields',
		query: ['asof'],
		riskLevel: 'read',
		description:
			'List the values of custom fields on a worker. asof shows it as it was on a date. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.worker.customfields.v1+json',
	},
	'workerCustomFields.get': {
		method: 'GET',
		path: '/workers/{workerId}/customfields/{workerCustomFieldId}',
		query: ['asof'],
		riskLevel: 'read',
		description:
			'Read one custom field value of a worker. asof shows it as it was on a date. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.worker.customfield.v1+json',
	},
	'workerCustomFields.create': {
		method: 'POST',
		path: '/workers/{workerId}/customfields',
		query: [],
		riskLevel: 'write',
		description: 'Set a custom field on a worker.',
		media: 'application/vnd.paychex.worker.customfields.v1+json',
		sends: 'application/vnd.paychex.worker.customfields.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'workerCustomFields.update': {
		method: 'PATCH',
		path: '/workers/{workerId}/customfields/{workerCustomFieldId}',
		query: [],
		riskLevel: 'write',
		description: 'Change a custom field value of a worker.',
		media: 'application/vnd.paychex.worker.customfield.v1+json',
		sends: 'application/vnd.paychex.worker.customfield.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'workerCustomFields.delete': {
		method: 'DELETE',
		path: '/workers/{workerId}/customfields/{workerCustomFieldId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Remove a custom field value from a worker.',
		empty: true,
		headers: { 'X-payx-client-correlationId': 'requestId' },
	},
	'payRates.list': {
		method: 'GET',
		path: '/workers/{workerId}/compensation/payrates',
		query: ['asof'],
		riskLevel: 'read',
		description:
			'List the pay rates of a worker: hourly, daily or salary, in US dollars. asof shows it as it was on a date. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.payroll.compensation.payrates.v1+json',
	},
	'payRates.get': {
		method: 'GET',
		path: '/workers/{workerId}/compensation/payrates/{rateId}',
		query: ['asof'],
		riskLevel: 'read',
		description:
			'Read one pay rate of a worker, in US dollars. asof shows it as it was on a date. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.payroll.compensation.payrate.v1+json',
	},
	'payRates.create': {
		method: 'POST',
		path: '/workers/{workerId}/compensation/payrates',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a pay rate for a worker. The worker is paid with it from its start date. amount is in US dollars, for the period that rateType names.',
		media: 'application/vnd.paychex.payroll.compensation.payrate.v1+json',
		sends: 'application/vnd.paychex.payroll.compensation.payrate.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'payRates.update': {
		method: 'PATCH',
		path: '/workers/{workerId}/compensation/payrates/{rateId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change what a worker is paid. amount is in US dollars, for the period that rateType names.',
		media: 'application/vnd.paychex.payroll.compensation.payrate.v1+json',
		sends: 'application/vnd.paychex.payroll.compensation.payrate.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'payRates.delete': {
		method: 'DELETE',
		path: '/workers/{workerId}/compensation/payrates/{rateId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Remove a pay rate from a worker.',
		empty: true,
		headers: { 'X-payx-client-correlationId': 'requestId' },
	},
	'payRates.getCompensation': {
		method: 'GET',
		path: '/workers/{workerId}/compensation',
		query: ['asof'],
		riskLevel: 'read',
		description:
			'Read how a worker is paid in one call: rates and pay standards. asof shows it as it was on a date. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.payroll.compensation.v1+json',
	},
	'payRates.getStandards': {
		method: 'GET',
		path: '/workers/{workerId}/compensation/paystandards',
		query: [],
		riskLevel: 'read',
		description:
			'Read how often a worker is paid and with which standard hours.',
		media: 'application/vnd.paychex.payroll.compensation.paystandards.v1+json',
	},
	'workerPayComponents.list': {
		method: 'GET',
		path: '/workers/{workerId}/paycomponents',
		query: ['effectonpay', 'asof', 'name', 'componentid', 'classificationtype'],
		riskLevel: 'read',
		description:
			'List the repeating deductions and additions of a worker, such as union dues. value is US dollars for FLAT_DOLLAR_AMOUNT and percent for PERCENTAGE, where 5 is 5 %. asof shows it as it was on a date. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.payroll.paycomponents.v1+json',
	},
	'workerPayComponents.get': {
		method: 'GET',
		path: '/workers/{workerId}/paycomponents/{workerComponentId}',
		query: ['asof'],
		riskLevel: 'read',
		description:
			'Read one repeating deduction or addition of a worker. value is US dollars for FLAT_DOLLAR_AMOUNT and percent for PERCENTAGE, where 5 is 5 %. asof shows it as it was on a date. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.payroll.paycomponent.v1+json',
	},
	'workerPayComponents.create': {
		method: 'POST',
		path: '/workers/{workerId}/paycomponents',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a repeating deduction or addition to an active worker. value is US dollars for FLAT_DOLLAR_AMOUNT and percent for PERCENTAGE, where 5 is 5 %. It counts from startDate to endDate, on the checks that its frequency and check limit cover, so read payPeriods.list and tell the person the first pay period.',
		media: 'application/vnd.paychex.payroll.paycomponents.v1+json',
		sends: 'application/vnd.paychex.payroll.paycomponents.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'workerPayComponents.update': {
		method: 'PATCH',
		path: '/workers/{workerId}/paycomponents/{workerComponentId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a repeating deduction or addition of a worker. value is US dollars for FLAT_DOLLAR_AMOUNT and percent for PERCENTAGE, where 5 is 5 %. To change the value, give it with its type, so that dollars cannot be read as percent. It counts from startDate to endDate, on the checks that its frequency and check limit cover, so read payPeriods.list and tell the person the first pay period.',
		media: 'application/vnd.paychex.payroll.paycomponent.v1+json',
		sends: 'application/vnd.paychex.payroll.paycomponent.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'workerPayComponents.updateMany': {
		method: 'PATCH',
		path: '/workers/{workerId}/paycomponents',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change several repeating deductions or additions of one worker in one call. value is US dollars for FLAT_DOLLAR_AMOUNT and percent for PERCENTAGE, where 5 is 5 %. To change the value, give it with its type, so that dollars cannot be read as percent. Each counts on coming checks within its dates, frequency and check limit.',
		media: 'application/vnd.paychex.payroll.paycomponents.v1+json',
		sends: 'application/vnd.paychex.payroll.paycomponents.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'workerPayComponents.delete': {
		method: 'DELETE',
		path: '/workers/{workerId}/paycomponents/{workerComponentId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove a repeating deduction or addition from a worker. Coming checks no longer have it.',
		empty: true,
		headers: { 'X-payx-client-correlationId': 'requestId' },
	},
	'directDeposits.list': {
		method: 'GET',
		path: '/workers/{workerId}/directdeposits',
		query: ['effectivitydate', 'asof'],
		riskLevel: 'read',
		description:
			'List the bank accounts the pay of a worker goes to, and how it is split. Account and routing numbers come back as their last 4 digits. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.payroll.directdeposits.v1+json',
	},
	'directDeposits.get': {
		method: 'GET',
		path: '/workers/{workerId}/directdeposits/{directDepositId}',
		query: ['effectivitydate'],
		riskLevel: 'read',
		description:
			'Read one bank account of a worker. Account and routing numbers come back as their last 4 digits. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.payroll.directdeposit.v1+json',
	},
	'directDeposits.create': {
		method: 'POST',
		path: '/workers/{workerId}/directdeposits',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send pay of a worker to one more bank account. Real wages go there on coming checks. Confirm the numbers with the person first: a request to change bank details is a common fraud. value is US dollars for FLAT_DOLLAR_AMOUNT and percent for PERCENTAGE, where 5 is 5 %. REMAINDER takes what is left.',
		media: 'application/vnd.paychex.payroll.directdeposit.v1+json',
		sends: 'application/vnd.paychex.payroll.directdeposit.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'directDeposits.update': {
		method: 'PATCH',
		path: '/workers/{workerId}/directdeposits/{directDepositId}',
		query: ['effectivitydate'],
		riskLevel: 'destructive',
		description:
			'Change the share of pay that goes to one bank account of a worker. Real wages follow it. The account itself cannot be changed: add the new one and delete the old one. value is US dollars for FLAT_DOLLAR_AMOUNT and percent for PERCENTAGE, where 5 is 5 %. To change the value, give it with its type, so that dollars cannot be read as percent.',
		media: 'application/vnd.paychex.payroll.directdeposit.v1+json',
		sends: 'application/vnd.paychex.payroll.directdeposit.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'directDeposits.updateMany': {
		method: 'PATCH',
		path: '/workers/{workerId}/directdeposits',
		query: ['effectivitydate'],
		riskLevel: 'destructive',
		description:
			'Change how the pay of a worker is split over several bank accounts in one call, or swap their priority. Real wages follow it on coming checks. value is US dollars for FLAT_DOLLAR_AMOUNT and percent for PERCENTAGE, where 5 is 5 %. To change the value, give it with its type, so that dollars cannot be read as percent.',
		media: 'application/vnd.paychex.payroll.directdeposits.v1+json',
		sends: 'application/vnd.paychex.payroll.directdeposits.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'directDeposits.delete': {
		method: 'DELETE',
		path: '/workers/{workerId}/directdeposits/{directDepositId}',
		query: ['effectivitydate'],
		riskLevel: 'destructive',
		description:
			'Stop paying a worker into one bank account. Read directDeposits.list first: the share of this account has to go to another one.',
		empty: true,
		headers: { 'X-payx-client-correlationId': 'requestId' },
	},
	'federalTax.get': {
		method: 'GET',
		path: '/workers/{workerId}/federaltax',
		query: [],
		riskLevel: 'read',
		description:
			'Read the W-4 settings of a worker. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.worker.federaltax2020.v1+json',
	},
	'federalTax.update': {
		method: 'PATCH',
		path: '/workers/{workerId}/federaltax',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the W-4 settings of a worker. The tax withheld from coming checks changes. Amounts are in US dollars. The values have to come from a W-4 the worker signed. taxesWithheld false stops the withholding. An override amount cannot be combined with an extra amount or a percentage, and entering one kind removes what was saved of the other.',
		media: 'application/vnd.paychex.worker.federaltax2020.v1+json',
		sends: 'application/vnd.paychex.worker.federaltax2020.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'stateTaxes.list': {
		method: 'GET',
		path: '/workers/{workerId}/statetaxes',
		query: [],
		riskLevel: 'read',
		description:
			'List the state tax settings of a worker: the share of the pay taxed in each state, the state of residence, and the workerTaxId that stateTaxes.update needs. The reply holds personal data: repeat only what was asked for.',
	},
	'checks.listForCompany': {
		method: 'GET',
		path: '/companies/{companyId}/checks',
		query: ['payperiodid', 'offset', 'limit', 'filterbyuserid'],
		riskLevel: 'read',
		description:
			'List the checks of a company in one pay period. processed has to match the period: Paychex answers in another form once it has processed one. Only processed checks come in pages, with offset and limit. filterbyuserid true shows only the checks this app added. Amounts are in US dollars. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.payroll.checks.v1+json',
		processed: 'application/vnd.paychex.payroll.processedchecks.v1+json',
	},
	'checks.listForWorker': {
		method: 'GET',
		path: '/workers/{workerId}/checks',
		query: ['payperiodid', 'filterbyuserid'],
		riskLevel: 'read',
		description:
			'List the checks of a worker in one pay period. processed has to match the period: Paychex answers in another form once it has processed one. Amounts are in US dollars. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.payroll.checks.v1+json',
		processed: 'application/vnd.paychex.payroll.processedchecks.v1+json',
	},
	'checks.get': {
		method: 'GET',
		path: '/workers/{workerId}/checks/{externalCheckId}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one check of a worker with earnings, deductions and taxes. processed has to match its pay period. Amounts are in US dollars. The reply holds personal data: repeat only what was asked for.',
		media: 'application/vnd.paychex.payroll.check.v1+json',
		processed: 'application/vnd.paychex.payroll.processedcheck.v1+json',
	},
	'checks.createForWorker': {
		method: 'POST',
		path: '/workers/{workerId}/checks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a check for a worker to a pay period that has not been processed. It lands in the pay period you name in payPeriodId and is paid on the check date of that period: read payPeriods.get first and show both dates. Amounts are US dollars. Each line is paid in one of eight ways: payHours alone (at the default hourly rate of the worker), payHours with payRate, payHours with payRateId, payUnits alone (at the default hourly rate), payUnits with payRate, payUnits with payRateId, payAmount alone (a flat amount), or for salaried people payRateId alone or with payHours and memoed true. memoed true also keeps hours or units beside a payAmount for information only. If the answer gets lost, read checks.listForWorker for that pay period before you repeat it, and repeat it with the same requestId, or the worker can be paid twice.',
		media: 'application/vnd.paychex.payroll.check.v1+json',
		sends: 'application/vnd.paychex.payroll.check.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'checks.createForCompany': {
		method: 'POST',
		path: '/companies/{companyId}/checks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add checks for several workers to a pay period that has not been processed. It lands in the pay period you name in payPeriodId and is paid on the check date of that period: read payPeriods.get first and show both dates. Amounts are US dollars. Each line is paid in one of eight ways: payHours alone (at the default hourly rate of the worker), payHours with payRate, payHours with payRateId, payUnits alone (at the default hourly rate), payUnits with payRate, payUnits with payRateId, payAmount alone (a flat amount), or for salaried people payRateId alone or with payHours and memoed true. memoed true also keeps hours or units beside a payAmount for information only. If the answer gets lost, read checks.listForWorker for that pay period before you repeat it, and repeat it with the same requestId, or the worker can be paid twice. Give each a checkCorrelationId: some can fail while others are added. Up to 100 checks, all for one pay period.',
		media: 'application/vnd.paychex.payroll.checks.v1+json',
		sends: 'application/vnd.paychex.payroll.checks.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'checks.delete': {
		method: 'DELETE',
		path: '/workers/{workerId}/checks/{externalCheckId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove a check of a worker that has not been processed. The worker is not paid with it.',
		media: 'application/vnd.paychex.payroll.check.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		emptied: 'content',
	},
	'checks.deleteAllFromApp': {
		method: 'DELETE',
		path: '/checks?deletebyuserid=true',
		query: ['payperiodid'],
		riskLevel: 'destructive',
		description:
			'Remove every check this app added to a pay period that has not been processed, for all workers. That includes the checks other tools added with the same app. Read checks.listForCompany with processed false and filterbyuserid true first, and show what goes. Paychex picks the checks when this runs, so one that was added after you looked goes too.',
		empty: true,
		headers: { 'X-payx-client-correlationId': 'requestId' },
	},
	'checks.addComponent': {
		method: 'POST',
		path: '/checks/{checkId}/checkcomponents',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add an earning or a deduction to a check that has not been processed. The worker is paid with it in the pay period of that check. payAmount and payRate are in US dollars. Each line is paid in one of eight ways: payHours alone (at the default hourly rate of the worker), payHours with payRate, payHours with payRateId, payUnits alone (at the default hourly rate), payUnits with payRate, payUnits with payRateId, payAmount alone (a flat amount), or for salaried people payRateId alone or with payHours and memoed true. memoed true also keeps hours or units beside a payAmount for information only. If the answer gets lost, read the check before you repeat it, and repeat it with the same requestId.',
		media: 'application/vnd.paychex.payroll.check.checkcomponent.v1+json',
		sends: 'application/vnd.paychex.payroll.check.checkcomponent.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'checks.updateComponent': {
		method: 'PATCH',
		path: '/checks/{checkId}/checkcomponents/{checkComponentId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an earning or a deduction on a check that has not been processed. payAmount and payRate are in US dollars. To change the pay, give the whole new way. Each line is paid in one of eight ways: payHours alone (at the default hourly rate of the worker), payHours with payRate, payHours with payRateId, payUnits alone (at the default hourly rate), payUnits with payRate, payUnits with payRateId, payAmount alone (a flat amount), or for salaried people payRateId alone or with payHours and memoed true. memoed true also keeps hours or units beside a payAmount for information only.',
		media: 'application/vnd.paychex.payroll.check.checkcomponent.v1+json',
		sends: 'application/vnd.paychex.payroll.check.checkcomponent.v1+json',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
	},
	'checks.removeComponent': {
		method: 'DELETE',
		path: '/checks/{checkId}/checkcomponents/{checkComponentId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove an earning or a deduction from a check that has not been processed.',
		empty: true,
		headers: { 'X-payx-client-correlationId': 'requestId' },
	},
	'documents.list': {
		method: 'GET',
		path: '/workers/{workerId}/documents',
		query: [],
		riskLevel: 'read',
		description:
			'List the documents of a worker with name, category and whether the worker can see them. The reply holds personal data: repeat only what was asked for.',
	},
	'documents.delete': {
		method: 'DELETE',
		path: '/workers/{workerId}/documents/{documentId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a document of a worker.',
		empty: true,
		headers: { 'X-payx-client-correlationId': 'requestId' },
	},
	'stateTaxes.update': {
		method: 'PATCH',
		path: '/workers/{workerId}/statetaxes',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the state income tax settings of a worker: add states, change saved ones, or both in one call. The tax withheld from coming checks changes. Read stateTaxes.list first. After the change the shares of all states have to add up to 100 and one state is the residence, or Paychex refuses it, so send every share that moves in the same call, such as add OH with 30 and change MI from 100 to 70. A new state starts with its allowances at 0, which a second call can change.',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		stateTax: true,
		sends: 'application/json-patch+json',
		tells: ['content'],
	},
} as const satisfies Record<string, Route>;
