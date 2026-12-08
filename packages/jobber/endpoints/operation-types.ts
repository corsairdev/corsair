// Generated from Jobber's OpenAPI spec (https://developer.getjobber.com/docs/,
// fetched 2026-12-08); jobber-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type JobberJsonValue =
	| null
	| boolean
	| number
	| string
	| JobberJsonValue[]
	| { [key: string]: JobberJsonValue | undefined };

export const JOBBER_OPERATION_IDS = [
	'accounts.get',
	'clients.archive',
	'clients.create',
	'clients.get',
	'clients.list',
	'clients.update',
	'invoices.create',
	'invoices.delete',
	'invoices.get',
	'invoices.list',
	'invoices.update',
	'jobs.create',
	'jobs.deleteMany',
	'jobs.get',
	'jobs.list',
	'jobs.update',
	'productsAndServices.get',
	'properties.create',
	'properties.delete',
	'properties.get',
	'properties.list',
	'properties.update',
	'quotes.archive',
	'quotes.create',
	'quotes.delete',
	'quotes.get',
	'quotes.list',
	'quotes.update',
	'requests.create',
	'requests.delete',
	'requests.get',
	'requests.list',
	'requests.update',
	'users.get',
	'users.list',
	'visits.get',
	'visits.list',
] as const;

export type JobberOperationId = (typeof JOBBER_OPERATION_IDS)[number];

export type JobberAddressAttributesInput = {
	/** The first line of the street address */
	street1?: string;
	/** The second line of the street address */
	street2?: string;
	/** The city */
	city?: string;
	/** The country */
	country?: string;
	/** The state or province */
	province?: string;
	/** The zip or postal code */
	postalCode?: string;
};

export type JobberAnswerAttributesInput = {
	/** Text response of the question */
	textAnswer?: string;
	/** Date asresponse of the question */
	dateAnswer?: string;
	/** Boolean response of the question */
	checkboxAnswer?: boolean;
	/** Dropdown response of the question */
	dropdownAnswer?: string;
	/** Text array as response of the question */
	checkboxGroupAnswer?: Array<string>;
};

export type JobberAssessmentCreateInputInput = {
	/** The instructions for the assessment */
	instructions?: string;
	/** The schedule for the visit */
	schedule?: JobberScheduledItemAttributesInput;
};

export type JobberClientCreateInputInput = {
	/** The title of the client */
	title?: 'MR' | 'MS' | 'MRS' | 'MISS' | 'DR';
	/** The first name of the client */
	firstName?: string;
	/** The last name of the client */
	lastName?: string;
	/** The company name of the client */
	companyName?: string;
	/** Use company name as the primary name of the client */
	isCompany?: boolean;
	/** The client's phone numbers */
	phones?: Array<JobberPhoneNumberCreateAttributesInput>;
	/** The client's email addresses */
	emails?: Array<JobberEmailCreateAttributesInput>;
	/** The client's properties */
	properties?: Array<JobberPropertyAttributesInput>;
	/** The client's billing address */
	billingAddress?: JobberAddressAttributesInput;
	/** The client's custom fields */
	customFields?: Array<JobberCustomFieldAttributesInput>;
};

export type JobberClientEditInputInput = {
	/** The title of the client */
	title?: 'MR' | 'MS' | 'MRS' | 'MISS' | 'DR';
	/** The first name of the client */
	firstName?: string;
	/** The last name of the client */
	lastName?: string;
	/** The company name of the client */
	companyName?: string;
	/** Use company name as the primary name of the client */
	isCompany?: boolean;
	/** List of phone numbers to append to the client's phones */
	phonesToAdd?: Array<JobberPhoneNumberCreateAttributesInput>;
	/** List of phone numbers to be updated */
	phonesToEdit?: Array<JobberPhoneNumberUpdateAttributesInput>;
	/** List of phone numbers to delete from the client's phones */
	phonesToDelete?: Array<string>;
	/** List of emails to append to the client's email addresses */
	emailsToAdd?: Array<JobberEmailCreateAttributesInput>;
	/** List of emails to be updated */
	emailsToEdit?: Array<JobberEmailUpdateAttributesInput>;
	/** List of emails to delete from the client */
	emailsToDelete?: Array<string>;
	/** The client's billing address */
	billingAddress?: JobberAddressAttributesInput;
	/** The client's custom fields */
	customFields?: Array<JobberCustomFieldAttributesInput>;
};

export type JobberCostModifierAttributesInput = {
	/** The value of the cost modifier */
	rate: number;
	/** The way to apply the cost modifier */
	type: 'Percent' | 'Unit';
};

export type JobberCustomFieldAttributesInput = {
	/** The ID of the custom value being changed */
	id?: string;
	/** The boolean value to set */
	valueBoolean?: boolean;
	/** The float value to set */
	valueNumber?: number;
	/** The select value to set */
	valueSelect?: string;
	/** The text value to set */
	valueText?: string;
	/** The URL value to set */
	valueUrl?: string;
	/** The length value to set */
	valueAreaLength?: number;
	/** The width value to set */
	valueAreaWidth?: number;
};

export type JobberCustomFieldsCreateInputInput = {
	/** Database ID of the custom field template. Needed for 'creating' a new custom field on a work object */
	customFieldTemplateId: string;
	/** String value of the custom field. Valid for boolean, text, number, and select. */
	value?: string;
	/** Length of area type */
	dimension1?: string;
	/** Width of area type */
	dimension2?: string;
};

export type JobberCustomFieldsEditInputInput = {
	/** Database ID of the custom_field_value */
	id?: string;
	/** Database ID of the custom field template. Needed for 'creating' a new custom field on a work object */
	customFieldTemplateId?: string;
	/** String value of the custom field. Valid for boolean, text, number, and select. */
	value?: string;
	/** Length of area type */
	dimension1?: string;
	/** Width of area type */
	dimension2?: string;
};

export type JobberDiscountInputInput = {
	/** The discount rate of the invoice */
	discountRate?: number;
	/** The discount type of the invoice */
	discountType?: 'Percent' | 'Unit';
};

export type JobberEmailCreateAttributesInput = {
	/** The email address type. */
	description?: 'MAIN' | 'WORK' | 'PERSONAL' | 'OTHER';
	/** The email address as stored. */
	address?: string;
	/** Is this the primary email address? */
	primary?: boolean;
};

export type JobberEmailUpdateAttributesInput = {
	/** The email address type. */
	description?: 'MAIN' | 'WORK' | 'PERSONAL' | 'OTHER';
	/** The email address as stored. */
	address?: string;
	/** Is this the primary email address? */
	primary?: boolean;
	/** The id of the email address being changed. */
	id: string;
};

export type JobberFileAttachmentAttributesInput = {
	/** The id of the file attachment */
	id?: string;
	/** The name of the file */
	fileName: string;
	/** The type of file */
	contentType: string;
	/** The size of file */
	fileSize: number;
	/** The jobber object type of the parent */
	fileableType: string;
	/** The jobber object id of the parent */
	fileableId?: string;
	/** The associated key in amazon s3 */
	s3Key: string;
};

export type JobberFormSubmissionInputInput = {
	/** Associated form id */
	formId: string;
	/** Form associated with this submission */
	items?: Array<JobberItemAttributesInput>;
};

export type JobberInvoiceCreateInputInput = {
	/** The message on the invoice */
	message?: string;
	/** The subject line of the invoice */
	subject?: string;
	/** Whether credit card payments are allowed on the invoice */
	allowClientHubCreditCardPayments?: boolean;
	/** Whether ach payments are allowed on the invoice */
	allowClientHubAchPayments?: boolean;
	/** The date the invoice was issued on */
	issuedDate?: string;
	/** The discount associated with the invoice */
	discount?: JobberDiscountInputInput;
	/** The origin of the invoice */
	origin:
		| 'NEW_MOBILE'
		| 'NEW_JOBBER_ONLINE'
		| 'JOB_CLOSE_MOBILE'
		| 'JOB_CLOSE_JOBBER_ONLINE'
		| 'VISIT_CLOSE_MOBILE'
		| 'VISIT_CLOSE_JOBBER_ONLINE'
		| 'BATCH_INVOICE'
		| 'AUTOMATIC_PAYMENT'
		| 'WISETACK'
		| 'QUOTE_CONVERT_MOBILE';
	/** The due date and type of the invoice */
	dueDetails: JobberInvoiceDueDetailsInput;
	/** The unique identifier of the job to create an invoice from */
	jobId?: string;
	/** The unique identifier of the visits to create an invoice from */
	visitIds?: Array<string>;
	/** The ID of the client the invoice is made for */
	clientId: string;
	/** The tax associated with the invoice */
	tax: JobberTaxInputTypeInput;
	/** A list of unique identifiers of the deposits associated with the job to create an invoice from */
	depositIds?: Array<string>;
	/** The line items associated with the invoice */
	lineItems: Array<JobberInvoiceCreationLineItemInputInput>;
	/** List of custom fields to add */
	customFields?: Array<JobberCustomFieldsCreateInputInput>;
};

export type JobberInvoiceCreationLineItemInputInput = {
	/** The name of the line item */
	name: string;
	/** The type of line item */
	category?: 'Product' | 'Service' | 'Package';
	/** The cost of the line item */
	cost?: number;
	/** The description of the line item */
	description?: string;
	/** The quantity of the line item */
	quantity?: number;
	/** The service date of the line item */
	date?: string;
	/** Is the line item taxable */
	taxable?: boolean;
	/** The unique ID of the job line item to be linked to the invoice line item */
	jobLineItemId?: string;
};

export type JobberInvoiceDueDetailsInput = {
	/** The date the invoice is due on */
	dueDate?: string;
	/** The amount of days the invoice is due after it was issued */
	invoiceNet?: number;
};

export type JobberInvoiceEditInputInput = {
	/** The message on the invoice */
	message?: string;
	/** The id of tax on the invoice */
	taxRateId?: string;
	/** The discount type and discount rate of the discount */
	discount?: JobberDiscountInputInput;
	/** Whether to allow credit card payments or not */
	allowClientHubCreditCardPayments?: boolean;
	/** Whether to allow ach payments or not */
	allowClientHubAchPayments?: boolean;
	/** The invoice number */
	invoiceNumber?: string;
	/** The date the invoice was issued on */
	issuedDate?: string;
	/** The due date and net of the invoice */
	dueDetails?: JobberInvoiceDueDetailsInput;
	/** The subject of the invoice */
	subject?: string;
	/** List of custom fields to modify or add */
	customFields?: Array<JobberCustomFieldsEditInputInput>;
};

export type JobberItemAttributesInput = {
	/** Response of the question */
	answer?: JobberAnswerAttributesInput;
	/** Associated form item id */
	id?: string;
};

export type JobberJobCreateAttributesInput = {
	/** The ID of the property of the client */
	propertyId: string;
	/** The quote associated with the job */
	quoteId?: string;
	/** The request associated with the job */
	requestId?: string;
	/** The job form ids associated with the job */
	jobFormIds?: Array<string>;
	/** The title of the Job */
	title?: string;
	/** The number of the job */
	jobNumber?: number;
	/** The instructions on a job */
	instructions?: string;
	/** Job Timeframe detailed information */
	timeframe?: JobberTimeframeAttributesInput;
	/** Job scheduling detailed information */
	scheduling: JobberJobSchedulingAttributesInput;
	/** Job invoicing detailed information */
	invoicing: JobberJobInvoicingAttributesInput;
	/** The line items associated with the job */
	lineItems?: Array<JobberJobCreateLineItemAttributesInput>;
	/** List of custom fields to add */
	customFields?: Array<JobberCustomFieldsCreateInputInput>;
};

export type JobberJobCreateLineItemAttributesInput = {
	/** The name of the line item */
	name: string;
	/** The description of the line item */
	description?: string;
	/** The category of the line item */
	category?: 'Product' | 'Service' | 'Package';
	/** The unit price of the line item */
	unitPrice: number;
	/** The quantity of the line item */
	quantity: number;
	/** Is the line item taxable */
	taxable?: boolean;
	/** Save a copy of the new line item to products and services for future use */
	saveToProductsAndServices: boolean;
	/** The quote line item id related to this line item */
	quoteLineItemId?: string;
};

export type JobberJobEditInputInput = {
	/** The number of the job */
	jobNumber?: number;
	/** The title of the job */
	title?: string;
	/** The instructions of a job and instructions on any incomplete visits */
	instructions?: string;
	/** Add a signature or modify an existing signature */
	signature?: JobberSignatureInputInput;
	/** Job Timeframe detailed information */
	timeframe?: JobberTimeframeAttributesInput;
	/** Job scheduling detailed information */
	scheduling?: JobberJobSchedulingAttributesInput;
	/** Job invoicing detailed information */
	invoicing?: JobberJobInvoicingAttributesInput;
	/** List of custom fields to modify or add */
	customFields?: Array<JobberCustomFieldsEditInputInput>;
};

export type JobberJobInvoicingAttributesInput = {
	/** The invoicing strategy selected for the job */
	invoicingType: 'FIXED_PRICE' | 'VISIT_BASED';
	/** The frequency in which the invoicing should be done */
	invoicingSchedule: 'ON_COMPLETION' | 'PERIODIC' | 'PER_VISIT' | 'NEVER';
	/** The ICalendarRecurrenceRule that will be used for invoicing */
	recurrence?: string;
};

export type JobberJobSchedulingAttributesInput = {
	/** To whether create visits or not */
	createVisits: boolean;
	/** Should the team be notified? */
	notifyTeam: boolean;
	/** List of user ids assigned to the job and any scheduled visits */
	assignedTo?: Array<string>;
	/** The start time of the visit(s) */
	startTime?: string;
	/** The end time of the visit(s), */
	endTime?: string;
	/** The ICalendarRecurrenceRule that will be used for scheduling visits */
	recurrence?: string;
};

export type JobberLocalDateTimeAttributesInput = {
	/** The date for input */
	date: string;
	/** The time for input */
	time?: string;
	/** The timezone for input */
	timezone: string;
};

export type JobberPhoneNumberCreateAttributesInput = {
	/** The phone type */
	description?: 'MAIN' | 'WORK' | 'MOBILE' | 'HOME' | 'FAX' | 'OTHER';
	/** The phone number as stored */
	number?: string;
	/** Can the phone number receive text messages? */
	smsAllowed?: boolean;
	/** Is this the primary phone number? */
	primary?: boolean;
};

export type JobberPhoneNumberUpdateAttributesInput = {
	/** The phone type */
	description?: 'MAIN' | 'WORK' | 'MOBILE' | 'HOME' | 'FAX' | 'OTHER';
	/** The phone number as stored */
	number?: string;
	/** Can the phone number receive text messages? */
	smsAllowed?: boolean;
	/** Is this the primary phone number? */
	primary?: boolean;
	/** The id of the phone number being changed. */
	id: string;
};

export type JobberPropertyAttributesInput = {
	/** The address of the property */
	address?: JobberAddressAttributesInput;
};

export type JobberPropertyCreateInputInput = {
	/** The list of properties */
	properties?: Array<JobberPropertyAttributesInput>;
};

export type JobberPropertyEditInputInput = {
	/** The address of the property */
	address?: JobberAddressAttributesInput;
};

export type JobberQuoteCreateAttributesInput = {
	/** The description of the quote */
	title?: string;
	/** The client message for the quote */
	message?: string;
	/** A non-unique number assigned to the quote by a Service Provider */
	quoteNumber?: number;
	/** Whether to allow credit card payments or not */
	allowClientHubCreditCardPayments?: boolean;
	/** Whether to allow ach payments or not */
	allowClientHubAchPayments?: boolean;
	/** The required deposit on this quote */
	deposit?: JobberCostModifierAttributesInput;
	/** The discount applied to this quote */
	discount?: JobberCostModifierAttributesInput;
	/** The ID of the client the quote is made for */
	clientId: string;
	/** The ID of the property the quote is made for */
	propertyId: string;
	/** The ID of the request associated with the quote */
	requestId?: string;
	/** The tax rate on this quote */
	taxRateId?: string;
	/** The line items associated with the quote */
	lineItems: Array<JobberQuoteCreateLineItemAttributesInput>;
	/** List of custom fields to add */
	customFields?: Array<JobberCustomFieldsCreateInputInput>;
};

export type JobberQuoteCreateLineItemAttributesInput = {
	/** The name of the line item */
	name: string;
	/** The description of the line item */
	description?: string;
	/** The category of the line item */
	category?: 'Product' | 'Service' | 'Package';
	/** The unit price of the line item */
	unitPrice: number;
	/** The quantity of the line item */
	quantity: number;
	/** Is the line item taxable */
	taxable?: boolean;
	/** Save a copy of the new line item to products and services for future use */
	saveToProductsAndServices: boolean;
	/** The unit cost of the line item, for margin purposes */
	unitCost?: number;
	/** Is the line item considered optional? */
	optional?: boolean;
	/** When the line item is optional, is it recommended (defaulting to chosen by the client) */
	recommended?: boolean;
	/** The attached image to be added to the line item */
	image?: JobberFileAttachmentAttributesInput;
};

export type JobberQuoteEditAttributesInput = {
	/** The title of the quote */
	title?: string;
	/** The message for the client on the quote */
	message?: string;
	/** The non-unique number assigned to the quote */
	quoteNumber?: string;
	/** The discount applied to this quote */
	discount?: JobberCostModifierAttributesInput;
	/** The deposit required by this quote */
	deposit?: JobberCostModifierAttributesInput;
	/** The id of tax on the quote */
	taxRateId?: string;
	/** List of custom fields to modify or add */
	customFields?: Array<JobberCustomFieldsEditInputInput>;
	/** Whether to allow credit card payments or not */
	allowClientHubCreditCardPayments?: boolean;
	/** Whether to allow ach payments or not */
	allowClientHubAchPayments?: boolean;
};

export type JobberRequestCreateInputInput = {
	/** The ID of the client associated with the request */
	clientId: string;
	/** The ID of the property of the client, will default to last property is not selected */
	propertyId?: string;
	/** The custom form information for getting the form and set the answer to the form */
	customFormInput: JobberFormSubmissionInputInput;
	/** The inputs for creating assessment */
	assessment?: JobberAssessmentCreateInputInput;
	/** The title of the request */
	title?: string;
	/** The channel that created the request */
	source?: 'SOCIAL_MEDIA' | 'INTERNAL' | 'EXTERNAL';
};

export type JobberRequestEditInputInput = {
	/** The title of the request */
	title?: string;
};

export type JobberScheduledItemAttributesInput = {
	/** Notify the assigned team */
	notifyTeam?: boolean;
	/** The scheduled start time */
	startAt?: JobberLocalDateTimeAttributesInput;
	/** The scheduled end time */
	endAt?: JobberLocalDateTimeAttributesInput;
	/** Ids of the assigned team members */
	teamMemberIdsToAssign?: Array<string>;
};

export type JobberSignatureInputInput = {
	/** raw base64 encoded string of the signature image */
	rawImage: string;
};

export type JobberTaxInputTypeInput = {
	/** The tax id on the invoice */
	taxRateId?: string;
	/** The tax calculation method of the invoice */
	taxCalculationMethod: 'EXCLUSIVE' | 'INCLUSIVE';
};

export type JobberTimeframeAttributesInput = {
	/** The starting date */
	startAt?: string;
	/** The unit of duration */
	durationUnits?: 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS';
	/** The amount of durationUnits it lasts */
	durationValue?: number;
};

export type JobberOperationInputs = {
	'accounts.get': Record<string, never>;
	'clients.archive': {
		/** The unique identifier of the client */
		clientId: string;
	};
	'clients.create': {
		/** The attributes of the new client */
		input: JobberClientCreateInputInput;
	};
	'clients.get': {
		/** The unique identifier of the client */
		id: string;
	};
	'clients.list': {
		/** Text to match on clients search */
		searchTerm?: string;
		/** Returns the elements in the list that come after the specified cursor. */
		after?: string;
		/** Returns the elements in the list that come before the specified cursor. */
		before?: string;
		/** Returns the first _n_ elements from the list. */
		first?: number;
		/** Returns the last _n_ elements from the list. */
		last?: number;
	};
	'clients.update': {
		/** The unique identifier of the client */
		clientId: string;
		/** The attributes to modify on the existing client */
		input: JobberClientEditInputInput;
	};
	'invoices.create': {
		/** The attributes of the new invoice */
		input: JobberInvoiceCreateInputInput;
	};
	'invoices.delete': {
		/** The invoice to delete */
		invoiceId: string;
	};
	'invoices.get': {
		/** The unique identifier of the invoice to find */
		id: string;
	};
	'invoices.list': {
		/** Text to match on invoice search */
		searchTerm?: string;
		/** Returns the elements in the list that come after the specified cursor. */
		after?: string;
		/** Returns the elements in the list that come before the specified cursor. */
		before?: string;
		/** Returns the first _n_ elements from the list. */
		first?: number;
		/** Returns the last _n_ elements from the list. */
		last?: number;
	};
	'invoices.update': {
		/** The unique identifier of the invoice */
		invoiceId: string;
		/** The input for editing an invoice */
		input: JobberInvoiceEditInputInput;
	};
	'jobs.create': {
		/** The attributes of the new job */
		input: JobberJobCreateAttributesInput;
	};
	'jobs.deleteMany': {
		/** IDs of the jobs being deleted */
		jobIds: Array<string>;
	};
	'jobs.get': {
		/** The unique identifier of the job to find */
		id: string;
	};
	'jobs.list': {
		/** Text to match on job search */
		searchTerm?: string;
		/** Returns the elements in the list that come after the specified cursor. */
		after?: string;
		/** Returns the elements in the list that come before the specified cursor. */
		before?: string;
		/** Returns the first _n_ elements from the list. */
		first?: number;
		/** Returns the last _n_ elements from the list. */
		last?: number;
	};
	'jobs.update': {
		/** The unique identifier of the job */
		jobId: string;
		/** The attributes to modify on the existing job */
		input: JobberJobEditInputInput;
	};
	'productsAndServices.get': {
		/** The unique identifier of the product or service */
		id: string;
	};
	'properties.create': {
		/** The unique identifier of the client */
		clientId: string;
		/** The attributes of the new property */
		input: JobberPropertyCreateInputInput;
	};
	'properties.delete': {
		/** The property to delete */
		propertyId: string;
	};
	'properties.get': {
		/** The unique identifier of the property to find */
		id: string;
	};
	'properties.list': {
		/** Text to match properties against */
		searchTerm?: string;
		/** Returns the elements in the list that come after the specified cursor. */
		after?: string;
		/** Returns the elements in the list that come before the specified cursor. */
		before?: string;
		/** Returns the first _n_ elements from the list. */
		first?: number;
		/** Returns the last _n_ elements from the list. */
		last?: number;
	};
	'properties.update': {
		/** The unique identifier of the property */
		propertyId: string;
		/** The attributes to modify on the existing property */
		input: JobberPropertyEditInputInput;
	};
	'quotes.archive': {
		/** The unique identifier of the quote */
		id: string;
	};
	'quotes.create': {
		/** The attributes of the new quote */
		attributes: JobberQuoteCreateAttributesInput;
	};
	'quotes.delete': {
		/** The quote to delete */
		quoteId: string;
	};
	'quotes.get': {
		/** The unique identifier of the quote to find */
		id: string;
	};
	'quotes.list': {
		/** Text to match on quotes search */
		searchTerm?: string;
		/** Returns the elements in the list that come after the specified cursor. */
		after?: string;
		/** Returns the elements in the list that come before the specified cursor. */
		before?: string;
		/** Returns the first _n_ elements from the list. */
		first?: number;
		/** Returns the last _n_ elements from the list. */
		last?: number;
	};
	'quotes.update': {
		/** The unique identifier of the quote */
		quoteId: string;
		/** The attributes to modify on the existing quote */
		attributes: JobberQuoteEditAttributesInput;
	};
	'requests.create': {
		/** Input used to create a new request */
		input: JobberRequestCreateInputInput;
	};
	'requests.delete': {
		/** The identifier of request to be deleted */
		requestId: string;
	};
	'requests.get': {
		/** The unique identifier of the request to find */
		id: string;
	};
	'requests.list': {
		/** Text to match on request search */
		searchTerm?: string;
		/** Returns the elements in the list that come after the specified cursor. */
		after?: string;
		/** Returns the elements in the list that come before the specified cursor. */
		before?: string;
		/** Returns the first _n_ elements from the list. */
		first?: number;
		/** Returns the last _n_ elements from the list. */
		last?: number;
	};
	'requests.update': {
		/** The unique identifier of the request */
		requestId: string;
		/** The attributes to modify on the existing request */
		input: JobberRequestEditInputInput;
	};
	'users.get': {
		/** The unique identifier of the user to find */
		id?: string;
	};
	'users.list': {
		/** Returns the elements in the list that come after the specified cursor. */
		after?: string;
		/** Returns the elements in the list that come before the specified cursor. */
		before?: string;
		/** Returns the first _n_ elements from the list. */
		first?: number;
		/** Returns the last _n_ elements from the list. */
		last?: number;
	};
	'visits.get': {
		/** The unique identifier of the visit to find */
		id: string;
	};
	'visits.list': {
		/** Returns the elements in the list that come after the specified cursor. */
		after?: string;
		/** Returns the elements in the list that come before the specified cursor. */
		before?: string;
		/** Returns the first _n_ elements from the list. */
		first?: number;
		/** Returns the last _n_ elements from the list. */
		last?: number;
	};
};

export type JobberOperationOutputs = {
	'accounts.get': {
		id?: string | null;
		name?: string | null;
		createdAt?: string | null;
	};
	'clients.archive': {
		client?: {
			id?: string | null;
			name?: string | null;
			firstName?: string | null;
			lastName?: string | null;
			companyName?: string | null;
			isCompany?: boolean | null;
			isArchived?: boolean | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'clients.create': {
		client?: {
			id?: string | null;
			name?: string | null;
			firstName?: string | null;
			lastName?: string | null;
			companyName?: string | null;
			isCompany?: boolean | null;
			isArchived?: boolean | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'clients.get': {
		id?: string | null;
		name?: string | null;
		firstName?: string | null;
		lastName?: string | null;
		companyName?: string | null;
		isCompany?: boolean | null;
		isArchived?: boolean | null;
	};
	'clients.list': {
		nodes?: Array<{
			id?: string | null;
			name?: string | null;
			firstName?: string | null;
			lastName?: string | null;
			companyName?: string | null;
			isCompany?: boolean | null;
			isArchived?: boolean | null;
		}> | null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
	'clients.update': {
		client?: {
			id?: string | null;
			name?: string | null;
			firstName?: string | null;
			lastName?: string | null;
			companyName?: string | null;
			isCompany?: boolean | null;
			isArchived?: boolean | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'invoices.create': {
		invoice?: {
			id?: string | null;
			invoiceNumber?: string | null;
			invoiceStatus?: string | null;
			subject?: string | null;
			dueDate?: string | null;
			createdAt?: string | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'invoices.delete': {
		deletedInvoice?: {
			id?: string | null;
			invoiceNumber?: string | null;
			invoiceStatus?: string | null;
			subject?: string | null;
			dueDate?: string | null;
			createdAt?: string | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'invoices.get': {
		id?: string | null;
		invoiceNumber?: string | null;
		invoiceStatus?: string | null;
		subject?: string | null;
		dueDate?: string | null;
		createdAt?: string | null;
	};
	'invoices.list': {
		nodes?: Array<{
			id?: string | null;
			invoiceNumber?: string | null;
			invoiceStatus?: string | null;
			subject?: string | null;
			dueDate?: string | null;
			createdAt?: string | null;
		}> | null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
	'invoices.update': {
		invoice?: {
			id?: string | null;
			invoiceNumber?: string | null;
			invoiceStatus?: string | null;
			subject?: string | null;
			dueDate?: string | null;
			createdAt?: string | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'jobs.create': {
		job?: {
			id?: string | null;
			jobNumber?: number | null;
			jobStatus?: string | null;
			title?: string | null;
			startAt?: string | null;
			endAt?: string | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'jobs.deleteMany': {
		deletedJobs?: Array<{
			id?: string | null;
			jobNumber?: number | null;
			jobStatus?: string | null;
			title?: string | null;
			startAt?: string | null;
			endAt?: string | null;
		}> | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'jobs.get': {
		id?: string | null;
		jobNumber?: number | null;
		jobStatus?: string | null;
		title?: string | null;
		startAt?: string | null;
		endAt?: string | null;
	};
	'jobs.list': {
		nodes?: Array<{
			id?: string | null;
			jobNumber?: number | null;
			jobStatus?: string | null;
			title?: string | null;
			startAt?: string | null;
			endAt?: string | null;
		}> | null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
	'jobs.update': {
		job?: {
			id?: string | null;
			jobNumber?: number | null;
			jobStatus?: string | null;
			title?: string | null;
			startAt?: string | null;
			endAt?: string | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'productsAndServices.get': {
		id?: number | null;
		name?: string | null;
		description?: string | null;
	};
	'properties.create': {
		properties?: Array<{
			id?: string | null;
			street?: string | null;
			city?: string | null;
			province?: string | null;
			postalCode?: string | null;
			country?: string | null;
		}> | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'properties.delete': {
		deletedProperty?: {
			id?: string | null;
			street?: string | null;
			city?: string | null;
			province?: string | null;
			postalCode?: string | null;
			country?: string | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'properties.get': {
		id?: string | null;
		street?: string | null;
		city?: string | null;
		province?: string | null;
		postalCode?: string | null;
		country?: string | null;
	};
	'properties.list': {
		nodes?: Array<{
			id?: string | null;
			street?: string | null;
			city?: string | null;
			province?: string | null;
			postalCode?: string | null;
			country?: string | null;
		}> | null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
	'properties.update': {
		property?: {
			id?: string | null;
			street?: string | null;
			city?: string | null;
			province?: string | null;
			postalCode?: string | null;
			country?: string | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'quotes.archive': {
		quote?: {
			id?: string | null;
			quoteNumber?: string | null;
			quoteStatus?: string | null;
			title?: string | null;
			createdAt?: string | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'quotes.create': {
		quote?: {
			id?: string | null;
			quoteNumber?: string | null;
			quoteStatus?: string | null;
			title?: string | null;
			createdAt?: string | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'quotes.delete': {
		deletedQuote?: {
			id?: string | null;
			quoteNumber?: string | null;
			quoteStatus?: string | null;
			title?: string | null;
			createdAt?: string | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'quotes.get': {
		id?: string | null;
		quoteNumber?: string | null;
		quoteStatus?: string | null;
		title?: string | null;
		createdAt?: string | null;
	};
	'quotes.list': {
		nodes?: Array<{
			id?: string | null;
			quoteNumber?: string | null;
			quoteStatus?: string | null;
			title?: string | null;
			createdAt?: string | null;
		}> | null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
	'quotes.update': {
		quote?: {
			id?: string | null;
			quoteNumber?: string | null;
			quoteStatus?: string | null;
			title?: string | null;
			createdAt?: string | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'requests.create': {
		request?: {
			id?: string | null;
			requestStatus?: string | null;
			title?: string | null;
			createdAt?: string | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'requests.delete': {
		deletedRequest?: {
			id?: string | null;
			requestStatus?: string | null;
			title?: string | null;
			createdAt?: string | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'requests.get': {
		id?: string | null;
		requestStatus?: string | null;
		title?: string | null;
		createdAt?: string | null;
	};
	'requests.list': {
		nodes?: Array<{
			id?: string | null;
			requestStatus?: string | null;
			title?: string | null;
			createdAt?: string | null;
		}> | null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
	'requests.update': {
		request?: {
			id?: string | null;
			requestStatus?: string | null;
			title?: string | null;
			createdAt?: string | null;
		} | null;
		userErrors?: Array<{
			message?: string | null;
			path?: Array<string> | null;
		}> | null;
	};
	'users.get': {
		id?: string | null;
		name?: string | null;
		status?: string | null;
	};
	'users.list': {
		nodes?: Array<{
			id?: string | null;
			name?: string | null;
			status?: string | null;
		}> | null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
	'visits.get': {
		id?: string | null;
		title?: string | null;
		startAt?: string | null;
		endAt?: string | null;
		isComplete?: boolean | null;
	};
	'visits.list': {
		nodes?: Array<{
			id?: string | null;
			title?: string | null;
			startAt?: string | null;
			endAt?: string | null;
			isComplete?: boolean | null;
		}> | null;
		pageInfo?: {
			endCursor?: string | null;
			startCursor?: string | null;
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
		} | null;
		totalCount?: number | null;
	};
};
