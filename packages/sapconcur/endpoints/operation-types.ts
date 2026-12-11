// Generated from SapConcur's OpenAPI spec (https://github.com/SAP-docs/preview.developer.concur.com/tree/be1d70dcad69939b06033958bbd80c40f2518731/src/api-explorer/v4-0,
// fetched 2026-12-11); sapconcur-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type SapConcurJsonValue =
	| null
	| boolean
	| number
	| string
	| SapConcurJsonValue[]
	| { [key: string]: SapConcurJsonValue | undefined };

export const SAPCONCUR_OPERATION_IDS = [
	'accounting.addErpPackage',
	'accounting.deleteErpPackage',
	'accounting.getAccounts',
	'accounting.getCompanyMappingsForErp',
	'accounting.getErpPackage',
	'accounting.getErpPackages',
	'accounting.getLists',
	'accounting.getProcessingErrors',
	'accounting.getProcessingStatus',
	'accounting.getVendors',
	'accounting.patchAccounts',
	'accounting.patchLists',
	'accounting.patchVendors',
	'accounting.updateErpPackage',
	'cashAdvances.create',
	'cashAdvances.get',
	'cashAdvances.issue',
	'expenses.delete',
	'expenses.get',
	'expenses.listForReport',
	'expenses.listItemizations',
	'financialTransactions.acknowledge',
	'financialTransactions.getTransactionDocs',
	'financialTransactions.postErpPaymentConfirmations',
	'financialTransactions.postErpPostingConfirmations',
	'invoicePayments.getExtractedInvoiceList',
	'invoicePayments.getPaidInvoiceList',
	'invoicePayments.listProviderPayments',
	'invoicePayments.updateBulkPayments',
	'invoicePayments.updatePayment',
	'invoicePayments.updatePaymentMetadata',
	'invoicePayments.updatePayments',
	'purchaseRequests.create',
	'purchaseRequests.get',
	'quickExpenses.create',
	'quickExpenses.createWithImage',
	'reportWorkflows.approve',
	'reportWorkflows.approveAsUser',
	'reportWorkflows.recall',
	'reportWorkflows.sendBack',
	'reportWorkflows.sendBackAsUser',
	'reportWorkflows.submit',
	'reports.create',
	'reports.delete',
	'reports.get',
	'reports.getFormFields',
	'reports.update',
	'reports.updateSubmitted',
	'travelRequests.create',
	'travelRequests.createAgencyProposal',
	'travelRequests.createExpectedExpense',
	'travelRequests.delete',
	'travelRequests.deleteExpectedExpense',
	'travelRequests.get',
	'travelRequests.getAgency',
	'travelRequests.getAllocation',
	'travelRequests.getCashAdvance',
	'travelRequests.getExpectedExpense',
	'travelRequests.getParticipants',
	'travelRequests.list',
	'travelRequests.listAgencyProposals',
	'travelRequests.listCashAdvances',
	'travelRequests.listComments',
	'travelRequests.listExceptions',
	'travelRequests.listExpectedExpenseComments',
	'travelRequests.listExpectedExpenses',
	'travelRequests.listUserPolicies',
	'travelRequests.transition',
	'travelRequests.update',
	'travelRequests.updateAllocation',
	'travelRequests.updateExpectedExpense',
	'travelRequests.updateParticipants',
] as const;

export type SapConcurOperationId = (typeof SAPCONCUR_OPERATION_IDS)[number];

/** ERP Account */
export type SapConcurAccountingIntegrationAccountInput = {
	/** Flag to show if this record needs to be deleted. */
	isDeleted?: boolean;
	/** Account ID */
	id: string;
	/** Account number or GL code */
	number?: string;
	/** Account name */
	name: string;
	type: SapConcurAccountingIntegrationType1Input;
};

/** The Vendor's Address */
export type SapConcurAccountingIntegrationAddressInput = {
	/** Address Line 1 */
	addr1?: string;
	/** Address Line 2 */
	addr2?: string;
	/** Address Line 3 */
	addr3?: string;
	/** State/province */
	state?: string;
	/** Country/region name */
	country?: string;
	/** Postal Code */
	postalCode?: string;
	/** City */
	city?: string;
	/** Note */
	note?: string;
};

/** Feature capabilities of the ERP integration */
export type SapConcurAccountingIntegrationFeature2Input =
	'SUPPORTS_RECEIPT_POSTING';

/** ERP List */
export type SapConcurAccountingIntegrationListInput = {
	/** Flag to show if this record needs to be deleted. */
	isDeleted?: boolean;
	/** List identifier coming from the ERP */
	id: string;
	/** List Name coming from the ERP */
	name: string;
};

/** The type of the Vendor - EMPLOYEE or ACCOUNTING */
export type SapConcurAccountingIntegrationTypeInput = 'ACCOUNTING' | 'EMPLOYEE';

/** Account type */
export type SapConcurAccountingIntegrationType1Input =
	| 'ACCOUNTS_PAYABLE'
	| 'ACCOUNTS_RECEIVABLE'
	| 'BANK'
	| 'COST_OF_GOODS_SOLD'
	| 'CREDIT_CARD'
	| 'DEPRECIATION'
	| 'EQUITY'
	| 'EXPENSE'
	| 'FIXED_ASSETS'
	| 'FUTURE_ASSETS'
	| 'INCOME'
	| 'LOAN'
	| 'LONG_TERM_LIABILITIES'
	| 'OTHER_ASSETS'
	| 'OTHER_CURRENT_ASSETS'
	| 'OTHER_CURRENT_LIABILITIES'
	| 'OTHER_EXPENSE'
	| 'OTHER_INCOME';

export type SapConcurAccountingIntegrationVendorInput = {
	/** Flag to show if this record needs to be deleted. */
	isDeleted?: boolean;
	/** Vendor identifier coming from the ERP */
	id: string;
	type: SapConcurAccountingIntegrationTypeInput;
	/** 3-letter currency code as specified in ISO 4217 - mandatory for Accounting vendors */
	currencyCode?: string;
	/** Last Name - mandatory for Employee type vendors */
	lastName?: string;
	/** First Name */
	firstName?: string;
	/** The name of the Vendor - mandatory for Accounting vendors */
	name?: string;
	/** Employee ID - mandatory for Employee vendors */
	employeeId?: string;
	/** Company Name */
	companyName?: string;
	/** Email address - mandatory for Employee vendors */
	email?: string;
	/** The Vendor's Tax ID */
	taxId?: string;
	/** The Vendor's phone number */
	phone?: string;
	/** The Vendor's Account Number */
	accountNumber?: string;
	address?: SapConcurAccountingIntegrationAddressInput;
};

export type SapConcurCashAdvanceApprovalRequestedInput = {
	/** Amount Requested as Cash Advance */
	amount?: number;
	/** The 3-letter ISO 4217 currency code */
	currency?: string;
};

export type SapConcurConcurRequestAgencyProposalEntryInput = {
	/** List of the segments composing this entry */
	agencyProposalSegments: Array<SapConcurConcurRequestAgencyProposalSegmentInput>;
	/** Legs comments */
	comments?: string;
	/** The exchange rate that applies to the Proposal Segment amount */
	exchangeRate?: SapConcurConcurRequestExchangeRateInput;
	/** The expense link */
	matchingExpense?: SapConcurConcurRequestResourceLinkInput;
	/** Unique Identifier of Agency Proposal entry receive */
	proposalEntryUuid?: string;
	/** The amount of the Proposal Entry */
	transactionAmount?: SapConcurConcurRequestAmountInput;
	/** The date of the transaction */
	transactionDate: string;
};

export type SapConcurConcurRequestAgencyProposalSegmentInput = {
	/** True if this travel is (or has to be) handled by a travel agency */
	booked: boolean;
	/** A comments for this Proposal Segment */
	comments?: string;
	/** The number of the confirmation of this Proposal Segment */
	confirmationNumber?: string;
	/** The end date of the Proposal Segment (in the format YYYY-MM-DD).It represents the arrival date of AIRFR and TRAIN segments, check out date for HOTEL or drop off for CARRT */
	endDate?: string;
	/** The end time of the Proposal Segment (in the format HH:MM). It is expressed in the local time of the endLocation */
	endTime?: string;
	/** The Segment Leg link */
	matchingSegmentLeg?: SapConcurConcurRequestResourceLinkInput;
	/** PNR of the proposal */
	pnr: string;
	/** Whether the Agency Proposal is policy compliant or not. [true] if proposal is in policy; [false] if proposal is out of policy */
	policyCompliant?: boolean;
	/** The policy Compliant Level. [0] if policyCompliant is true; [100] if policyCompliant is false */
	policyCompliantLevel?: number;
	/** The proposal type : AIR, RAIL, CAR, HOTEL or MISC of this Proposal Segment */
	proposalSegmentType: 'AIR' | 'RAIL' | 'CAR' | 'HOTEL' | 'MISC';
	/** Unique Identifier of Agency Proposal Segment receive */
	proposalSegmentUuid?: string;
	/** The segment type : AIRFR, RAILF, CARRT, HOTEL or MISC of this Proposal Segment */
	segmentTypeCode?: 'AIRFR' | 'CARRT' | 'HOTEL' | 'MISC' | 'RAILF';
	/** The start date of the Proposal Segment (in the format YYYY-MM-DD).It represents the departure date of AIRFR and TRAIN segments, check in date for HOTEL or pickup for CARRT */
	startDate?: string;
	/** The start time of the proposal segment (in the format HH:MM). It is expressed in the local time of the startLocation */
	startTime?: string;
	/** The name of the vendor of this Proposal Segment. Max length 64 characters. */
	vendorName: string;
	/** The code of the aircraft type, for the AIR segment leg only */
	aircraft?: string;
	/** The address of the booking, for the HOTEL segment leg only */
	address?: string;
	/** Indicates if car has an air conditioner. For the CAR segment leg only */
	airConditioning?: boolean;
	/** The arrival terminal for the AIR segment leg only */
	arrivalTerminal?: string;
	/** Any special equipment required by the renter, for the CAR segment leg only */
	carEquipment?: string;
	/** The class of the AIR, CAR or RAIL segment leg only */
	classOfService?: string;
	/** The unique identifier of the class of service of the segment (will populate the Class list field of the segment form - if displayed) */
	classListItem?: SapConcurConcurRequestResourceLinkInput;
	/** The departure terminal, for the AIR segment leg only */
	departureTerminal?: string;
	/** The phone number for the drop-off address when the rental service offers drop-off, for the CAR segment leg only */
	dropOffCollectionPhoneNumber?: string;
	/** The duration in minutes of the booked flight or train, for the AIR or RAIL segment leg only. Must be greater than 0 */
	duration?: number;
	/** The end location, for the AIR or CAR segment leg only */
	endLocation?: SapConcurConcurRequestLocationInput;
	/** Additional details about the end location, for the CAR segment leg only */
	endLocationDetail?: string;
	/** The code for the ending station, for the RAIL segment leg only */
	endRailStation?: string;
	/** The name for the ending station, for the RAIL segment leg only */
	endRailStationName?: string;
	/** The flight number of the booking, for the AIR segment leg only */
	flightNumber?: string;
	/** The location of the hotel segment leg (city location schema), for the HOTEL segment leg only */
	location?: SapConcurConcurRequestLocationInput;
	/** Additional details about the location, for the HOTEL segment leg only */
	locationDetail?: string;
	/** The name for the booking, for the HOTEL or MISC segment leg only */
	name?: string;
	/** The phone number for the pickup address when the rental service offers pickup, for the CAR segment leg only */
	pickupDeliveryPhoneNumber?: string;
	/** The address postal code of the booking, for the HOTEL segment leg only */
	postalCode?: string;
	/** The phone number for the booking, for the HOTEL segment leg only */
	providerPhone?: string;
	/** The room description for the booking, for the HOTEL segment leg only */
	roomDescription?: string;
	/** The number of the seat, for the AIR or RAIL segment leg only */
	seatNumber?: string;
	/** The start location, for the AIR, CAR or RAIL segment leg only */
	startLocation?: SapConcurConcurRequestLocationInput;
	/** Additional details about the start location, for the CAR segment leg only */
	startLocationDetail?: string;
	/** The code for the starting station, for the RAIL segment leg only */
	startRailStation?: string;
	/** The name for the starting station, for the RAIL segment leg only */
	startRailStationName?: string;
	/** The train number for the booking, for the RAIL segment leg only */
	trainNumber?: string;
	/** The character code that indicates if the car has auto-transmission. A - Auto, M - Manual. For the CAR segment leg only */
	transmissionPreference?: 'A' | 'M';
	/** The number of the wagon, for the RAIL segment leg only */
	wagonNumber?: string;
};

export type SapConcurConcurRequestAllocationInput = {
	/** The amount of the allocation calculated with the percentage value multiplied by the transaction amount on the expense. This amount is given in the transaction's currency */
	allocationAmount?: SapConcurConcurRequestAmountInput;
	/** The unique allocation identifier. */
	allocationId?: string;
	/** The amount of the allocation calculated with the percentage value multiplied by the approved amount on the expense. This amount is given in the user's currency */
	approvedAmount?: SapConcurConcurRequestAmountInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom1?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom10?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom11?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom12?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom13?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom14?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom15?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom16?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom17?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom18?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom19?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom2?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom20?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom3?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom4?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom5?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom6?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom7?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom8?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom9?: SapConcurConcurRequestCustomFieldInput;
	/** The unique identifier of the expense associated with the allocation */
	expenseId?: string;
	/** Whether the allocation percent has been edited */
	percentEdited?: boolean;
	/** The percentage of the total expense that this allocation represents */
	percentage?: number;
	/** The amount of the allocation calculated with the percentage value multiplied by the posted amount on the expense. This amount is given in the user's currency */
	postedAmount?: SapConcurConcurRequestAmountInput;
	/** Whether the allocation is a system allocation. It is usually hidden or read only for Request users */
	systemAllocation?: boolean;
};

export type SapConcurConcurRequestAmountInput = {
	/** The 3-letter ISO 4217 code of the currency in which the amount is expressed */
	currency: string;
	/** The amount in the defined currency */
	value: number;
};

export type SapConcurConcurRequestApprovalStatusInput = {
	/** The code of the approval status of the Request */
	code?:
		| 'APPROVED'
		| 'CANCELED'
		| 'NOT_SUBMITTED'
		| 'PENDING_BOOKING'
		| 'SENTBACK'
		| 'SUBMITTED';
	/** The approval status of the Request in the current user's language */
	name?: string;
};

export type SapConcurConcurRequestCustomFieldInput = {
	/** The short code of the list item. For non-list fields, this value will be blank */
	code?: string;
	/** The link to get this list item on the list service. */
	href?: string;
	/** The value of the custom field or the value of the list item id for list fields */
	value?: string;
};

export type SapConcurConcurRequestEmployeeInput = {
	/** The first name of the employee */
	firstName?: string;
	/** The middle initial of the employee */
	middleInitial?: string;
	/** Hyperlink to the resource */
	href?: string;
	/** Unique identifier of the related object */
	id?: string;
	/** The last name of the employee */
	lastName?: string;
	/** Hyperlink template to the resource */
	template?: string;
};

export type SapConcurConcurRequestExchangeRateInput = {
	/** Exchange rate operation. Possible values: 'MULTIPLY' or 'DIVIDE' */
	operation: 'MULTIPLY' | 'DIVIDE';
	/** Exchange rate value */
	value: number;
};

export type SapConcurConcurRequestExpenseTypeInput = {
	/** Hyperlink to the resource for the expense type definition */
	href?: string;
	/** Unique identifier of the expense type */
	id: string;
	/** Name of the expense type */
	name?: string;
};

export type SapConcurConcurRequestExtensionOfInput = {
	/** Hyperlink to the resource */
	href?: string;
	/** Unique identifier of the related object */
	id?: string;
	/** The public key of the Request (unique per customer). */
	requestId?: string;
};

export type SapConcurConcurRequestLinkInput = {
	/** Hyperlink to the resource. */
	href?: string;
	/** Relation type as defined by the server. */
	rel?: string;
};

export type SapConcurConcurRequestListItemFieldInput = {
	/** The short code of the list item. */
	code?: string;
	/** Hyperlink to the resource for the list item. */
	href?: string;
	/** The value of the list item id. */
	value?: string;
};

export type SapConcurConcurRequestLocationInput = {
	/** The city name of the location */
	city?: string;
	/** The ISO 3166-1 country code */
	countryCode?: string;
	/** The ISO 3166-2 country sub code */
	countrySubDivisionCode?: string;
	/** The IATA code for the location */
	iataCode?: string;
	/** The id of the location */
	id?: string;
	/** The latitude of the location */
	latitude?: number;
	/** The code of the location */
	locationCode?: string;
	/** The type of the location */
	locationType?: string;
	/** The longitude of the location */
	longitude?: number;
	/** The name of the location */
	name?: string;
};

/** A Participant to be added or removed from the Budget Request */
export type SapConcurConcurRequestRequestParticipantForPatchInput = {
	/** Whether the Participant should be added or deleted from the Budget Request. If false or not provided then the Participant is added */
	'@deleted'?: boolean;
	/** The Participant unique identifier */
	id?: string;
};

export type SapConcurConcurRequestRequestTypeInput = {
	/** The code of the type inherited from the Request policy type */
	code?: string;
	/** The label of the type inherited from the Request policy type */
	label?: string;
};

export type SapConcurConcurRequestResourceLinkInput = {
	/** Hyperlink to the resource */
	href?: string;
	/** Unique identifier of the related object */
	id?: string;
	/** Hyperlink template to the resource */
	template?: string;
};

export type SapConcurConcurRequestSegmentLegInput = {
	/** The value of the card program provided in the segment leg. */
	cardProgram?: string;
	/** The value of the card validity provided in the segment leg. */
	cardValidity?: string;
	/** The class of the segment leg. */
	class?: SapConcurConcurRequestListItemFieldInput;
	/** The class of service of the segment leg. For example, in the case of an air segment, this field would contain the one-letter booking code: Y for economy class, or F for first class... */
	classOfService?: string;
	/** A comment for this segment leg */
	comment?: string;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom1?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom10?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom11?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom12?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom13?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom14?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom15?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom16?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom17?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom18?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom19?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom2?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom20?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom21?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom22?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom23?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom24?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom25?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom26?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom27?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom28?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom29?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom3?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom30?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom31?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom32?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom33?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom34?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom35?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom36?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom37?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom38?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom39?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom4?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom40?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom5?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom6?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom7?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom8?: SapConcurConcurRequestCustomFieldInput;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom9?: SapConcurConcurRequestCustomFieldInput;
	/** The end date of the segment leg (in the format YYYY-MM-DD).It represents the arrival date of AIRFR and TRAIN segments, check out date for HOTEL or drop off for CARRT */
	endDate?: string;
	/** The end location of the segment leg */
	endLocation?: SapConcurConcurRequestLocationInput;
	/** Additional details about the end location. It is used for HOTEL and CARRT segments. */
	endLocationDetail?: string;
	/** The end time of the segment leg (in the format HH:MM). It is expressed in the local time of the end location */
	endTime?: string;
	/** The unique identifier of the segment leg */
	id?: string;
	/** This value indicates if the leg is a return leg or not. */
	returnLeg?: boolean;
	/** The identifier for Concur Travel segments */
	segmentLocator?: string;
	/** The start date of the segment leg (in the format YYYY-MM-DD). It represents the departure date of AIRFR and TRAIN segments, check in date for HOTEL or pickup for CARRT */
	startDate?: string;
	/** The start location of the segment leg (for HOTEL, this is empty) */
	startLocation?: SapConcurConcurRequestLocationInput;
	/** Additional details about the start location. It is used for HOTEL and CARRT segments. */
	startLocationDetail?: string;
	/** The start time of the segment leg (in the format HH:MM). It is expressed in the local time of the start location */
	startTime?: string;
	/** The value of the service name provided in the segment leg. */
	serviceName?: string;
	/** The name of the vendor of this segment leg. */
	vendorName?: string;
};

export type SapConcurConcurRequestSegmentTypeInput = {
	/** The category of the segment type */
	category?:
		| 'REQ_SEG_AIRFR'
		| 'REQ_SEG_CARRT'
		| 'REQ_SEG_HOTEL'
		| 'REQ_SEG_LIMOF'
		| 'REQ_SEG_RAILF'
		| 'REQ_SEG_TAXIF'
		| 'REQ_SEG_MISC'
		| 'REQ_SEG_PARKG'
		| 'REQ_SEG_DININ'
		| 'REQ_SEG_EVENT';
	/** The code of the segment type. This will most frequently be a String, but could also be an integer in the case of a custom expense typeFor example, would be category = REQ_SEG_AIRFR and code = AIRFR for a regular air segment, but category = REQ_SEG_AIRFR and code = 10325 for a custom air segment. */
	code?: string;
};

export type SapConcurConcurRequestTravelAllowanceInput = {
	/** The fixed daily travel allowance id associated with the expected expense */
	dailyTravelAllowanceId?: string;
};

export type SapConcurConcurRequestTripDataInput = {
	/** Indicates whether this trip has been booked by a Travel Agency or not. True if this trip is (or has to be) handled by a Travel Agency. */
	agencyBooked?: boolean;
	/** List of the legs composing this segment */
	legs?: Array<SapConcurConcurRequestSegmentLegInput>;
	/** The type of the segment */
	segmentType: SapConcurConcurRequestSegmentTypeInput;
	/** True if this trip has been reserved by Concur Travel, or if Concur Travel has retrieved the trip information in the GDS */
	selfBooked?: boolean;
	/** Indicates the type of this trip. Possible values are: ONE_WAY, ROUND_TRIP, MULTI_STOPS */
	tripType?: 'ONE_WAY' | 'ROUND_TRIP' | 'MULTI_STOPS';
};

export type SapConcurConcurRequestVendorInput = {
	/** The vendor identifier of the expected expense */
	id?: string;
	/** The vendor description of the expected expense */
	name?: string;
};

/** Comment when the workflow action is ‘sendback’. */
export type SapConcurConcurRequestWorkflowActionInput = string;

export type SapConcurFinancialIntegrationServiceAcknowledgeRequestInput = {
	/** The ERP Id that acknowledged the document. */
	systemId: string;
	/** The list of document ID's that to be acknowledged. */
	ids: Array<string>;
};

export type SapConcurInvoicePayAmountDTOInput = {
	amount: string;
	currency?: string;
};

export type SapConcurInvoicePayCustomFieldsDTOInput = {
	custom1?: string;
	custom2?: string;
	custom3?: string;
	custom4?: string;
	custom5?: string;
	custom6?: string;
	custom7?: string;
	custom8?: string;
	custom9?: string;
	custom10?: string;
	custom11?: string;
	custom12?: string;
	custom13?: string;
	custom14?: string;
	custom15?: string;
	custom16?: string;
	custom17?: string;
	custom18?: string;
	custom19?: string;
	custom20?: string;
	custom21?: string;
	custom22?: string;
	custom23?: string;
	custom24?: string;
};

export type SapConcurInvoicePayUpdatePaymentConfirmationDTOInput = {
	requestId?: string;
	invoiceNumber?: string;
	invoiceAmount?: number;
	vendorName?: string;
	vendorCode?: string;
	vendorAddressCode?: string;
	paymentStatus?: 'PAID' | 'CANCEL' | 'VOID';
	paymentStatusDate?: string;
	checkNumbers?: Array<string>;
	paymentMethodType?: 'ACH' | 'CHECK' | 'CARD' | 'CLIENT' | 'VCHER' | 'WIRE';
	paymentAmount?: number;
	notesToSupplier?: string;
	paymentAdjNotes?: string;
	customFields?: SapConcurInvoicePayCustomFieldsDTOInput;
	errorMessage?: string;
};

/** Payment */
export type SapConcurInvoicePayUpdatePaymentDTOInput = {
	paymentId?: string;
	providerReference?: string;
	status?:
		| 'PAID'
		| 'CANCELED'
		| 'CARD_AUTHORIZED'
		| 'CARD_EMAIL_SENT'
		| 'CARD_SETTLED'
		| 'CHECK_MAILED'
		| 'CHECK_PRINTED'
		| 'CHECK_PROCESSED'
		| 'CHECK_VOIDED'
		| 'PENDING_RETRIEVAL'
		| 'PROCESSING'
		| 'REJECTED'
		| 'RETRIEVED'
		| 'RETURNED';
	statusMessage?: string;
	statusDate?: string;
	paymentSettlementDate?: string;
	thirdPartyPaymentIdentifier?: string;
	paymentMethod?: 'ACH' | 'CHECK' | 'WIRE' | 'CARD' | 'OTHER';
	paidAmount?: SapConcurInvoicePayAmountDTOInput;
	paymentInitiationDate?: string;
	paymentAdjustmentNotes?: string;
	fundingSourceRef?: string;
	cashAccountCode?: string;
	liabilityAccountCode?: string;
	fundingRequestRef?: string;
	checkNumber?: string;
	fundingCurrency?: string;
	paymentCurrency?: string;
	fundingSettlementDate?: string;
	foreignExchangeRate?: string;
	createdDate?: string;
	modifiedDate?: string;
	errorMessage?: string;
};

export type SapConcurPurchaseRequestlineItemInput = {
	/** The type of item, either goods or services. Displayed as Type in Concur Invoice. Supported values: GOODS, SERVICES. */
	purchaseType: string;
	/** The code that identifies the vendor. This value can be found in the vendor information form of Vendor Manager. This is used along with Vendor Address Code to determine the specific Vendor record. */
	vendorCode: string;
	/** The code that identifies the vendor’s address. This value can be found in the vendor information form of Vendor Manager and is labeled Address Accounting Code. This is used along with Vendor Code to determine the specific Vendor record. */
	vendorAddressCode: string;
	/** A description of the line item. */
	description: string;
	/** The quantity associated with the line item. */
	quantity: string;
	/** The unit price of the line item. */
	unitPrice: string;
	/** The PET code of the Expense Type that will be assigned to the line item. If not supplied it will default to the Expense Type set up on the Vendor Profile used for the item. Clients will need to get these PET codes from their SAP Concur contact. */
	expenseType?: string;
	/** The type of receipt. If not supplied, the API will use the purchaseType to set this field to NONE for SERVICES, or QUANTITY_RECEIPT for GOODS. If you are using SAP Concur Receiving and need to enter Goods Receipts against the resulting PO lines use QUANTITY_RECEIPT. Supported values:… */
	receiptType?: string;
	/** The date by which the purchase order must be fulfilled in format YYYY-MM-DD. Example: 2018-03-23. */
	neededByDate?: SapConcurJsonValue;
	/** Unit of Measure (UOM) code for the purchase request item. Accepted values are the UOM Codes set up in the Unit of Measure configuration in Concur Invoice. If not supplied, the API will default a UOM based on the defaults for goods and services. */
	uoMCode?: string;
	/** The total shipping cost for the item. */
	shipping?: string;
	/** Tax amount that is associated with the line item. */
	tax?: string;
	/** An Id value that helps to identify the line item. This could be a value such as the vendor’s part number or the manufacturer number. */
	supplierPartId?: string;
	/** A URL related to the item. You can have multiple URLs per item, enclosed in quotes and comma separated. */
	url?: string;
	/** Notes related to the item that display on the transmitted purchase order PDF to the vendor. */
	notesToVendor?: string;
	/** Internal comments related to this record. */
	comments?: string;
	/** A value that can be applied to a custom field 1 that is part of the purchase request line item form. */
	custom1?: string;
	/** A value that can be applied to a custom field 2 that is part of the purchase request line item form. */
	custom2?: string;
	/** A value that can be applied to a custom field 3 that is part of the purchase request line item form. */
	custom3?: string;
	/** A value that can be applied to a custom field 4 that is part of the purchase request line item form. */
	custom4?: string;
	/** A value that can be applied to a custom field 5 that is part of the purchase request line item form. */
	custom5?: string;
	/** A value that can be applied to a custom field 6 that is part of the purchase request line item form. */
	custom6?: string;
	/** A value that can be applied to a custom field 7 that is part of the purchase request line item form. */
	custom7?: string;
	/** A value that can be applied to a custom field 8 that is part of the purchase request line item form. */
	custom8?: string;
	/** A value that can be applied to a custom field 9 that is part of the purchase request line item form. */
	custom9?: string;
	/** A value that can be applied to a custom field 10 that is part of the purchase request line item form. */
	custom10?: string;
	/** A value that can be applied to a custom field 11 that is part of the purchase request line item form. */
	custom11?: string;
	/** A value that can be applied to a custom field 12 that is part of the purchase request line item form. */
	custom12?: string;
	/** A value that can be applied to a custom field 13 that is part of the purchase request line item form. */
	custom13?: string;
	/** A value that can be applied to a custom field 14 that is part of the purchase request line item form. */
	custom14?: string;
	/** A value that can be applied to a custom field 15 that is part of the purchase request line item form. */
	custom15?: string;
	/** A value that can be applied to a custom field 16 that is part of the purchase request line item form. */
	custom16?: string;
	/** A value that can be applied to a custom field 17 that is part of the purchase request line item form. */
	custom17?: string;
	/** A value that can be applied to a custom field 18 that is part of the purchase request line item form. */
	custom18?: string;
	/** A value that can be applied to a custom field 19 that is part of the purchase request line item form. */
	custom19?: string;
	/** A value that can be applied to a custom field 20 that is part of the purchase request line item form. */
	custom20?: string;
};

export type SapConcurQuickExpensesAmountInput = {
	/** The 3-letter ISO 4217 currency code for the amount. */
	currencyCode: string;
	/** The amount value. */
	value: number;
};

/** This represents the location. */
export type SapConcurQuickExpensesLocationInput = {
	/** The location city. */
	city?: string;
	/** The location country ISO 3166-1 code. */
	countryCode?: string;
	/** The location country sub division ISO 3166-2 code. */
	countrySubDivisionCode?: string;
	/** The unique identifier of the location. */
	id?: string;
	/** The location name. */
	name?: string;
};

export type SapConcurQuickExpensesQuickExpenseRequestInput = {
	/** This is a comment attached to the quick expense. */
	comment?: string;
	/** The quick expense entry details. */
	entryDetails?: string;
	/** This is the expense type id of the quick expense. */
	expenseTypeId?: string;
	/** The location where the quick expense occurred. */
	location: SapConcurQuickExpensesLocationInput;
	/** This is the payment type id of the quick expense. */
	paymentTypeId?: 'CASHX' | 'CPAID' | 'PENDC';
	/** The amount of the quick expense. */
	transactionAmount: SapConcurQuickExpensesAmountInput;
	/** This is the transaction date of the quick expense. Format: YYYY-MM-DD */
	transactionDate: string;
	/** The name of the vendor. */
	vendor?: string;
};

/** ERP Account */
export type SapConcurAccountingIntegrationAccount = {
	/** Flag to show if this record needs to be deleted. */
	isDeleted?: boolean | null;
	/** Account ID */
	id?: string | null;
	/** Account number or GL code */
	number?: string | null;
	/** Account name */
	name?: string | null;
	type?: SapConcurAccountingIntegrationType1 | null;
};

/** The Vendor's Address */
export type SapConcurAccountingIntegrationAddress = {
	/** Address Line 1 */
	addr1?: string | null;
	/** Address Line 2 */
	addr2?: string | null;
	/** Address Line 3 */
	addr3?: string | null;
	/** State/province */
	state?: string | null;
	/** Country/region name */
	country?: string | null;
	/** Postal Code */
	postalCode?: string | null;
	/** City */
	city?: string | null;
	/** Note */
	note?: string | null;
};

export type SapConcurAccountingIntegrationErpPackageData = {
	/** Name of the Partner App */
	partnerAppName?: string | null;
	/** Feature capabilities of the ERP integration */
	features?: Array<SapConcurAccountingIntegrationFeature2> | null;
	/** The ERP name */
	erpName?: string | null;
	/** External ERP ID. The external ERP ID is a unique identifier of the company in the ERP. */
	externalErpId?: string | null;
};

/** List of Features that the company will use */
export type SapConcurAccountingIntegrationFeature = {
	/** Feature ID */
	id?: string | null;
	/** Feature value */
	value?: string | null;
	/** Feature description */
	description?: string | null;
};

/** Feature capabilities of the ERP integration */
export type SapConcurAccountingIntegrationFeature2 = string;

/** List of fields to match with the Financial Information document */
export type SapConcurAccountingIntegrationField = {
	/** Field ID to match with the Financial Information document */
	alternateFieldId?: string | null;
	/** List level for multi-level lists */
	level?: number | null;
};

/** List of Concur form and fields where the ERP list is used */
export type SapConcurAccountingIntegrationFieldMapping = {
	formTypeCode?: SapConcurAccountingIntegrationFormTypeCode | null;
	/** List of fields to match with the Financial Information document */
	fields?: Array<SapConcurAccountingIntegrationField> | null;
};

/** List of the settings and mappings for each ERP file that the company uses. Could be a single entry if the company does not use files in the ERP */
export type SapConcurAccountingIntegrationFileMappings = {
	/** Unique Identifier of the file in the ERP, DEFAULT if single no ERP files are used */
	fileId?: string | null;
	/** List of payment type configurations */
	paymentTypes?: Array<SapConcurAccountingIntegrationPaymentType> | null;
	/** List of ERP list to Concur list mappings */
	listMappings?: Array<SapConcurAccountingIntegrationListMapping> | null;
	invoiceLiabilityAccount?: SapConcurAccountingIntegrationAccount | null;
};

/** Form type code to match with the Financial Information document */
export type SapConcurAccountingIntegrationFormTypeCode = string;

export type SapConcurAccountingIntegrationLink = {
	rel?: string | null;
	href?: string | null;
	hreflang?: string | null;
	media?: string | null;
	title?: string | null;
	type?: string | null;
	deprecation?: string | null;
	profile?: string | null;
	name?: string | null;
};

/** ERP List */
export type SapConcurAccountingIntegrationList = {
	/** Flag to show if this record needs to be deleted. */
	isDeleted?: boolean | null;
	/** List identifier coming from the ERP */
	id?: string | null;
	/** List Name coming from the ERP */
	name?: string | null;
};

/** List of ERP list to Concur list mappings */
export type SapConcurAccountingIntegrationListMapping = {
	/** List ID of the ERP list */
	erpListId?: string | null;
	/** List ID of the Concur list */
	concurListId?: string | null;
	/** List of Concur form and fields where the ERP list is used */
	fieldMappings?: Array<SapConcurAccountingIntegrationFieldMapping> | null;
};

export type SapConcurAccountingIntegrationMappingsResponse = {
	/** Universally unique identifier of the ERP in Concur */
	erpId?: string | null;
	/** List of Features that the company will use */
	features?: Array<SapConcurAccountingIntegrationFeature> | null;
	/** List of the settings and mappings for each ERP file that the company uses. Could be a single entry if the company does not use files in the ERP */
	files?: Array<SapConcurAccountingIntegrationFileMappings> | null;
};

/** Inbound data type */
export type SapConcurAccountingIntegrationObjectType = string;

export type SapConcurAccountingIntegrationPaginatedAccountData = {
	data?: Array<SapConcurAccountingIntegrationAccount> | null;
	links?: Array<SapConcurAccountingIntegrationLink> | null;
};

export type SapConcurAccountingIntegrationPaginatedErpPackageData = {
	data?: Array<SapConcurAccountingIntegrationErpPackageData> | null;
	links?: Array<SapConcurAccountingIntegrationLink> | null;
};

export type SapConcurAccountingIntegrationPaginatedListData = {
	data?: Array<SapConcurAccountingIntegrationList> | null;
	links?: Array<SapConcurAccountingIntegrationLink> | null;
};

export type SapConcurAccountingIntegrationPaginatedProcessingErrorData = {
	data?: Array<SapConcurAccountingIntegrationProcessingError> | null;
	links?: Array<SapConcurAccountingIntegrationLink> | null;
};

export type SapConcurAccountingIntegrationPaginatedVendorData = {
	data?: Array<SapConcurAccountingIntegrationVendor> | null;
	links?: Array<SapConcurAccountingIntegrationLink> | null;
};

/** List of payment type configurations */
export type SapConcurAccountingIntegrationPaymentType = {
	/** Payment type key */
	patKey?: string | null;
	/** Transaction type - Bill or Credit */
	transactionType?: string | null;
	/** Liability account code */
	liabilityAccountCode?: string | null;
	postingDate?: SapConcurAccountingIntegrationPostingDate | null;
	/** Clearing account code */
	clearingAccountCode?: string | null;
	/** Payment type name */
	name?: string | null;
	/** Credit card vendor ID */
	creditCardVendorId?: string | null;
	/** 3-letter currency code as specified in ISO 4217 */
	currencyCode?: string | null;
};

/** Posting date: report create, report submit or processor approval date */
export type SapConcurAccountingIntegrationPostingDate = string;

/** Error from processing data request */
export type SapConcurAccountingIntegrationProcessingError = {
	/** Universally unique identifier of the company in Concur */
	companyId?: string | null;
	/** Universally unique identifier of the ERP for the integration with Concur */
	erpId?: string | null;
	/** Unique identifier of the request in UUID format */
	requestId?: string | null;
	/** Error code */
	errorCode?: string | null;
	/** Error message */
	errorMessage?: string | null;
	objectType?: SapConcurAccountingIntegrationObjectType | null;
	/** Values received in the request */
	values?: string | null;
	/** List of validation errors */
	validationErrors?: Array<SapConcurAccountingIntegrationValidationError> | null;
};

/** Request Status */
export type SapConcurAccountingIntegrationRequestStatus = {
	/** Universally unique identifier of the company in Concur */
	companyId?: string | null;
	/** Universally unique identifier of the ERP for the integration with Concur */
	erpId?: string | null;
	/** Unique identifier of the request in UUID format */
	requestId?: string | null;
	status?: SapConcurAccountingIntegrationStatus | null;
	links?: Array<SapConcurAccountingIntegrationLink> | null;
};

/** The status of a request */
export type SapConcurAccountingIntegrationStatus = string;

/** The type of the Vendor - EMPLOYEE or ACCOUNTING */
export type SapConcurAccountingIntegrationType = string;

/** Account type */
export type SapConcurAccountingIntegrationType1 = string;

/** Error from processing data request */
export type SapConcurAccountingIntegrationValidationError = {
	/** The type of validation which failed */
	source?: string | null;
	/** The detailed message of the validation error */
	errorMessage?: string | null;
	/** The code of the validation error */
	errorCode?: string | null;
};

export type SapConcurAccountingIntegrationVendor = {
	/** Flag to show if this record needs to be deleted. */
	isDeleted?: boolean | null;
	/** Vendor identifier coming from the ERP */
	id?: string | null;
	type?: SapConcurAccountingIntegrationType | null;
	/** 3-letter currency code as specified in ISO 4217 - mandatory for Accounting vendors */
	currencyCode?: string | null;
	/** Last Name - mandatory for Employee type vendors */
	lastName?: string | null;
	/** First Name */
	firstName?: string | null;
	/** The name of the Vendor - mandatory for Accounting vendors */
	name?: string | null;
	/** Employee ID - mandatory for Employee vendors */
	employeeId?: string | null;
	/** Company Name */
	companyName?: string | null;
	/** Email address - mandatory for Employee vendors */
	email?: string | null;
	/** The Vendor's Tax ID */
	taxId?: string | null;
	/** The Vendor's phone number */
	phone?: string | null;
	/** The Vendor's Account Number */
	accountNumber?: string | null;
	address?: SapConcurAccountingIntegrationAddress | null;
};

export type SapConcurCashAdvanceAvailableBalance = {
	/** Unsubmitted Balance */
	amount?: string | null;
	/** The 3-letter ISO 4217 currency code */
	currency?: string | null;
};

export type SapConcurCashAdvanceCashAdvanceData = {
	/** Details on type of the payment used */
	paymentType?: SapConcurCashAdvancePaymentType | null;
	/** Details on the exchange rate */
	exchangeRate?: SapConcurCashAdvanceCashAdvanceExchangeRate | null;
	/** Details on the amount requested */
	amountRequested?: SapConcurCashAdvanceRequestedAmount | null;
	/** Details on the available balance */
	availableBalance?: SapConcurCashAdvanceAvailableBalance | null;
	/** Details on the approval status */
	approvalStatus?: SapConcurCashAdvanceStatus | null;
	/** Unique cash advance identifier */
	cashAdvanceId?: string | null;
	/** The date the cash advance was requested */
	requestDate?: string | null;
	/** Cash advance name */
	name?: string | null;
	/** Purpose of raising a cash advance */
	purpose?: string | null;
	/** The date the cash advance was issued */
	issuedDate?: string | null;
	/** Account code linked to the employee */
	accountCode?: string | null;
	/** Comment while creating a cash advance */
	comment?: string | null;
	/** The date the cash advance was last modified */
	lastModifiedDate?: string | null;
	/** If the cash advance has receipts */
	hasReceipts?: boolean | null;
	/** The 3-letter ISO 4217 currency code */
	reimbursementCurrency?: string | null;
};

export type SapConcurCashAdvanceCashAdvanceExchangeRate = {
	/** Exchange rate operation. Supported values: 'MULTIPLY' */
	operation?: string | null;
	/** Exchange rate value */
	value?: string | null;
};

export type SapConcurCashAdvanceCashAdvanceIssueResponse = {
	/** The date the cash advance was issued */
	issuedDate?: string | null;
	/** Details on type of payment used */
	status?: SapConcurCashAdvanceCashAdvanceStatus | null;
};

export type SapConcurCashAdvanceCashAdvanceStatus = {
	/** Cash Advance Status Key */
	code?: string | null;
	/** Cash advance status name */
	name?: string | null;
};

export type SapConcurCashAdvanceCreateCashAdvanceResponse = {
	/** Unique cash advance identifier */
	cashAdvanceId?: string | null;
};

export type SapConcurCashAdvancePaymentType = {
	/** The payment method for the cash advance */
	description?: string | null;
	/** The ID of the payment type for the cash advance */
	paymentCode?: string | null;
};

export type SapConcurCashAdvanceRequestedAmount = {
	/** Requested cash advance amount */
	amount?: number | null;
	/** The 3-letter ISO 4217 currency code */
	currency?: string | null;
	/** Deprecated(Use amount) */
	value?: string | null;
};

export type SapConcurCashAdvanceStatus = {
	/** Cash Advance Status Key */
	code?: string | null;
	/** Cash Advance Status Name */
	name?: string | null;
};

export type SapConcurConcurRequestAgencyProposal = {
	/** List of the proposal entries */
	agencyProposalEntries?: Array<SapConcurConcurRequestAgencyProposalEntry> | null;
	/** The agency proposal type - equal [API] for generic proposal */
	agencyProposalType?: string | null;
	/** The date by which the Request must be approved. This element appears only when integrated with Concur Travel */
	approvalLimitDate?: string | null;
	/** [true] if this trip is pre-booked by a travel agency. It will pre-select this proposal within the agency proposal comparison screen */
	booked?: boolean | null;
	/** Comment */
	comments?: string | null;
	/** The date of the import */
	importDate?: string | null;
	/** Itinerary Locator */
	itineraryLocator?: string | null;
	/** Whether the Agency Proposal is policy compliant or not. [true] if proposal is in policy; [false] if proposal is out of policy */
	policyCompliant?: boolean | null;
	/** [true] by default corresponding to the [PROPOSAL] status. */
	proposal?: boolean | null;
	/** The size of the batch of Proposals imported. If this value is greater than 1, the Request will not be sent back to the traveler as long as the expected number of proposals (respective proposalOrder) are not integrated into the Request */
	proposalBatchSize?: number | null;
	/** The position of the Proposal. Up to 3 proposals can be submitted with values [1], [2], [3] */
	proposalOrder?: number | null;
	/** Unique identifier of Agency Proposal */
	proposalUuid?: string | null;
	/** The provider Message Id */
	providerMessageId?: string | null;
	/** [true] if the Traveler has selected the current Proposal */
	selected?: boolean | null;
	/** The agency proposal status value. Supported value: [PROPOSAL]. If not provided, will be set by default to [PROPOSAL]. */
	status?: string | null;
	/** The total Amount of the proposal */
	totalPostedAmount?: SapConcurConcurRequestAmount | null;
};

export type SapConcurConcurRequestAgencyProposalEntry = {
	/** List of the segments composing this entry */
	agencyProposalSegments?: Array<SapConcurConcurRequestAgencyProposalSegment> | null;
	/** Legs comments */
	comments?: string | null;
	/** The exchange rate that applies to the Proposal Segment amount */
	exchangeRate?: SapConcurConcurRequestExchangeRate | null;
	/** The expense link */
	matchingExpense?: SapConcurConcurRequestResourceLink | null;
	/** Unique Identifier of Agency Proposal entry receive */
	proposalEntryUuid?: string | null;
	/** The amount of the Proposal Entry */
	transactionAmount?: SapConcurConcurRequestAmount | null;
	/** The date of the transaction */
	transactionDate?: string | null;
};

export type SapConcurConcurRequestAgencyProposalSegment = {
	/** True if this travel is (or has to be) handled by a travel agency */
	booked?: boolean | null;
	/** A comments for this Proposal Segment */
	comments?: string | null;
	/** The number of the confirmation of this Proposal Segment */
	confirmationNumber?: string | null;
	/** The end date of the Proposal Segment (in the format YYYY-MM-DD).It represents the arrival date of AIRFR and TRAIN segments, check out date for HOTEL or drop off for CARRT */
	endDate?: string | null;
	/** The end time of the Proposal Segment (in the format HH:MM). It is expressed in the local time of the endLocation */
	endTime?: string | null;
	/** The Segment Leg link */
	matchingSegmentLeg?: SapConcurConcurRequestResourceLink | null;
	/** PNR of the proposal */
	pnr?: string | null;
	/** Whether the Agency Proposal is policy compliant or not. [true] if proposal is in policy; [false] if proposal is out of policy */
	policyCompliant?: boolean | null;
	/** The policy Compliant Level. [0] if policyCompliant is true; [100] if policyCompliant is false */
	policyCompliantLevel?: number | null;
	/** The proposal type : AIR, RAIL, CAR, HOTEL or MISC of this Proposal Segment */
	proposalSegmentType?: string | null;
	/** Unique Identifier of Agency Proposal Segment receive */
	proposalSegmentUuid?: string | null;
	/** The segment type : AIRFR, RAILF, CARRT, HOTEL or MISC of this Proposal Segment */
	segmentTypeCode?: string | null;
	/** The start date of the Proposal Segment (in the format YYYY-MM-DD).It represents the departure date of AIRFR and TRAIN segments, check in date for HOTEL or pickup for CARRT */
	startDate?: string | null;
	/** The start time of the proposal segment (in the format HH:MM). It is expressed in the local time of the startLocation */
	startTime?: string | null;
	/** The name of the vendor of this Proposal Segment. Max length 64 characters. */
	vendorName?: string | null;
	/** The code of the aircraft type, for the AIR segment leg only */
	aircraft?: string | null;
	/** The address of the booking, for the HOTEL segment leg only */
	address?: string | null;
	/** Indicates if car has an air conditioner. For the CAR segment leg only */
	airConditioning?: boolean | null;
	/** The arrival terminal for the AIR segment leg only */
	arrivalTerminal?: string | null;
	/** Any special equipment required by the renter, for the CAR segment leg only */
	carEquipment?: string | null;
	/** The class of the AIR, CAR or RAIL segment leg only */
	classOfService?: string | null;
	/** The unique identifier of the class of service of the segment (will populate the Class list field of the segment form - if displayed) */
	classListItem?: SapConcurConcurRequestResourceLink | null;
	/** The departure terminal, for the AIR segment leg only */
	departureTerminal?: string | null;
	/** The phone number for the drop-off address when the rental service offers drop-off, for the CAR segment leg only */
	dropOffCollectionPhoneNumber?: string | null;
	/** The duration in minutes of the booked flight or train, for the AIR or RAIL segment leg only. Must be greater than 0 */
	duration?: number | null;
	/** The end location, for the AIR or CAR segment leg only */
	endLocation?: SapConcurConcurRequestLocation | null;
	/** Additional details about the end location, for the CAR segment leg only */
	endLocationDetail?: string | null;
	/** The code for the ending station, for the RAIL segment leg only */
	endRailStation?: string | null;
	/** The name for the ending station, for the RAIL segment leg only */
	endRailStationName?: string | null;
	/** The flight number of the booking, for the AIR segment leg only */
	flightNumber?: string | null;
	/** The location of the hotel segment leg (city location schema), for the HOTEL segment leg only */
	location?: SapConcurConcurRequestLocation | null;
	/** Additional details about the location, for the HOTEL segment leg only */
	locationDetail?: string | null;
	/** The name for the booking, for the HOTEL or MISC segment leg only */
	name?: string | null;
	/** The phone number for the pickup address when the rental service offers pickup, for the CAR segment leg only */
	pickupDeliveryPhoneNumber?: string | null;
	/** The address postal code of the booking, for the HOTEL segment leg only */
	postalCode?: string | null;
	/** The phone number for the booking, for the HOTEL segment leg only */
	providerPhone?: string | null;
	/** The room description for the booking, for the HOTEL segment leg only */
	roomDescription?: string | null;
	/** The number of the seat, for the AIR or RAIL segment leg only */
	seatNumber?: string | null;
	/** The start location, for the AIR, CAR or RAIL segment leg only */
	startLocation?: SapConcurConcurRequestLocation | null;
	/** Additional details about the start location, for the CAR segment leg only */
	startLocationDetail?: string | null;
	/** The code for the starting station, for the RAIL segment leg only */
	startRailStation?: string | null;
	/** The name for the starting station, for the RAIL segment leg only */
	startRailStationName?: string | null;
	/** The train number for the booking, for the RAIL segment leg only */
	trainNumber?: string | null;
	/** The character code that indicates if the car has auto-transmission. A - Auto, M - Manual. For the CAR segment leg only */
	transmissionPreference?: string | null;
	/** The number of the wagon, for the RAIL segment leg only */
	wagonNumber?: string | null;
};

export type SapConcurConcurRequestAllocation = {
	/** The amount of the allocation calculated with the percentage value multiplied by the transaction amount on the expense. This amount is given in the transaction's currency */
	allocationAmount?: SapConcurConcurRequestAmount | null;
	/** The unique allocation identifier. */
	allocationId?: string | null;
	/** The amount of the allocation calculated with the percentage value multiplied by the approved amount on the expense. This amount is given in the user's currency */
	approvedAmount?: SapConcurConcurRequestAmount | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom1?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom10?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom11?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom12?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom13?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom14?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom15?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom16?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom17?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom18?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom19?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom2?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom20?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom3?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom4?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom5?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom6?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom7?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom8?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom9?: SapConcurConcurRequestCustomField | null;
	/** The unique identifier of the expense associated with the allocation */
	expenseId?: string | null;
	/** Whether the allocation percent has been edited */
	percentEdited?: boolean | null;
	/** The percentage of the total expense that this allocation represents */
	percentage?: number | null;
	/** The amount of the allocation calculated with the percentage value multiplied by the posted amount on the expense. This amount is given in the user's currency */
	postedAmount?: SapConcurConcurRequestAmount | null;
	/** Whether the allocation is a system allocation. It is usually hidden or read only for Request users */
	systemAllocation?: boolean | null;
};

export type SapConcurConcurRequestAmount = {
	/** The 3-letter ISO 4217 code of the currency in which the amount is expressed */
	currency?: string | null;
	/** The amount in the defined currency */
	value?: number | null;
};

export type SapConcurConcurRequestApprovalStatus = {
	/** The code of the approval status of the Request */
	code?: string | null;
	/** The approval status of the Request in the current user's language */
	name?: string | null;
};

export type SapConcurConcurRequestCashAdvance = {
	/** The amount of the cash advance in the Request, expressed in the reimbursement currency of the employee at the time they created the cash advance */
	amountRequested?: SapConcurConcurRequestAmount | null;
	/** The approval status of the cash advance */
	approvalStatus?: SapConcurConcurRequestCashAdvanceApprovalStatus | null;
	/** The unique identifier of the cash advance */
	cashAdvanceId?: string | null;
	/** The last comment related to this cash advance */
	comment?: string | null;
	/** The exchange rate that applies to the cash advance */
	exchangeRate?: SapConcurConcurRequestExchangeRate | null;
	/** The date the cash advance was issued */
	issueDate?: string | null;
	/** The date the cash advance was submitted (last submit date in case of recall) */
	requestDate?: string | null;
};

export type SapConcurConcurRequestCashAdvanceApprovalStatus = {
	/** The code of the approval status of the cash advance */
	code?: string | null;
	/** The approval status of the Cash Advance */
	name?: string | null;
};

export type SapConcurConcurRequestComment = {
	/** Author of the comment */
	author?: SapConcurConcurRequestEmployee | null;
	/** Creation date of the comment (in the format YYYY-MM-DD HH:mm:ss.SSS) */
	creationDateTime?: string | null;
	/** True when the comment has been edited since the last workflow transition */
	isLatest?: boolean | null;
	/** Comment value */
	value?: string | null;
};

export type SapConcurConcurRequestCustomField = {
	/** The short code of the list item. For non-list fields, this value will be blank */
	code?: string | null;
	/** The link to get this list item on the list service. */
	href?: string | null;
	/** The value of the custom field or the value of the list item id for list fields */
	value?: string | null;
};

export type SapConcurConcurRequestEmployee = {
	/** The first name of the employee */
	firstName?: string | null;
	/** The middle initial of the employee */
	middleInitial?: string | null;
	/** Hyperlink to the resource */
	href?: string | null;
	/** Unique identifier of the related object */
	id?: string | null;
	/** The last name of the employee */
	lastName?: string | null;
	/** Hyperlink template to the resource */
	template?: string | null;
};

export type SapConcurConcurRequestExceptionSource = {
	/** The link to the unique identifier of source. Will be empty if source is ALLOCATION or CASH_ADVANCE. */
	href?: string | null;
	/** The unique identifier of the source */
	id?: string | null;
	/** Defines the type of the source which can be one of ALLOCATION, CASH_ADVANCE, EXPENSE, HEADER */
	type?: string | null;
};

export type SapConcurConcurRequestExchangeRate = {
	/** Exchange rate operation. Possible values: 'MULTIPLY' or 'DIVIDE' */
	operation?: string | null;
	/** Exchange rate value */
	value?: number | null;
};

export type SapConcurConcurRequestExpense = {
	/** List of the allocations composing this segment */
	allocations?: Array<SapConcurConcurRequestAllocation> | null;
	/** The approved amount of the expected expense */
	approvedAmount?: SapConcurConcurRequestAmount | null;
	/** The date to determine which budgets are affected (in the format yyyy-MM-dd’T’HH:mm:ss.SSS’Z’) */
	budgetAccrualDate?: string | null;
	/** The purpose of the expected expense */
	businessPurpose?: string | null;
	/** Comment history of the expected expense */
	comments?: SapConcurConcurRequestResourceLink | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom1?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom10?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom11?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom12?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom13?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom14?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom15?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom16?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom17?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom18?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom19?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom2?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom20?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom21?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom22?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom23?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom24?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom25?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom26?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom27?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom28?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom29?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom3?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom30?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom31?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom32?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom33?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom34?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom35?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom36?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom37?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom38?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom39?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom4?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom40?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom5?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom6?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom7?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom8?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom9?: SapConcurConcurRequestCustomField | null;
	/** The exchange rate that applies to the expected expense */
	exchangeRate?: SapConcurConcurRequestExchangeRate | null;
	/** The expense type of the expected expense */
	expenseType?: SapConcurConcurRequestExpenseType | null;
	href?: string | null;
	/** The unique identifier of the expected expense */
	id?: string | null;
	/** Indicates if the expected expense entry has the ‘Is Payment Card Related’ field enabled */
	isPaymentCardRelated?: boolean | null;
	/** The last comment of the expected expense */
	lastComment?: string | null;
	/** The date when this expense was last modified */
	lastModifiedDate?: string | null;
	/** The location of the expected expense */
	location?: SapConcurConcurRequestLocation | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	orgUnit1?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	orgUnit2?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	orgUnit3?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	orgUnit4?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	orgUnit5?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	orgUnit6?: SapConcurConcurRequestCustomField | null;
	/** The parent Request of the expected expense */
	parentRequest?: SapConcurConcurRequestResourceLink | null;
	/** The posted amount of the expected expense */
	postedAmount?: SapConcurConcurRequestAmount | null;
	/** The remaining amount of the expected expense */
	remainingAmount?: SapConcurConcurRequestAmount | null;
	/** The source that created the expected expense. It can be CASH_ADVANCE or TRAVEL_ALLOWANCE. This field will be empty in any other case. */
	source?: string | null;
	/** The amount of the expected expense, in the transaction currency paid to the vendor */
	transactionAmount?: SapConcurConcurRequestAmount | null;
	/** The date of the transaction */
	transactionDate?: string | null;
	/** The travel allowance */
	travelAllowance?: SapConcurConcurRequestTravelAllowance | null;
	/** This property is non empty if this expected expense represents a travel Segment (AIR, CAR, HOTEL, ...) */
	tripData?: SapConcurConcurRequestTripData | null;
	/** The vendor of the expected expense */
	vendor?: SapConcurConcurRequestVendor | null;
};

export type SapConcurConcurRequestExpenseType = {
	/** Hyperlink to the resource for the expense type definition */
	href?: string | null;
	/** Unique identifier of the expense type */
	id?: string | null;
	/** Name of the expense type */
	name?: string | null;
};

export type SapConcurConcurRequestExtensionOf = {
	/** Hyperlink to the resource */
	href?: string | null;
	/** Unique identifier of the related object */
	id?: string | null;
	/** The public key of the Request (unique per customer). */
	requestId?: string | null;
};

export type SapConcurConcurRequestLink = {
	/** Hyperlink to the resource. */
	href?: string | null;
	/** Relation type as defined by the server. */
	rel?: string | null;
};

export type SapConcurConcurRequestListItemField = {
	/** The short code of the list item. */
	code?: string | null;
	/** Hyperlink to the resource for the list item. */
	href?: string | null;
	/** The value of the list item id. */
	value?: string | null;
};

export type SapConcurConcurRequestLocation = {
	/** The city name of the location */
	city?: string | null;
	/** The ISO 3166-1 country code */
	countryCode?: string | null;
	/** The ISO 3166-2 country sub code */
	countrySubDivisionCode?: string | null;
	/** The IATA code for the location */
	iataCode?: string | null;
	/** The id of the location */
	id?: string | null;
	/** The latitude of the location */
	latitude?: number | null;
	/** The code of the location */
	locationCode?: string | null;
	/** The type of the location */
	locationType?: string | null;
	/** The longitude of the location */
	longitude?: number | null;
	/** The name of the location */
	name?: string | null;
};

export type SapConcurConcurRequestPageResultOfResourceOfRequest = {
	data?: Array<SapConcurConcurRequestRequest> | null;
	operations?: Array<SapConcurConcurRequestLink> | null;
};

export type SapConcurConcurRequestParentRequestParticipant = {
	/** A Participant of the Budget Request */
	participant?: SapConcurConcurRequestResourceLink | null;
	/** The list of Child Requests from the Participant associated to the Budget Request */
	requests?: Array<SapConcurConcurRequestResourceLink> | null;
};

export type SapConcurConcurRequestRequest = {
	/** The date by which the Request must be approved. This element appears only when integrated with Concur Travel */
	approvalLimitDate?: string | null;
	/** The approval status of the Request */
	approvalStatus?: SapConcurConcurRequestApprovalStatus | null;
	/** Indicates whether this Request is approved */
	approved?: boolean | null;
	/** The approver of this Request. Null when Request is in an approval status different from SUBMITTED */
	approver?: SapConcurConcurRequestEmployee | null;
	/** For an approved Request, the date the approval process was completed */
	authorizedDate?: string | null;
	/** The business purpose of the Request */
	businessPurpose?: string | null;
	/** Indicates whether this Request was canceled post approval */
	canceledPostApproval?: boolean | null;
	/** Indicates whether the Request is closed */
	closed?: boolean | null;
	/** The last comment attached to this Request */
	comment?: string | null;
	/** Comment history of this Request */
	comments?: SapConcurConcurRequestResourceLink | null;
	/** The date when the Request was created (in the format yyyy-MM-dd'T'HH:mm:ss.SSS'Z') */
	creationDate?: string | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom1?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom10?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom11?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom12?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom13?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom14?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom15?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom16?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom17?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom18?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom19?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom2?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom20?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom3?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom4?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom5?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom6?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom7?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom8?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom9?: SapConcurConcurRequestCustomField | null;
	/** The end date of the Request (in the format YYYY-MM-DD) */
	endDate?: string | null;
	/** The end time of the Request (in the format HH:MM) */
	endTime?: string | null;
	/** The parent Event Request to which this child Request is related. */
	eventRequest?: SapConcurConcurRequestResourceLink | null;
	/** Indicates whether the Request has ever been sent back to the employee */
	everSentBack?: boolean | null;
	/** Expected expenses attached to this Request */
	expenses?: Array<SapConcurConcurRequestResourceLink> | null;
	/** The Request that this Request is an extension of, or addendum to */
	extensionOf?: SapConcurConcurRequestExtensionOf | null;
	/** The highest level of exception contained in this Request. One of { NONE, WARNING, ERROR } */
	highestExceptionLevel?: string | null;
	/** Hyperlink to the resource for this Request */
	href?: string | null;
	/** The unique identifier of the Request */
	id?: string | null;
	/** The date when the Request was last modified */
	lastModified?: string | null;
	/** The main destination of the Request */
	mainDestination?: SapConcurConcurRequestLocation | null;
	/** The name of the Request */
	name?: string | null;
	operations?: Array<SapConcurConcurRequestLink> | null;
	/** The employee who owns the Request */
	owner?: SapConcurConcurRequestEmployee | null;
	/** Indicates whether this Request is pending approval */
	pendingApproval?: boolean | null;
	/** The value of the pnr provided within the agency proposals by the travel agency */
	pnr?: string | null;
	/** The policy that applies to the Request */
	policy?: SapConcurConcurRequestResourceLink | null;
	/** The public key of the Request (unique per customer) */
	requestId?: string | null;
	/** The start date of the Request (in the format YYYY-MM-DD) */
	startDate?: string | null;
	/** The start time of the Request (in the format HH:MM) */
	startTime?: string | null;
	/** The date when the Request was submitted (last submit date in case of recall) */
	submitDate?: string | null;
	/** The total amount of approved expenses in the Request, expressed in the reimbursement currency of the employee at the time they created the Request */
	totalApprovedAmount?: SapConcurConcurRequestAmount | null;
	/** The total amount of the Request, expressed in the reimbursement currency of the employee at the time he created the Request */
	totalPostedAmount?: SapConcurConcurRequestAmount | null;
	/** The total amount not included in an Expense report, expressed in the reimbursement currency of the employee at the time he created the Request */
	totalRemainingAmount?: SapConcurConcurRequestAmount | null;
	/** The travel agency office that is managing the trip associated to this Request */
	travelAgency?: SapConcurConcurRequestResourceLink | null;
	/** The type of the Request, inherited from the Request policy type */
	type?: SapConcurConcurRequestRequestType | null;
	/** Indicates whether this Request is a Budget Request */
	isParentRequest?: boolean | null;
	parentRequest?: SapConcurConcurRequestResourceLink | null;
	/** Required if a Child Request is created, corresponds to the unique identifier of the Budget Request the Child Request will be linked to */
	parentRequestId?: string | null;
};

export type SapConcurConcurRequestRequestDetails = {
	/** The date by which the Request must be approved. This element appears only when integrated with Concur Travel */
	approvalLimitDate?: string | null;
	/** The approval status of the Request */
	approvalStatus?: SapConcurConcurRequestApprovalStatus | null;
	/** Indicates whether this Request is approved */
	approved?: boolean | null;
	/** The approver of this Request. Null when Request is in an approval status different from SUBMITTED */
	approver?: SapConcurConcurRequestEmployee | null;
	/** For an approved Request, the date the approval process was completed */
	authorizedDate?: string | null;
	/** The business purpose of the Request */
	businessPurpose?: string | null;
	/** Indicates whether this Request was canceled post approval */
	canceledPostApproval?: boolean | null;
	/** The cash advances attached to this Request */
	cashAdvances?: SapConcurConcurRequestResourceLink | null;
	/** Indicates whether the Request is closed */
	closed?: boolean | null;
	/** The last comment attached to this Request */
	comment?: string | null;
	/** Comment history of this Request */
	comments?: SapConcurConcurRequestResourceLink | null;
	/** The date when the Request was created (in the format yyyy-MM-dd'T'HH:mm:ss.SSS'Z') */
	creationDate?: string | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom1?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom10?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom11?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom12?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom13?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom14?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom15?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom16?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom17?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom18?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom19?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom2?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom20?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom3?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom4?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom5?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom6?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom7?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom8?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom9?: SapConcurConcurRequestCustomField | null;
	/** The end date of the Request (in the format YYYY-MM-DD) */
	endDate?: string | null;
	/** The end time of the Request (in the format HH:MM) */
	endTime?: string | null;
	/** Indicates whether the Request has ever been sent back to the employee */
	everSentBack?: boolean | null;
	/** List of exceptions of this Request */
	exceptions?: SapConcurConcurRequestResourceLink | null;
	/** Expected expenses attached to this Request */
	expenses?: Array<SapConcurConcurRequestResourceLink> | null;
	/** The Request that this Request is an extension of, or addendum to */
	extensionOf?: SapConcurConcurRequestExtensionOf | null;
	/** The highest level of exception contained in this Request. One of { NONE, WARNING, ERROR } */
	highestExceptionLevel?: string | null;
	/** Hyperlink to the resource for this Request */
	href?: string | null;
	/** The unique identifier of the Request */
	id?: string | null;
	/** The date when the Request was last modified */
	lastModified?: string | null;
	/** The main destination of the Request */
	mainDestination?: SapConcurConcurRequestLocation | null;
	/** The name of the Request */
	name?: string | null;
	operations?: Array<SapConcurConcurRequestLink> | null;
	/** The employee who owns the Request */
	owner?: SapConcurConcurRequestEmployee | null;
	/** Indicates whether this Request is pending approval */
	pendingApproval?: boolean | null;
	/** The policy that applies to the Request */
	policy?: SapConcurConcurRequestResourceLink | null;
	/** The public key of the Request (unique per customer) */
	requestId?: string | null;
	/** The start date of the Request (in the format YYYY-MM-DD) */
	startDate?: string | null;
	/** The start time of the Request (in the format HH:MM) */
	startTime?: string | null;
	/** The date when the Request was submitted (last submit date in case of recall) */
	submitDate?: string | null;
	/** The total amount of approved expenses in the Request, expressed in the reimbursement currency of the employee at the time they created the Request */
	totalApprovedAmount?: SapConcurConcurRequestAmount | null;
	/** The total amount of the Request, expressed in the reimbursement currency of the employee at the time he created the Request */
	totalPostedAmount?: SapConcurConcurRequestAmount | null;
	/** The total amount not included in an Expense report, expressed in the reimbursement currency of the employee at the time he created the Request */
	totalRemainingAmount?: SapConcurConcurRequestAmount | null;
	/** The travel agency office that is managing the trip associated to this Request */
	travelAgency?: SapConcurConcurRequestResourceLink | null;
	/** The type of the Request, inherited from the Request policy type */
	type?: SapConcurConcurRequestRequestType | null;
};

export type SapConcurConcurRequestRequestException = {
	/** The system exception code defined for the exception. Example: BADCODE */
	code?: string | null;
	/** Defines whether the exception will prevent the Request from being submitted */
	isBlocking?: boolean | null;
	/** The numeric level associated with the exception. Example: 99 */
	level?: number | null;
	/** The user-facing message defined for the exception */
	message?: string | null;
	/** Parameters for the messages of the exception */
	parameters?: Record<string, Array<string>> | null;
	/** The source of the exception */
	source?: SapConcurConcurRequestExceptionSource | null;
};

export type SapConcurConcurRequestRequestType = {
	/** The code of the type inherited from the Request policy type */
	code?: string | null;
	/** The label of the type inherited from the Request policy type */
	label?: string | null;
};

export type SapConcurConcurRequestResourceLink = {
	/** Hyperlink to the resource */
	href?: string | null;
	/** Unique identifier of the related object */
	id?: string | null;
	/** Hyperlink template to the resource */
	template?: string | null;
};

export type SapConcurConcurRequestResourceOfPolicy = {
	/** Hyperlink to the resource for this Request policy */
	href?: string | null;
	/** Unique identifier of the Request policy */
	id?: string | null;
	/** Name of the Request policy */
	name?: string | null;
	/** Whether this policy can add participants (policy is a Budget Request) */
	allowParticipants?: boolean | null;
};

export type SapConcurConcurRequestResourceOfTravelAgency = {
	/** The travel agency email address */
	emailAddress?: string | null;
	/** The travel agency unique identifier */
	id?: string | null;
	/** The travel agency office name */
	name?: string | null;
	/** The travel agency proposal type */
	proposalType?: string | null;
	/** The code of the customer account configured within the Travel Agency Office admin page. Available only if proposalType is [AEBT] or [API] */
	customerAccountCode?: string | null;
	/** The name of the customer account configured within the Travel Agency Office admin page. Available only if proposalType is [AEBT] or [API] */
	customerAccountName?: string | null;
};

export type SapConcurConcurRequestSegmentLeg = {
	/** The value of the card program provided in the segment leg. */
	cardProgram?: string | null;
	/** The value of the card validity provided in the segment leg. */
	cardValidity?: string | null;
	/** The class of the segment leg. */
	class?: SapConcurConcurRequestListItemField | null;
	/** The class of service of the segment leg. For example, in the case of an air segment, this field would contain the one-letter booking code: Y for economy class, or F for first class... */
	classOfService?: string | null;
	/** A comment for this segment leg */
	comment?: string | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom1?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom10?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom11?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom12?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom13?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom14?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom15?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom16?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom17?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom18?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom19?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom2?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom20?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom21?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom22?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom23?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom24?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom25?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom26?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom27?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom28?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom29?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom3?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom30?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom31?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom32?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom33?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom34?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom35?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom36?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom37?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom38?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom39?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom4?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom40?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom5?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom6?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom7?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom8?: SapConcurConcurRequestCustomField | null;
	/** The details from the Custom fields. These fields may not have data, depending on the configuration */
	custom9?: SapConcurConcurRequestCustomField | null;
	/** The end date of the segment leg (in the format YYYY-MM-DD).It represents the arrival date of AIRFR and TRAIN segments, check out date for HOTEL or drop off for CARRT */
	endDate?: string | null;
	/** The end location of the segment leg */
	endLocation?: SapConcurConcurRequestLocation | null;
	/** Additional details about the end location. It is used for HOTEL and CARRT segments. */
	endLocationDetail?: string | null;
	/** The end time of the segment leg (in the format HH:MM). It is expressed in the local time of the end location */
	endTime?: string | null;
	/** The unique identifier of the segment leg */
	id?: string | null;
	/** This value indicates if the leg is a return leg or not. */
	returnLeg?: boolean | null;
	/** The identifier for Concur Travel segments */
	segmentLocator?: string | null;
	/** The start date of the segment leg (in the format YYYY-MM-DD). It represents the departure date of AIRFR and TRAIN segments, check in date for HOTEL or pickup for CARRT */
	startDate?: string | null;
	/** The start location of the segment leg (for HOTEL, this is empty) */
	startLocation?: SapConcurConcurRequestLocation | null;
	/** Additional details about the start location. It is used for HOTEL and CARRT segments. */
	startLocationDetail?: string | null;
	/** The start time of the segment leg (in the format HH:MM). It is expressed in the local time of the start location */
	startTime?: string | null;
	/** The value of the service name provided in the segment leg. */
	serviceName?: string | null;
	/** The name of the vendor of this segment leg. */
	vendorName?: string | null;
};

export type SapConcurConcurRequestSegmentType = {
	/** The category of the segment type */
	category?: string | null;
	/** The code of the segment type. This will most frequently be a String, but could also be an integer in the case of a custom expense typeFor example, would be category = REQ_SEG_AIRFR and code = AIRFR for a regular air segment, but category = REQ_SEG_AIRFR and code = 10325 for a custom air segment. */
	code?: string | null;
};

export type SapConcurConcurRequestTravelAllowance = {
	/** The fixed daily travel allowance id associated with the expected expense */
	dailyTravelAllowanceId?: string | null;
};

export type SapConcurConcurRequestTripData = {
	/** Indicates whether this trip has been booked by a Travel Agency or not. True if this trip is (or has to be) handled by a Travel Agency. */
	agencyBooked?: boolean | null;
	/** List of the legs composing this segment */
	legs?: Array<SapConcurConcurRequestSegmentLeg> | null;
	/** The type of the segment */
	segmentType?: SapConcurConcurRequestSegmentType | null;
	/** True if this trip has been reserved by Concur Travel, or if Concur Travel has retrieved the trip information in the GDS */
	selfBooked?: boolean | null;
	/** Indicates the type of this trip. Possible values are: ONE_WAY, ROUND_TRIP, MULTI_STOPS */
	tripType?: string | null;
};

export type SapConcurConcurRequestVendor = {
	/** The vendor identifier of the expected expense */
	id?: string | null;
	/** The vendor description of the expected expense */
	name?: string | null;
};

export type SapConcurFinancialIntegrationServiceAcknowledgeResponseItem = {
	/** The fi return code */
	code?: number | null;
	/** The document id */
	docId?: string | null;
	/** The ERP Id that acknowledged the document. */
	systemId?: string | null;
	/** Acknowledge processing result, succeeded or failed. */
	acknowledgeResult?: string | null;
	/** Any error message if occurred. */
	errorMessage?: string | null;
};

export type SapConcurFinancialIntegrationServiceDocumentBlob = {
	employee?: SapConcurFinancialIntegrationServiceEmployeeBlob | null;
	report?: SapConcurFinancialIntegrationServiceReportBlob | null;
};

export type SapConcurFinancialIntegrationServiceEmployeeBlob = {
	id?: string | null;
	firstName?: string | null;
	lastName?: string | null;
};

export type SapConcurFinancialIntegrationServiceEntityModelFIDocument = {
	id?: string | null;
	docType?: string | null;
	companyId?: string | null;
	entityId?: string | null;
	companyUuid?: string | null;
	erpSystemId?: string | null;
	document?: Record<string, SapConcurJsonValue> | null;
	documentBlob?: SapConcurFinancialIntegrationServiceDocumentBlob | null;
	docStatus?: string | null;
	links?: Array<SapConcurFinancialIntegrationServiceLink> | null;
};

export type SapConcurFinancialIntegrationServiceExceptionJsonInfo = {
	message?: string | null;
};

export type SapConcurFinancialIntegrationServiceLink = {
	rel?: string | null;
	href?: string | null;
	hreflang?: string | null;
	media?: string | null;
	title?: string | null;
	type?: string | null;
	deprecation?: string | null;
	profile?: string | null;
	name?: string | null;
};

export type SapConcurFinancialIntegrationServicePageMetadata = {
	size?: number | null;
	totalElements?: number | null;
	totalPages?: number | null;
	number?: number | null;
};

export type SapConcurFinancialIntegrationServicePagedModelEntityModelFIDocument =
	{
		links?: Array<SapConcurFinancialIntegrationServiceLink> | null;
		content?: Array<SapConcurFinancialIntegrationServiceEntityModelFIDocument> | null;
		page?: SapConcurFinancialIntegrationServicePageMetadata | null;
	};

export type SapConcurFinancialIntegrationServicePaymentConfirmationResponseItem =
	{
		/** The fi return code */
		code?: number | null;
		/** The document id */
		docId?: string | null;
		/** The ERP Id that acknowledged the document. */
		systemId?: string | null;
		/** Payment confirmation result */
		paymentConfirmationResult?: string | null;
		/** Any error message if occurred. */
		errorMessage?: string | null;
		/** Any message corresponding to payment reference being processed. */
		paymentRef?: string | null;
		detailMessage?: string | null;
	};

export type SapConcurFinancialIntegrationServicePostingConfirmationResponseItem =
	{
		/** The fi return code */
		code?: number | null;
		/** The document id */
		docId?: string | null;
		/** The ERP Id that acknowledged the document. */
		systemId?: string | null;
		/** Posting confirmation result */
		postingConfirmationResult?: string | null;
		/** Any error message if occurred. */
		errorMessage?: string | null;
		detailMessage?: string | null;
	};

export type SapConcurFinancialIntegrationServiceReportBlob = {
	id?: string | null;
	name?: string | null;
	submitDate?: string | null;
	totalApprovedAmount?: number | null;
	employeeCurrencyAlphaCode?: string | null;
};

export type SapConcurInvoicePayAmountDTO = {
	amount?: string | null;
	currency?: string | null;
};

export type SapConcurInvoicePayBulkUpdatePaymentResultDTO = {
	successfulPayments?: Array<SapConcurInvoicePayUpdatePaymentDTO> | null;
	failedPayments?: Array<SapConcurInvoicePayUpdatePaymentDTO> | null;
	status?: string | null;
	successCount?: number | null;
	failureCount?: number | null;
};

export type SapConcurInvoicePayCustomFieldsDTO = {
	custom1?: string | null;
	custom2?: string | null;
	custom3?: string | null;
	custom4?: string | null;
	custom5?: string | null;
	custom6?: string | null;
	custom7?: string | null;
	custom8?: string | null;
	custom9?: string | null;
	custom10?: string | null;
	custom11?: string | null;
	custom12?: string | null;
	custom13?: string | null;
	custom14?: string | null;
	custom15?: string | null;
	custom16?: string | null;
	custom17?: string | null;
	custom18?: string | null;
	custom19?: string | null;
	custom20?: string | null;
	custom21?: string | null;
	custom22?: string | null;
	custom23?: string | null;
	custom24?: string | null;
};

export type SapConcurInvoicePayInvoicePaymentGroup = {
	groupName?: string | null;
};

export type SapConcurInvoicePayPaymentConfirmationDTO = {
	requestId?: string | null;
	invoiceNumber?: string | null;
	purchaseOrderNumber?: string | null;
	requestName?: string | null;
	paymentMethodType?: string | null;
	paymentAmount?: number | null;
	paymentAdjustmentNotes?: string | null;
	paymentStatusDate?: string | null;
	checkNumber?: string | null;
	paymentStatus?: string | null;
	supplierName?: string | null;
	vendorCode?: string | null;
	vendorAddressCode?: string | null;
	paymentDemandId?: string | null;
	fundingInitiationDate?: string | null;
	fundingSettlementDate?: string | null;
	returnInitiationDate?: string | null;
	returnSettlementDate?: string | null;
	paymentSettlementDate?: string | null;
	paymentInitiationDate?: string | null;
	cashAccountCode?: string | null;
	liabilityAccountCode?: string | null;
	batchId?: string | null;
	fundingSourceReference?: string | null;
	fundingRequestReference?: string | null;
	providerPaymentMethod?: string | null;
	thirdPartyReference?: string | null;
	invoiceCurrency?: string | null;
	fundingCurrency?: string | null;
	paymentCurrency?: string | null;
	foreignExchangeRate?: number | null;
};

export type SapConcurInvoicePayPaymentConfirmationGenericDTO = {
	pageNumber?: number | null;
	pageLimit?: number | null;
	totalRecordCount?: number | null;
	payments?: Array<SapConcurInvoicePayPaymentConfirmationDTO> | null;
};

export type SapConcurInvoicePayPaymentDTO = {
	paymentId?: string | null;
	paymentMethod?: string | null;
	paymentStatus?: string | null;
	paymentDueDate?: string | null;
	createdDate?: string | null;
	paymentGroups?: Array<SapConcurInvoicePayInvoicePaymentGroup> | null;
	totalAmount?: SapConcurInvoicePayAmountDTO | null;
	invoices?: Array<SapConcurInvoicePayReadPaymentInvoiceDTO> | null;
	vendor?: SapConcurInvoicePayVendorDTO | null;
};

export type SapConcurInvoicePayReadPaymentInvoiceDTO = {
	invoiceNumber?: string | null;
	invoiceId?: string | null;
	invoiceDate?: string | null;
	invoiceAmount?: SapConcurInvoicePayAmountDTO | null;
	paymentAmount?: SapConcurInvoicePayAmountDTO | null;
	notesToSupplier?: string | null;
	erpDocumentNumber?: string | null;
	custom1?: string | null;
	custom2?: string | null;
	custom3?: string | null;
	custom4?: string | null;
	custom5?: string | null;
	custom6?: string | null;
	custom7?: string | null;
	custom8?: string | null;
	custom9?: string | null;
	custom10?: string | null;
	custom11?: string | null;
	custom12?: string | null;
	custom13?: string | null;
	custom14?: string | null;
	custom15?: string | null;
	custom16?: string | null;
	custom17?: string | null;
	custom18?: string | null;
	custom19?: string | null;
	custom20?: string | null;
	custom21?: string | null;
	custom22?: string | null;
	custom23?: string | null;
	custom24?: string | null;
};

export type SapConcurInvoicePayReadPaymentResultDTO = {
	payments?: Array<SapConcurInvoicePayPaymentDTO> | null;
};

export type SapConcurInvoicePayUpdateInvoiceResultDTO = {
	erpDocumentNumber?: string | null;
};

export type SapConcurInvoicePayUpdatePaymentConfirmationDTO = {
	requestId?: string | null;
	invoiceNumber?: string | null;
	invoiceAmount?: number | null;
	vendorName?: string | null;
	vendorCode?: string | null;
	vendorAddressCode?: string | null;
	paymentStatus?: string | null;
	paymentStatusDate?: string | null;
	checkNumbers?: Array<string> | null;
	paymentMethodType?: string | null;
	paymentAmount?: number | null;
	notesToSupplier?: string | null;
	paymentAdjNotes?: string | null;
	customFields?: SapConcurInvoicePayCustomFieldsDTO | null;
	errorMessage?: string | null;
};

export type SapConcurInvoicePayUpdatePaymentConfirmationResultListDTO = {
	status?: string | null;
	successCount?: number | null;
	failureCount?: number | null;
	successfulPayments?: Array<SapConcurInvoicePayUpdatePaymentConfirmationDTO> | null;
	failedPayments?: Array<SapConcurInvoicePayUpdatePaymentConfirmationDTO> | null;
};

/** Payment */
export type SapConcurInvoicePayUpdatePaymentDTO = {
	paymentId?: string | null;
	providerReference?: string | null;
	status?: string | null;
	statusMessage?: string | null;
	statusDate?: string | null;
	paymentSettlementDate?: string | null;
	thirdPartyPaymentIdentifier?: string | null;
	paymentMethod?: string | null;
	paidAmount?: SapConcurInvoicePayAmountDTO | null;
	paymentInitiationDate?: string | null;
	paymentAdjustmentNotes?: string | null;
	fundingSourceRef?: string | null;
	cashAccountCode?: string | null;
	liabilityAccountCode?: string | null;
	fundingRequestRef?: string | null;
	checkNumber?: string | null;
	fundingCurrency?: string | null;
	paymentCurrency?: string | null;
	fundingSettlementDate?: string | null;
	foreignExchangeRate?: string | null;
	createdDate?: string | null;
	modifiedDate?: string | null;
	errorMessage?: string | null;
};

export type SapConcurInvoicePayVendorDTO = {
	addressLine1?: string | null;
	addressLine2?: string | null;
	addressLine3?: string | null;
	vendorAddrCode?: string | null;
	city?: string | null;
	state?: string | null;
	postalCode?: string | null;
	countryName?: string | null;
	countryCode?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	phoneNumber?: string | null;
	email?: string | null;
	vendorCode?: string | null;
	vendorName?: string | null;
	buyerAccountNumber?: string | null;
	custom1?: string | null;
	custom2?: string | null;
	custom3?: string | null;
	custom4?: string | null;
	custom5?: string | null;
	custom6?: string | null;
	custom7?: string | null;
	custom8?: string | null;
	custom9?: string | null;
	custom10?: string | null;
	custom11?: string | null;
	custom12?: string | null;
	custom13?: string | null;
	custom14?: string | null;
	custom15?: string | null;
	custom16?: string | null;
	custom17?: string | null;
	custom18?: string | null;
	custom19?: string | null;
	custom20?: string | null;
};

export type SapConcurPurchaseRequestgetPurchaseRequestCompact = {
	/** The unique purchase request reference Id. Returned by the Create Purchase Request API call. */
	purchaseRequestId?: string | null;
	/** The unique purchase request identifier which can be used to uniquely identify a purchase request in SAP Concur products. */
	purchaseRequestNumber?: string | null;
	/** The creation status of the purchase request. Possible values are: PENDING_CREATION, CREATED, CREATE_FAILED. */
	purchaseRequestQueueStatus?: string | null;
	/** The workflow status of the purchase request. Possible values are: Approved, Pending Approval, Pending Cost Object Approval, Sent Back To Employee, Not Submitted, Submitted, Pending Processor Review, Vendor Approval, Approval Time Expired. */
	purchaseRequestWorkflowStatus?: string | null;
	/** If the purchase request has been approved and a purchase order generated, this array contains the purchase order details. If empty, this element will not be returned. */
	purchaseOrders?: SapConcurPurchaseRequestpurchaseOrder | null;
	/** An array of exceptions, if present on the purchase request. If empty, this element will not be returned. */
	purchaseRequestExceptions?: SapConcurPurchaseRequestpurchaseRequestException | null;
};

export type SapConcurPurchaseRequestpurchaseOrder = {
	/** The purchase order number. */
	purchaseOrderNumber?: string | null;
};

export type SapConcurPurchaseRequestpurchaseRequestException = {
	/** The event code of the exception. Example: PURCH_DETAIL_SUBMIT. */
	eventCode?: string | null;
	/** The unique exception code. */
	exceptionCode?: string | null;
	/** Whether the exception has been cleared. */
	isCleared?: string | null;
	/** The unique exception id of the purchase request. */
	prExceptionId?: string | null;
	/** The message of the exception with details. */
	message?: string | null;
};

export type SapConcurPurchaseRequestpurchaseRequestResponse = {
	/** The unique purchase request reference ID if the request has passed all validations. This reference ID will be needed to look up details of the purchase request. */
	id?: string | null;
	/** The URI to look up details of the newly created purchase request. */
	uri?: string | null;
};

export type SapConcurQuickExpensesNewQuickExpenseResponse = {
	/** The quick expense created resource url. */
	quickExpenseIdUri?: string | null;
};

export type SapConcurOperationInputs = {
	'accounting.addErpPackage': {
		/** Universally unique identifier of the company in Concur */
		companyId: string;
		/** Name of the Partner App */
		partnerAppName: string;
		/** Feature capabilities of the ERP integration */
		features?: Array<SapConcurAccountingIntegrationFeature2Input>;
		/** The ERP name */
		erpName: string;
		/** External ERP ID. The external ERP ID is a unique identifier of the company in the ERP. */
		externalErpId: string;
	};
	'accounting.deleteErpPackage': {
		/** Universally unique identifier of the company in Concur */
		companyId: string;
		/** Universally unique identifier of the ERP for the integration with Concur */
		erpId: string;
	};
	'accounting.getAccounts': {
		/** Universally unique identifier of the company in Concur */
		companyId: string;
		/** Universally unique identifier of the ERP for the integration with Concur */
		erpId: string;
		/** Next page ID */
		next?: string;
	};
	'accounting.getCompanyMappingsForErp': {
		/** Universally unique identifier of the company in Concur */
		companyId: string;
		/** Universally unique identifier of the ERP for the integration with Concur */
		erpId: string;
	};
	'accounting.getErpPackage': {
		/** Universally unique identifier of the company in Concur */
		companyId: string;
		/** Universally unique identifier of the ERP for the integration with Concur */
		erpId: string;
	};
	'accounting.getErpPackages': {
		/** Universally unique identifier of the company in Concur */
		companyId: string;
	};
	'accounting.getLists': {
		/** Universally unique identifier of the company in Concur */
		companyId: string;
		/** Universally unique identifier of the ERP for the integration with Concur */
		erpId: string;
		/** Next page ID */
		next?: string;
	};
	'accounting.getProcessingErrors': {
		/** Universally unique identifier of the company in Concur */
		companyId: string;
		/** Universally unique identifier of the ERP for the integration with Concur */
		erpId: string;
		/** Unique identifier of the request in UUID format */
		requestId: string;
		/** Next page ID */
		next?: string;
	};
	'accounting.getProcessingStatus': {
		/** Universally unique identifier of the company in Concur */
		companyId: string;
		/** Universally unique identifier of the ERP for the integration with Concur */
		erpId: string;
		/** Unique identifier of the request in UUID format */
		requestId: string;
	};
	'accounting.getVendors': {
		/** Universally unique identifier of the company in Concur */
		companyId: string;
		/** Universally unique identifier of the ERP for the integration with Concur */
		erpId: string;
		/** Next page ID */
		next?: string;
	};
	'accounting.patchAccounts': {
		/** Unique identifier of the request in UUID format */
		ifNoneMatch?: string;
		/** Universally unique identifier of the company in Concur */
		companyId: string;
		/** Universally unique identifier of the ERP for the integration with Concur */
		erpId: string;
		/** If deleteAll flag is true foe a request we will delete all data for the given object type before processing the new data. */
		deleteAll?: boolean;
		/** Data to be stored from the ERP. */
		data?: Array<SapConcurAccountingIntegrationAccountInput>;
	};
	'accounting.patchLists': {
		/** Unique identifier of the request in UUID format */
		ifNoneMatch?: string;
		/** Universally unique identifier of the company in Concur */
		companyId: string;
		/** Universally unique identifier of the ERP for the integration with Concur */
		erpId: string;
		/** If deleteAll flag is true foe a request we will delete all data for the given object type before processing the new data. */
		deleteAll?: boolean;
		/** Data to be stored from the ERP. */
		data?: Array<SapConcurAccountingIntegrationListInput>;
	};
	'accounting.patchVendors': {
		/** Unique identifier of the request in UUID format */
		ifNoneMatch?: string;
		/** Universally unique identifier of the company in Concur */
		companyId: string;
		/** Universally unique identifier of the ERP for the integration with Concur */
		erpId: string;
		/** If deleteAll flag is true foe a request we will delete all data for the given object type before processing the new data. */
		deleteAll?: boolean;
		/** Data to be stored from the ERP. */
		data?: Array<SapConcurAccountingIntegrationVendorInput>;
	};
	'accounting.updateErpPackage': {
		/** Universally unique identifier of the company in Concur */
		companyId: string;
		/** Universally unique identifier of the ERP for the integration with Concur */
		erpId: string;
		/** Name of the Partner App */
		partnerAppName: string;
		/** Feature capabilities of the ERP integration */
		features?: Array<SapConcurAccountingIntegrationFeature2Input>;
		/** The ERP name */
		erpName: string;
		/** External ERP ID. The external ERP ID is a unique identifier of the company in the ERP. */
		externalErpId: string;
	};
	'cashAdvances.create': {
		/** The unique identifier of the consumer making the API calls */
		concurCorrelationid?: string;
		/** The account code, if not provided, will be read from the employee profile configuration data */
		accountCode?: string;
		/** The amount of the cash advance */
		amountRequested?: SapConcurCashAdvanceApprovalRequestedInput;
		/** Comment while creating a cash advance */
		comment?: string;
		/** Cash advance name */
		name?: string;
		/** Purpose of raising a cash advance */
		purpose?: string;
		/** The unique identifier of the SAP Concur user. Use Identity v4 to retrieve the userID */
		userId?: string;
	};
	'cashAdvances.get': {
		/** Unique identifier for cash advance */
		cashadvanceId: string;
		/** The unique identifier of the consumer making the API calls */
		concurCorrelationid?: string;
	};
	'cashAdvances.issue': {
		/** Unique identifier for cash advance */
		cashadvanceId: string;
		/** The unique identifier of the consumer making the API calls */
		concurCorrelationid?: string;
		/** Account code linked to the employee */
		accountCode?: string;
		/** Comment while issuing a cash advance. */
		comment?: string;
		/** The exchange rate that applies to the expected expense.If no exchange rate is provided system exchange rate will be considered. */
		exchangeRate?: number;
	};
	'expenses.delete': {
		reportId: string;
		expenseId: string;
	};
	'expenses.get': {
		userID: string;
		contextType: 'TRAVELER' | 'MANAGER' | 'PROCESSOR' | 'PROXY';
		reportId: string;
		expenseId: string;
		acceptLanguage?: string;
	};
	'expenses.listForReport': {
		userID: string;
		contextType: 'TRAVELER' | 'MANAGER' | 'PROCESSOR' | 'PROXY';
		reportId: string;
		acceptLanguage?: string;
	};
	'expenses.listItemizations': {
		userID: string;
		contextType: 'TRAVELER' | 'MANAGER' | 'PROCESSOR' | 'PROXY';
		reportId: string;
		expenseId: string;
		acceptLanguage?: string;
	};
	'financialTransactions.acknowledge': {
		/** Concur Route */
		concurRoute?: string;
		/** Document type */
		docType:
			| 'expense'
			| 'invoice'
			| 'cashadvance'
			| 'payroll'
			| 'obligation'
			| 'requestobligation'
			| 'reportobligation';
		/** Acknowledge Request */
		acknowledgeRequest: SapConcurFinancialIntegrationServiceAcknowledgeRequestInput;
		/** The ERP Id that acknowledged the document. */
		systemId: string;
		/** The list of document ID's that to be acknowledged. */
		ids: Array<string>;
	};
	'financialTransactions.getTransactionDocs': {
		/** Concur Route */
		concurRoute?: string;
		/** Doc Type */
		docType:
			| 'expense'
			| 'invoice'
			| 'cashadvance'
			| 'payroll'
			| 'obligation'
			| 'requestobligation'
			| 'reportobligation';
		/** Document Format */
		documentformatas?: 'text' | 'json';
		/** Page */
		page?: string;
		/** limit */
		limit?: string;
		/** Doc Id */
		docId?: string;
		/** ignoreDocumentStatus */
		ignoreDocumentStatus?: string;
		/** ERP System Id */
		systemId?: string;
	};
	'financialTransactions.postErpPaymentConfirmations': {
		/** Concur Route */
		concurRoute?: string;
		/** Doc Type */
		docType:
			| 'expense'
			| 'invoice'
			| 'cashadvance'
			| 'payroll'
			| 'obligation'
			| 'requestobligation'
			| 'reportobligation';
		/** Payment Confirmation Request */
		request?: {
			cookies?: Array<{
				name?: string;
				value?: string;
				comment?: string;
				domain?: string;
				maxAge?: number;
				path?: string;
				secure?: boolean;
				version?: number;
				httpOnly?: boolean;
			}>;
			session?: {
				creationTime?: number;
				attributeNames?: Record<string, SapConcurJsonValue>;
				servletContext?: {
					majorVersion?: number;
					minorVersion?: number;
					sessionTimeout?: number;
					attributeNames?: Record<string, SapConcurJsonValue>;
					serverInfo?: string;
					initParameterNames?: Record<string, SapConcurJsonValue>;
					servletContextName?: string;
					contextPath?: string;
					servletNames?: Record<string, SapConcurJsonValue>;
					effectiveMajorVersion?: number;
					effectiveMinorVersion?: number;
					servlets?: Record<string, SapConcurJsonValue>;
					servletRegistrations?: Record<
						string,
						{
							mappings?: Array<string>;
							runAsRole?: string;
							initParameters?: Record<string, string>;
							name?: string;
							className?: string;
						}
					>;
					filterRegistrations?: Record<
						string,
						{
							servletNameMappings?: Array<string>;
							urlPatternMappings?: Array<string>;
							initParameters?: Record<string, string>;
							name?: string;
							className?: string;
						}
					>;
					sessionCookieConfig?: {
						domain?: string;
						secure?: boolean;
						comment?: string;
						path?: string;
						maxAge?: number;
						httpOnly?: boolean;
						name?: string;
					};
					sessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
					defaultSessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
					effectiveSessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
					jspConfigDescriptor?: {
						taglibs?: Array<{
							taglibURI?: string;
							taglibLocation?: string;
						}>;
						jspPropertyGroups?: Array<{
							elIgnored?: string;
							scriptingInvalid?: string;
							pageEncoding?: string;
							isXml?: string;
							includePreludes?: Array<string>;
							includeCodas?: Array<string>;
							deferredSyntaxAllowedAsLiteral?: string;
							trimDirectiveWhitespaces?: string;
							errorOnUndeclaredNamespace?: string;
							buffer?: string;
							defaultContentType?: string;
							urlPatterns?: Array<string>;
						}>;
					};
					virtualServerName?: string;
					requestCharacterEncoding?: string;
					responseCharacterEncoding?: string;
					classLoader?: {
						parent?: {
							name?: string;
							unnamedModule?: {
								layer?: Record<string, SapConcurJsonValue>;
								name?: string;
								descriptor?: {
									open?: boolean;
									automatic?: boolean;
								};
								named?: boolean;
								annotations?: Array<Record<string, SapConcurJsonValue>>;
								declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
								packages?: Array<string>;
							};
							defaultAssertionStatus?: boolean;
							registeredAsParallelCapable?: boolean;
							definedPackages?: Array<{
								name?: string;
								specificationTitle?: string;
								specificationVersion?: string;
								specificationVendor?: string;
								implementationTitle?: string;
								implementationVersion?: string;
								implementationVendor?: string;
								annotations?: Array<Record<string, SapConcurJsonValue>>;
								declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
								sealed?: boolean;
							}>;
						};
						name?: string;
						unnamedModule?: {
							layer?: Record<string, SapConcurJsonValue>;
							name?: string;
							descriptor?: {
								open?: boolean;
								automatic?: boolean;
							};
							named?: boolean;
							annotations?: Array<Record<string, SapConcurJsonValue>>;
							declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
							packages?: Array<string>;
						};
						defaultAssertionStatus?: boolean;
						registeredAsParallelCapable?: boolean;
						definedPackages?: Array<{
							name?: string;
							specificationTitle?: string;
							specificationVersion?: string;
							specificationVendor?: string;
							implementationTitle?: string;
							implementationVersion?: string;
							implementationVendor?: string;
							annotations?: Array<Record<string, SapConcurJsonValue>>;
							declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
							sealed?: boolean;
						}>;
					};
				};
				sessionContext?: {
					ids?: Record<string, SapConcurJsonValue>;
				};
				lastAccessedTime?: number;
				maxInactiveInterval?: number;
				valueNames?: Array<string>;
				new?: boolean;
				id?: string;
			};
			queryString?: string;
			remoteUser?: string;
			requestURI?: string;
			userPrincipal?: {
				name?: string;
			};
			contextPath?: string;
			requestURL?: {
				length?: number;
			};
			headerNames?: Record<string, SapConcurJsonValue>;
			parts?: Array<{
				contentType?: string;
				headerNames?: Array<string>;
				submittedFileName?: string;
				name?: string;
				size?: number;
				inputStream?: Record<string, SapConcurJsonValue>;
			}>;
			servletPath?: string;
			pathInfo?: string;
			httpServletMapping?: {
				pattern?: string;
				servletName?: string;
				matchValue?: string;
				mappingMatch?:
					| 'CONTEXT_ROOT'
					| 'DEFAULT'
					| 'EXACT'
					| 'EXTENSION'
					| 'PATH';
			};
			trailerFieldsReady?: boolean;
			authType?: string;
			pathTranslated?: string;
			requestedSessionId?: string;
			requestedSessionIdValid?: boolean;
			requestedSessionIdFromCookie?: boolean;
			requestedSessionIdFromURL?: boolean;
			requestedSessionIdFromUrl?: boolean;
			trailerFields?: Record<string, string>;
			method?: string;
			contentLengthLong?: number;
			contentType?: string;
			localPort?: number;
			localName?: string;
			locale?: {
				script?: string;
				country?: string;
				variant?: string;
				extensionKeys?: Array<string>;
				unicodeLocaleAttributes?: Array<string>;
				unicodeLocaleKeys?: Array<string>;
				iso3Language?: string;
				iso3Country?: string;
				displayLanguage?: string;
				displayScript?: string;
				displayCountry?: string;
				displayVariant?: string;
				displayName?: string;
				language?: string;
			};
			contentLength?: number;
			reader?: Record<string, SapConcurJsonValue>;
			parameterNames?: Record<string, SapConcurJsonValue>;
			serverName?: string;
			attributeNames?: Record<string, SapConcurJsonValue>;
			serverPort?: number;
			parameterMap?: Record<string, Array<string>>;
			asyncSupported?: boolean;
			dispatcherType?: 'FORWARD' | 'INCLUDE' | 'REQUEST' | 'ASYNC' | 'ERROR';
			remotePort?: number;
			secure?: boolean;
			servletContext?: {
				majorVersion?: number;
				minorVersion?: number;
				sessionTimeout?: number;
				attributeNames?: Record<string, SapConcurJsonValue>;
				serverInfo?: string;
				initParameterNames?: Record<string, SapConcurJsonValue>;
				servletContextName?: string;
				contextPath?: string;
				servletNames?: Record<string, SapConcurJsonValue>;
				effectiveMajorVersion?: number;
				effectiveMinorVersion?: number;
				servlets?: Record<string, SapConcurJsonValue>;
				servletRegistrations?: Record<
					string,
					{
						mappings?: Array<string>;
						runAsRole?: string;
						initParameters?: Record<string, string>;
						name?: string;
						className?: string;
					}
				>;
				filterRegistrations?: Record<
					string,
					{
						servletNameMappings?: Array<string>;
						urlPatternMappings?: Array<string>;
						initParameters?: Record<string, string>;
						name?: string;
						className?: string;
					}
				>;
				sessionCookieConfig?: {
					domain?: string;
					secure?: boolean;
					comment?: string;
					path?: string;
					maxAge?: number;
					httpOnly?: boolean;
					name?: string;
				};
				sessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
				defaultSessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
				effectiveSessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
				jspConfigDescriptor?: {
					taglibs?: Array<{
						taglibURI?: string;
						taglibLocation?: string;
					}>;
					jspPropertyGroups?: Array<{
						elIgnored?: string;
						scriptingInvalid?: string;
						pageEncoding?: string;
						isXml?: string;
						includePreludes?: Array<string>;
						includeCodas?: Array<string>;
						deferredSyntaxAllowedAsLiteral?: string;
						trimDirectiveWhitespaces?: string;
						errorOnUndeclaredNamespace?: string;
						buffer?: string;
						defaultContentType?: string;
						urlPatterns?: Array<string>;
					}>;
				};
				virtualServerName?: string;
				requestCharacterEncoding?: string;
				responseCharacterEncoding?: string;
				classLoader?: {
					parent?: {
						name?: string;
						unnamedModule?: {
							layer?: Record<string, SapConcurJsonValue>;
							name?: string;
							descriptor?: {
								open?: boolean;
								automatic?: boolean;
							};
							named?: boolean;
							annotations?: Array<Record<string, SapConcurJsonValue>>;
							declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
							packages?: Array<string>;
						};
						defaultAssertionStatus?: boolean;
						registeredAsParallelCapable?: boolean;
						definedPackages?: Array<{
							name?: string;
							specificationTitle?: string;
							specificationVersion?: string;
							specificationVendor?: string;
							implementationTitle?: string;
							implementationVersion?: string;
							implementationVendor?: string;
							annotations?: Array<Record<string, SapConcurJsonValue>>;
							declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
							sealed?: boolean;
						}>;
					};
					name?: string;
					unnamedModule?: {
						layer?: Record<string, SapConcurJsonValue>;
						name?: string;
						descriptor?: {
							open?: boolean;
							automatic?: boolean;
						};
						named?: boolean;
						annotations?: Array<Record<string, SapConcurJsonValue>>;
						declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
						packages?: Array<string>;
					};
					defaultAssertionStatus?: boolean;
					registeredAsParallelCapable?: boolean;
					definedPackages?: Array<{
						name?: string;
						specificationTitle?: string;
						specificationVersion?: string;
						specificationVendor?: string;
						implementationTitle?: string;
						implementationVersion?: string;
						implementationVendor?: string;
						annotations?: Array<Record<string, SapConcurJsonValue>>;
						declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
						sealed?: boolean;
					}>;
				};
			};
			characterEncoding?: string;
			remoteAddr?: string;
			remoteHost?: string;
			locales?: Record<string, SapConcurJsonValue>;
			localAddr?: string;
			asyncStarted?: boolean;
			asyncContext?: {
				timeout?: number;
				request?: {
					contentLengthLong?: number;
					contentType?: string;
					localPort?: number;
					localName?: string;
					locale?: {
						script?: string;
						country?: string;
						variant?: string;
						extensionKeys?: Array<string>;
						unicodeLocaleAttributes?: Array<string>;
						unicodeLocaleKeys?: Array<string>;
						iso3Language?: string;
						iso3Country?: string;
						displayLanguage?: string;
						displayScript?: string;
						displayCountry?: string;
						displayVariant?: string;
						displayName?: string;
						language?: string;
					};
					contentLength?: number;
					reader?: Record<string, SapConcurJsonValue>;
					parameterNames?: Record<string, SapConcurJsonValue>;
					serverName?: string;
					attributeNames?: Record<string, SapConcurJsonValue>;
					serverPort?: number;
					parameterMap?: Record<string, Array<string>>;
					asyncSupported?: boolean;
					dispatcherType?:
						| 'FORWARD'
						| 'INCLUDE'
						| 'REQUEST'
						| 'ASYNC'
						| 'ERROR';
					remotePort?: number;
					secure?: boolean;
					servletContext?: {
						majorVersion?: number;
						minorVersion?: number;
						sessionTimeout?: number;
						attributeNames?: Record<string, SapConcurJsonValue>;
						serverInfo?: string;
						initParameterNames?: Record<string, SapConcurJsonValue>;
						servletContextName?: string;
						contextPath?: string;
						servletNames?: Record<string, SapConcurJsonValue>;
						effectiveMajorVersion?: number;
						effectiveMinorVersion?: number;
						servlets?: Record<string, SapConcurJsonValue>;
						servletRegistrations?: Record<
							string,
							{
								mappings?: Array<string>;
								runAsRole?: string;
								initParameters?: Record<string, string>;
								name?: string;
								className?: string;
							}
						>;
						filterRegistrations?: Record<
							string,
							{
								servletNameMappings?: Array<string>;
								urlPatternMappings?: Array<string>;
								initParameters?: Record<string, string>;
								name?: string;
								className?: string;
							}
						>;
						sessionCookieConfig?: {
							domain?: string;
							secure?: boolean;
							comment?: string;
							path?: string;
							maxAge?: number;
							httpOnly?: boolean;
							name?: string;
						};
						sessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
						defaultSessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
						effectiveSessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
						jspConfigDescriptor?: {
							taglibs?: Array<{
								taglibURI?: string;
								taglibLocation?: string;
							}>;
							jspPropertyGroups?: Array<{
								elIgnored?: string;
								scriptingInvalid?: string;
								pageEncoding?: string;
								isXml?: string;
								includePreludes?: Array<string>;
								includeCodas?: Array<string>;
								deferredSyntaxAllowedAsLiteral?: string;
								trimDirectiveWhitespaces?: string;
								errorOnUndeclaredNamespace?: string;
								buffer?: string;
								defaultContentType?: string;
								urlPatterns?: Array<string>;
							}>;
						};
						virtualServerName?: string;
						requestCharacterEncoding?: string;
						responseCharacterEncoding?: string;
						classLoader?: {
							parent?: {
								name?: string;
								unnamedModule?: {
									layer?: Record<string, SapConcurJsonValue>;
									name?: string;
									descriptor?: {
										open?: boolean;
										automatic?: boolean;
									};
									named?: boolean;
									annotations?: Array<Record<string, SapConcurJsonValue>>;
									declaredAnnotations?: Array<
										Record<string, SapConcurJsonValue>
									>;
									packages?: Array<string>;
								};
								defaultAssertionStatus?: boolean;
								registeredAsParallelCapable?: boolean;
								definedPackages?: Array<{
									name?: string;
									specificationTitle?: string;
									specificationVersion?: string;
									specificationVendor?: string;
									implementationTitle?: string;
									implementationVersion?: string;
									implementationVendor?: string;
									annotations?: Array<Record<string, SapConcurJsonValue>>;
									declaredAnnotations?: Array<
										Record<string, SapConcurJsonValue>
									>;
									sealed?: boolean;
								}>;
							};
							name?: string;
							unnamedModule?: {
								layer?: Record<string, SapConcurJsonValue>;
								name?: string;
								descriptor?: {
									open?: boolean;
									automatic?: boolean;
								};
								named?: boolean;
								annotations?: Array<Record<string, SapConcurJsonValue>>;
								declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
								packages?: Array<string>;
							};
							defaultAssertionStatus?: boolean;
							registeredAsParallelCapable?: boolean;
							definedPackages?: Array<{
								name?: string;
								specificationTitle?: string;
								specificationVersion?: string;
								specificationVendor?: string;
								implementationTitle?: string;
								implementationVersion?: string;
								implementationVendor?: string;
								annotations?: Array<Record<string, SapConcurJsonValue>>;
								declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
								sealed?: boolean;
							}>;
						};
					};
					characterEncoding?: string;
					remoteAddr?: string;
					remoteHost?: string;
					locales?: Record<string, SapConcurJsonValue>;
					localAddr?: string;
					asyncStarted?: boolean;
					scheme?: string;
					protocol?: string;
					inputStream?: {
						ready?: boolean;
						finished?: boolean;
						readListener?: Record<string, SapConcurJsonValue>;
					};
				};
				response?: {
					locale?: {
						script?: string;
						country?: string;
						variant?: string;
						extensionKeys?: Array<string>;
						unicodeLocaleAttributes?: Array<string>;
						unicodeLocaleKeys?: Array<string>;
						iso3Language?: string;
						iso3Country?: string;
						displayLanguage?: string;
						displayScript?: string;
						displayCountry?: string;
						displayVariant?: string;
						displayName?: string;
						language?: string;
					};
					contentType?: string;
					outputStream?: {
						ready?: boolean;
						writeListener?: Record<string, SapConcurJsonValue>;
					};
					contentLength?: number;
					bufferSize?: number;
					writer?: Record<string, SapConcurJsonValue>;
					contentLengthLong?: number;
					committed?: boolean;
					characterEncoding?: string;
				};
			};
			scheme?: string;
			protocol?: string;
			inputStream?: {
				ready?: boolean;
				finished?: boolean;
				readListener?: Record<string, SapConcurJsonValue>;
			};
		};
	};
	'financialTransactions.postErpPostingConfirmations': {
		/** Concur Route */
		concurRoute?: string;
		/** Doc Type */
		docType:
			| 'expense'
			| 'invoice'
			| 'cashadvance'
			| 'payroll'
			| 'obligation'
			| 'requestobligation'
			| 'reportobligation';
		/** Posting Confirmation Request */
		request?: {
			cookies?: Array<{
				name?: string;
				value?: string;
				comment?: string;
				domain?: string;
				maxAge?: number;
				path?: string;
				secure?: boolean;
				version?: number;
				httpOnly?: boolean;
			}>;
			session?: {
				creationTime?: number;
				attributeNames?: Record<string, SapConcurJsonValue>;
				servletContext?: {
					majorVersion?: number;
					minorVersion?: number;
					sessionTimeout?: number;
					attributeNames?: Record<string, SapConcurJsonValue>;
					serverInfo?: string;
					initParameterNames?: Record<string, SapConcurJsonValue>;
					servletContextName?: string;
					contextPath?: string;
					servletNames?: Record<string, SapConcurJsonValue>;
					effectiveMajorVersion?: number;
					effectiveMinorVersion?: number;
					servlets?: Record<string, SapConcurJsonValue>;
					servletRegistrations?: Record<
						string,
						{
							mappings?: Array<string>;
							runAsRole?: string;
							initParameters?: Record<string, string>;
							name?: string;
							className?: string;
						}
					>;
					filterRegistrations?: Record<
						string,
						{
							servletNameMappings?: Array<string>;
							urlPatternMappings?: Array<string>;
							initParameters?: Record<string, string>;
							name?: string;
							className?: string;
						}
					>;
					sessionCookieConfig?: {
						domain?: string;
						secure?: boolean;
						comment?: string;
						path?: string;
						maxAge?: number;
						httpOnly?: boolean;
						name?: string;
					};
					sessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
					defaultSessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
					effectiveSessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
					jspConfigDescriptor?: {
						taglibs?: Array<{
							taglibURI?: string;
							taglibLocation?: string;
						}>;
						jspPropertyGroups?: Array<{
							elIgnored?: string;
							scriptingInvalid?: string;
							pageEncoding?: string;
							isXml?: string;
							includePreludes?: Array<string>;
							includeCodas?: Array<string>;
							deferredSyntaxAllowedAsLiteral?: string;
							trimDirectiveWhitespaces?: string;
							errorOnUndeclaredNamespace?: string;
							buffer?: string;
							defaultContentType?: string;
							urlPatterns?: Array<string>;
						}>;
					};
					virtualServerName?: string;
					requestCharacterEncoding?: string;
					responseCharacterEncoding?: string;
					classLoader?: {
						parent?: {
							name?: string;
							unnamedModule?: {
								layer?: Record<string, SapConcurJsonValue>;
								name?: string;
								descriptor?: {
									open?: boolean;
									automatic?: boolean;
								};
								named?: boolean;
								annotations?: Array<Record<string, SapConcurJsonValue>>;
								declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
								packages?: Array<string>;
							};
							defaultAssertionStatus?: boolean;
							registeredAsParallelCapable?: boolean;
							definedPackages?: Array<{
								name?: string;
								specificationTitle?: string;
								specificationVersion?: string;
								specificationVendor?: string;
								implementationTitle?: string;
								implementationVersion?: string;
								implementationVendor?: string;
								annotations?: Array<Record<string, SapConcurJsonValue>>;
								declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
								sealed?: boolean;
							}>;
						};
						name?: string;
						unnamedModule?: {
							layer?: Record<string, SapConcurJsonValue>;
							name?: string;
							descriptor?: {
								open?: boolean;
								automatic?: boolean;
							};
							named?: boolean;
							annotations?: Array<Record<string, SapConcurJsonValue>>;
							declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
							packages?: Array<string>;
						};
						defaultAssertionStatus?: boolean;
						registeredAsParallelCapable?: boolean;
						definedPackages?: Array<{
							name?: string;
							specificationTitle?: string;
							specificationVersion?: string;
							specificationVendor?: string;
							implementationTitle?: string;
							implementationVersion?: string;
							implementationVendor?: string;
							annotations?: Array<Record<string, SapConcurJsonValue>>;
							declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
							sealed?: boolean;
						}>;
					};
				};
				sessionContext?: {
					ids?: Record<string, SapConcurJsonValue>;
				};
				lastAccessedTime?: number;
				maxInactiveInterval?: number;
				valueNames?: Array<string>;
				new?: boolean;
				id?: string;
			};
			queryString?: string;
			remoteUser?: string;
			requestURI?: string;
			userPrincipal?: {
				name?: string;
			};
			contextPath?: string;
			requestURL?: {
				length?: number;
			};
			headerNames?: Record<string, SapConcurJsonValue>;
			parts?: Array<{
				contentType?: string;
				headerNames?: Array<string>;
				submittedFileName?: string;
				name?: string;
				size?: number;
				inputStream?: Record<string, SapConcurJsonValue>;
			}>;
			servletPath?: string;
			pathInfo?: string;
			httpServletMapping?: {
				pattern?: string;
				servletName?: string;
				matchValue?: string;
				mappingMatch?:
					| 'CONTEXT_ROOT'
					| 'DEFAULT'
					| 'EXACT'
					| 'EXTENSION'
					| 'PATH';
			};
			trailerFieldsReady?: boolean;
			authType?: string;
			pathTranslated?: string;
			requestedSessionId?: string;
			requestedSessionIdValid?: boolean;
			requestedSessionIdFromCookie?: boolean;
			requestedSessionIdFromURL?: boolean;
			requestedSessionIdFromUrl?: boolean;
			trailerFields?: Record<string, string>;
			method?: string;
			contentLengthLong?: number;
			contentType?: string;
			localPort?: number;
			localName?: string;
			locale?: {
				script?: string;
				country?: string;
				variant?: string;
				extensionKeys?: Array<string>;
				unicodeLocaleAttributes?: Array<string>;
				unicodeLocaleKeys?: Array<string>;
				iso3Language?: string;
				iso3Country?: string;
				displayLanguage?: string;
				displayScript?: string;
				displayCountry?: string;
				displayVariant?: string;
				displayName?: string;
				language?: string;
			};
			contentLength?: number;
			reader?: Record<string, SapConcurJsonValue>;
			parameterNames?: Record<string, SapConcurJsonValue>;
			serverName?: string;
			attributeNames?: Record<string, SapConcurJsonValue>;
			serverPort?: number;
			parameterMap?: Record<string, Array<string>>;
			asyncSupported?: boolean;
			dispatcherType?: 'FORWARD' | 'INCLUDE' | 'REQUEST' | 'ASYNC' | 'ERROR';
			remotePort?: number;
			secure?: boolean;
			servletContext?: {
				majorVersion?: number;
				minorVersion?: number;
				sessionTimeout?: number;
				attributeNames?: Record<string, SapConcurJsonValue>;
				serverInfo?: string;
				initParameterNames?: Record<string, SapConcurJsonValue>;
				servletContextName?: string;
				contextPath?: string;
				servletNames?: Record<string, SapConcurJsonValue>;
				effectiveMajorVersion?: number;
				effectiveMinorVersion?: number;
				servlets?: Record<string, SapConcurJsonValue>;
				servletRegistrations?: Record<
					string,
					{
						mappings?: Array<string>;
						runAsRole?: string;
						initParameters?: Record<string, string>;
						name?: string;
						className?: string;
					}
				>;
				filterRegistrations?: Record<
					string,
					{
						servletNameMappings?: Array<string>;
						urlPatternMappings?: Array<string>;
						initParameters?: Record<string, string>;
						name?: string;
						className?: string;
					}
				>;
				sessionCookieConfig?: {
					domain?: string;
					secure?: boolean;
					comment?: string;
					path?: string;
					maxAge?: number;
					httpOnly?: boolean;
					name?: string;
				};
				sessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
				defaultSessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
				effectiveSessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
				jspConfigDescriptor?: {
					taglibs?: Array<{
						taglibURI?: string;
						taglibLocation?: string;
					}>;
					jspPropertyGroups?: Array<{
						elIgnored?: string;
						scriptingInvalid?: string;
						pageEncoding?: string;
						isXml?: string;
						includePreludes?: Array<string>;
						includeCodas?: Array<string>;
						deferredSyntaxAllowedAsLiteral?: string;
						trimDirectiveWhitespaces?: string;
						errorOnUndeclaredNamespace?: string;
						buffer?: string;
						defaultContentType?: string;
						urlPatterns?: Array<string>;
					}>;
				};
				virtualServerName?: string;
				requestCharacterEncoding?: string;
				responseCharacterEncoding?: string;
				classLoader?: {
					parent?: {
						name?: string;
						unnamedModule?: {
							layer?: Record<string, SapConcurJsonValue>;
							name?: string;
							descriptor?: {
								open?: boolean;
								automatic?: boolean;
							};
							named?: boolean;
							annotations?: Array<Record<string, SapConcurJsonValue>>;
							declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
							packages?: Array<string>;
						};
						defaultAssertionStatus?: boolean;
						registeredAsParallelCapable?: boolean;
						definedPackages?: Array<{
							name?: string;
							specificationTitle?: string;
							specificationVersion?: string;
							specificationVendor?: string;
							implementationTitle?: string;
							implementationVersion?: string;
							implementationVendor?: string;
							annotations?: Array<Record<string, SapConcurJsonValue>>;
							declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
							sealed?: boolean;
						}>;
					};
					name?: string;
					unnamedModule?: {
						layer?: Record<string, SapConcurJsonValue>;
						name?: string;
						descriptor?: {
							open?: boolean;
							automatic?: boolean;
						};
						named?: boolean;
						annotations?: Array<Record<string, SapConcurJsonValue>>;
						declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
						packages?: Array<string>;
					};
					defaultAssertionStatus?: boolean;
					registeredAsParallelCapable?: boolean;
					definedPackages?: Array<{
						name?: string;
						specificationTitle?: string;
						specificationVersion?: string;
						specificationVendor?: string;
						implementationTitle?: string;
						implementationVersion?: string;
						implementationVendor?: string;
						annotations?: Array<Record<string, SapConcurJsonValue>>;
						declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
						sealed?: boolean;
					}>;
				};
			};
			characterEncoding?: string;
			remoteAddr?: string;
			remoteHost?: string;
			locales?: Record<string, SapConcurJsonValue>;
			localAddr?: string;
			asyncStarted?: boolean;
			asyncContext?: {
				timeout?: number;
				request?: {
					contentLengthLong?: number;
					contentType?: string;
					localPort?: number;
					localName?: string;
					locale?: {
						script?: string;
						country?: string;
						variant?: string;
						extensionKeys?: Array<string>;
						unicodeLocaleAttributes?: Array<string>;
						unicodeLocaleKeys?: Array<string>;
						iso3Language?: string;
						iso3Country?: string;
						displayLanguage?: string;
						displayScript?: string;
						displayCountry?: string;
						displayVariant?: string;
						displayName?: string;
						language?: string;
					};
					contentLength?: number;
					reader?: Record<string, SapConcurJsonValue>;
					parameterNames?: Record<string, SapConcurJsonValue>;
					serverName?: string;
					attributeNames?: Record<string, SapConcurJsonValue>;
					serverPort?: number;
					parameterMap?: Record<string, Array<string>>;
					asyncSupported?: boolean;
					dispatcherType?:
						| 'FORWARD'
						| 'INCLUDE'
						| 'REQUEST'
						| 'ASYNC'
						| 'ERROR';
					remotePort?: number;
					secure?: boolean;
					servletContext?: {
						majorVersion?: number;
						minorVersion?: number;
						sessionTimeout?: number;
						attributeNames?: Record<string, SapConcurJsonValue>;
						serverInfo?: string;
						initParameterNames?: Record<string, SapConcurJsonValue>;
						servletContextName?: string;
						contextPath?: string;
						servletNames?: Record<string, SapConcurJsonValue>;
						effectiveMajorVersion?: number;
						effectiveMinorVersion?: number;
						servlets?: Record<string, SapConcurJsonValue>;
						servletRegistrations?: Record<
							string,
							{
								mappings?: Array<string>;
								runAsRole?: string;
								initParameters?: Record<string, string>;
								name?: string;
								className?: string;
							}
						>;
						filterRegistrations?: Record<
							string,
							{
								servletNameMappings?: Array<string>;
								urlPatternMappings?: Array<string>;
								initParameters?: Record<string, string>;
								name?: string;
								className?: string;
							}
						>;
						sessionCookieConfig?: {
							domain?: string;
							secure?: boolean;
							comment?: string;
							path?: string;
							maxAge?: number;
							httpOnly?: boolean;
							name?: string;
						};
						sessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
						defaultSessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
						effectiveSessionTrackingModes?: Array<'COOKIE' | 'URL' | 'SSL'>;
						jspConfigDescriptor?: {
							taglibs?: Array<{
								taglibURI?: string;
								taglibLocation?: string;
							}>;
							jspPropertyGroups?: Array<{
								elIgnored?: string;
								scriptingInvalid?: string;
								pageEncoding?: string;
								isXml?: string;
								includePreludes?: Array<string>;
								includeCodas?: Array<string>;
								deferredSyntaxAllowedAsLiteral?: string;
								trimDirectiveWhitespaces?: string;
								errorOnUndeclaredNamespace?: string;
								buffer?: string;
								defaultContentType?: string;
								urlPatterns?: Array<string>;
							}>;
						};
						virtualServerName?: string;
						requestCharacterEncoding?: string;
						responseCharacterEncoding?: string;
						classLoader?: {
							parent?: {
								name?: string;
								unnamedModule?: {
									layer?: Record<string, SapConcurJsonValue>;
									name?: string;
									descriptor?: {
										open?: boolean;
										automatic?: boolean;
									};
									named?: boolean;
									annotations?: Array<Record<string, SapConcurJsonValue>>;
									declaredAnnotations?: Array<
										Record<string, SapConcurJsonValue>
									>;
									packages?: Array<string>;
								};
								defaultAssertionStatus?: boolean;
								registeredAsParallelCapable?: boolean;
								definedPackages?: Array<{
									name?: string;
									specificationTitle?: string;
									specificationVersion?: string;
									specificationVendor?: string;
									implementationTitle?: string;
									implementationVersion?: string;
									implementationVendor?: string;
									annotations?: Array<Record<string, SapConcurJsonValue>>;
									declaredAnnotations?: Array<
										Record<string, SapConcurJsonValue>
									>;
									sealed?: boolean;
								}>;
							};
							name?: string;
							unnamedModule?: {
								layer?: Record<string, SapConcurJsonValue>;
								name?: string;
								descriptor?: {
									open?: boolean;
									automatic?: boolean;
								};
								named?: boolean;
								annotations?: Array<Record<string, SapConcurJsonValue>>;
								declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
								packages?: Array<string>;
							};
							defaultAssertionStatus?: boolean;
							registeredAsParallelCapable?: boolean;
							definedPackages?: Array<{
								name?: string;
								specificationTitle?: string;
								specificationVersion?: string;
								specificationVendor?: string;
								implementationTitle?: string;
								implementationVersion?: string;
								implementationVendor?: string;
								annotations?: Array<Record<string, SapConcurJsonValue>>;
								declaredAnnotations?: Array<Record<string, SapConcurJsonValue>>;
								sealed?: boolean;
							}>;
						};
					};
					characterEncoding?: string;
					remoteAddr?: string;
					remoteHost?: string;
					locales?: Record<string, SapConcurJsonValue>;
					localAddr?: string;
					asyncStarted?: boolean;
					scheme?: string;
					protocol?: string;
					inputStream?: {
						ready?: boolean;
						finished?: boolean;
						readListener?: Record<string, SapConcurJsonValue>;
					};
				};
				response?: {
					locale?: {
						script?: string;
						country?: string;
						variant?: string;
						extensionKeys?: Array<string>;
						unicodeLocaleAttributes?: Array<string>;
						unicodeLocaleKeys?: Array<string>;
						iso3Language?: string;
						iso3Country?: string;
						displayLanguage?: string;
						displayScript?: string;
						displayCountry?: string;
						displayVariant?: string;
						displayName?: string;
						language?: string;
					};
					contentType?: string;
					outputStream?: {
						ready?: boolean;
						writeListener?: Record<string, SapConcurJsonValue>;
					};
					contentLength?: number;
					bufferSize?: number;
					writer?: Record<string, SapConcurJsonValue>;
					contentLengthLong?: number;
					committed?: boolean;
					characterEncoding?: string;
				};
			};
			scheme?: string;
			protocol?: string;
			inputStream?: {
				ready?: boolean;
				finished?: boolean;
				readListener?: Record<string, SapConcurJsonValue>;
			};
		};
	};
	'invoicePayments.getExtractedInvoiceList': {
		/** page */
		page?: number;
		/** limit */
		limit?: number;
		/** payStatusFromDate */
		payStatusFromDate?: string;
		/** payStatusToDate */
		payStatusToDate?: string;
		/** invoiceFromDate */
		invoiceFromDate?: string;
		/** invoiceToDate */
		invoiceToDate?: string;
		/** vendorName */
		vendorName?: string;
		/** vendorCode */
		vendorCode?: string;
		/** addressCode */
		addressCode?: string;
		/** invoiceNumber */
		invoiceNumber?: string;
	};
	'invoicePayments.getPaidInvoiceList': {
		/** page */
		page?: number;
		/** limit */
		limit?: number;
	};
	'invoicePayments.listProviderPayments': {
		/** invoiceId */
		invoiceId?: string;
		/** invoiceDate */
		invoiceDate?: string;
		/** createDate */
		createDate?: string;
		/** vendorName */
		vendorName?: string;
		/** vendorCode */
		vendorCode?: string;
		/** vendorAddrCode */
		vendorAddrCode?: string;
		/** paymentGroup */
		paymentGroup?: string;
		/** paymentStatus */
		paymentStatus?: string;
		/** invoiceNumber */
		invoiceNumber?: string;
		/** paymentId */
		paymentId?: string;
	};
	'invoicePayments.updateBulkPayments': {
		/** Payments */
		data: Array<SapConcurInvoicePayUpdatePaymentDTOInput>;
	};
	'invoicePayments.updatePayment': {
		paymentId: string;
		providerReference?: string;
		status?:
			| 'PAID'
			| 'CANCELED'
			| 'CARD_AUTHORIZED'
			| 'CARD_EMAIL_SENT'
			| 'CARD_SETTLED'
			| 'CHECK_MAILED'
			| 'CHECK_PRINTED'
			| 'CHECK_PROCESSED'
			| 'CHECK_VOIDED'
			| 'PENDING_RETRIEVAL'
			| 'PROCESSING'
			| 'REJECTED'
			| 'RETRIEVED'
			| 'RETURNED';
		statusMessage?: string;
		statusDate?: string;
		paymentSettlementDate?: string;
		thirdPartyPaymentIdentifier?: string;
		paymentMethod?: 'ACH' | 'CHECK' | 'WIRE' | 'CARD' | 'OTHER';
		paidAmount?: SapConcurInvoicePayAmountDTOInput;
		paymentInitiationDate?: string;
		paymentAdjustmentNotes?: string;
		fundingSourceRef?: string;
		cashAccountCode?: string;
		liabilityAccountCode?: string;
		fundingRequestRef?: string;
		checkNumber?: string;
		fundingCurrency?: string;
		paymentCurrency?: string;
		fundingSettlementDate?: string;
		foreignExchangeRate?: string;
		createdDate?: string;
		modifiedDate?: string;
		errorMessage?: string;
	};
	'invoicePayments.updatePaymentMetadata': {
		invoiceId: string;
		erpDocumentNumber?: string;
	};
	'invoicePayments.updatePayments': {
		/** Payments */
		data: Array<SapConcurInvoicePayUpdatePaymentConfirmationDTOInput>;
	};
	'purchaseRequests.create': {
		/** Concur specific custom header used for technical support in the form of a RFC 4122 A Universally Unique IDentifier (UUID) URN Namespace. */
		concurCorrelationid?: string;
		/** A description of the purchase request. */
		description?: string;
		/** The employee that is requesting the items. This is the UUID of the employee. Either UserId or UserEmail or UserLoginId is required to identify the employee. */
		userId: string;
		/** The employee that is requesting the items. This is the employee’s email. Either UserId or UserEmail or UserLoginId is required to identify the employee. */
		userEmail: string;
		/** The employee that is requesting the items. This is the employee’s Login Id. Either UserId or UserEmail or UserLoginId is required to identify the employee. */
		userLoginId: string;
		/** The external identifier of the policy that should be associated with the purchase request. If not supplied, the API will use the default policy set up for the user group assigned to the requesting employee. This is the External Id from the Invoice Policy configuration. Clients will need to get… */
		policyExternalId?: string;
		/** The 3-letter ISO 4217 currency code of the currency that is associated with the purchase request. This code will be used for all items on this request. Example: USD. */
		currencyCode: string;
		/** Notes to print on the transmitted purchase order PDF sent to the supplier. */
		notesToSupplier?: string;
		/** Internal comments related to this record. */
		comments?: string;
		/** A value that can be applied to a custom field 1 that is part of the purchase request header form. */
		custom1?: string;
		/** A value that can be applied to a custom field 2 that is part of the purchase request header form. */
		custom2?: string;
		/** A value that can be applied to a custom field 3 that is part of the purchase request header form. */
		custom3?: string;
		/** A value that can be applied to a custom field 4 that is part of the purchase request header form. */
		custom4?: string;
		/** A value that can be applied to a custom field 5 that is part of the purchase request header form. */
		custom5?: string;
		/** A value that can be applied to a custom field 6 that is part of the purchase request header form. */
		custom6?: string;
		/** A value that can be applied to a custom field 7 that is part of the purchase request header form. */
		custom7?: string;
		/** A value that can be applied to a custom field 8 that is part of the purchase request header form. */
		custom8?: string;
		/** A value that can be applied to a custom field 9 that is part of the purchase request header form. */
		custom9?: string;
		/** A value that can be applied to a custom field 10 that is part of the purchase request header form. */
		custom10?: string;
		/** A value that can be applied to a custom field 11 that is part of the purchase request header form. */
		custom11?: string;
		/** A value that can be applied to a custom field 12 that is part of the purchase request header form. */
		custom12?: string;
		/** A value that can be applied to a custom field 13 that is part of the purchase request header form. */
		custom13?: string;
		/** A value that can be applied to a custom field 14 that is part of the purchase request header form. */
		custom14?: string;
		/** A value that can be applied to a custom field 15 that is part of the purchase request header form. */
		custom15?: string;
		/** A value that can be applied to a custom field 16 that is part of the purchase request header form. */
		custom16?: string;
		/** A value that can be applied to a custom field 17 that is part of the purchase request header form. */
		custom17?: string;
		/** A value that can be applied to a custom field 18 that is part of the purchase request header form. */
		custom18?: string;
		/** A value that can be applied to a custom field 19 that is part of the purchase request header form. */
		custom19?: string;
		/** A value that can be applied to a custom field 20 that is part of the purchase request header form. */
		custom20?: string;
		/** A value that can be applied to a custom field 21 that is part of the purchase request header form. */
		custom21?: string;
		/** A value that can be applied to a custom field 22 that is part of the purchase request header form. */
		custom22?: string;
		/** A value that can be applied to a custom field 23 that is part of the purchase request header form. */
		custom23?: string;
		/** A value that can be applied to a custom field 24 that is part of the purchase request header form. */
		custom24?: string;
		/** The shipping address of the Purchase Request. The accepted value is the address code from ShipTo record. If not supplied, the API will use the requesting user’s default shipping address. */
		shipToAddressCode?: string;
		/** The billing address of the Purchase Request to be used for invoicing. The accepted value is the address code from the BillTo record. If not supplied the API will use the policy’s default BillTo address. */
		billToAddressCode?: string;
		/** Requested items or services related to this Purchase Request. */
		lineItems: SapConcurPurchaseRequestlineItemInput;
	};
	'purchaseRequests.get': {
		/** Concur specific custom header used for technical support in the form of a RFC 4122 A Universally Unique IDentifier (UUID) URN Namespace. */
		concurCorrelationid?: string;
		/** The identifier for the purchase request. */
		id: string;
		/** Specifies mode for Get Purchase Request Details. Supported value: COMPACT. */
		mode: string;
	};
	'quickExpenses.create': {
		/** A SAP Concur specific custom header used for technical support. */
		concurCorrelationid?: string;
		/** The unique identifier of the user's locale that indicates the language in which the API response should be formulated. */
		acceptLanguage?: string;
		/** The unique identifier of the SAP Concur user. */
		userId: string;
		/** The access level of the SAP Concur user, which determines the form fields they can view/modify. Supported value: TRAVELER. */
		contextType: 'TRAVELER';
		/** This is a comment attached to the quick expense. */
		comment?: string;
		/** The quick expense entry details. */
		entryDetails?: string;
		/** This is the expense type id of the quick expense. */
		expenseTypeId?: string;
		/** The location where the quick expense occurred. */
		location: SapConcurQuickExpensesLocationInput;
		/** This is the payment type id of the quick expense. */
		paymentTypeId?: 'CASHX' | 'CPAID' | 'PENDC';
		/** The amount of the quick expense. */
		transactionAmount: SapConcurQuickExpensesAmountInput;
		/** This is the transaction date of the quick expense. Format: YYYY-MM-DD */
		transactionDate: string;
		/** The name of the vendor. */
		vendor?: string;
	};
	'quickExpenses.createWithImage': {
		/** A SAP Concur specific custom header used for technical support. */
		concurCorrelationid?: string;
		/** The unique identifier of the user's locale that indicates the language in which the API response should be formulated. */
		acceptLanguage?: string;
		/** The unique identifier of the SAP Concur user. */
		userId: string;
		/** The access level of the SAP Concur user, which determines the form fields they can view/modify. Supported value: TRAVELER. */
		contextType: 'TRAVELER';
		quickExpenseRequest?: SapConcurQuickExpensesQuickExpenseRequestInput;
		/** Image file. <br>Supported image file type ['PNG','GIF','PDF','TIFF','JPEG']. Max image size supported - 5MB */
		fileContent: FileInput;
	};
	'reportWorkflows.approve': {
		reportId: string;
		/** Approver comments. */
		comment?: string | null;
		/** This comment identifies why some of the expense is rejected on this report. if the report has rejected expense(s). */
		expenseRejectedComment?: string | null;
		/** If expectedStepCode is provided the report must be in an external validation step with same value as the passed step code. */
		expectedStepCode?: string | null;
		/** If expectedStepSequence is provided the report must be on the step as expectedStepSequence. */
		expectedStepSequence?: string | null;
		/** Status that will be assigned to the report by this workflow transition. Default value: A_APPR */
		statusId?: string | null;
	};
	'reportWorkflows.approveAsUser': {
		userID: string;
		contextType: 'MANAGER' | 'PROCESSOR' | 'PROXY';
		reportId: string;
		/** Approver comments. */
		comment?: string | null;
		/** This comment identifies why some of the expense is rejected on this report. if the report has rejected expense(s). */
		expenseRejectedComment?: string | null;
		/** If expectedStepCode is provided the report must be in an external validation step with same value as the passed step code. */
		expectedStepCode?: string | null;
		/** If expectedStepSequence is provided the report must be on the step as expectedStepSequence. */
		expectedStepSequence?: string | null;
		/** Status that will be assigned to the report by this workflow transition. Default value: A_APPR */
		statusId?: string | null;
	};
	'reportWorkflows.recall': {
		userID: string;
		contextType: 'TRAVELER' | 'PROXY';
		reportId: string;
	};
	'reportWorkflows.sendBack': {
		reportId: string;
		/** Comments for sending back the report. */
		comment: string | null;
		/** If expectedStepCode is provided the report must be in an external validation step with same value as the passed step code. */
		expectedStepCode?: string | null;
		/** If expectedStepSequence is provided the report must be on the step as expectedStepSequence. */
		expectedStepSequence?: string | null;
	};
	'reportWorkflows.sendBackAsUser': {
		userID: string;
		contextType: 'MANAGER' | 'PROCESSOR' | 'PROXY';
		reportId: string;
		/** Comments for sending back the report. */
		comment: string | null;
		/** If expectedStepCode is provided the report must be in an external validation step with same value as the passed step code. */
		expectedStepCode?: string | null;
		/** If expectedStepSequence is provided the report must be on the step as expectedStepSequence. */
		expectedStepSequence?: string | null;
	};
	'reportWorkflows.submit': {
		userId: string;
		reportId: string;
	};
	'reports.create': {
		userID: string;
		contextType: 'TRAVELER' | 'PROXY';
		/** The text input for the business purpose by the user. */
		businessPurpose?: string;
		/** The expense report comment added by the user. */
		comment?: string;
		/** The location country ISO 3166-1 code. */
		countryCode?: string;
		/** The location country sub division ISO 3166-2 code. */
		countrySubDivisionCode?: string;
		/** The details from the customData fields. These fields may not have data, depending on the configuration. */
		customData?: Array<{
			id?: string;
			value?: string;
			code?: string;
			listItemId?: string;
		}>;
		/** The end date of the report as used for trip-based reporting. */
		endDate?: string;
		/** The expense report name input by the user. */
		name?: string;
		/** The unique identifier of the policy that applies to this report. */
		policyId?: string;
		/** The date assigned to the report by the user. */
		reportDate?: string;
		/** The start date of the report as used for trip-based reporting. */
		startDate?: string;
	};
	'reports.delete': {
		reportId: string;
	};
	'reports.get': {
		userID: string;
		contextType: 'TRAVELER' | 'MANAGER' | 'PROCESSOR' | 'PROXY';
		reportId: string;
		acceptLanguage?: string;
	};
	'reports.getFormFields': {
		reportId: string;
		policyId?: string;
		acceptLanguage?: string;
	};
	'reports.update': {
		userID: string;
		contextType: 'TRAVELER' | 'PROXY';
		reportId: string;
		/** The text input for the business purpose by the user. */
		businessPurpose?: string | null;
		/** The expense report comment added by the user. */
		comment?: string | null;
		/** The country name associated with the report (localized as per accept-language header). */
		country?: string | null;
		/** The location country ISO 3166-1 code. */
		countryCode?: string | null;
		/** The location country sub division ISO 3166-2 code. */
		countrySubDivisionCode?: string | null;
		/** The details from the customData fields. These fields may not have data, depending on the configuration. */
		customData?: Array<{
			id?: string;
			value?: string;
			code?: string;
			listItemId?: string;
		}> | null;
		/** The end date of the report as used for trip-based reporting. */
		endDate?: string | null;
		/** If true, any change in the report header fields will be copied down to expenses, itemizations and allocations, as per the configuration. Usage of this flag should be deliberate as data corruption could result. */
		isCopyDownInherited?: boolean | null;
		/** Whether paper receipts have been received for the report. */
		isPaperReceiptsReceived?: boolean | null;
		/** The expense report name input by the user. */
		name?: string | null;
		/** The policy name to which the report adheres to. */
		policy?: string | null;
		/** The unique identifier of the policy that applies to this report. */
		policyId?: string | null;
		/** Funds redirected to IBCP card. */
		redirectFund?: SapConcurJsonValue;
		/** The date assigned to the report by the user. */
		reportDate?: string | null;
		/** The source of the report. Supported values: EA - Expense Assistant, MOB - Mobile, OTHER - Unknown, SE - Smart Expense, TR - Travel Request, UI - Web UI */
		reportSource: string | null;
		/** The start date of the report as used for trip-based reporting. */
		startDate?: string | null;
	};
	'reports.updateSubmitted': {
		reportId: string;
		/** The text input for the business purpose by the user. Maximum length: 64 characters. */
		businessPurpose?: string | null;
		/** The expense report comment added by the user. */
		comment?: string | null;
		/** The details from the customData fields. These fields may not have data, depending on the configuration. */
		customData?: Array<{
			id?: string;
			value?: string;
			code?: string;
			listItemId?: string;
		}> | null;
		/** The expense report name input by the user. */
		name?: string | null;
		/** Whether paper receipts have been received for the report. */
		isPaperReceiptsReceived?: boolean | null;
		/** The unique identifier of the custom field. Examples: custom1, orgUnit1 */
		id: string | null;
		/** Whether the value returned is valid or not. This value is returned for custom fields of all data types and is specifically evaluated for list items to represent the current status. Default: true */
		isValid?: boolean | null;
		/** The value of the custom field. This field can have values for all the supported data types such as text, integer, boolean and listItemId. Maximum length: 48 characters */
		value?: string | null;
	};
	'travelRequests.create': {
		/** The unique identifier of the Request owner for whom the Request will be created */
		userId?: string;
		/** The date by which the Request must be approved. This element appears only when integrated with Concur Travel */
		approvalLimitDate?: string;
		/** The approval status of the Request */
		approvalStatus?: SapConcurConcurRequestApprovalStatusInput;
		/** Indicates whether this Request is approved */
		approved?: boolean;
		/** The approver of this Request. Null when Request is in an approval status different from SUBMITTED */
		approver?: SapConcurConcurRequestEmployeeInput;
		/** For an approved Request, the date the approval process was completed */
		authorizedDate?: string;
		/** The business purpose of the Request */
		businessPurpose?: string;
		/** Indicates whether this Request was canceled post approval */
		canceledPostApproval?: boolean;
		/** Indicates whether the Request is closed */
		closed?: boolean;
		/** The last comment attached to this Request */
		comment?: string;
		/** Comment history of this Request */
		comments?: SapConcurConcurRequestResourceLinkInput;
		/** The date when the Request was created (in the format yyyy-MM-dd'T'HH:mm:ss.SSS'Z') */
		creationDate?: string;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom1?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom10?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom11?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom12?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom13?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom14?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom15?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom16?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom17?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom18?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom19?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom2?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom20?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom3?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom4?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom5?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom6?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom7?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom8?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom9?: SapConcurConcurRequestCustomFieldInput;
		/** The end date of the Request (in the format YYYY-MM-DD) */
		endDate?: string;
		/** The end time of the Request (in the format HH:MM) */
		endTime?: string;
		/** The parent Event Request to which this child Request is related. */
		eventRequest?: SapConcurConcurRequestResourceLinkInput;
		/** Indicates whether the Request has ever been sent back to the employee */
		everSentBack?: boolean;
		/** Expected expenses attached to this Request */
		expenses?: Array<SapConcurConcurRequestResourceLinkInput>;
		/** The Request that this Request is an extension of, or addendum to */
		extensionOf?: SapConcurConcurRequestExtensionOfInput;
		/** The highest level of exception contained in this Request. One of { NONE, WARNING, ERROR } */
		highestExceptionLevel?: 'NONE' | 'WARNING' | 'ERROR';
		/** Hyperlink to the resource for this Request */
		href?: string;
		/** The unique identifier of the Request */
		id?: string;
		/** The date when the Request was last modified */
		lastModified?: string;
		/** The main destination of the Request */
		mainDestination?: SapConcurConcurRequestLocationInput;
		/** The name of the Request */
		name?: string;
		operations?: Array<SapConcurConcurRequestLinkInput>;
		/** The employee who owns the Request */
		owner?: SapConcurConcurRequestEmployeeInput;
		/** Indicates whether this Request is pending approval */
		pendingApproval?: boolean;
		/** The value of the pnr provided within the agency proposals by the travel agency */
		pnr?: string;
		/** The policy that applies to the Request */
		policy?: SapConcurConcurRequestResourceLinkInput;
		/** The public key of the Request (unique per customer) */
		requestId?: string;
		/** The start date of the Request (in the format YYYY-MM-DD) */
		startDate?: string;
		/** The start time of the Request (in the format HH:MM) */
		startTime?: string;
		/** The date when the Request was submitted (last submit date in case of recall) */
		submitDate?: string;
		/** The total amount of approved expenses in the Request, expressed in the reimbursement currency of the employee at the time they created the Request */
		totalApprovedAmount?: SapConcurConcurRequestAmountInput;
		/** The total amount of the Request, expressed in the reimbursement currency of the employee at the time he created the Request */
		totalPostedAmount?: SapConcurConcurRequestAmountInput;
		/** The total amount not included in an Expense report, expressed in the reimbursement currency of the employee at the time he created the Request */
		totalRemainingAmount?: SapConcurConcurRequestAmountInput;
		/** The travel agency office that is managing the trip associated to this Request */
		travelAgency?: SapConcurConcurRequestResourceLinkInput;
		/** The type of the Request, inherited from the Request policy type */
		type?: SapConcurConcurRequestRequestTypeInput;
		/** Indicates whether this Request is a Budget Request */
		isParentRequest?: boolean;
		parentRequest?: SapConcurConcurRequestResourceLinkInput;
		/** Required if a Child Request is created, corresponds to the unique identifier of the Budget Request the Child Request will be linked to */
		parentRequestId?: string;
	};
	'travelRequests.createAgencyProposal': {
		/** Enable test request partition */
		test?: boolean;
		/** Client generated request identifier passed through all requests */
		concurCorrelationid?: string;
		/** requestUuid */
		requestUuid: string;
		/** List of the proposal entries */
		agencyProposalEntries: Array<SapConcurConcurRequestAgencyProposalEntryInput>;
		/** The agency proposal type - equal [API] for generic proposal */
		agencyProposalType?: 'API';
		/** The date by which the Request must be approved. This element appears only when integrated with Concur Travel */
		approvalLimitDate?: string;
		/** [true] if this trip is pre-booked by a travel agency. It will pre-select this proposal within the agency proposal comparison screen */
		booked: boolean;
		/** Comment */
		comments?: string;
		/** The date of the import */
		importDate: string;
		/** Itinerary Locator */
		itineraryLocator?: string;
		/** Whether the Agency Proposal is policy compliant or not. [true] if proposal is in policy; [false] if proposal is out of policy */
		policyCompliant?: boolean;
		/** [true] by default corresponding to the [PROPOSAL] status. */
		proposal?: boolean;
		/** The size of the batch of Proposals imported. If this value is greater than 1, the Request will not be sent back to the traveler as long as the expected number of proposals (respective proposalOrder) are not integrated into the Request */
		proposalBatchSize?: number;
		/** The position of the Proposal. Up to 3 proposals can be submitted with values [1], [2], [3] */
		proposalOrder?: number;
		/** Unique identifier of Agency Proposal */
		proposalUuid?: string;
		/** The provider Message Id */
		providerMessageId?: string;
		/** [true] if the Traveler has selected the current Proposal */
		selected?: boolean;
		/** The agency proposal status value. Supported value: [PROPOSAL]. If not provided, will be set by default to [PROPOSAL]. */
		status?: 'PROPOSAL' | 'CONFIRMED' | 'TICKETISSUED';
		/** The total Amount of the proposal */
		totalPostedAmount?: SapConcurConcurRequestAmountInput;
	};
	'travelRequests.createExpectedExpense': {
		/** The unique identifier of the Request to which the expected expense is attached */
		requestUuid: string;
		/** The unique identifier of the user performing the expected expense creation */
		userId?: string;
		/** List of the allocations composing this segment */
		allocations?: Array<SapConcurConcurRequestAllocationInput>;
		/** The approved amount of the expected expense */
		approvedAmount?: SapConcurConcurRequestAmountInput;
		/** The date to determine which budgets are affected (in the format yyyy-MM-dd’T’HH:mm:ss.SSS’Z’) */
		budgetAccrualDate?: string;
		/** The purpose of the expected expense */
		businessPurpose?: string;
		/** Comment history of the expected expense */
		comments?: SapConcurConcurRequestResourceLinkInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom1?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom10?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom11?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom12?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom13?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom14?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom15?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom16?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom17?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom18?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom19?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom2?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom20?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom21?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom22?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom23?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom24?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom25?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom26?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom27?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom28?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom29?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom3?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom30?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom31?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom32?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom33?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom34?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom35?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom36?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom37?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom38?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom39?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom4?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom40?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom5?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom6?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom7?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom8?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom9?: SapConcurConcurRequestCustomFieldInput;
		/** The exchange rate that applies to the expected expense */
		exchangeRate?: SapConcurConcurRequestExchangeRateInput;
		/** The expense type of the expected expense */
		expenseType?: SapConcurConcurRequestExpenseTypeInput;
		href?: string;
		/** The unique identifier of the expected expense */
		id?: string;
		/** Indicates if the expected expense entry has the ‘Is Payment Card Related’ field enabled */
		isPaymentCardRelated?: boolean;
		/** The last comment of the expected expense */
		lastComment?: string;
		/** The date when this expense was last modified */
		lastModifiedDate?: string;
		/** The location of the expected expense */
		location?: SapConcurConcurRequestLocationInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		orgUnit1?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		orgUnit2?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		orgUnit3?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		orgUnit4?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		orgUnit5?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		orgUnit6?: SapConcurConcurRequestCustomFieldInput;
		/** The parent Request of the expected expense */
		parentRequest?: SapConcurConcurRequestResourceLinkInput;
		/** The posted amount of the expected expense */
		postedAmount?: SapConcurConcurRequestAmountInput;
		/** The remaining amount of the expected expense */
		remainingAmount?: SapConcurConcurRequestAmountInput;
		/** The source that created the expected expense. It can be CASH_ADVANCE or TRAVEL_ALLOWANCE. This field will be empty in any other case. */
		source?: 'CASH_ADVANCE' | 'TRAVEL_ALLOWANCE' | 'AGENCY_FEE';
		/** The amount of the expected expense, in the transaction currency paid to the vendor */
		transactionAmount?: SapConcurConcurRequestAmountInput;
		/** The date of the transaction */
		transactionDate: string;
		/** The travel allowance */
		travelAllowance?: SapConcurConcurRequestTravelAllowanceInput;
		/** This property is non empty if this expected expense represents a travel Segment (AIR, CAR, HOTEL, ...) */
		tripData?: SapConcurConcurRequestTripDataInput;
		/** The vendor of the expected expense */
		vendor?: SapConcurConcurRequestVendorInput;
	};
	'travelRequests.delete': {
		/** The unique identifier of the Request */
		requestUuid: string;
		/** The unique identifier of the user */
		userId?: string;
	};
	'travelRequests.deleteExpectedExpense': {
		/** The unique identifier of the expected expense to delete */
		expenseUuid: string;
		/** The unique identifier of the user performing the deletion of the expected expense */
		userId?: string;
	};
	'travelRequests.get': {
		/** The unique identifier of the Request */
		requestUuid: string;
	};
	'travelRequests.getAgency': {
		/** The unique identifier of the Travel Agency */
		agencyUuid: string;
	};
	'travelRequests.getAllocation': {
		/** The unique identifier of the Request */
		requestUuid: string;
		/** The unique identifier of the allocation */
		allocationUuid: string;
		/** Client generated request identifier passed through all requests */
		concurCorrelationid?: string;
		/** The unique identifier of the user viewing the allocation of a Request */
		userId?: string;
	};
	'travelRequests.getCashAdvance': {
		/** The unique identifier of the cash advance */
		cashAdvanceUuid: string;
	};
	'travelRequests.getExpectedExpense': {
		/** The unique identifier of the expected expense */
		expenseUuid: string;
		/** The unique identifier of the user viewing the expected expense */
		userId?: string;
	};
	'travelRequests.getParticipants': {
		/** The unique identifier of the Request */
		requestUuid: string;
		/** The unique identifier of the user */
		userId?: string;
		/** Client generated request identifier passed through all requests */
		concurCorrelationid?: string;
	};
	'travelRequests.list': {
		/** Name of the perimeter defining the Requests to get */
		view?:
			| 'ALL'
			| 'ACTIVE'
			| 'ACTIVEAPPROVED'
			| 'UNSUBMITTED'
			| 'PENDING'
			| 'VALIDATED'
			| 'APPROVED'
			| 'CANCELED'
			| 'CLOSED'
			| 'SUBMITTED'
			| 'TOAPPROVE'
			| 'PENDINGPROPOSAL'
			| 'PROPOSALAPPROVED'
			| 'PROPOSALCANCELED'
			| 'PENDINGEBOOKING';
		/** The unique identifier of the Request owner to use when searching for Requests */
		userId?: string;
		/** Pagination : number of records to return per page - maximum limit is 100, if higher value or digit value is set, a 400 error code will be displayed */
		limit?: string;
		/** Pagination : index of the first record */
		start?: string;
		/** Lower bound of modification date. Format: yyyy-MM-ddTHH:mm:ss.SSSZ or yyyy-MM-dd */
		modifiedAfter?: string;
		/** Upper bound of modification date. Format: yyyy-MM-ddTHH:mm:ss.SSSZ or yyyy-MM-dd */
		modifiedBefore?: string;
		/** The name of the field on which to sort */
		sortField?: 'startDate' | 'approvalStatus' | 'requestId';
		/** Sort order (ASC or DESC) */
		sortOrder?: 'ASC' | 'DESC';
		/** Lower bound of approval date. Format: yyyy-MM-ddTHH:mm:ss */
		approvedAfter?: string;
		/** Upper bound of approval date. Format: yyyy-MM-ddTHH:mm:ss */
		approvedBefore?: string;
	};
	'travelRequests.listAgencyProposals': {
		/** The unique identifier of the Request to which the agency proposals are attached */
		requestUuid: string;
	};
	'travelRequests.listCashAdvances': {
		/** The unique identifier of the Request */
		requestUuid: string;
	};
	'travelRequests.listComments': {
		/** The unique identifier of the Request */
		requestUuid: string;
	};
	'travelRequests.listExceptions': {
		/** The unique identifier of the Request */
		requestUuid: string;
	};
	'travelRequests.listExpectedExpenseComments': {
		/** The unique identifier of the expected expense */
		expenseUuid: string;
		/** The unique identifier of the user getting the content of the comments */
		userId?: string;
	};
	'travelRequests.listExpectedExpenses': {
		/** The unique identifier of the Request */
		requestUuid: string;
		/** The unique identifier of the user viewing the expected expenses attached to a Request */
		userId?: string;
	};
	'travelRequests.listUserPolicies': {
		/** The unique identifier of the user for whom the list of Request policies will be retrieved */
		userId?: string;
	};
	'travelRequests.transition': {
		/** The unique identifier of the Request */
		requestUuid: string;
		/** The workflow state transition to be executed */
		action:
			| 'submit'
			| 'approve'
			| 'recall'
			| 'sendback'
			| 'cancel'
			| 'close'
			| 'reopen';
		/** The unique identifier of the company */
		companyId?: string;
		/** The unique identifier of the user performing the status transition */
		userId?: string;
		data: SapConcurConcurRequestWorkflowActionInput;
	};
	'travelRequests.update': {
		/** The unique identifier of the Request */
		requestUuid: string;
		/** The unique identifier of the user */
		userId?: string;
		/** The date by which the Request must be approved. This element appears only when integrated with Concur Travel */
		approvalLimitDate?: string;
		/** The approval status of the Request */
		approvalStatus?: SapConcurConcurRequestApprovalStatusInput;
		/** Indicates whether this Request is approved */
		approved?: boolean;
		/** The approver of this Request. Null when Request is in an approval status different from SUBMITTED */
		approver?: SapConcurConcurRequestEmployeeInput;
		/** For an approved Request, the date the approval process was completed */
		authorizedDate?: string;
		/** The business purpose of the Request */
		businessPurpose?: string;
		/** Indicates whether this Request was canceled post approval */
		canceledPostApproval?: boolean;
		/** Indicates whether the Request is closed */
		closed?: boolean;
		/** The last comment attached to this Request */
		comment?: string;
		/** Comment history of this Request */
		comments?: SapConcurConcurRequestResourceLinkInput;
		/** The date when the Request was created (in the format yyyy-MM-dd'T'HH:mm:ss.SSS'Z') */
		creationDate?: string;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom1?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom10?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom11?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom12?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom13?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom14?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom15?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom16?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom17?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom18?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom19?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom2?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom20?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom3?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom4?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom5?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom6?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom7?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom8?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom9?: SapConcurConcurRequestCustomFieldInput;
		/** The end date of the Request (in the format YYYY-MM-DD) */
		endDate?: string;
		/** The end time of the Request (in the format HH:MM) */
		endTime?: string;
		/** The parent Event Request to which this child Request is related. */
		eventRequest?: SapConcurConcurRequestResourceLinkInput;
		/** Indicates whether the Request has ever been sent back to the employee */
		everSentBack?: boolean;
		/** Expected expenses attached to this Request */
		expenses?: Array<SapConcurConcurRequestResourceLinkInput>;
		/** The Request that this Request is an extension of, or addendum to */
		extensionOf?: SapConcurConcurRequestExtensionOfInput;
		/** The highest level of exception contained in this Request. One of { NONE, WARNING, ERROR } */
		highestExceptionLevel?: 'NONE' | 'WARNING' | 'ERROR';
		/** Hyperlink to the resource for this Request */
		href?: string;
		/** The unique identifier of the Request */
		id?: string;
		/** The date when the Request was last modified */
		lastModified?: string;
		/** The main destination of the Request */
		mainDestination?: SapConcurConcurRequestLocationInput;
		/** The name of the Request */
		name?: string;
		operations?: Array<SapConcurConcurRequestLinkInput>;
		/** The employee who owns the Request */
		owner?: SapConcurConcurRequestEmployeeInput;
		/** Indicates whether this Request is pending approval */
		pendingApproval?: boolean;
		/** The value of the pnr provided within the agency proposals by the travel agency */
		pnr?: string;
		/** The policy that applies to the Request */
		policy?: SapConcurConcurRequestResourceLinkInput;
		/** The public key of the Request (unique per customer) */
		requestId?: string;
		/** The start date of the Request (in the format YYYY-MM-DD) */
		startDate?: string;
		/** The start time of the Request (in the format HH:MM) */
		startTime?: string;
		/** The date when the Request was submitted (last submit date in case of recall) */
		submitDate?: string;
		/** The total amount of approved expenses in the Request, expressed in the reimbursement currency of the employee at the time they created the Request */
		totalApprovedAmount?: SapConcurConcurRequestAmountInput;
		/** The total amount of the Request, expressed in the reimbursement currency of the employee at the time he created the Request */
		totalPostedAmount?: SapConcurConcurRequestAmountInput;
		/** The total amount not included in an Expense report, expressed in the reimbursement currency of the employee at the time he created the Request */
		totalRemainingAmount?: SapConcurConcurRequestAmountInput;
		/** The travel agency office that is managing the trip associated to this Request */
		travelAgency?: SapConcurConcurRequestResourceLinkInput;
		/** The type of the Request, inherited from the Request policy type */
		type?: SapConcurConcurRequestRequestTypeInput;
		/** Indicates whether this Request is a Budget Request */
		isParentRequest?: boolean;
		parentRequest?: SapConcurConcurRequestResourceLinkInput;
		/** Required if a Child Request is created, corresponds to the unique identifier of the Budget Request the Child Request will be linked to */
		parentRequestId?: string;
	};
	'travelRequests.updateAllocation': {
		/** The unique identifier of the Request */
		requestUuid: string;
		/** The unique identifier of the allocation */
		allocationUuid: string;
		/** Client generated request identifier passed through all requests */
		concurCorrelationid?: string;
		/** The role of the Concur user, which determines the form fields they can view/modify */
		contextRoleType?:
			| 'REQ_TRAVELER'
			| 'REQ_MANAGER'
			| 'REQ_PROCESSOR1'
			| 'REQ_PROCESSOR2'
			| 'REQ_PROCESSOR3'
			| 'RISK_PROCESSOR';
		/** The unique identifier of the user to update the allocation of a Request */
		userId?: string;
		/** The amount of the allocation calculated with the percentage value multiplied by the transaction amount on the expense. This amount is given in the transaction's currency */
		allocationAmount?: SapConcurConcurRequestAmountInput;
		/** The unique allocation identifier. */
		allocationId?: string;
		/** The amount of the allocation calculated with the percentage value multiplied by the approved amount on the expense. This amount is given in the user's currency */
		approvedAmount?: SapConcurConcurRequestAmountInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom1?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom10?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom11?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom12?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom13?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom14?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom15?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom16?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom17?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom18?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom19?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom2?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom20?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom3?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom4?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom5?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom6?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom7?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom8?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom9?: SapConcurConcurRequestCustomFieldInput;
		/** The unique identifier of the expense associated with the allocation */
		expenseId?: string;
		/** Whether the allocation percent has been edited */
		percentEdited?: boolean;
		/** The percentage of the total expense that this allocation represents */
		percentage?: number;
		/** The amount of the allocation calculated with the percentage value multiplied by the posted amount on the expense. This amount is given in the user's currency */
		postedAmount?: SapConcurConcurRequestAmountInput;
		/** Whether the allocation is a system allocation. It is usually hidden or read only for Request users */
		systemAllocation?: boolean;
	};
	'travelRequests.updateExpectedExpense': {
		/** The unique identifier of the expected expense to update */
		expenseUuid: string;
		/** The unique identifier of the user performing the expected expense update */
		userId?: string;
		/** List of the allocations composing this segment */
		allocations?: Array<SapConcurConcurRequestAllocationInput>;
		/** The approved amount of the expected expense */
		approvedAmount?: SapConcurConcurRequestAmountInput;
		/** The date to determine which budgets are affected (in the format yyyy-MM-dd’T’HH:mm:ss.SSS’Z’) */
		budgetAccrualDate?: string;
		/** The purpose of the expected expense */
		businessPurpose?: string;
		/** Comment history of the expected expense */
		comments?: SapConcurConcurRequestResourceLinkInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom1?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom10?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom11?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom12?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom13?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom14?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom15?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom16?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom17?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom18?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom19?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom2?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom20?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom21?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom22?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom23?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom24?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom25?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom26?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom27?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom28?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom29?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom3?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom30?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom31?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom32?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom33?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom34?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom35?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom36?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom37?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom38?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom39?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom4?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom40?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom5?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom6?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom7?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom8?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		custom9?: SapConcurConcurRequestCustomFieldInput;
		/** The exchange rate that applies to the expected expense */
		exchangeRate?: SapConcurConcurRequestExchangeRateInput;
		/** The expense type of the expected expense */
		expenseType?: SapConcurConcurRequestExpenseTypeInput;
		href?: string;
		/** The unique identifier of the expected expense */
		id?: string;
		/** Indicates if the expected expense entry has the ‘Is Payment Card Related’ field enabled */
		isPaymentCardRelated?: boolean;
		/** The last comment of the expected expense */
		lastComment?: string;
		/** The date when this expense was last modified */
		lastModifiedDate?: string;
		/** The location of the expected expense */
		location?: SapConcurConcurRequestLocationInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		orgUnit1?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		orgUnit2?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		orgUnit3?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		orgUnit4?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		orgUnit5?: SapConcurConcurRequestCustomFieldInput;
		/** The details from the Custom fields. These fields may not have data, depending on the configuration */
		orgUnit6?: SapConcurConcurRequestCustomFieldInput;
		/** The parent Request of the expected expense */
		parentRequest?: SapConcurConcurRequestResourceLinkInput;
		/** The posted amount of the expected expense */
		postedAmount?: SapConcurConcurRequestAmountInput;
		/** The remaining amount of the expected expense */
		remainingAmount?: SapConcurConcurRequestAmountInput;
		/** The source that created the expected expense. It can be CASH_ADVANCE or TRAVEL_ALLOWANCE. This field will be empty in any other case. */
		source?: 'CASH_ADVANCE' | 'TRAVEL_ALLOWANCE' | 'AGENCY_FEE';
		/** The amount of the expected expense, in the transaction currency paid to the vendor */
		transactionAmount?: SapConcurConcurRequestAmountInput;
		/** The date of the transaction */
		transactionDate: string;
		/** The travel allowance */
		travelAllowance?: SapConcurConcurRequestTravelAllowanceInput;
		/** This property is non empty if this expected expense represents a travel Segment (AIR, CAR, HOTEL, ...) */
		tripData?: SapConcurConcurRequestTripDataInput;
		/** The vendor of the expected expense */
		vendor?: SapConcurConcurRequestVendorInput;
	};
	'travelRequests.updateParticipants': {
		/** The unique identifier of the Request */
		requestUuid: string;
		/** The unique identifier of the user */
		userId?: string;
		/** Client generated request identifier passed through all requests */
		concurCorrelationid?: string;
		value?: Array<SapConcurConcurRequestRequestParticipantForPatchInput>;
	};
};

type SapConcurDocumentedOutputs = {
	'accounting.addErpPackage': SapConcurAccountingIntegrationErpPackageData;
	'accounting.deleteErpPackage': {
		/** SapConcur accepted the call; it answered with no body. */
		success: true;
	};
	'accounting.getAccounts': SapConcurAccountingIntegrationPaginatedAccountData;
	'accounting.getCompanyMappingsForErp': SapConcurAccountingIntegrationMappingsResponse;
	'accounting.getErpPackage': SapConcurAccountingIntegrationErpPackageData;
	'accounting.getErpPackages': SapConcurAccountingIntegrationPaginatedErpPackageData;
	'accounting.getLists': SapConcurAccountingIntegrationPaginatedListData;
	'accounting.getProcessingErrors': SapConcurAccountingIntegrationPaginatedProcessingErrorData;
	'accounting.getProcessingStatus': SapConcurAccountingIntegrationRequestStatus;
	'accounting.getVendors': SapConcurAccountingIntegrationPaginatedVendorData;
	'accounting.patchAccounts': SapConcurAccountingIntegrationRequestStatus;
	'accounting.patchLists': SapConcurAccountingIntegrationRequestStatus;
	'accounting.patchVendors': SapConcurAccountingIntegrationRequestStatus;
	'accounting.updateErpPackage': SapConcurAccountingIntegrationErpPackageData;
	'cashAdvances.create': SapConcurCashAdvanceCreateCashAdvanceResponse;
	'cashAdvances.get': SapConcurCashAdvanceCashAdvanceData;
	'cashAdvances.issue': SapConcurCashAdvanceCashAdvanceIssueResponse;
	'expenses.delete': {
		/** SapConcur accepted the call; it answered with no body. */
		success: true;
	};
	'expenses.get': {
		expenseId?: string | null;
		approverAdjustedAmount?: {
			value?: number | null;
			currencyCode?: string | null;
		} | null;
		allocationState?: string | null;
		allocationSetId?: SapConcurJsonValue | null;
		approvedAmount?: {
			value?: number | null;
			currencyCode?: string | null;
		} | null;
		businessPurpose?: string | null;
		claimedAmount?: {
			value?: number | null;
			currencyCode?: string | null;
		} | null;
		ereceiptImageId?: SapConcurJsonValue | null;
		exchangeRate?: {
			value?: number | null;
			operation?: string | null;
		} | null;
		expenseSourceIdentifiers?: SapConcurJsonValue | null;
		expenseType?: {
			id?: string | null;
			name?: string | null;
			code?: string | null;
			isDeleted?: boolean | null;
		} | null;
		hasBlockingExceptions?: boolean | null;
		hasExceptions?: boolean | null;
		hasMissingReceiptDeclaration?: boolean | null;
		isAutoCreated?: boolean | null;
		imageCertificationStatus?: SapConcurJsonValue | null;
		isImageRequired?: boolean | null;
		isPaperReceiptRequired?: boolean | null;
		isPersonalExpense?: boolean | null;
		location?: {
			id?: string | null;
			name?: string | null;
			city?: string | null;
			countrySubDivisionCode?: string | null;
			countryCode?: string | null;
		} | null;
		paymentType?: {
			id?: string | null;
			name?: string | null;
			code?: string | null;
		} | null;
		postedAmount?: {
			value?: number | null;
			currencyCode?: string | null;
		} | null;
		receiptImageId?: SapConcurJsonValue | null;
		ticketNumber?: SapConcurJsonValue | null;
		transactionAmount?: {
			value?: number | null;
			currencyCode?: string | null;
		} | null;
		transactionDate?: string | null;
		travelAllowance?: {
			dailyLimitAmount?: SapConcurJsonValue | null;
			dailyTravelAllowanceId?: SapConcurJsonValue | null;
			isExpensePartOfTravelAllowance?: boolean | null;
		} | null;
		vendor?: SapConcurJsonValue | null;
		attendeeCount?: number | null;
		links?: Array<{
			rel?: string | null;
			href?: string | null;
			method?: string | null;
			isTemplated?: boolean | null;
		}> | null;
		budgetAccrualDate?: SapConcurJsonValue | null;
		authorizationRequestExpenseId?: SapConcurJsonValue | null;
		customData?: Array<{
			id?: string | null;
			value?: string | null;
			isValid?: boolean | null;
			listItemUrl?: string | null;
		}> | null;
		expenseTaxSummary?: {
			totalTaxPostedAmount?: {
				value?: number | null;
				currencyCode?: string | null;
			} | null;
			totalTaxAdjustedAmount?: {
				value?: number | null;
				currencyCode?: string | null;
			} | null;
			totalReclaimPostedAmount?: {
				value?: number | null;
				currencyCode?: string | null;
			} | null;
			totalReclaimAdjustedAmount?: {
				value?: number | null;
				currencyCode?: string | null;
			} | null;
			netTaxAmount?: {
				value?: number | null;
				currencyCode?: string | null;
			} | null;
			netAdjustedTaxAmount?: {
				value?: number | null;
				currencyCode?: string | null;
			} | null;
			netReclaimAmount?: {
				value?: number | null;
				currencyCode?: string | null;
			} | null;
			netReclaimAdjustedAmount?: {
				value?: number | null;
				currencyCode?: string | null;
			} | null;
			vatTaxTotal?: SapConcurJsonValue | null;
		} | null;
		isExcludedFromCashAdvanceByUser?: boolean | null;
		isExpenseBillable?: boolean | null;
		isExpenseRejected?: boolean | null;
		isPaperReceiptReceived?: boolean | null;
		merchantTaxId?: SapConcurJsonValue | null;
		mileage?: SapConcurJsonValue | null;
		parentExpenseId?: SapConcurJsonValue | null;
		receiptType?: {
			id?: string | null;
			status?: string | null;
		} | null;
		taxRateLocation?: string | null;
		travel?: SapConcurJsonValue | null;
		lastModifiedDate?: SapConcurJsonValue | null;
		invoiceId?: string | null;
		governmentInvoiceId?: string | null;
	};
	'expenses.listForReport': {
		expenseId?: string | null;
		approverAdjustedAmount?: {
			value?: number | null;
			currencyCode?: string | null;
		} | null;
		allocationState?: string | null;
		allocationSetId?: SapConcurJsonValue | null;
		approvedAmount?: {
			value?: number | null;
			currencyCode?: string | null;
		} | null;
		businessPurpose?: string | null;
		claimedAmount?: {
			value?: number | null;
			currencyCode?: string | null;
		} | null;
		ereceiptImageId?: SapConcurJsonValue | null;
		exchangeRate?: {
			value?: number | null;
			operation?: string | null;
		} | null;
		expenseSourceIdentifiers?: SapConcurJsonValue | null;
		expenseType?: {
			id?: string | null;
			name?: string | null;
			code?: string | null;
			isDeleted?: boolean | null;
		} | null;
		hasBlockingExceptions?: boolean | null;
		hasExceptions?: boolean | null;
		hasMissingReceiptDeclaration?: boolean | null;
		isAutoCreated?: boolean | null;
		imageCertificationStatus?: SapConcurJsonValue | null;
		isImageRequired?: boolean | null;
		isPaperReceiptRequired?: boolean | null;
		isPersonalExpense?: boolean | null;
		location?: {
			id?: string | null;
			name?: string | null;
			city?: string | null;
			countrySubDivisionCode?: string | null;
			countryCode?: string | null;
		} | null;
		paymentType?: {
			id?: string | null;
			name?: string | null;
			code?: string | null;
		} | null;
		postedAmount?: {
			value?: number | null;
			currencyCode?: string | null;
		} | null;
		receiptImageId?: SapConcurJsonValue | null;
		ticketNumber?: SapConcurJsonValue | null;
		transactionAmount?: {
			value?: number | null;
			currencyCode?: string | null;
		} | null;
		transactionDate?: string | null;
		travelAllowance?: {
			dailyLimitAmount?: SapConcurJsonValue | null;
			dailyTravelAllowanceId?: SapConcurJsonValue | null;
			isExpensePartOfTravelAllowance?: boolean | null;
		} | null;
		vendor?: SapConcurJsonValue | null;
		attendeeCount?: number | null;
		links?: Array<{
			rel?: string | null;
			href?: string | null;
			method?: string | null;
			isTemplated?: boolean | null;
		}> | null;
	};
	'expenses.listItemizations': {
		expenseId?: string | null;
		approverAdjustedAmount?: {
			value?: number | null;
			currencyCode?: string | null;
		} | null;
		allocationState?: string | null;
		allocationSetId?: SapConcurJsonValue | null;
		approvedAmount?: {
			value?: number | null;
			currencyCode?: string | null;
		} | null;
		businessPurpose?: string | null;
		claimedAmount?: {
			value?: number | null;
			currencyCode?: string | null;
		} | null;
		ereceiptImageId?: SapConcurJsonValue | null;
		exchangeRate?: {
			value?: number | null;
			operation?: string | null;
		} | null;
		expenseSourceIdentifiers?: SapConcurJsonValue | null;
		expenseType?: {
			id?: string | null;
			name?: string | null;
			code?: string | null;
			isDeleted?: boolean | null;
		} | null;
		hasBlockingExceptions?: boolean | null;
		hasExceptions?: boolean | null;
		hasMissingReceiptDeclaration?: boolean | null;
		isAutoCreated?: boolean | null;
		imageCertificationStatus?: SapConcurJsonValue | null;
		isImageRequired?: boolean | null;
		isPaperReceiptRequired?: boolean | null;
		isPersonalExpense?: boolean | null;
		location?: {
			id?: string | null;
			name?: string | null;
			city?: string | null;
			countrySubDivisionCode?: string | null;
			countryCode?: string | null;
		} | null;
		paymentType?: {
			id?: string | null;
			name?: string | null;
			code?: string | null;
		} | null;
		postedAmount?: {
			value?: number | null;
			currencyCode?: string | null;
		} | null;
		receiptImageId?: SapConcurJsonValue | null;
		ticketNumber?: SapConcurJsonValue | null;
		transactionAmount?: {
			value?: number | null;
			currencyCode?: string | null;
		} | null;
		transactionDate?: string | null;
		travelAllowance?: {
			dailyLimitAmount?: SapConcurJsonValue | null;
			dailyTravelAllowanceId?: SapConcurJsonValue | null;
			isExpensePartOfTravelAllowance?: boolean | null;
		} | null;
		vendor?: SapConcurJsonValue | null;
		attendeeCount?: number | null;
		links?: Array<{
			rel?: string | null;
			href?: string | null;
			method?: string | null;
			isTemplated?: boolean | null;
		}> | null;
	};
	'financialTransactions.acknowledge':
		| Array<SapConcurFinancialIntegrationServiceAcknowledgeResponseItem>
		| SapConcurFinancialIntegrationServiceExceptionJsonInfo;
	'financialTransactions.getTransactionDocs':
		| SapConcurFinancialIntegrationServicePagedModelEntityModelFIDocument
		| SapConcurFinancialIntegrationServiceExceptionJsonInfo;
	'financialTransactions.postErpPaymentConfirmations':
		| Array<SapConcurFinancialIntegrationServicePaymentConfirmationResponseItem>
		| SapConcurFinancialIntegrationServiceExceptionJsonInfo;
	'financialTransactions.postErpPostingConfirmations':
		| Array<SapConcurFinancialIntegrationServicePostingConfirmationResponseItem>
		| SapConcurFinancialIntegrationServiceExceptionJsonInfo;
	'invoicePayments.getExtractedInvoiceList': SapConcurInvoicePayPaymentConfirmationGenericDTO;
	'invoicePayments.getPaidInvoiceList': SapConcurInvoicePayPaymentConfirmationGenericDTO;
	'invoicePayments.listProviderPayments': SapConcurInvoicePayReadPaymentResultDTO;
	'invoicePayments.updateBulkPayments':
		| SapConcurInvoicePayBulkUpdatePaymentResultDTO
		| {
				/** SapConcur accepted the call; it answered with no body. */ success: true;
		  };
	'invoicePayments.updatePayment': SapConcurInvoicePayUpdatePaymentDTO;
	'invoicePayments.updatePaymentMetadata': SapConcurInvoicePayUpdateInvoiceResultDTO;
	'invoicePayments.updatePayments':
		| SapConcurInvoicePayUpdatePaymentConfirmationResultListDTO
		| {
				/** SapConcur accepted the call; it answered with no body. */ success: true;
		  };
	'purchaseRequests.create': SapConcurPurchaseRequestpurchaseRequestResponse;
	'purchaseRequests.get': SapConcurPurchaseRequestgetPurchaseRequestCompact;
	'quickExpenses.create': SapConcurQuickExpensesNewQuickExpenseResponse;
	'quickExpenses.createWithImage': SapConcurQuickExpensesNewQuickExpenseResponse;
	'reportWorkflows.approve': {
		/** SapConcur accepted the call; it answered with no body. */
		success: true;
	};
	'reportWorkflows.approveAsUser': {
		/** SapConcur accepted the call; it answered with no body. */
		success: true;
	};
	'reportWorkflows.recall': {
		/** SapConcur accepted the call; it answered with no body. */
		success: true;
	};
	'reportWorkflows.sendBack': {
		/** SapConcur accepted the call; it answered with no body. */
		success: true;
	};
	'reportWorkflows.sendBackAsUser': {
		/** SapConcur accepted the call; it answered with no body. */
		success: true;
	};
	'reportWorkflows.submit': {
		/** SapConcur accepted the call; it answered with no body. */
		success: true;
	};
	'reports.create': {
		reportId?: string | null;
		uri?: string | null;
	};
	'reports.delete': {
		/** SapConcur accepted the call; it answered with no body. */
		success: true;
	};
	'reports.get': {
		reportId?: string | null;
		name?: string | null;
		userId?: string | null;
		reportNumber?: string | null;
		approvalStatus?: string | null;
	};
	'reports.getFormFields': Record<string, SapConcurJsonValue>;
	'reports.update': {
		/** SapConcur accepted the call; it answered with no body. */
		success: true;
	};
	'reports.updateSubmitted': {
		/** SapConcur accepted the call; it answered with no body. */
		success: true;
	};
	'travelRequests.create': SapConcurConcurRequestRequest;
	'travelRequests.createAgencyProposal': SapConcurConcurRequestAgencyProposal;
	'travelRequests.createExpectedExpense': SapConcurConcurRequestExpense;
	'travelRequests.delete': boolean;
	'travelRequests.deleteExpectedExpense': boolean;
	'travelRequests.get': SapConcurConcurRequestRequestDetails;
	'travelRequests.getAgency': SapConcurConcurRequestResourceOfTravelAgency;
	'travelRequests.getAllocation': SapConcurConcurRequestAllocation;
	'travelRequests.getCashAdvance': SapConcurConcurRequestCashAdvance;
	'travelRequests.getExpectedExpense': SapConcurConcurRequestExpense;
	'travelRequests.getParticipants': Array<SapConcurConcurRequestParentRequestParticipant>;
	'travelRequests.list': SapConcurConcurRequestPageResultOfResourceOfRequest;
	'travelRequests.listAgencyProposals': Array<SapConcurConcurRequestAgencyProposal>;
	'travelRequests.listCashAdvances': Array<SapConcurConcurRequestResourceLink>;
	'travelRequests.listComments': Array<SapConcurConcurRequestComment>;
	'travelRequests.listExceptions': Array<SapConcurConcurRequestRequestException>;
	'travelRequests.listExpectedExpenseComments': Array<SapConcurConcurRequestComment>;
	'travelRequests.listExpectedExpenses': Array<SapConcurConcurRequestExpense>;
	'travelRequests.listUserPolicies': Array<SapConcurConcurRequestResourceOfPolicy>;
	'travelRequests.transition': SapConcurConcurRequestRequest;
	'travelRequests.update': SapConcurConcurRequestRequest;
	'travelRequests.updateAllocation': SapConcurConcurRequestAllocation;
	'travelRequests.updateExpectedExpense': SapConcurConcurRequestExpense;
	'travelRequests.updateParticipants': {
		/** SapConcur accepted the call; it answered with no body. */
		success: true;
	};
};

export type SapConcurCompletedResponse = {
	success: true;
	status: number;
	body?: unknown;
	location?: string;
};
export type SapConcurOperationOutputs = {
	[Id in SapConcurOperationId]:
		| SapConcurDocumentedOutputs[Id]
		| SapConcurCompletedResponse;
};
