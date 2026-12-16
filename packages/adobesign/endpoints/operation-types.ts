// Generated from AdobeSign's OpenAPI spec (https://secure.na1.adobesign.com/public/docs/restapi/v6,
// fetched 2026-12-11); adobesign-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type AdobeSignJsonValue =
	| null
	| boolean
	| number
	| string
	| AdobeSignJsonValue[]
	| { [key: string]: AdobeSignJsonValue | undefined };

export const ADOBESIGN_OPERATION_IDS = [
	'accounts.createSigningReasons',
	'accounts.deleteLogo',
	'accounts.deleteSigningReason',
	'accounts.deleteWebhookEndpoint',
	'accounts.downloadLogo',
	'accounts.get',
	'accounts.getSigningReason',
	'accounts.listEvents',
	'accounts.listSigningReasons',
	'accounts.searchSettings',
	'accounts.updateSettings',
	'accounts.updateSigningReason',
	'accounts.uploadLogo',
	'agreements.copy',
	'agreements.create',
	'agreements.createFormFields',
	'agreements.createMembersParticipantSetsDelegatedParticipantSets',
	'agreements.createMobileFocus',
	'agreements.createReminders',
	'agreements.deleteDocuments',
	'agreements.deleteShares',
	'agreements.downloadAuditTrail',
	'agreements.downloadCombinedDocument',
	'agreements.downloadDocument',
	'agreements.downloadFormData',
	'agreements.downloadSignerIdentityReport',
	'agreements.get',
	'agreements.getCombinedDocumentPagesInfo',
	'agreements.getFormFieldsMergeInfo',
	'agreements.getMe',
	'agreements.getMembersParticipantSets',
	'agreements.getMembersParticipantSetsParticipantsSecurityOptions',
	'agreements.getNote',
	'agreements.getReminder',
	'agreements.getSettings',
	'agreements.list',
	'agreements.listDocuments',
	'agreements.listEvents',
	'agreements.listFormFields',
	'agreements.listMembers',
	'agreements.listReminders',
	'agreements.listShares',
	'agreements.share',
	'agreements.transferSender',
	'agreements.update',
	'agreements.updateFormFields',
	'agreements.updateFormFieldsMergeInfo',
	'agreements.updateMembersParticipantSets',
	'agreements.updateMembersParticipantSetsParticipantsReject',
	'agreements.updateMembersParticipantSetsParticipantsSecurityOptions',
	'agreements.updateNote',
	'agreements.updateReminder',
	'agreements.updateState',
	'agreements.updateVaulted',
	'agreements.updateVisibility',
	'baseUris.get',
	'electronicSeals.get',
	'electronicSeals.list',
	'groups.create',
	'groups.delete',
	'groups.deleteWebhookEndpoint',
	'groups.get',
	'groups.list',
	'groups.listEvents',
	'groups.listUsers',
	'groups.update',
	'libraryDocuments.create',
	'libraryDocuments.downloadAuditTrail',
	'libraryDocuments.downloadCombinedDocument',
	'libraryDocuments.downloadDocument',
	'libraryDocuments.downloadFormData',
	'libraryDocuments.get',
	'libraryDocuments.getMe',
	'libraryDocuments.getNote',
	'libraryDocuments.list',
	'libraryDocuments.listDocuments',
	'libraryDocuments.listEvents',
	'libraryDocuments.listFormFields',
	'libraryDocuments.listMembers',
	'libraryDocuments.listShares',
	'libraryDocuments.update',
	'libraryDocuments.updateFormFields',
	'libraryDocuments.updateNote',
	'libraryDocuments.updateShares',
	'libraryDocuments.updateState',
	'libraryDocuments.updateVisibility',
	'megaSigns.create',
	'megaSigns.createReminders',
	'megaSigns.downloadChildAgreementsInfo',
	'megaSigns.downloadCombinedDocument',
	'megaSigns.downloadDocument',
	'megaSigns.downloadErrorReport',
	'megaSigns.downloadFormData',
	'megaSigns.get',
	'megaSigns.getMe',
	'megaSigns.getNote',
	'megaSigns.getReminder',
	'megaSigns.list',
	'megaSigns.listAgreements',
	'megaSigns.listDocuments',
	'megaSigns.listEvents',
	'megaSigns.listFormFields',
	'megaSigns.listMembers',
	'megaSigns.listReminders',
	'megaSigns.share',
	'megaSigns.update',
	'megaSigns.updateFormFields',
	'megaSigns.updateNote',
	'megaSigns.updateReminder',
	'megaSigns.updateState',
	'megaSigns.updateVisibility',
	'messageTemplates.list',
	'recipientGroups.get',
	'reports.downloadLatest',
	'search.resources',
	'transientDocuments.upload',
	'users.create',
	'users.get',
	'users.list',
	'users.listEvents',
	'users.listGroups',
	'users.update',
	'users.updateGroups',
	'users.updateLocale',
	'users.updateState',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
	'webhooks.updateState',
	'widgets.create',
	'widgets.downloadAuditTrail',
	'widgets.downloadCombinedDocument',
	'widgets.downloadDocument',
	'widgets.downloadFormData',
	'widgets.get',
	'widgets.getMe',
	'widgets.getMembersParticipantSets',
	'widgets.getMembersParticipantSetsParticipantsSecurityOptions',
	'widgets.getNote',
	'widgets.list',
	'widgets.listAgreements',
	'widgets.listDocuments',
	'widgets.listEvents',
	'widgets.listFormFields',
	'widgets.listMembers',
	'widgets.share',
	'widgets.update',
	'widgets.updateFormFields',
	'widgets.updateMembersCcParticipants',
	'widgets.updateMembersParticipantSets',
	'widgets.updateMembersParticipantSetsParticipantsSecurityOptions',
	'widgets.updateNote',
	'widgets.updateState',
	'widgets.updateVisibility',
	'workflows.get',
	'workflows.list',
] as const;

export type AdobeSignOperationId = (typeof ADOBESIGN_OPERATION_IDS)[number];

export type AdobeSignAgreementAgreementCancellationInfoInput = {
	/** An optional comment describing to the recipients why you want to cancel the transaction */
	comment?: string;
	/** Whether or not you would like the recipients to be notified that the transaction has been cancelled. The default value is false */
	notifyOthers?: boolean;
};

export type AdobeSignAgreementAssetsCriteriaInput = {
	/** ['SENDER' or 'CC' or 'SIGNER' or 'APPROVER' or 'FORM_FILLER' or 'ACCEPTOR' or 'CERTIFIED_RECIPIENT' or 'DELEGATE_TO_SIGNER' or 'DELEGATE_TO_APPROVER' or 'DELEGATE_TO_FORM_FILLER' or 'DELEGATE_TO_ACCEPTOR' or 'DELEGATE_TO_CERTIFIED_RECIPIENT' or 'NOTARY_SIGNER' or 'ELECTRONIC_SEALER' or 'HOST' or… */
	role?: Array<string>;
	/** ['SHOW_VISIBLE' or 'SHOW_HIDDEN' or 'SHOW_ALL']: a filter indicating the visibility level of agreements that get returned in the response. SHOW_VISIBLE by default. */
	visibility?: string;
	/** A filter against group identifier, as returned by the group creation API or retrieved from the API to fetch groups. */
	groupId?: Array<string>;
	/** A filter against case-sensitive external id for which you would like to retrieve agreement asset information. External id is passed in the call to the agreement asset creation API. */
	externalId?: Array<string>;
	/** The maximum number of elements returned in the result set. The value must be greater than or equal to 1 and less than or equal to 100. If not set, the default value is 50. */
	pageSize?: number;
	/** ['DOCUMENT' or 'FORM_FIELD_LAYER']: a filter against the agreement asset sub types. Only agreement assets with type LIBRARY_TEMPLATE currently have this field populated. */
	subTypes?: Array<string>;
	/** A filter against the email addresses of the agreement asset participants. */
	participantEmail?: Array<string>;
	/** ['AGREEMENT' or 'MEGASIGN_CHILD' or 'WIDGET_INSTANCE' or 'MEGASIGN_PARENT' or 'LIBRARY_TEMPLATE' or 'WIDGET']: a filter against the agreement asset type. */
	type?: Array<string>;
	/** A filter against the user id for account sharing. */
	userId?: Array<string>;
	/** A filter against case-sensitive parent id for which you would like to retrieve agreement asset information. */
	parentId?: Array<string>;
	/** ['CREATED_DATE' or 'MODIFIED_DATE' or 'EXPIRATION_DATE' or 'NAME' or 'STATUS' or 'SENDER']: defines the field by which the results will be ordered. */
	sortByField?: string;
	/** 0-based first row (offset) of the search results to return. The value must be greater than or equal to 0 and less than 10,000. If not provided, the default value is 0 and returns results from the very fist row, without offset. */
	startIndex?: number;
	/** A range filter against the agreement creation date. Format would be date-time with an offset from UTC/Greenwich in the ISO-8601 calendar system, such as 2007-12-03T10:15:30+01:00. Range terms can be defined as less-than/greater-than or min/max. If terms are mixed the JSON will be considered… */
	createdDate?: AdobeSignDateRangeFilterInput;
	/** ['ASC' or 'DESC']: defines the sort order for the sortField field. Please note that for date sort fields agreements with missing date values for the sort field will always appear last, irrespective of sort order. For other types of sort fields agreements with missing values for the sort field… */
	sortOrder?: string;
	/** A range filter against the last date the agreement was modified by user action (signing, canceling, etc.). The Modified value updates with every action until the agreement reaches a terminal status (Complete/Canceled/Expired). Format would be date-time with an offset from UTC/Greenwich in the… */
	modifiedDate?: AdobeSignDateRangeFilterInput;
	/** ['title' or 'note' or 'message' or 'originalFileName' or 'email' or 'fullName' or 'jobTitle' or 'companyName' or 'recipientGroupName' or 'textFieldContent' or 'sharerFullName' or 'sharerRecipientGroupName' or 'externalId' or 'externalGroupId' or 'agreementId']: a list of field names against… */
	queryableFields?: Array<string>;
	/** A filter against case-sensitive agreement asset id for which you would like to retrieve the information. */
	id?: Array<string>;
	/** A filter against case-sensitive workflow id for which you would like to retrieve agreement asset information. Workflow id is passed in the call to the agreement asset creation API. */
	workflowId?: Array<string>;
	/** A range filter against the agreement expiration date. Format would be date-time with an offset from UTC/Greenwich in the ISO-8601 calendar system, such as 2007-12-03T10:15:30+01:00. Range terms can be defined as less-than/greater-than or min/max. If terms are mixed the JSON will be considered… */
	expirationDate?: AdobeSignDateRangeFilterInput;
	/** ['WAITING_FOR_MY_SIGNATURE' or 'WAITING_FOR_MY_APPROVAL' or 'WAITING_FOR_MY_DELEGATION' or 'WAITING_FOR_MY_ACKNOWLEDGEMENT' or 'WAITING_FOR_MY_ACCEPTANCE' or 'WAITING_FOR_MY_FORM_FILLING' or 'WAITING_FOR_MY_HOSTING' or 'WAITING_FOR_AUTHORING' or 'WAITING_FOR_PREFILL' or 'WAITING_FOR_REVISION' or… */
	status?: Array<string>;
};

export type AdobeSignAgreementCancellationInfoInput = {
	/** An optional comment describing to the recipients why you want to cancel the transaction */
	comment?: string;
	/** Whether or not you would like the recipients to be notified that the transaction has been cancelled. The default value is false */
	notifyOthers: boolean;
};

export type AdobeSignAgreementCcInfoInput = {
	/** When you enable limited document visibility (documentVisibilityEnabled), you can specify which file (fileInfo) should be made visible to which specific participant set. Specify one or more label values of a fileInfos element. Each signer participant sets must contain at least one required… */
	visiblePages?: Array<string>;
	/** Notification types to disable for this CC recipient. Currently applies only to email notifications; SMS and WhatsApp notifications are not affected. INITIAL: first notification when CC is added to the agreement. INTERMEDIATE: status update notifications during the signing workflow, including… */
	disabledNotificationTypes?: Array<
		'INITIAL' | 'INTERMEDIATE' | 'FINAL' | 'CANCELLATION' | 'REMINDER'
	>;
	/** Label of the CC list as returned in workflow description */
	label?: string;
	/** To assign a signing order index to a CC, this should follow the same indexing as participantSetInfo order. CC will be notified when the participant is requested and when the agreement is completed. In case of null or 0, the CC is considered a general CC, where he/she will be notified when the… */
	ccSigningOrder?: Array<number>;
	/** The extended status of the participant. If provided in POST/PUT, it will be ignored */
	extendedStatus?: 'ACTIVE' | 'REPLACED' | 'REMOVED' | 'COMPLETED';
	/** Email of the CC participant of the agreement */
	email: string;
	/** The status of the participant. This cannot be changed as part of the PUT call. New participants will be ignored if added with status that is not ACTIVE. */
	status?: 'ACTIVE' | 'REPLACED';
};

export type AdobeSignAgreementDetailedParticipantInfoInput = {
	/** True if the agreement is hidden for the user that is calling the API. Only returned if self is true. Ignored (not required) if modifying a participant (PUT). */
	hidden?: boolean;
	/** The isPrivate flag indicates whether a participant receives the agreement privately or not. */
	isPrivate?: boolean;
	/** The extended status of the participant. If provided in POST/PUT, it will be ignored */
	extendedStatus?: 'ACTIVE' | 'REPLACED' | 'REMOVED' | 'COMPLETED';
	/** The user ID of the participant. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	userId?: string;
	/** Security options that apply to the participant. */
	securityOption: AdobeSignParticipantSecurityOptionInput;
	/** The phoneInfo required for the participant to send agreement URL via SMS */
	phoneDeliveryInfo?: AdobeSignPhoneDeliveryInfoInput;
	/** The date when the participant was added. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	createdDate?: AdobeSignJsonValue;
	/** Time in UTC when the form data for the participant is auto saved during signing. If provided in a POST or a PUT, it will be ignored. The data is only available to the sender when there is existing form data for the participant */
	formDataLastAutoSavedTime?: AdobeSignJsonValue;
	/** The name of the participant, if available. Name is required for witness participants as part of the PUT call. */
	name?: string;
	/** True if this participant is the same user that is calling the API. Returned as part of Get. Ignored (not required) if modifying a participant set (PUT). */
	self?: boolean;
	/** The company of the participant, if available. This cannot be changed as part of the PUT call. */
	company?: string;
	/** Indicates if the data in the email field is valid email and can be used for sending emails */
	deliverableEmail?: boolean;
	/** The unique identifier of the participant. This will be returned as part of Get call but is not mandatory to be passed as part of PUT call for agreements/{id}/members/participantSets/{id}. */
	id?: string;
	/** The private message of the participant, if available. This cannot be changed as part of the PUT call. */
	privateMessage?: string;
	/** Email of the participant. In case of modifying a participant set (PUT) this is a required field. In case of GET, this is the required field and will always be returned unless it is a fax workflow (legacy agreements) that were created using fax as input */
	email: string;
	/** The status of the participant. This cannot be changed as part of the PUT call. New participants will be ignored if added with status that is not ACTIVE. */
	status?: 'ACTIVE' | 'REPLACED';
};

export type AdobeSignAgreementFileInfoInput = {
	/** Indicates that this document needs to be notarized */
	notarize?: boolean;
	/** ID for a transient document that will be added to the agreement */
	transientDocumentId?: string;
	/** A document that is associated with the agreement. This field cannot be provided in POST call. In case of GET call, this is the only field returned in the response */
	document?: AdobeSignDocumentInput;
	/** ID for an existing Library document that will be added to the agreement */
	libraryDocumentId?: string;
	/** The unique label value of a file info element. In case of custom workflow this will map a file to corresponding file element in workflow definition. This must be specified in case of custom workflow agreement creation request. The label can also be used in a FormFieldGenerator to specify the… */
	label?: string;
	/** URL for an external document to add to the agreement */
	urlFileInfo?: AdobeSignURLFileInfoInput;
};

export type AdobeSignAgreementRestartInfoInput = {
	/** Message explaining the reason for the agreement restart */
	message: string;
};

export type AdobeSignAgreementSettingsInfoInput = {
	/** True if the Agreement sender had HIPAA protections enabled for their agreements at the time the agreement was created. */
	hipaaEnabled?: boolean;
	/** if false, the user will not be permitted to modify the set of files being sent out for signature, defaults to true. */
	canEditFiles?: boolean;
	/** if false, the user will not be allowed to modify any agreement settings. defaults to true. */
	canEditAgreementSettings?: boolean;
	/** if false, the user will not be allowed to modify electronic seal, defaults to true. */
	canEditElectronicSeals?: boolean;
};

/** Information required for generating form fields relative to text content within the agreement documents */
export type AdobeSignAnchorTextInfoInput = {
	/** Text to search for to generate form fields relative to */
	anchorText: string;
	/** Information on the relative location to generate form fields */
	anchoredFormFieldLocation: AdobeSignAnchoredFormFieldLocationInput;
	/** An array of page numbers of the combined document to search for anchored text to generate form fields on. If the fileInfoLabel is specified, the page numbers are relative to that specific input document */
	pages?: Array<AdobeSignJsonValue>;
	/** The FileInfo label of a specific FileInfo to search. By default, all documents will be searched */
	fileInfoLabel?: string;
};

/** Location information for placing generated form fields relative to the location of text content found within the agreement documents */
export type AdobeSignAnchoredFormFieldLocationInput = {
	/** The x offset from the anchor text to the form field in default user space units */
	offsetX?: AdobeSignJsonValue;
	/** The y offset from the anchor text to the form field in default user space units */
	offsetY?: AdobeSignJsonValue;
	/** The generated form field width in default user space units */
	width: AdobeSignJsonValue;
	/** The generated form field height in default user space units */
	height: AdobeSignJsonValue;
};

export type AdobeSignBooleanSettingInfoInput = {
	/** True if setting is inherited from its group or account value. */
	inherited?: boolean;
	/** Value of the setting. */
	value?: boolean;
};

export type AdobeSignBulkInfoInput = {
	/** The source for the bulk participants. - FILE: to reference file with participant defined in the ChildAgreementsInfo object. */
	source: 'FILE';
};

export type AdobeSignBulkParticipantInfoInput = {
	/** Email of the participant. Currently only supports sender email. */
	email: string;
};

export type AdobeSignBulkParticipantSetInfoInput = {
	/** Information about the send participants. */
	membersInfo?: Array<AdobeSignBulkParticipantInfoInput>;
	/** Role assumed by members in the set. If this is in response for bulk send created with new CSV format, this information is irrelevant. */
	role:
		| 'SIGNER'
		| 'APPROVER'
		| 'FORM_FILLER'
		| 'ACCEPTOR'
		| 'CERTIFIED_RECIPIENT';
	/** Info about the bulk participants corresponding to each child agreement of the bulk send */
	bulkInfo?: AdobeSignBulkInfoInput;
	/** Index indicating position at which signing group needs to sign.Signing group to sign at first place is assigned a 1 index. Different signingOrder specified in input should form a valid consecutive increasing sequence of integers. Otherwise signing order will be considered invalid. */
	order: number;
};

export type AdobeSignChildAgreementsInfoInput = {
	/** File info containing per child agreement information of bulk send. */
	fileInfo: AdobeSignMegaSignChildAgreementsFileInfoInput;
};

export type AdobeSignDateRangeInput = {
	/** The minimum allowed date-time that is allowed in the result set. Values for each range field must adhere to the ISO-8601 standard. Range terms can be defined as less-than/greater-than or min/max. If terms are mixed the JSON will be considered malformed. */
	min?: string;
	/** The maximum allowed date-time that is allowed in the result set. Values for each range field must adhere to the ISO-8601 standard. Range terms can be defined as less-than/greater-than or min/max. If terms are mixed the JSON will be considered malformed. */
	max?: string;
	/** The minimum allowed date-time that is allowed in the result set. Values for each range field must adhere to the ISO-8601 standard. Range terms can be defined as less-than/greater-than or min/max. If terms are mixed the JSON will be considered malformed. */
	lt?: string;
	/** The maximum allowed date-time that is allowed in the result set. Values for each range field must adhere to the ISO-8601 standard. Range terms can be defined as less-than/greater-than or min/max. If terms are mixed the JSON will be considered malformed. */
	gt?: string;
};

export type AdobeSignDateRangeFilterInput = {
	/** Unique identifier of the user this agreement view is associated with. */
	range: AdobeSignDateRangeInput;
};

export type AdobeSignDelegatedParticipantInfoInput = {
	/** The phoneInfo required for the participant to send agreement URL via SMS */
	phoneDeliveryInfo?: AdobeSignPhoneDeliveryInfoInput;
	/** The full name of the delegatee, if available. */
	fullName?: string;
	/** Email of the participant. In case of modifying a participant set (PUT) this is a required field. In case of GET, this is the required field and will always be returned unless it is a fax workflow (legacy agreements) that were created using fax as input */
	email: string;
	/** Security options that apply to the participant. */
	securityOption: AdobeSignDelegatedParticipantSecurityOptionInput;
};

export type AdobeSignDelegatedParticipantSecurityOptionInput = {
	/** The phoneInfo required for the participant to view and sign the document */
	phoneInfo?: AdobeSignPhoneInfoInput;
};

export type AdobeSignDeleteAgreementSharesInfoInput = {
	/** The list of participant ID's associated with the share deletions. */
	participationId: string;
};

export type AdobeSignDigAuthInfoInput = {
	/** Digital Identity Gateway LoginHint. This will be used for Digital Identity Gateway Authentication when present. Must be 255 characters or less. */
	loginHint?: string;
	/** Digital Identity Gateway Provider Id. When replacing a participant that has DIG_ID authentication specified, you must supply a provider id for the new participant. */
	providerId: string;
	/** Digital Identity Gateway Provider Description. This will be ignored as part of POST or PUT calls. */
	providerDesc?: string;
	/** Digital Identity Gateway Provider Name. This will be ignored as part of POST or PUT calls. */
	providerName?: string;
};

export type AdobeSignDocumentInput = {
	/** Number of pages in the document */
	numPages: number;
	/** The date the document was created */
	createdDate: AdobeSignJsonValue;
	/** Final document size in bytes */
	fileSize?: AdobeSignJsonValue;
	/** Name of the original document uploaded. This is returned in GET but not accepted back in PUT */
	name?: string;
	/** ID of the document. In case of PUT call, this is the only field that is accepted in Document structure. Name and mimeType are ignored in case of PUT call */
	id: string;
	/** Label of the document */
	label: string;
	/** mimeType of the original file. This is returned in GET but not accepted back in PUT */
	mimeType?: string;
};

export type AdobeSignEmailOptionInput = {
	/** Specify emails to be sent to different participants at different steps of the agreement process. Note: ALL means emails for the events will be sent to all participants. NONE means emails for the events will not be sent to any participant */
	sendOptions?: AdobeSignSendOptionsInput;
};

export type AdobeSignExternalIdInput = {
	/** An arbitrary value from your system, which can be specified at sending time and then later returned or queried. Note: the externalId value is visible to all participants through the API, so should not be used to contain a sensitive token. */
	id?: string;
};

export type AdobeSignFileInfoInput = {
	/** Indicates that this document needs to be notarized */
	notarize?: boolean;
	/** ID for a transient document that will be added to the agreement */
	transientDocumentId?: string;
	/** ID for an existing Library document that will be added to the agreement */
	libraryDocumentId?: string;
	/** URL for an external document to add to the agreement */
	urlFileInfo?: AdobeSignURLFileInfoInput;
};

export type AdobeSignFileInfoLibraryDocumentInput = {
	/** Indicates that this document needs to be notarized */
	notarize?: boolean;
	/** ID for a transient document that will be added to the library document */
	transientDocumentId?: string;
	/** ID for a agreement that will be added to the library document */
	agreementId?: string;
	/** URL for an external document to add to the library document */
	urlFileInfo?: AdobeSignURLFileInfoInput;
};

/** A form field for an agreement. */
export type AdobeSignFormFieldInput = {
	/** The type of radio button (if field is radio button, identified by inputType). */
	radioCheckType?: 'CIRCLE' | 'CHECK' | 'CROSS' | 'DIAMOND' | 'SQUARE' | 'STAR';
	/** Color of the border of the field in RGB or HEX format */
	borderColor?: string;
	/** Expression to calculate value of the form field */
	valueExpression?: string;
	/** Text to mask the masked form field */
	maskingText?: string;
	/** Default value of the form field */
	defaultValue?: string;
	/** true if the input entered by the signer has to be masked (like password), false if it shouldn't be */
	masked?: boolean;
	/** Minimum length of the input text field in terms of no. of characters */
	minLength?: number;
	/** Origin of Form Field */
	origin?: 'AUTHORED' | 'GENERATED' | 'IMPORTED';
	/** Tooltip text for the form field */
	tooltip?: string;
	/** Text values which are hidden in a drop down form field */
	hiddenOptions?: Array<string>;
	/** true if it is a mandatory field to be filled by the signer, else false */
	required?: boolean;
	/** Further data for validating input with regards to the field's specified format. The contents and interpretation of formatData depends on the value of validation. */
	validationData?: string;
	/** Lower bound of the number that can be entered by the signer */
	minValue?: number;
	/** Width of the border of the field in default user space units */
	borderWidth?: number;
	/** For web form text fields only - true if the default value may come from the URL, else false */
	urlOverridable?: boolean;
	/** A currency ISO code. Only applicable for payment form fields. Should be one of the currencies supported in the payment integration merchant accounts. */
	currency?: string;
	/** Input type of the form field */
	inputType?:
		| 'TEXT_FIELD'
		| 'MULTILINE'
		| 'PASSWORD'
		| 'RADIO'
		| 'CHECKBOX'
		| 'DROP_DOWN'
		| 'LISTBOX'
		| 'SIGNATURE'
		| 'PDF_SIGNATURE'
		| 'BUTTON'
		| 'BLOCK'
		| 'FILE_CHOOSER'
		| 'COMB'
		| 'INLINE_IMAGE'
		| 'UNSUPPORTED';
	/** Style of the border of the field. */
	borderStyle?: 'SOLID' | 'DASHED' | 'BEVELED' | 'INSET' | 'UNDERLINE';
	/** true if this field's value is calculated from an expression, else false */
	calculated?: boolean;
	/** Content Type of the form field. */
	contentType?:
		| 'DATA'
		| 'SIGNATURE_BLOCK'
		| 'SIGNATURE'
		| 'SIGNER_NAME'
		| 'SIGNER_FIRST_NAME'
		| 'SIGNER_LAST_NAME'
		| 'SIGNER_INITIALS'
		| 'SIGNER_EMAIL'
		| 'SIGNER_TITLE'
		| 'SIGNER_COMPANY'
		| 'SIGNATURE_DATE'
		| 'AGREEMENT_NAME'
		| 'AGREEMENT_MESSAGE'
		| 'TRANSACTION_ID'
		| 'SIGNATURE_STAMP'
		| 'PAYMENT'
		| 'DIGITAL_SIGNATURE'
		| 'CALC';
	/** Rule for validating the field value. */
	validation?:
		| 'NONE'
		| 'STRING'
		| 'NUMBER'
		| 'DATE'
		| 'DATE_CUSTOM'
		| 'TIME'
		| 'ZIP'
		| 'PHONE'
		| 'SOCIAL_SEC'
		| 'EMAIL'
		| 'CURRENCY'
		| 'PERCENT'
		| 'FORMULA'
		| 'CUSTOM'
		| 'XFA_PICTURE';
	/** Display label attached to the field */
	displayLabel?: string;
	/** Hyperlink-specific data (e.g. as url, link type) */
	hyperlink?: AdobeSignFormFieldHyperlinkInput;
	/** Background color of the form field in RGB or HEX format */
	backgroundColor?: string;
	/** If set to false, then the form field is hidden. Otherwise, it is visible. */
	visible?: boolean;
	/** Format type of the text field. */
	displayFormatType?: 'DEFAULT' | 'DATE' | 'NUMBER';
	/** Upper bound of the number that can be entered by the signer */
	maxValue?: number;
	/** Error message to be shown to the signer if filled value doesn't match the validations of the form field */
	validationErrMsg?: string;
	/** Format of the value of the field to be displayed based on the displayFormatType property. */
	displayFormat?: string;
	/** Text values which are visible in a drop down form field */
	visibleOptions?: Array<string>;
	/** true if it is a read-only field, else false */
	readOnly?: boolean;
	/** Font name of the form field */
	fontName?: string;
	/** A predicate (or set of predicates) that determines whether this field is visible and enabled. */
	conditionalAction?: AdobeSignFormFieldConditionalActionInput;
	/** The name of the form field */
	name: string;
	/** Font size of the form field in points */
	fontSize?: number;
	/** All locations in a document where the form field is placed */
	locations: Array<AdobeSignFormFieldLocationInput>;
	/** Who the field is assigned to. Valid values are a participant set id, null, "NOBODY", "PREFILL" or "EVERYONE". If set to a participant set id, then any member of that participant set may fill out the field. A participant id associated with a participant whose role is HOST is not valid. "NOBODY"… */
	assignee?: string;
	/** Alignment of the text. */
	alignment?: 'LEFT' | 'RIGHT' | 'CENTER';
	/** Font color of the form field in RGB or HEX format */
	fontColor?: string;
	/** Maximum length of the input text field in terms of no. of characters */
	maxLength?: number;
};

/** A predicate used to determine whether the condtion succeeds */
export type AdobeSignFormFieldConditionPredicateInput = {
	/** Name of the field whose value is the basis of predicate */
	fieldName?: string;
	/** Value to compare against the value of the predicate's form field, using the specified operator */
	value?: string;
	/** Operator to be applied on the value of the predicate field. */
	operator?:
		| 'EQUALS'
		| 'NOT_EQUALS'
		| 'LESS_THAN'
		| 'LESS_THAN_EQUALS'
		| 'GREATER_THAN'
		| 'GREATER_THAN_EQUALS'
		| 'IN'
		| 'NOT_IN'
		| 'CONTAINS'
		| 'NOT_CONTAINS';
	/** Index of the location of the form field used in the predicate */
	fieldLocationIndex?: number;
};

/** Conditional actions to perfom on this form field. */
export type AdobeSignFormFieldConditionalActionInput = {
	/** The predicates to be evaluated in order to determine whether this condition is true */
	predicates?: Array<AdobeSignFormFieldConditionPredicateInput>;
	/** It indicates if any one of the conditions or all of them have to be true. */
	anyOrAll?: 'ALL' | 'ANY';
	/** Action to show/hide the form field is to be taken on the basis of evaluation of conditions. */
	action?: 'SHOW' | 'HIDE' | 'DISABLE' | 'ENABLE';
};

/** The descriptive attributes of a form field. */
export type AdobeSignFormFieldDescriptionInput = {
	/** The type of radio button (if field is radio button, identified by inputType). */
	radioCheckType?: 'CIRCLE' | 'CHECK' | 'CROSS' | 'DIAMOND' | 'SQUARE' | 'STAR';
	/** Color of the border of the field in RGB or HEX format */
	borderColor?: string;
	/** Expression to calculate value of the form field */
	valueExpression?: string;
	/** Text to mask the masked form field */
	maskingText?: string;
	/** Default value of the form field */
	defaultValue?: string;
	/** true if the input entered by the signer has to be masked (like password), false if it shouldn't be */
	masked?: boolean;
	/** Minimum length of the input text field in terms of no. of characters */
	minLength?: number;
	/** Origin of Form Field */
	origin?: 'AUTHORED' | 'GENERATED' | 'IMPORTED';
	/** Tooltip text for the form field */
	tooltip?: string;
	/** Text values which are hidden in a drop down form field */
	hiddenOptions?: Array<string>;
	/** true if it is a mandatory field to be filled by the signer, else false */
	required?: boolean;
	/** Further data for validating input with regards to the field's specified format. The contents and interpretation of formatData depends on the value of validation. */
	validationData?: string;
	/** Lower bound of the number that can be entered by the signer */
	minValue?: number;
	/** Width of the border of the field in default user space units */
	borderWidth?: number;
	/** For web form text fields only - true if the default value may come from the URL, else false */
	urlOverridable?: boolean;
	/** A currency ISO code. Only applicable for payment form fields. Should be one of the currencies supported in the payment integration merchant accounts. */
	currency?: string;
	/** Input type of the form field */
	inputType?:
		| 'TEXT_FIELD'
		| 'MULTILINE'
		| 'PASSWORD'
		| 'RADIO'
		| 'CHECKBOX'
		| 'DROP_DOWN'
		| 'LISTBOX'
		| 'SIGNATURE'
		| 'PDF_SIGNATURE'
		| 'BUTTON'
		| 'BLOCK'
		| 'FILE_CHOOSER'
		| 'COMB'
		| 'INLINE_IMAGE'
		| 'UNSUPPORTED';
	/** Style of the border of the field. */
	borderStyle?: 'SOLID' | 'DASHED' | 'BEVELED' | 'INSET' | 'UNDERLINE';
	/** true if this field's value is calculated from an expression, else false */
	calculated?: boolean;
	/** Content Type of the form field. */
	contentType?:
		| 'DATA'
		| 'SIGNATURE_BLOCK'
		| 'SIGNATURE'
		| 'SIGNER_NAME'
		| 'SIGNER_FIRST_NAME'
		| 'SIGNER_LAST_NAME'
		| 'SIGNER_INITIALS'
		| 'SIGNER_EMAIL'
		| 'SIGNER_TITLE'
		| 'SIGNER_COMPANY'
		| 'SIGNATURE_DATE'
		| 'AGREEMENT_NAME'
		| 'AGREEMENT_MESSAGE'
		| 'TRANSACTION_ID'
		| 'SIGNATURE_STAMP'
		| 'PAYMENT'
		| 'DIGITAL_SIGNATURE'
		| 'CALC';
	/** Rule for validating the field value. */
	validation?:
		| 'NONE'
		| 'STRING'
		| 'NUMBER'
		| 'DATE'
		| 'DATE_CUSTOM'
		| 'TIME'
		| 'ZIP'
		| 'PHONE'
		| 'SOCIAL_SEC'
		| 'EMAIL'
		| 'CURRENCY'
		| 'PERCENT'
		| 'FORMULA'
		| 'CUSTOM'
		| 'XFA_PICTURE';
	/** Display label attached to the field */
	displayLabel?: string;
	/** Hyperlink-specific data (e.g. as url, link type) */
	hyperlink?: AdobeSignFormFieldHyperlinkInput;
	/** Background color of the form field in RGB or HEX format */
	backgroundColor?: string;
	/** If set to false, then the form field is hidden. Otherwise, it is visible. */
	visible?: boolean;
	/** Format type of the text field. */
	displayFormatType?: 'DEFAULT' | 'DATE' | 'NUMBER';
	/** Upper bound of the number that can be entered by the signer */
	maxValue?: number;
	/** Error message to be shown to the signer if filled value doesn't match the validations of the form field */
	validationErrMsg?: string;
	/** Format of the value of the field to be displayed based on the displayFormatType property. */
	displayFormat?: string;
	/** Text values which are visible in a drop down form field */
	visibleOptions?: Array<string>;
	/** true if it is a read-only field, else false */
	readOnly?: boolean;
	/** Font name of the form field */
	fontName?: string;
	/** A predicate (or set of predicates) that determines whether this field is visible and enabled. */
	conditionalAction?: AdobeSignFormFieldConditionalActionInput;
	/** Font size of the form field in points */
	fontSize?: number;
	/** Alignment of the text. */
	alignment?: 'LEFT' | 'RIGHT' | 'CENTER';
	/** Font color of the form field in RGB or HEX format */
	fontColor?: string;
	/** Maximum length of the input text field in terms of no. of characters */
	maxLength?: number;
};

/** Form Field Generator providing information for generating form fields relative to text in the content of the agreement documents */
export type AdobeSignFormFieldGeneratorInput = {
	/** The prefix name of each generated form field */
	formFieldNamePrefix: string;
	/** The name of the participant set to assign the generated form field with */
	participantSetName: string;
	/** The description of the form field to generate */
	formFieldDescription: AdobeSignFormFieldDescriptionInput;
	/** Anchored text and associated information used to generate form fields relative to */
	anchorTextInfo?: AdobeSignAnchorTextInfoInput;
	/** The type of form field generator, default ANCHOR_TEXT */
	generatorType: 'ANCHOR_TEXT';
	/** By default duplicate generated form fields will be linked as references unless linked is false in which case unique form fields will be created */
	linked?: boolean;
};

/** Defines a group for a set of form fields. */
export type AdobeSignFormFieldGroupInput = {
	/** Validation rule applicable for the group. */
	validationRule: AdobeSignFormFieldGroupValidationRuleInput;
	/** List of form field names which are to be grouped. */
	fieldNames: Array<string>;
	/** Name for the form field group. */
	name: string;
};

/** Validation rule applicable for the group. At least one of minSelection or maxSelection should be specified. */
export type AdobeSignFormFieldGroupValidationRuleInput = {
	/** Minimum number of fields to select for action in the group. */
	minSelection?: number;
	/** Maximum number of fields to select for action in the group. */
	maxSelection?: number;
};

/** Hyperlink-specific data for hyperlink form fields */
export type AdobeSignFormFieldHyperlinkInput = {
	/** Type of link in an agreement. */
	linkType?: 'INTERNAL' | 'EXTERNAL' | 'FROM_TEXT';
	/** Location on the document pointed by the link in case of INTERNAL type link */
	documentLocation?: AdobeSignFormFieldLocationInput;
	/** URL, in case of EXTERNAL type link */
	url?: string;
};

/** Location information for form fields */
export type AdobeSignFormFieldLocationInput = {
	/** Number of the page where form field has to be placed, starting from 1. */
	pageNumber: number;
	/** No. of default user space units from bottom of the page for form field placement */
	top: number;
	/** No. of default user space units from left of the page for form field placement */
	left: number;
	/** Width of the form field in default user space units */
	width: number;
	/** Height of the form field in default user space units */
	height: number;
};

export type AdobeSignIdentityCheckInfoInput = {
	/** Email matching details of the participant for the identity check */
	emailMatch?: AdobeSignEmailMatchInput;
	/** Name matching details of the participant for the identity check */
	nameMatch?: AdobeSignNameMatchInput;
};

export type AdobeSignMegaSignCcInfoInput = {
	/** Email of the CC participant of the bulk send. */
	email?: string;
};

export type AdobeSignMegaSignChildAgreementsFileInfoInput = {
	/** Transient id of the input file which contains participantSetsInfos. Currently only csv format is suppported. More details about CSV format here */
	transientDocumentId: string;
	/** Input type through which participantSetsInfos will be provided. Whichever input type is provided, the values should be provided in its corresponding value object. Currently we are supporting CSV file format for providing Send in Bulk child recipients. */
	fileType: 'CSV';
	/** id of the file containg information about the existing childAgreementsInfo associated with the bulk send. Will be ignored in POST and PUT calls and in the case of GET call, this is the only thing that will be returned. The content of the file can be fetched through GET… */
	childAgreementsInfoFileId?: string;
};

/** A form field for an agreement. */
export type AdobeSignMegaSignFormFieldInput = {
	/** The type of radio button (if field is radio button, identified by inputType). */
	radioCheckType?: 'CIRCLE' | 'CHECK' | 'CROSS' | 'DIAMOND' | 'SQUARE' | 'STAR';
	/** Color of the border of the field in RGB or HEX format */
	borderColor?: string;
	/** Expression to calculate value of the form field */
	valueExpression?: string;
	/** Text to mask the masked form field */
	maskingText?: string;
	/** Default value of the form field */
	defaultValue?: string;
	/** true if the input entered by the signer has to be masked (like password), false if it shouldn't be */
	masked?: boolean;
	/** Minimum length of the input text field in terms of no. of characters */
	minLength?: number;
	/** Origin of Form Field */
	origin?: 'AUTHORED' | 'GENERATED' | 'IMPORTED';
	/** Tooltip text for the form field */
	tooltip?: string;
	/** Text values which are hidden in a drop down form field */
	hiddenOptions?: Array<string>;
	/** true if it is a mandatory field to be filled by the signer, else false */
	required?: boolean;
	/** Further data for validating input with regards to the field's specified format. The contents and interpretation of formatData depends on the value of validation. */
	validationData?: string;
	/** Lower bound of the number that can be entered by the signer */
	minValue?: number;
	/** Width of the border of the field in default user space units */
	borderWidth?: number;
	/** For web form text fields only - true if the default value may come from the URL, else false */
	urlOverridable?: boolean;
	/** A currency ISO code. Only applicable for payment form fields. Should be one of the currencies supported in the payment integration merchant accounts. */
	currency?: string;
	/** Input type of the form field */
	inputType?:
		| 'TEXT_FIELD'
		| 'MULTILINE'
		| 'PASSWORD'
		| 'RADIO'
		| 'CHECKBOX'
		| 'DROP_DOWN'
		| 'LISTBOX'
		| 'SIGNATURE'
		| 'PDF_SIGNATURE'
		| 'BUTTON'
		| 'BLOCK'
		| 'FILE_CHOOSER'
		| 'COMB'
		| 'INLINE_IMAGE'
		| 'UNSUPPORTED';
	/** Style of the border of the field. */
	borderStyle?: 'SOLID' | 'DASHED' | 'BEVELED' | 'INSET' | 'UNDERLINE';
	/** true if this field's value is calculated from an expression, else false */
	calculated?: boolean;
	/** Content Type of the form field. */
	contentType?:
		| 'DATA'
		| 'SIGNATURE_BLOCK'
		| 'SIGNATURE'
		| 'SIGNER_NAME'
		| 'SIGNER_FIRST_NAME'
		| 'SIGNER_LAST_NAME'
		| 'SIGNER_INITIALS'
		| 'SIGNER_EMAIL'
		| 'SIGNER_TITLE'
		| 'SIGNER_COMPANY'
		| 'SIGNATURE_DATE'
		| 'AGREEMENT_NAME'
		| 'AGREEMENT_MESSAGE'
		| 'TRANSACTION_ID'
		| 'SIGNATURE_STAMP'
		| 'PAYMENT'
		| 'DIGITAL_SIGNATURE'
		| 'CALC';
	/** Rule for validating the field value. */
	validation?:
		| 'NONE'
		| 'STRING'
		| 'NUMBER'
		| 'DATE'
		| 'DATE_CUSTOM'
		| 'TIME'
		| 'ZIP'
		| 'PHONE'
		| 'SOCIAL_SEC'
		| 'EMAIL'
		| 'CURRENCY'
		| 'PERCENT'
		| 'FORMULA'
		| 'CUSTOM'
		| 'XFA_PICTURE';
	/** Display label attached to the field */
	displayLabel?: string;
	/** Hyperlink-specific data (e.g. as url, link type) */
	hyperlink?: AdobeSignFormFieldHyperlinkInput;
	/** Background color of the form field in RGB or HEX format */
	backgroundColor?: string;
	/** If set to false, then the form field is hidden. Otherwise, it is visible. */
	visible?: boolean;
	/** Format type of the text field. */
	displayFormatType?: 'DEFAULT' | 'DATE' | 'NUMBER';
	/** Upper bound of the number that can be entered by the signer */
	maxValue?: number;
	/** Error message to be shown to the signer if filled value doesn't match the validations of the form field */
	validationErrMsg?: string;
	/** Format of the value of the field to be displayed based on the displayFormatType property. */
	displayFormat?: string;
	/** Text values which are visible in a drop down form field */
	visibleOptions?: Array<string>;
	/** true if it is a read-only field, else false */
	readOnly?: boolean;
	/** Font name of the form field */
	fontName?: string;
	/** A predicate (or set of predicates) that determines whether this field is visible and enabled. */
	conditionalAction?: AdobeSignFormFieldConditionalActionInput;
	/** The name of the form field */
	name: string;
	/** Font size of the form field in points */
	fontSize?: number;
	/** All locations in a document where the form field is placed */
	locations: Array<AdobeSignFormFieldLocationInput>;
	/** Who the field is assigned to. Valid values are a participant set id, null, "SIGNER", "SENDER", "NOBODY", "PREFILL" or "EVERYONE". If "SENDER" is specified, Sender Signs First/Last must also be defined (Sender is also a Signer of the bulk send). If set to a participant set id, then any member of… */
	assignee?: string;
	/** Alignment of the text. */
	alignment?: 'LEFT' | 'RIGHT' | 'CENTER';
	/** Font color of the form field in RGB or HEX format */
	fontColor?: string;
	/** Maximum length of the input text field in terms of no. of characters */
	maxLength?: number;
};

export type AdobeSignMegaSignSecurityOptionInput = {
	/** The authentication method for the participants to have access to view and sign the document. */
	externalAuthenticationMethod: 'NONE' | 'KBA' | 'PASSWORD' | 'ADOBE_SIGN';
	/** The Content Protection Preference will be used to secure the view of the PDF document. It is an optional field */
	contentProtectionPreference?: AdobeSignContentProtectionPreferencesInput;
	/** The authentication method for the participants to have access to view and sign the document. */
	internalAuthenticationMethod: 'NONE' | 'KBA' | 'PASSWORD' | 'ADOBE_SIGN';
	/** The secondary password that will be used to protect signing the document for internal signers. Note that Acrobat Sign will never show this password to anyone, so you will need to separately communicate it to any relevant parties. This password is applied only if password protection is specified… */
	externalPassword?: string;
	/** The secondary password that will be used to protect signing the document for external signers. Note that Acrobat Sign will never show this password to anyone, so you will need to separately communicate it to any relevant parties. This password is applied only if password protection is specified… */
	internalPassword?: string;
	/** The secondary password that will be used to secure the PDF document. Note that Acrobat Sign will never show this password to anyone, so you will need to separately communicate it to any relevant parties */
	openPassword?: string;
};

export type AdobeSignMergefieldInfoInput = {
	/** The name of the field */
	fieldName: string;
	/** The default value of the field */
	defaultValue: string;
};

export type AdobeSignNameInfoInput = {
	/** Recipient's first name */
	firstName?: string;
	/** Recipient's last name */
	lastName?: string;
};

/** Additional information for agreements that require notarization */
export type AdobeSignNotaryInfoInput = {
	/** Notes for the notary session. */
	note?: string;
	/** Email address of provided notary when the notaryType is BYON_NOTARY */
	notaryEmail?: string;
	/** PROVIDER_NOTARY: Notary is provided by the notary provider BYON_NOTARY: In house Notary is provided by the customer */
	notaryType?: 'PROVIDER_NOTARY' | 'BYON_NOTARY';
	/** A proposed appointment time specified using the yyyy-MM-dd'T'HH:mm:ssZ format. */
	appointment?: string;
	/** BY_SENDER: When the notarization provider provides the notary and the notary fee will be paid by the sender BY_SIGNER: When the notarization provider provides the notary and the notary fee will be paid by the signer */
	payment?: 'BY_SENDER' | 'BY_SIGNER';
};

export type AdobeSignOfflineDeviceInfoInput = {
	/** Device Description */
	deviceDescription: string;
	/** Application Description */
	applicationDescription: string;
	/** The device local time. The device time provided should not be before 30 days of current date.Format should be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time, while 2016-02-25T13:46:19-05:00 represents the same time in EST */
	deviceTime?: string;
};

export type AdobeSignParticipantSecurityOptionInput = {
	/** The password required for the participant to view and sign the document. Note that Acrobat Sign will never show this password to anyone, so you will need to separately communicate it to any relevant parties. The password will not be returned in GET call. When replacing a participant that has… */
	password?: string;
	/** The authentication method for the participants to have access to view and sign the document. When replacing a participant that has PASSWORD or PHONE authentication specified, you must supply a password or phone number for the new participant, and you cannot change the authentication method */
	authenticationMethod:
		| 'NONE'
		| 'PASSWORD'
		| 'PHONE'
		| 'KBA'
		| 'WEB_IDENTITY'
		| 'ADOBE_SIGN'
		| 'GOV_ID'
		| 'DIG_ID'
		| 'EMAIL_OTP'
		| 'WHATSAPP';
	/** The authentication method of the notary participant to the notary */
	notaryAuthentication?: 'MULTI_FACTOR_AUTHENTICATION' | 'NONE';
	/** Digital Identity Gateway Provider information. */
	digAuthInfo?: AdobeSignDigAuthInfoInput;
	/** Recipient's full name */
	nameInfo?: AdobeSignNameInfoInput;
	/** The phoneInfo required for the participant to view and sign the document */
	phoneInfo?: AdobeSignPhoneInfoInput;
	/** Additional information required for the participant identity check */
	identityCheckInfo?: AdobeSignIdentityCheckInfoInput;
};

export type AdobeSignParticipantSetInfoInput = {
	/** Role assumed by all participants in the set (signer, approver etc.) */
	role:
		| 'SIGNER'
		| 'APPROVER'
		| 'ACCEPTOR'
		| 'CERTIFIED_RECIPIENT'
		| 'FORM_FILLER'
		| 'DELEGATE_TO_SIGNER'
		| 'DELEGATE_TO_APPROVER'
		| 'DELEGATE_TO_ACCEPTOR'
		| 'DELEGATE_TO_CERTIFIED_RECIPIENT'
		| 'DELEGATE_TO_FORM_FILLER'
		| 'NOTARY_SIGNER'
		| 'ELECTRONIC_SEALER'
		| 'WITNESS'
		| 'HOST'
		| 'IN_PERSON_SIGNER';
	/** The allowed signature types for participants in the set. */
	signatureInputTypes?: Array<'TYPED' | 'SCRIBBLE' | 'IMAGE'>;
	/** Notification types to disable for all members in this participant set. Currently applies only to email notifications; SMS and WhatsApp notifications are not affected. INITIAL: first notification when agreement is sent to participant for action (e.g., 'please sign' email). INTERMEDIATE: status… */
	disabledNotificationTypes?: Array<
		'INITIAL' | 'INTERMEDIATE' | 'FINAL' | 'CANCELLATION' | 'REMINDER'
	>;
	/** The unique label of a participant set. For custom workflows, label specified in the participation set should map it to the participation step in the custom workflow. */
	label?: string;
	/** Array of ParticipantInfo objects, containing participant-specific data (e.g. email). All participants in the array belong to the same set. Required, unless ParticipantSet has the ELECTRONIC_SEALER role. Email and/or phone delivery info field is expected. */
	memberInfos?: Array<AdobeSignParticipantSetMemberInfoInput>;
	/** When you enable limited document visibility (documentVisibilityEnabled), you can specify which file (fileInfo) should be made visible to which specific participant set. Specify one or more label values of a fileInfos element. Each signer participant sets must contain at least one required… */
	visiblePages?: Array<string>;
	/** Details of the participation who will provide the information of current participant. */
	providerParticipationInfo?: AdobeSignProviderParticipationInfoInput;
	/** ID of the sealing credential, which can be obtained through GET /autoseals call. */
	electronicSealId?: string;
	/** Name of the participant set (it can be empty, but if present it must be unique within a single agreement). Maximum no of characters in participant set name is restricted to 255 */
	name?: string;
	/** The unique identifier of the participant. This will be ignored as part of POST or PUT calls. The Id might be null in draft state */
	id?: string;
	/** Participant set's private message - all participants in the set will receive the same message */
	privateMessage?: string;
	/** Require recipient to sign agreement with digital signature */
	isDigitalSignatureRequired?: boolean;
	/** Index indicating position at which signing group needs to sign. Signing group to sign at first place is assigned a 1 index. Different signingOrder specified in input should form a valid consecutive increasing sequence of integers. Otherwise signingOrder will be considered invalid. Order for… */
	order: number;
};

export type AdobeSignParticipantSetMemberInfoInput = {
	/** The phoneInfo required for the participant to send agreement URL via SMS */
	phoneDeliveryInfo?: AdobeSignPhoneDeliveryInfoInput;
	/** Time in UTC when the form data for the participant is auto saved during signing. If provided in a POST or a PUT, it will be ignored. The data is only available to the sender when there is existing form data for the participant */
	formDataLastAutoSavedTime?: AdobeSignJsonValue;
	/** Recipient's full name */
	name?: string;
	/** Indicates if the data in the email field is valid email and can be used for sending emails */
	deliverableEmail?: boolean;
	/** The unique identifier of the participant. This will be ignored as part of POST or PUT calls. The Id might be null in draft state */
	id?: string;
	/** The isPrivate flag indicates whether a participant receives the agreement privately or not. */
	isPrivate?: boolean;
	/** The extended status of the participant. If provided in POST/PUT, it will be ignored */
	extendedStatus?: 'ACTIVE' | 'REPLACED' | 'REMOVED' | 'COMPLETED';
	/** Email of the participant. In case of creating new Agreements(POST/PUT), either email or phoneDeliveryInfo is required */
	email?: string;
	/** Security options that apply to the participant */
	securityOption?: AdobeSignParticipantSecurityOptionInput;
	/** The status of the participant. This cannot be changed as part of the PUT call. New participants will be ignored if added with status that is not ACTIVE. */
	status?: 'ACTIVE' | 'REPLACED';
};

export type AdobeSignPauseInfoInput = {
	/** An enum value indicating the reason for the pause. */
	reason: 'AUTH_EXHAUSTED' | 'AGREEMENT_EXPIRED';
	/** Timestamp (ISO 8601) when pause period ends */
	expiration: AdobeSignJsonValue;
	/** Secure participant Id. Present only if the cause of the pause was a participant. */
	triggeredBy?: string;
};

export type AdobeSignPhoneDeliveryInfoInput = {
	/** The country ISO Alpha-2 code required for the participant to which the agreement URL is sent via SMS */
	countryIsoCode?: string;
	/** The phone number required for the participant to which the agreement URL is sent via SMS. The phone number is required when phoneDeliveryInfo attribute is defined */
	phone?: string;
	/** The numeric country calling code (ISD code) required for the participant to which the agreement URL is sent via SMS */
	countryCode?: string;
	/** The notification method via which the agreement will get delivered using the phone number. The possible values are SMS and WHATSAPP. If none specified, defaults to SMS notification method */
	notificationMethod?: 'SMS' | 'WHATSAPP';
};

export type AdobeSignPhoneInfoInput = {
	/** The country ISO Alpha-2 code required for the participant to view and sign the document if authentication method is PHONE */
	countryIsoCode?: string;
	/** The phone number required for the participant to view and sign the document if authentication method is PHONE. When replacing a participant that has PHONE authentication specified, you must supply a phone number for the new participant. */
	phone?: string;
	/** The numeric country calling code (ISD code) required for the participant to view and sign the document if authentication type is PHONE */
	countryCode?: string;
};

export type AdobeSignPostSignOptionInput = {
	/** A publicly accessible url to which the user will be sent after successfully completing the signing process */
	redirectUrl?: string;
	/** The delay (in seconds) before the user is taken to the success page. If this value is greater than 0, the user will first see the standard Acrobat Sign success message, and then after a delay will be redirected to your success page */
	redirectDelay?: number;
};

export type AdobeSignProviderParticipantSetInfoInput = {
	/** It indicates whether it is mandatory or not for the provider participant to provide the details for the unknown participant */
	actionRequired: boolean;
	/** The description for the provider participant who is responsible to provide details like name, email for the unknown participant. */
	actionDescription?: string;
};

export type AdobeSignProviderParticipationInfoInput = {
	/** Participation set ID of provider participant (corresponding signer in case of witness, corresponding host in case of in-person-signer). Ignored as part of POST call */
	participationSetId?: string;
	/** Label of provider participant (corresponding signer in case of witness, corresponding host in case of in-person-signer. Ensure to have unique label across all signers to identify them uniquely.) */
	label?: string;
	/** Participation ID of provider participant (corresponding signer in case of witness, corresponding host in case of in-person-signer). Ignored as part of POST call */
	participationId?: string;
};

/** Enhanced redirect information for the specific page the user will be taken to after completing the signing process. redirectOptions should not be provided in offline agreement creation */
export type AdobeSignRedirectOptionInput = {
	/** The delay (in seconds) before the user gets redirected to the specific page associated with an action. If delay is not 0, then the user will first see the standard Acrobat Sign message, and then after the delay will be redirect to the specified page */
	delay?: number;
	/** The specific action that this redirect applies to. Allowed action is DECLINED : Participant has rejected the agreement. More actions to be added in a future release */
	action: 'DECLINED';
	/** The publicly accessible URL which the user will be redirected to */
	url: string;
};

export type AdobeSignSecurityOptionInput = {
	/** The Content Protection Preference will be used to secure the view of the PDF document. It is an optional field */
	contentProtectionPreference?: AdobeSignContentProtectionPreferencesInput;
	/** The secondary password that will be used to secure the PDF document. Note that Acrobat Sign will never show this password to anyone, so you will need to separately communicate it to any relevant parties */
	openPassword?: string;
};

export type AdobeSignSendOptionsInput = {
	/** Control notification mails for Agreement initiation events - ACTION_REQUESTED and CREATED */
	initEmails?: 'ALL' | 'NONE';
	/** Control notification mails for agreement-in-process events - DELEGATED, REPLACED */
	inFlightEmails?: 'ALL' | 'NONE';
	/** Control notification mails for agreement completion events - COMPLETED, CANCELLED, EXPIRED and REJECTED */
	completionEmails?: 'ALL' | 'NONE';
};

/** Setting Values to be updated */
export type AdobeSignSettingUpdateDataInfoInput = {
	/** True if the setting value is inherited. In which case, the value property is ignored. */
	inherited?: boolean;
	/** Name of the setting */
	name: string;
	/** Value of the setting. */
	value?: string;
};

export type AdobeSignSettingsInfoInput = {
	/** Can user only create agreeements using workflows by uploading a document upload that matches an identifier specified on the first page? */
	sendRestrictedToWorkflowsFromMatchText?: AdobeSignBooleanSettingInfoInput;
	/** Can user create multicast workflows? */
	canUseMulticastWorkflows?: AdobeSignBooleanSettingInfoInput;
	/** Can user only create agreeements using workflows? */
	sendRestrictedToWorkflows?: AdobeSignBooleanSettingInfoInput;
	/** Can user create library documents? */
	libaryDocumentCreationVisible?: AdobeSignBooleanSettingInfoInput;
	/** Does user have self signing workflow enabled? */
	canUseSelfSigningWorkflows?: AdobeSignBooleanSettingInfoInput;
	/** Can user send agreements for signature to others? */
	userCanSend?: AdobeSignBooleanSettingInfoInput;
	/** Can user create web forms? */
	widgetCreationVisible?: AdobeSignBooleanSettingInfoInput;
};

export type AdobeSignShareCreationInfoInput = {
	/** Optional message to the sharee */
	message?: string;
	/** The email address of the member with whom the agreement will be shared */
	email: string;
};

export type AdobeSignSharingGroupInfoInput = {
	/** Full name of the sharee. This will be ignored if provided in POST or PUT calls */
	shareeName?: string;
	/** Email of existing Acrobat Sign user in the same account as the API caller. */
	shareeEmail?: string;
	/** The unique identifier of the sharee. This will be ignored if provided in POST or PUT calls */
	shareeId?: string;
};

export type AdobeSignSharingInfoInput = {
	/** Full name of the sharee. This will be ignored if provided in POST or PUT calls */
	name?: string;
	/** The unique identifier of the sharee. This Id can be either Group ID or User ID */
	id: string;
	/** Sharee type. Only supports GROUP share. */
	type?: 'GROUP';
};

export type AdobeSignURLFileInfoInput = {
	/** The original system file name of the document being sent */
	name: string;
	/** The mime type of the referenced file, used to determine if the file can be accepted and the necessary conversion steps can be performed */
	mimeType: string;
	/** A publicly accessible URL for retrieving the raw file content */
	url: string;
};

export type AdobeSignUserGroupInfoInput = {
	/** List of some group membership settings. */
	settings?: AdobeSignSettingsInfoInput;
	/** Date group was created */
	createdDate?: AdobeSignJsonValue;
	/** True if user is group admin. */
	isGroupAdmin: boolean;
	/** True if the group is the user's primary group. */
	isPrimaryGroup: boolean;
	/** Name of the group. This will be ignored as part of PUT call. */
	name?: string;
	/** Unique identifier of the group */
	id: string;
	/** Status of the group membership */
	status: 'ACTIVE' | 'DELETED';
};

export type AdobeSignVaultingInfoInput = {
	/** For accounts set up for document vaulting and the option to enable per agreement, this determines whether the document is to be vaulted */
	enabled?: boolean;
};

export type AdobeSignWebhookAgreementEventsInput = {
	/** Determines whether agreement detailed info will be returned in the response payload */
	includeDetailedInfo?: boolean;
	/** Determines whether participants info will be returned in the response payload */
	includeParticipantsInfo?: boolean;
	/** Determines whether documents will be returned in webhook response payload. If set to true, signed document will be returned in base 64 encoded format in JSON when signing is complete */
	includeSignedDocuments?: boolean;
	/** Determines whether document info will be returned in the response payload */
	includeDocumentsInfo?: boolean;
};

export type AdobeSignWebhookConditionalParamsInput = {
	/** Conditional parameters for webhook web form events */
	webhookWidgetEvents?: AdobeSignWebhookWidgetEventsInput;
	/** Conditional parameters for webhook Send in Bulk events */
	webhookMegaSignEvents?: AdobeSignWebhookMegaSignEventsInput;
	/** Conditional parameters for webhook library document events */
	webhookLibraryDocumentEvents?: AdobeSignWebhookLibraryDocumentEventsInput;
	/** Conditional parameters for webhook agreement events */
	webhookAgreementEvents?: AdobeSignWebhookAgreementEventsInput;
};

export type AdobeSignWebhookLibraryDocumentEventsInput = {
	/** Determines whether agreement detailed info will be returned in the response payload */
	includeDetailedInfo?: boolean;
	/** Determines whether document info will be returned in the response payload */
	includeDocumentsInfo?: boolean;
};

export type AdobeSignWebhookMegaSignEventsInput = {
	/** Determines whether megaign detailed info will be returned in the response payload */
	includeDetailedInfo?: boolean;
};

export type AdobeSignWebhookProblemNotificationEmailsInput = {
	/** Email of existing Acrobat Sign user in the same account or group as the API caller */
	email?: string;
};

export type AdobeSignWebhookUrlInfoInput = {
	/** Info of webhook url */
	url: string;
};

export type AdobeSignWebhookWidgetEventsInput = {
	/** Determines whether agreement detailed info will be returned in the response payload */
	includeDetailedInfo?: boolean;
	/** Determines whether participants info will be returned in the response payload */
	includeParticipantsInfo?: boolean;
	/** Determines whether document info will be returned in the response payload */
	includeDocumentsInfo?: boolean;
};

export type AdobeSignWidgetAdditionalParticipationSetInfoInput = {
	/** Represents all the attributes related to the unknown participant and its provider. If it is defined then the participant will be treated as an unknown participant. */
	providerParticipantSetInfo?: AdobeSignProviderParticipantSetInfoInput;
	/** Role assumed by all participants in the set (signer, approver, etc.) Web Form First Participant will only have roles - Signer, Approver, Acceptor and Form Filler */
	role:
		| 'SIGNER'
		| 'DELEGATE_TO_SIGNER'
		| 'APPROVER'
		| 'DELEGATE_TO_APPROVER'
		| 'ACCEPTOR'
		| 'DELEGATE_TO_ACCEPTOR'
		| 'FORM_FILLER'
		| 'DELEGATE_TO_FORM_FILLER'
		| 'CERTIFIED_RECIPIENT'
		| 'DELEGATE_TO_CERTIFIED_RECIPIENT'
		| 'ELECTRONIC_SEALER';
	/** ID of the sealing credential, which can be obtained through GET /autoseals call. */
	electronicSealId?: string;
	/** Name of ParticipantSet (it can be empty, but needs not to be unique in a single agreement). Maximum no of characters in participant set name is restricted to 255. This cannot be changed as part of the PUT call. */
	name?: string;
	/** The unique identifier of the Web form participant. This will be ignored as part of POST or PUT calls.The Id might be null in draft state, */
	id?: string;
	/** Private message for the participants in the set */
	privateMessage?: string;
	/** Array of ParticipantInfo objects, containing participant-specific data (email, e.g.) for all the additional participants in the web form. If the email of the participant is unknown at the time of web form creation, the email should be left empty. Required, unless ParticipantSet has the… */
	memberInfos: Array<AdobeSignWidgetParticipantInfoInput>;
	/** Index indicating position at which signing group needs to sign. Additional participant to sign at first place is assigned a index of 1. Web Form participant should not have any order specified. Web Form participant should not have any email address and and can not have phone authentication… */
	order?: number;
};

export type AdobeSignWidgetCcInfoInput = {
	/** Private message for the CCs */
	privateMessage?: string;
	/** Email of the CC participant of the web form */
	email: string;
};

export type AdobeSignWidgetDetailedParticipantInfoInput = {
	/** True if the agreement is hidden for the user that is calling the API. Only returned if self is true. Ignored (not required) if modifying a participant (PUT). */
	hidden?: boolean;
	/** The isPrivate flag indicates whether a participant receives the agreement privately or not. */
	isPrivate?: boolean;
	/** The user ID of the participant. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	userId?: string;
	/** Security options that apply to the participant. */
	securityOption: AdobeSignWidgetParticipantSecurityOptionInput;
	/** The phoneInfo required for the participant to send agreement URL via SMS */
	phoneDeliveryInfo?: AdobeSignPhoneDeliveryInfoInput;
	/** The date when the participant was added. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	createdDate?: AdobeSignJsonValue;
	/** Time in UTC when the form data for the participant is auto saved during signing. If provided in a POST or a PUT, it will be ignored. The data is only available to the sender when there is existing form data for the participant */
	formDataLastAutoSavedTime?: AdobeSignJsonValue;
	/** The name of the participant, if available. Name is required for witness participants as part of the PUT call. */
	name?: string;
	/** True if this participant is the same user that is calling the API. Returned as part of Get. Ignored (not required) if modifying a participant set (PUT). */
	self?: boolean;
	/** The company of the participant, if available. This cannot be changed as part of the PUT call. */
	company?: string;
	/** Indicates if the data in the email field is valid email and can be used for sending emails */
	deliverableEmail?: boolean;
	/** The unique identifier of the participant. This will be returned as part of Get call. */
	id: string;
	/** Email of the participant. In case of modifying a participant set (PUT) this is a required field. In case of GET, this is the required field and will always be returned unless it is a fax workflow (legacy agreements) that were created using fax as input */
	email: string;
};

export type AdobeSignWidgetFileInfoInput = {
	/** Indicates that this document needs to be notarized */
	notarize?: boolean;
	/** ID for a transient document that will be added to the web form */
	transientDocumentId?: string;
	/** A document that is associated with the web form. This field cannot be provided in POST call. In case of GET call, this is the only field returned in the response */
	document?: AdobeSignDocumentInput;
	/** URL for an external document to add to the agreement */
	urlFileInfo?: AdobeSignURLFileInfoInput;
};

export type AdobeSignWidgetInActiveInfoInput = {
	/** Redirect the user to this URL when the web form is accessed. This is required if message is not provided. Both message and redirectUrl cannot be specified. */
	redirectUrl: string;
	/** Display this custom message to the user when the web form is accessed. Note that this can contain wiki markup to include clickable links in the message. This is required if redirectUrl is not provided. Both message and redirectUrl cannot be specified. */
	message: string;
};

export type AdobeSignWidgetParticipantInfoInput = {
	/** The phoneInfo required for the participant to send agreement URL via SMS */
	phoneDeliveryInfo?: AdobeSignPhoneDeliveryInfoInput;
	/** Time in UTC when the form data for the participant is auto saved during signing. If provided in a POST or a PUT, it will be ignored. The data is only available to the sender when there is existing form data for the participant */
	formDataLastAutoSavedTime?: AdobeSignJsonValue;
	/** Recipient's full name */
	name?: string;
	/** Indicates if the data in the email field is valid email and can be used for sending emails */
	deliverableEmail?: boolean;
	/** The unique identifier of the participant. This will be ignored as part of POST or PUT calls. The Id might be null in draft state */
	id?: string;
	/** The isPrivate flag indicates whether a participant receives the agreement privately or not. */
	isPrivate?: boolean;
	/** Email of the participant. It should be blank for the unknown participants. */
	email: string;
	/** Security options that apply to the participant */
	securityOption?: AdobeSignWidgetParticipantSecurityOptionInput;
};

export type AdobeSignWidgetParticipantSecurityOptionInput = {
	/** The password required for the participant to view and sign the document. Note that Acrobat Sign will never show this password to anyone, so you will need to separately communicate it to any relevant parties. The password will not be returned in GET call. When replacing a participant that has… */
	password?: string;
	/** The authentication method for the participants to have access to view and sign the document. When replacing a participant that has PASSWORD or PHONE authentication specified, you must supply a password or phone number for the new participant, and you cannot change the authentication method. For… */
	authenticationMethod:
		| 'NONE'
		| 'PASSWORD'
		| 'PHONE'
		| 'KBA'
		| 'WEB_IDENTITY'
		| 'ADOBE_SIGN'
		| 'DIG_ID'
		| 'EMAIL_OTP';
	/** The authentication method of the notary participant to the notary */
	notaryAuthentication?: 'MULTI_FACTOR_AUTHENTICATION' | 'NONE';
	/** Digital Identity Gateway Provider information. */
	digAuthInfo?: AdobeSignDigAuthInfoInput;
	/** Recipient's full name */
	nameInfo?: AdobeSignNameInfoInput;
	/** The phoneInfo required for the participant to view and sign the document */
	phoneInfo?: AdobeSignPhoneInfoInput;
	/** Additional information required for the participant identity check */
	identityCheckInfo?: AdobeSignIdentityCheckInfoInput;
};

export type AdobeSignWidgetParticipantSetInfoInput = {
	/** Role assumed by all participants in the set (signer, approver, etc.) Web Form First Participant will only have roles - Signer, Approver, Acceptor and Form Filler */
	role:
		| 'SIGNER'
		| 'DELEGATE_TO_SIGNER'
		| 'APPROVER'
		| 'DELEGATE_TO_APPROVER'
		| 'ACCEPTOR'
		| 'DELEGATE_TO_ACCEPTOR'
		| 'FORM_FILLER'
		| 'DELEGATE_TO_FORM_FILLER'
		| 'CERTIFIED_RECIPIENT'
		| 'DELEGATE_TO_CERTIFIED_RECIPIENT'
		| 'ELECTRONIC_SEALER';
	/** Array of ParticipantInfo objects, containing participant - specific data (email, e.g.). All participants in the array belong to the same set. Currently we are supporting only one member in the set. Since the email of the web form signer is unknown at the time of web form creation, the email… */
	memberInfos: Array<AdobeSignWidgetParticipantInfoInput>;
};

export type AdobeSignWidgetRedirectionInfoInput = {
	/** The delay (in seconds) before the user is taken to the resultant page. If this value is greater than 0, the user will first see the standard Acrobat Sign result message, and then after a delay will be redirected to your resultant page. Note that this parameter has no effect for embedded web… */
	delay?: number;
	/** If deframe is false, the resultant page will be shown inside the web form frame. If deframe is true, the resultant page will be shown in the full browser window. Note that in the case of embedded web forms, browser security restrictions do not permit automatic redirection in the full browser… */
	deframe?: boolean;
	/** A publicly accessible url to which the user will be sent after successfully completing the web form. If the URL you provide includes information that allows you to identify the specific transaction, such as your own unique identifier, you can use the browser request to this URL as a callback to… */
	url: string;
};

export type AdobeSignContentProtectionPreferencesInput = {
	/** Specifies the Content Protection Preference for External users you would like to request . The possible values are ENABLE : Enable Content Protection, DISABLE: Disable Content Protection */
	external?: 'ENABLE' | 'DISABLE';
	/** Specifies the Content Protection Preference for Internal users you would like to request . The possible values are ENABLE : Enable Content Protection, DISABLE: Disable Content Protection */
	internal?: 'ENABLE' | 'DISABLE';
};

export type AdobeSignEmailMatchInput = {
	/** Allow matching of custom alternate email of the participant for the email matching identity check */
	allowCustomAlternateEmail?: boolean;
	/** Allow registered alternate email of the participant for the email matching identity check */
	allowRegisteredAlternateEmail?: boolean;
	/** Alternate emails of the participant for the email matching identity check */
	alternateEmails?: Array<string>;
	/** Allow email matching of the participant for the email matching identity check */
	requireEmailMatching?: boolean;
};

export type AdobeSignNameMatchInput = {
	/** Criteria for the name matching identity check. */
	nameMatchCriteria?:
		| 'DISABLED'
		| 'EXACT'
		| 'PARTIAL_MINIMAL'
		| 'PARTIAL_MAXIMAL';
};

/** Account resource for the User */
export type AdobeSignAccount = {
	/** Date when the account was created. This is a server generated attributed and can not be provided in POST/PUT calls. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	created?: AdobeSignJsonValue | null;
	/** The provisioned type of the account. This is a server generated attributed and can not be provided in POST/PUT calls. */
	accountType?: string | null;
	/** The name which the account is known. This is a server generated attributed and can not be provided in POST/PUT calls. */
	name?: string | null;
	/** External id for the account */
	externalId?: string | null;
	/** The last date that the account information was updated. This is a server generated attributed and can not be provided in POST/PUT calls. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	modified?: AdobeSignJsonValue | null;
	/** The company associated with the account. This is a server generated attributed and can not be provided in POST/PUT calls. */
	company?: string | null;
	/** Identifier of the account. This is a server generated attributed and can not be provided in POST/PUT calls. */
	id?: string | null;
};

/** A JSON of one account event, null */
export type AdobeSignAccountEvent = {
	/** The date of the user event. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	date?: string | null;
	/** Identifier of the account. This is a server generated attributed and can not be provided in POST/PUT calls. */
	accountId?: string | null;
	/** Account admin user ID */
	adminUserId?: string | null;
	/** The identifier for the event. */
	accountEventId?: string | null;
	/** Type of account event */
	event?: string | null;
	/** The user ID of the signing participant. */
	userId?: string | null;
};

/** A JSON list of all account events */
export type AdobeSignAccountEventsList = {
	/** Pagination information for navigating through the response */
	page?: AdobeSignPageInfo | null;
	/** List of account events */
	accountEvents?: Array<AdobeSignAccountEvent> | null;
};

export type AdobeSignAccountSharerInfo = {
	/** A list of permissions given for this account sharing. */
	permissions?: Array<string> | null;
	/** Full name of this account sharer. */
	fullName?: string | null;
	/** A unique identifier of the user resource for REST APIs as issued by Acrobat Sign. */
	userId?: string | null;
	/** The email address of the user */
	email?: string | null;
};

/** Signing Reason resource for the Account */
export type AdobeSignAccountSigningReason = {
	/** Signing reason name. */
	name?: string | null;
	/** Signing reason identifier. */
	signingReasonId?: string | null;
	/** Signing reason text. */
	text?: string | null;
	/** Signing reason locale. */
	locale?: string | null;
};

/** List of Signing Reasons for the Account */
export type AdobeSignAccountSigningReasons = {
	/** List of account signing reasons */
	signingReasonList?: Array<AdobeSignAccountSigningReason> | null;
	/** Pagination information for navigating through the response */
	page?: AdobeSignPageInfo | null;
};

export type AdobeSignAgreementAgreement = {
	/** True if agreement is hidden for the user */
	hidden?: boolean | null;
	/** The display date for the agreement. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	displayDate?: string | null;
	/** Unique identifier of the group */
	groupId?: string | null;
	/** True if this is an e-sign document */
	esign?: boolean | null;
	/** Name of the Agreement */
	name?: string | null;
	/** The most relevant current user set for the agreement. It is typically the next signer if the agreement is from the current user, or the sender if received from another user */
	displayParticipantSetInfos?: Array<AdobeSignDisplayAgreementParticipantSetInfo> | null;
	/** A version ID which uniquely identifies the current version of the agreement */
	latestVersionId?: string | null;
	/** The unique identifier of the agreement.If provided in POST, it will simply be ignored */
	id?: string | null;
	/** The kind of agreement */
	type?: string | null;
	/** The parent id of a bulk send child *OR* the originating id of a web form agreement instance */
	parentId?: string | null;
	/** This is a server generated attribute which provides the detailed status of an agreement with respect to the apiCaller */
	status?: string | null;
};

export type AdobeSignAgreementAssetsResult = {
	/** ['SENDER' or 'CC' or 'SIGNER' or 'APPROVER' or 'FORM_FILLER' or 'ACCEPTOR' or 'CERTIFIED_RECIPIENT' or 'DELEGATE_TO_SIGNER' or 'DELEGATE_TO_APPROVER' or 'DELEGATE_TO_FORM_FILLER' or 'DELEGATE_TO_ACCEPTOR' or 'DELEGATE_TO_CERTIFIED_RECIPIENT' or 'NOTARY_SIGNER' or 'ELECTRONIC_SEALER' or 'HOST' or… */
	role?: Array<string> | null;
	/** True if agreement asset is hidden for the user. */
	hidden?: boolean | null;
	/** Unique identifier of the group associated with the owner of the view of the agreement asset. */
	groupId?: string | null;
	/** An arbitrary value from your system, which can be specified at sending time and then later returned or queried. */
	externalId?: string | null;
	/** ['DOCUMENT' or 'FORM_FIELD_LAYER']: The sub types of the agreement asset. Only agreement assets with type LIBRARY_TEMPLATE currently have this field populated. */
	subTypes?: Array<AdobeSignJsonValue> | null;
	/** ['AGREEMENT' or 'MEGASIGN_CHILD' or 'WIDGET_INSTANCE' or 'MEGASIGN_PARENT' or 'LIBRARY_TEMPLATE' or 'WIDGET']: The kind of the agreement asset. */
	type?: string | null;
	/** Unique identifier of the owner of the view of the agreement asset. */
	userId?: string | null;
	/** the parent id of a bulk send child *OR* the originating id of a web form agreement instance. */
	parentId?: string | null;
	/** List of all participants for the agreement asset except where the document view owner, i.e. API caller, is a participant. Fields related to the document view owner ('userId', 'groupId', 'role', 'status', 'hidden') and their role, if any, as participant are included at the top level of… */
	participantList?: Array<AdobeSignSearchResultParticipant> | null;
	/** The date on which the agreement asset was created. Format would be date-time with an offset from UTC/Greenwich in the ISO-8601 calendar system, such as 2007-12-03T10:15:30+01:00. */
	createdDate?: string | null;
	/** The last date the agreement was modified by user action (signing, canceling, etc.). The Modified value updates with every action until the agreement reaches a terminal status (Complete/Canceled/Expired). Format would be date-time with an offset from UTC/Greenwich in the ISO-8601 calendar system,… */
	modifiedDate?: string | null;
	/** Name of the agreement asset. */
	name?: string | null;
	/** The unique identifier of the agreement asset. */
	id?: string | null;
	/** The identifier of custom workflow which defines the routing path of an agreement. */
	workflowId?: string | null;
	/** The date on which the agreement asset expires and needs to be signed before it. Format would be date-time with an offset from UTC/Greenwich in the ISO-8601 calendar system, such as 2007-12-03T10:15:30+01:00. */
	expirationDate?: string | null;
	/** ['WAITING_FOR_MY_SIGNATURE' or 'WAITING_FOR_MY_APPROVAL' or 'WAITING_FOR_MY_DELEGATION' or 'WAITING_FOR_MY_ACKNOWLEDGEMENT' or 'WAITING_FOR_MY_ACCEPTANCE' or 'WAITING_FOR_MY_FORM_FILLING' or 'WAITING_FOR_MY_HOSTING' or 'WAITING_FOR_AUTHORING' or 'WAITING_FOR_PREFILL' or 'WAITING_FOR_REVISION' or… */
	status?: string | null;
};

export type AdobeSignAgreementAssetsResults = {
	/** An array of AgreementAssetsResult items. */
	agreementAssetsResultList?: Array<AdobeSignAgreementAssetsResult> | null;
	/** Total number of search results for AGREEMENT_ASSETS scope. */
	totalHits?: number | null;
	/** Pagination information for navigating through the response. */
	searchPageInfo?: AdobeSignSearchPageInfo | null;
	/** Status of the search response for AGREEMENT_ASSETS scope. */
	status?: AdobeSignSearchStatusInfo | null;
};

export type AdobeSignAgreementCcInfo = {
	/** When you enable limited document visibility (documentVisibilityEnabled), you can specify which file (fileInfo) should be made visible to which specific participant set. Specify one or more label values of a fileInfos element. Each signer participant sets must contain at least one required… */
	visiblePages?: Array<string> | null;
	/** Notification types to disable for this CC recipient. Currently applies only to email notifications; SMS and WhatsApp notifications are not affected. INITIAL: first notification when CC is added to the agreement. INTERMEDIATE: status update notifications during the signing workflow, including… */
	disabledNotificationTypes?: Array<string> | null;
	/** Label of the CC list as returned in workflow description */
	label?: string | null;
	/** To assign a signing order index to a CC, this should follow the same indexing as participantSetInfo order. CC will be notified when the participant is requested and when the agreement is completed. In case of null or 0, the CC is considered a general CC, where he/she will be notified when the… */
	ccSigningOrder?: Array<number> | null;
	/** The extended status of the participant. If provided in POST/PUT, it will be ignored */
	extendedStatus?: string | null;
	/** Email of the CC participant of the agreement */
	email?: string | null;
	/** The status of the participant. This cannot be changed as part of the PUT call. New participants will be ignored if added with status that is not ACTIVE. */
	status?: string | null;
};

/** A JSON that contains both the id of the newly created agreement and URL / embedded code to direct the user to tne next step in the creation process. */
export type AdobeSignAgreementCreationResponse = {
	/** The unique identifier of the agreement */
	id?: string | null;
};

export type AdobeSignAgreementDetailedParticipantInfo = {
	/** True if the agreement is hidden for the user that is calling the API. Only returned if self is true. Ignored (not required) if modifying a participant (PUT). */
	hidden?: boolean | null;
	/** The isPrivate flag indicates whether a participant receives the agreement privately or not. */
	isPrivate?: boolean | null;
	/** The extended status of the participant. If provided in POST/PUT, it will be ignored */
	extendedStatus?: string | null;
	/** The user ID of the participant. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	userId?: string | null;
	/** Security options that apply to the participant. */
	securityOption?: AdobeSignParticipantSecurityOption | null;
	/** The phoneInfo required for the participant to send agreement URL via SMS */
	phoneDeliveryInfo?: AdobeSignPhoneDeliveryInfo | null;
	/** The date when the participant was added. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	createdDate?: AdobeSignJsonValue | null;
	/** Time in UTC when the form data for the participant is auto saved during signing. If provided in a POST or a PUT, it will be ignored. The data is only available to the sender when there is existing form data for the participant */
	formDataLastAutoSavedTime?: AdobeSignJsonValue | null;
	/** The name of the participant, if available. Name is required for witness participants as part of the PUT call. */
	name?: string | null;
	/** True if this participant is the same user that is calling the API. Returned as part of Get. Ignored (not required) if modifying a participant set (PUT). */
	self?: boolean | null;
	/** The company of the participant, if available. This cannot be changed as part of the PUT call. */
	company?: string | null;
	/** Indicates if the data in the email field is valid email and can be used for sending emails */
	deliverableEmail?: boolean | null;
	/** The unique identifier of the participant. This will be returned as part of Get call but is not mandatory to be passed as part of PUT call for agreements/{id}/members/participantSets/{id}. */
	id?: string | null;
	/** The private message of the participant, if available. This cannot be changed as part of the PUT call. */
	privateMessage?: string | null;
	/** Email of the participant. In case of modifying a participant set (PUT) this is a required field. In case of GET, this is the required field and will always be returned unless it is a fax workflow (legacy agreements) that were created using fax as input */
	email?: string | null;
	/** The status of the participant. This cannot be changed as part of the PUT call. New participants will be ignored if added with status that is not ACTIVE. */
	status?: string | null;
};

export type AdobeSignAgreementDetailedParticipantSetInfo = {
	/** Role assumed by all participants in the set (signer, approver etc.). This cannot be changed as part of the PUT call. */
	role?: string | null;
	/** Details of the participation who will provide the information of current participant. This cannot be changed as part of the PUT call. */
	providerParticipationInfo?: AdobeSignProviderParticipationInfo | null;
	/** ID of the sealing credential, which can be obtained through GET /autoseals call. */
	electronicSealId?: string | null;
	/** The allowed signature types for participants in the set. */
	signatureInputTypes?: Array<string> | null;
	/** Name of ParticipantSet (it can be empty, but needs not to be unique in a single agreement). Maximum no of characters in participant set name is restricted to 255. This cannot be changed as part of the PUT call. */
	name?: string | null;
	/** The unique identifier of the participant set. This cannot be changed as part of the PUT call. */
	id?: string | null;
	/** Participant set's private message - all participants in the set will receive the same message. This cannot be changed as part of the PUT call. */
	privateMessage?: string | null;
	/** Array of ParticipantInfo objects, containing participant-specific data (e.g. email). All participants in the array belong to the same set. Required, unless ParticipantSet has the ELECTRONIC_SEALER role. Email and/or phone delivery info field is expected. */
	memberInfos?: Array<AdobeSignAgreementDetailedParticipantInfo> | null;
	/** Require recipient to sign agreement with digital signature */
	isDigitalSignatureRequired?: boolean | null;
	/** Index indicating sequential signing group (specified for hybrid routing). This cannot be changed as part of the PUT call. */
	order?: number | null;
	/** The agreement status with respect to the participant set. This cannot be changed as part of the PUT call. */
	status?: string | null;
};

export type AdobeSignAgreementDisplayParticipantInfo = {
	/** Displays the full name of the user, if available. */
	fullName?: string | null;
	/** Displays the name of the company of the user, if available */
	company?: string | null;
	/** Indicates if the data in the email field is valid email and can be used for sending emails */
	deliverableEmail?: boolean | null;
	/** Displays the email of the user */
	email?: string | null;
};

export type AdobeSignAgreementDocuments = {
	/** A list of documents */
	documents?: Array<AdobeSignDocument> | null;
	/** A list of supporting documents */
	supportingDocuments?: Array<AdobeSignSupportingDocument> | null;
};

export type AdobeSignAgreementEvent = {
	/** The date of the audit event. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	date?: string | null;
	/** This is present for ACTION_REQUESTED event when participation is private */
	participantIsPrivate?: boolean | null;
	/** Signer changed name at signing : new name used to sign. */
	signerNewName?: string | null;
	/** Signing reason captured during ESIGN or DIGSIGN. Reasons are seperated by ;\n if there are more than one reason */
	signingReason?: string | null;
	/** Signer changed name at signing : name used previous to signing. */
	signerOldName?: string | null;
	/** A description of the audit event */
	description?: string | null;
	/** The signature input type selected by the signer */
	signatureInputType?: string | null;
	/** The IP address of the user that created the event */
	actingUserIpAddress?: string | null;
	/** Email address of the user that is the participant for the event. This may be different than the acting user for certain event types. For example, for a DELEGATION event, this is the user who was delegated to */
	participantEmail?: string | null;
	/** Type of agreement event */
	type?: string | null;
	/** The unique identifier of the participant for the event. This may be different than the acting user for certain event types. For example, for a DELEGATION event, this is the user who was delegated to */
	participantId?: string | null;
	/** Email address of the user that created the event */
	actingUserEmail?: string | null;
	/** This is present for ESIGNED events when the participation is signed digitally */
	digitalSignatureInfo?: AdobeSignDigitalSignatureInfo | null;
	/** The device used to sign the agreement */
	signatureDevice?: string | null;
	/** The identifier for the event. */
	id?: string | null;
	/** Phone number of the participant to whom an agreement URL is sent */
	participantPhoneNumber?: string | null;
	/** Full name of the user that initiated the event on behalf of the acting user when the account is shared. Will be empty if there is no account sharing in effect */
	initiatingUserName?: string | null;
	/** A list of one or more participants who received the reminders */
	reminderParticipants?: Array<AdobeSignReminderParticipant> | null;
	/** The name of the acting user */
	actingUserName?: string | null;
	/** Email of the user that was replaced by the participant for the event. This may be different than the acting user for certain event types. For example, for a DELEGATION event, this is the user who was delegated to */
	replacedParticipantEmail?: string | null;
	/** This is present for ELECTRONICLY_SIGNED events when the participation places an electronic seal on the agreement. */
	electronicSealInfo?: AdobeSignAgreementEventElectronicSealInfo | null;
	/** Role assumed by all participants in the participant set the participant belongs to (signer, approver etc.). */
	participantRole?: string | null;
	/** The identifier assigned by the vault provider for the vault event (if vaulted, otherwise null) */
	vaultEventId?: string | null;
	/** An ID which uniquely identifies the version of the document associated with this audit event */
	versionId?: string | null;
	/** Phone number from the device used when the participation is completed on a mobile phone */
	devicePhoneNumber?: string | null;
	/** Email address of the user that initiated the event on behalf of the acting user when the account is shared. Will be empty if there is no account sharing in effect */
	initiatingUserEmail?: string | null;
	/** Full name of the user that was replaced by the participant for the event. This may be different than the acting user for certain event types. For example, for a DELEGATION event, this is the user who was delegated to */
	replacedParticipantName?: string | null;
	/** Name of the vault provider for the vault event (if vaulted, otherwise null) */
	vaultProviderName?: string | null;
	/** The event comment. For RECALLED or REJECTED, the reason given by the user that initiates the event. For DELEGATE or SHARE, the message from the acting user to the participant */
	comment?: string | null;
	/** The device used for the event. */
	device?: string | null;
	/** A list of removed participants. */
	removedParticipants?: Array<AdobeSignRemovedParticipant> | null;
	/** A unique identifier linking offline events to synchronization events (specified for offline signing events and synchronization events, else null) */
	synchronizationId?: string | null;
	/** Location of the device that generated the event (This value may be null due to limited privileges) */
	deviceLocation?: AdobeSignDeviceLocation | null;
};

export type AdobeSignAgreementEventElectronicSealInfo = {
	/** the display name of the electronic seal */
	name?: string | null;
	/** Company name that placed the electronic seal */
	company?: string | null;
	/** unique identifier for the electronic seal */
	id?: string | null;
};

export type AdobeSignAgreementEventList = {
	/** An array of event objects. */
	events?: Array<AdobeSignAgreementEvent> | null;
};

export type AdobeSignAgreementFileInfo = {
	/** Indicates that this document needs to be notarized */
	notarize?: boolean | null;
	/** ID for a transient document that will be added to the agreement */
	transientDocumentId?: string | null;
	/** A document that is associated with the agreement. This field cannot be provided in POST call. In case of GET call, this is the only field returned in the response */
	document?: AdobeSignDocument | null;
	/** ID for an existing Library document that will be added to the agreement */
	libraryDocumentId?: string | null;
	/** The unique label value of a file info element. In case of custom workflow this will map a file to corresponding file element in workflow definition. This must be specified in case of custom workflow agreement creation request. The label can also be used in a FormFieldGenerator to specify the… */
	label?: string | null;
	/** URL for an external document to add to the agreement */
	urlFileInfo?: AdobeSignURLFileInfo | null;
};

/** A JSON list of all of the fields for a form */
export type AdobeSignAgreementFormFields = {
	/** List of the form fields in an agreement */
	fields?: Array<AdobeSignFormField> | null;
};

/** A JSON list of all of the fields for a form */
export type AdobeSignAgreementFormFieldsResponse = {
	/** List of the form field groups in an agreement */
	formFieldGroups?: Array<AdobeSignFormFieldGroup> | null;
	/** List of the form fields in an agreement */
	fields?: Array<AdobeSignFormField> | null;
};

export type AdobeSignAgreementReminderInfo = {
	/** An optional message sent to the recipients, describing why their participation is required */
	note?: string | null;
	/** The date when the reminder was last sent. Only provided in GET. Cannot be provided in POST request. If provided in POST, it will be ignored. Cannot be updated in a PUT. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	lastSentDate?: string | null;
	/** The date when the reminder is scheduled to be sent next. When provided in POST request, frequency needs to be ONCE (or not specified), startReminderCounterFrom needs to be REMINDER_CREATION (or not specified) and firstReminderDelay needs to be 0 (or not specified). Cannot be updated in a PUT.… */
	nextSentDate?: string | null;
	/** An identifier of the reminder resource created on the server. If provided in POST or PUT, it will be ignored */
	reminderId?: string | null;
	/** Integer which specifies the delay in hours before sending the first reminder. This is an optional field. The minimum value allowed is 1 hour and the maximum value can’t be more than the difference of agreement creation and expiry time of the agreement in hours. If this is not specified but the… */
	firstReminderDelay?: number | null;
	/** A list of one or more participant IDs that the reminder should be sent to. These must be recipients of the agreement and not sharees or cc's. */
	recipientParticipantIds?: Array<string> | null;
	/** Reminder can be sent based on when the agreement becomes available or when the reminder is created AGREEMENT_AVAILABILITY: If the agreement is not available to the participant at the time of reminder creation, the reminder will be sent for the first time, only when the agreement becomes… */
	startReminderCounterFrom?: string | null;
	/** The frequency at which reminder will be sent until the agreement is completed. If frequency is not provided, the reminder will be sent once (if the agreement is available at the specified time) with the delay based on the firstReminderDelay field and will never repeat again. If the agreement is… */
	frequency?: string | null;
	/** Current status of the reminder. The only valid update in a PUT is from ACTIVE to CANCELED. Must be provided as ACTIVE in a POST. */
	status?: string | null;
};

export type AdobeSignAgreementSettingsInfo = {
	/** True if the Agreement sender had HIPAA protections enabled for their agreements at the time the agreement was created. */
	hipaaEnabled?: boolean | null;
	/** if false, the user will not be permitted to modify the set of files being sent out for signature, defaults to true. */
	canEditFiles?: boolean | null;
	/** if false, the user will not be allowed to modify any agreement settings. defaults to true. */
	canEditAgreementSettings?: boolean | null;
	/** if false, the user will not be allowed to modify electronic seal, defaults to true. */
	canEditElectronicSeals?: boolean | null;
};

export type AdobeSignAgreementsAgreements = {
	/** An array of UserAgreement items */
	userAgreementList?: Array<AdobeSignAgreementAgreement> | null;
	/** Pagination information for navigating through the response */
	page?: AdobeSignPageInfo | null;
};

/** Information required for generating form fields relative to text content within the agreement documents */
export type AdobeSignAnchorTextInfo = {
	/** Text to search for to generate form fields relative to */
	anchorText?: string | null;
	/** Information on the relative location to generate form fields */
	anchoredFormFieldLocation?: AdobeSignAnchoredFormFieldLocation | null;
	/** An array of page numbers of the combined document to search for anchored text to generate form fields on. If the fileInfoLabel is specified, the page numbers are relative to that specific input document */
	pages?: Array<AdobeSignJsonValue> | null;
	/** The FileInfo label of a specific FileInfo to search. By default, all documents will be searched */
	fileInfoLabel?: string | null;
};

/** Location information for placing generated form fields relative to the location of text content found within the agreement documents */
export type AdobeSignAnchoredFormFieldLocation = {
	/** The x offset from the anchor text to the form field in default user space units */
	offsetX?: AdobeSignJsonValue | null;
	/** The y offset from the anchor text to the form field in default user space units */
	offsetY?: AdobeSignJsonValue | null;
	/** The generated form field width in default user space units */
	width?: AdobeSignJsonValue | null;
	/** The generated form field height in default user space units */
	height?: AdobeSignJsonValue | null;
};

export type AdobeSignBaseUriInfo = {
	/** Encrypted user ID derived from the resolved user. Populated only when immutableId is supplied and a matching user is found. */
	securedUserId?: string | null;
	/** The access point from where other APIs need to be accessed. In case other APIs are accessed from a different end point, it will be considered an invalid request */
	apiAccessPoint?: string | null;
	/** Shard prefix identifier of the resolved user's home shard (e.g. na1, eu1, jp1). Populated only when immutableId is supplied and a matching user is found. */
	homeShard?: string | null;
	/** The access point from where Acrobat Sign website can be be accessed */
	webAccessPoint?: string | null;
};

export type AdobeSignBooleanSettingInfo = {
	/** True if setting is inherited from its group or account value. */
	inherited?: boolean | null;
	/** Value of the setting. */
	value?: boolean | null;
};

export type AdobeSignBulkInfo = {
	/** The source for the bulk participants. - FILE: to reference file with participant defined in the ChildAgreementsInfo object. */
	source?: string | null;
};

export type AdobeSignBulkParticipantInfo = {
	/** Email of the participant. Currently only supports sender email. */
	email?: string | null;
};

export type AdobeSignBulkParticipantSetInfo = {
	/** Information about the send participants. */
	membersInfo?: Array<AdobeSignBulkParticipantInfo> | null;
	/** Role assumed by members in the set. If this is in response for bulk send created with new CSV format, this information is irrelevant. */
	role?: string | null;
	/** Info about the bulk participants corresponding to each child agreement of the bulk send */
	bulkInfo?: AdobeSignBulkInfo | null;
	/** Index indicating position at which signing group needs to sign.Signing group to sign at first place is assigned a 1 index. Different signingOrder specified in input should form a valid consecutive increasing sequence of integers. Otherwise signing order will be considered invalid. */
	order?: number | null;
};

export type AdobeSignCCParticipantInfo = {
	/** The unique identifier of the CC participant of the agreement. */
	participantId?: string | null;
	/** True if the agreement is hidden for the user that is calling the API. Only returned if self is true. */
	hidden?: boolean | null;
	/** Name of the CC participant, if available. */
	name?: string | null;
	/** True if the CC participant is the same user that is calling the API. */
	self?: boolean | null;
	/** Company of the CC participant, if available. */
	company?: string | null;
	/** To assign a signing order index to a CC, this should follow the same indexing as participantSetInfo order. CC will be notified when the participant is requested and when the agreement is completed. In case of null or 0, the CC is considered a general CC, where he/she will be notified when the… */
	ccSigningOrder?: Array<number> | null;
	/** The extended status of the participant. If provided in POST/PUT, it will be ignored */
	extendedStatus?: string | null;
	/** Email of the CC participant of the agreement */
	email?: string | null;
	/** The status of the participant. This cannot be changed as part of the PUT call. New participants will be ignored if added with status that is not ACTIVE. */
	status?: string | null;
};

export type AdobeSignCCsListInfoDescription = {
	/** minimum number of entries allowed in the current CC list */
	minListCount?: number | null;
	/** Whether current field is visible or not. If visible attribute for this field is false then this field should not be shown in the agreement creation page using this workflow */
	visible?: boolean | null;
	/** Whether current field can be edited. If editable attribute for this field is false then this field should not be provided in the agreement creation request and default value of this field will be used in agreement creation */
	editable?: boolean | null;
	/** Name of the current CC list */
	name?: string | null;
	/** An array of default emails that will be used if no input is provided for this list element. */
	defaultValues?: Array<string> | null;
	/** maximum number of entries allowed in the current CC list */
	maxListCount?: number | null;
	/** A display text for the workflow user that can be used for the current CC list */
	label?: string | null;
	/** Whether this field is required or optional */
	required?: boolean | null;
};

export type AdobeSignChildAgreementsInfo = {
	/** File info containing per child agreement information of bulk send. */
	fileInfo?: AdobeSignMegaSignChildAgreementsFileInfo | null;
};

export type AdobeSignCombinedDocumentPagesInfo = {
	/** List of basic information of all pages of the combined document of an Agreement. */
	documentPagesInfo?: Array<AdobeSignDocumentPageInfo> | null;
};

/** A JSON that contains the id of newly created delegated participant set */
export type AdobeSignDelegationResponse = {
	/** The unique identifier of the participant set to which the agreement was forwarded. */
	id?: string | null;
};

export type AdobeSignDetailedGroupInfo = {
	/** Is the default group for the account */
	isDefaultGroup?: boolean | null;
	/** Date of creation of the group. This will be ignored as part of POST or PUT calls. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	created?: string | null;
	/** Name of the group */
	name?: string | null;
	/** The unique identifier of the Group. This will be returned as part of GET call but is not mandatory to be passed as part of PUT/POST call for groups/{groupId} */
	id?: string | null;
};

export type AdobeSignDetailedParticipantInfo = {
	/** True if the bulk send is hidden for the user that is calling the API. Only returned if self is true. */
	hidden?: boolean | null;
	/** The isPrivate flag indicates whether a participant receives the agreement privately or not. */
	isPrivate?: boolean | null;
	/** The user ID of the participant. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	userId?: string | null;
	/** Security options that apply to the participant. */
	securityOption?: AdobeSignParticipantSecurityOption | null;
	/** The phoneInfo required for the participant to send agreement URL via SMS */
	phoneDeliveryInfo?: AdobeSignPhoneDeliveryInfo | null;
	/** The date when the participant was added. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	createdDate?: AdobeSignJsonValue | null;
	/** Time in UTC when the form data for the participant is auto saved during signing. If provided in a POST or a PUT, it will be ignored. The data is only available to the sender when there is existing form data for the participant */
	formDataLastAutoSavedTime?: AdobeSignJsonValue | null;
	/** The name of the participant, if available. */
	name?: string | null;
	/** True if this participant is the same user that is calling the API. */
	self?: boolean | null;
	/** The company of the participant, if available. */
	company?: string | null;
	/** Indicates if the data in the email field is valid email and can be used for sending emails */
	deliverableEmail?: boolean | null;
	/** The unique identifier of the participant. */
	id?: string | null;
	/** The private message of the participant, if available. This cannot be changed as part of the PUT call. */
	privateMessage?: string | null;
	/** Email of the participant. This is the required field and will always be returned unless it is a fax workflow (legacy Send in Bulk) that were created using fax as input */
	email?: string | null;
	/** The status of the participant. */
	status?: string | null;
};

export type AdobeSignDetailedParticipantSetInfo = {
	/** Role assumed by all participants in the set (signer, approver etc.). */
	role?: string | null;
	/** Details of the participation who will provide the information of current participant. This cannot be changed as part of the PUT call. */
	providerParticipationInfo?: AdobeSignProviderParticipationInfo | null;
	/** The allowed signature types for participants in the set. */
	signatureInputTypes?: Array<string> | null;
	/** Name of ParticipantSet (it can be empty, but needs not to be unique in a single bulk send). Maximum no of characters in participant set name is restricted to 255. */
	name?: string | null;
	/** The unique identifier of the participant set. */
	id?: string | null;
	/** Participant set's private message - all participants in the set will receive the same message. */
	privateMessage?: string | null;
	/** Array of ParticipantInfo objects, containing participant-specific data (e.g. email). All participants in the array belong to the same set */
	memberInfos?: Array<AdobeSignDetailedParticipantInfo> | null;
	/** Require recipient to sign agreement with digital signature */
	isDigitalSignatureRequired?: boolean | null;
	/** Index indicating sequential signing group (specified for hybrid routing). */
	order?: number | null;
	/** The bulk send status with respect to the participant set. */
	status?: string | null;
};

export type AdobeSignDetailedUserInfo = {
	/** The last name of the user */
	lastName?: string | null;
	/** The date of password expiration */
	passwordExpiration?: string | null;
	/** The initials of the user */
	initials?: string | null;
	/** Type of account to which the user belongs (null if no account). If provided in POST or PUT it will be ignored. */
	accountType?: string | null;
	/** The UI locale of the user */
	locale?: string | null;
	/** The job title of the user */
	title?: string | null;
	/** The account id of the user. This will be ignored as part of PUT calls. */
	accountId?: string | null;
	/** The first name of the user */
	firstName?: string | null;
	/** The area code of the user's phone number */
	areaCode?: number | null;
	/** True if the user is account admin. This will be ignored as part of PUT calls. */
	isAccountAdmin?: boolean | null;
	/** The date the user was created. If provided in POST or PUT it will be ignored */
	createdDate?: AdobeSignJsonValue | null;
	/** The phone number of the user */
	phone?: string | null;
	/** Primary group in which the new user should be added. Default is the default group for the account the user is being added to. This will be ignored as part of PUT calls */
	primaryGroupId?: string | null;
	/** The name of company of the user */
	company?: string | null;
	/** A unique identifier of the user resource for REST APIs as issued by Acrobat Sign. */
	id?: string | null;
	/** The date of the user's last password change. Null if the user has never changed their password, or if the user has no password expiration set */
	lastPasswordChange?: string | null;
	/** The email address of the user */
	email?: string | null;
	/** Status of the user. If provided in POST it will be ignored. */
	status?: string | null;
};

export type AdobeSignDeviceLocation = {
	/** Latitude coordinate */
	latitude?: AdobeSignJsonValue | null;
	/** Longitude coordinate */
	longitude?: AdobeSignJsonValue | null;
};

export type AdobeSignDigAuthInfo = {
	/** Digital Identity Gateway LoginHint. This will be used for Digital Identity Gateway Authentication when present. Must be 255 characters or less. */
	loginHint?: string | null;
	/** Digital Identity Gateway Provider Id. When replacing a participant that has DIG_ID authentication specified, you must supply a provider id for the new participant. */
	providerId?: string | null;
	/** Digital Identity Gateway Provider Description. This will be ignored as part of POST or PUT calls. */
	providerDesc?: string | null;
	/** Digital Identity Gateway Provider Name. This will be ignored as part of POST or PUT calls. */
	providerName?: string | null;
};

export type AdobeSignDigitalSignatureInfo = {
	/** Cloud Provider IP for digital signing */
	cloudProviderIp?: string | null;
	/** Certificate Issuer for digital signing */
	certificateIssuer?: string | null;
	/** Cloud Provider Name for digital signing */
	cloudProviderName?: string | null;
	/** Name captured during digital signing */
	name?: string | null;
	/** Company name captured during digital signing */
	company?: string | null;
	/** Cloud Provider URL for digital signing */
	cloudProviderUrl?: string | null;
	/** Email captured during digital signing */
	email?: string | null;
};

export type AdobeSignDisplayAgreementParticipantSetInfo = {
	/** Displays the info about user set */
	displayUserSetMemberInfos?: Array<AdobeSignAgreementDisplayParticipantInfo> | null;
	/** The name of the display user set. Returned only, if the API caller is the sender of agreement. */
	displayUserSetName?: string | null;
};

export type AdobeSignDisplayParticipantInfo = {
	/** Displays the full name of the user, if available. */
	fullName?: string | null;
	/** Displays the name of the company of the user, if available */
	company?: string | null;
	/** Indicates if the data in the email field is valid email and can be used for sending emails */
	deliverableEmail?: boolean | null;
	/** Displays the email of the user */
	email?: string | null;
};

export type AdobeSignDisplayWidgetParticipantSetInfo = {
	/** Displays the info about user set */
	displayUserSetMemberInfos?: Array<AdobeSignDisplayParticipantInfo> | null;
};

export type AdobeSignDocument = {
	/** Number of pages in the document */
	numPages?: number | null;
	/** The date the document was created */
	createdDate?: AdobeSignJsonValue | null;
	/** Final document size in bytes */
	fileSize?: AdobeSignJsonValue | null;
	/** Name of the original document uploaded. This is returned in GET but not accepted back in PUT */
	name?: string | null;
	/** ID of the document. In case of PUT call, this is the only field that is accepted in Document structure. Name and mimeType are ignored in case of PUT call */
	id?: string | null;
	/** Label of the document */
	label?: string | null;
	/** mimeType of the original file. This is returned in GET but not accepted back in PUT */
	mimeType?: string | null;
};

export type AdobeSignDocumentPageInfo = {
	/** Rotation angle of the page in clockwise direction in degree */
	rotation?: number | null;
	/** Width of the page */
	width?: number | null;
	/** Index of the page in combined document starting from 1 */
	index?: number | null;
	/** Height of the page */
	height?: number | null;
};

export type AdobeSignDocuments = {
	/** A list of documents */
	documents?: Array<AdobeSignDocument> | null;
};

export type AdobeSignElectronicSealInfo = {
	/** Unique identifier of the group the electronic seal is associated with */
	groupId?: string | null;
	/** the display name of the electronic seal */
	name?: string | null;
	/** unique identifier for the electronic seal */
	id?: string | null;
	/** Status of the electronic seal */
	status?: string | null;
};

export type AdobeSignElectronicSealsResponsePage = {
	/** Pagination information for navigating through the response */
	page?: AdobeSignPageInfo | null;
	/** List of electronic seals */
	electronicSealInfoList?: Array<AdobeSignElectronicSealInfo> | null;
};

export type AdobeSignEmailOption = {
	/** Specify emails to be sent to different participants at different steps of the agreement process. Note: ALL means emails for the events will be sent to all participants. NONE means emails for the events will not be sent to any participant */
	sendOptions?: AdobeSignSendOptions | null;
};

export type AdobeSignExpirationFieldInfoDescription = {
	/** Maximum number of days for agreement expiration */
	maxDays?: number | null;
	/** Whether current field is visible or not. If visible attribute for this field is false then this field should not be visible in the agreement creation UI using this workflow to user */
	visible?: boolean | null;
	/** default value of the field if input for this field is not provided and this field is required */
	defaultValue?: string | null;
	/** Whether current field can be edited. If editable attribute for this field is false then this field should not be provided in the agreement creation request and default value of this field will be used in agreement creation */
	editable?: boolean | null;
	/** Whether this field is required or optional */
	required?: boolean | null;
};

export type AdobeSignExternalId = {
	/** An arbitrary value from your system, which can be specified at sending time and then later returned or queried. Note: the externalId value is visible to all participants through the API, so should not be used to contain a sensitive token. */
	id?: string | null;
};

export type AdobeSignFetchedAgreementInfo = {
	/** True if the agreement was created with a document containing valid digital signatures and is preserving them. If provided in POST or PUT, it will simply be ignored. */
	hasPreservedDigitalSignatures?: boolean | null;
	/** The unique identifier of the group to which the agreement belongs to. If not provided during agreement creation, primary group of the creator will be used */
	groupId?: string | null;
	/** The locale associated with this agreement - specifies the language for the signing page and emails, for example en_US or fr_FR. If none specified, defaults to the language configured for the agreement sender */
	locale?: string | null;
	/** The kind of agreement */
	type?: string | null;
	/** Vaulting properties that allows Acrobat Sign to securely store documents with a vault provider */
	vaultingInfo?: AdobeSignVaultingInfo | null;
	/** Optional secondary security parameters for the agreement. Should not be provided in offline agreement creation. */
	securityOption?: AdobeSignSecurityOption | null;
	/** URL and associated properties for the success page the user will be taken to after completing the signing process. Should not be provided in offline agreement creation. Note - A query parameter agreementStatus=completed will be automatically appended to the redirect URL when the agreement is… */
	postSignOption?: AdobeSignPostSignOption | null;
	/** Notary information */
	notaryInfo?: AdobeSignNotaryInfo | null;
	/** A list of one or more CCs that will be copied in the agreement transaction. The CCs will each receive an email at the beginning of the transaction and also when the final document is signed. The email addresses will also receive a copy of the document, attached as a PDF file. Should not be… */
	ccs?: Array<AdobeSignAgreementCcInfo> | null;
	/** Indicates the SenderSigns type that applies to the agreement. */
	senderSigns?: string | null;
	/** If set to true, enable limited document visibility. Should not be provided in offline agreement creation. */
	documentVisibilityEnabled?: boolean | null;
	/** Is document retention applied for this resource. If provided in POST or PUT, it will simply be ignored. */
	isDocumentRetentionApplied?: boolean | null;
	/** Document retention applied date for this resource. If provided in POST or PUT, it will simply be ignored. */
	documentRetentionAppliedDate?: AdobeSignJsonValue | null;
	/** True if agreement has signer identity report available. If provided in POST or PUT, it will simply be ignored. */
	hasSignerIdentityReport?: boolean | null;
	/** The date of the last event that occurred for this agreement. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	lastEventDate?: AdobeSignJsonValue | null;
	/** Email of agreement sender. Only provided in GET. Can not be provided in POST/PUT request. If provided in POST/PUT, it will be ignored */
	senderEmail?: string | null;
	/** The unique identifier of the agreement.If provided in POST, it will simply be ignored */
	id?: string | null;
	/** The state in which the agreement should land. The state field can only be provided in POST calls, will never get returned in GET /agreements/{ID} and will be ignored if provided in PUT /agreements/{ID} call. The eventual status of the agreement can be obtained from GET /agreements/ID */
	state?: string | null;
	/** Optional default values for fields to merge into the document. The values will be presented to the signers for editable fields; for read-only fields the provided values will not be editable during the signing process. */
	mergeFieldInfo?: Array<AdobeSignMergefieldInfo> | null;
	/** Notification types to disable for the agreement sender. Currently applies only to email notifications; SMS and WhatsApp notifications are not affected. INITIAL: agreement sent confirmation when the agreement is first created and sent out. INTERMEDIATE: status update notifications during the… */
	senderDisabledNotificationTypes?: Array<string> | null;
	/** Integer which specifies the delay in hours before sending the first reminder. This is an optional field. The minimum value allowed is 1 hour and the maximum value can’t be more than the difference of agreement creation and expiry time of the agreement in hours. If this is not specified but the… */
	firstReminderDelay?: number | null;
	/** Agreement Settings Info */
	agreementSettingsInfo?: AdobeSignAgreementSettingsInfo | null;
	/** Email configurations for the agreement. Should not be provided in offline agreement creation or when updating a non draft agreement. */
	emailOption?: AdobeSignEmailOption | null;
	/** A list of form field generators that will produce form fields on the agreement once the agreement is placed in an AUTHORING or IN_PROCESS state */
	formFieldGenerators?: Array<AdobeSignFormFieldGenerator> | null;
	/** Specifies the type of signature you would like to request - written or e-signature. The possible values are ESIGN : Agreement needs to be signed electronically , WRITTEN : Agreement will be signed using handwritten signature and signed document will be uploaded into the system */
	signatureType?: string | null;
	/** An arbitrary value from your system, which can be specified at sending time and then later returned or queried. Should not be provided in offline agreement creation. Note: the externalId value is visible to all participants through the API, so should not be used to contain a sensitive token. */
	externalId?: AdobeSignExternalId | null;
	/** An optional message to the participants, describing what is being sent or why their signature is required */
	message?: string | null;
	/** Device info of the offline device. It should only be provided in case of offline agreement creation. */
	deviceInfo?: AdobeSignOfflineDeviceInfo | null;
	/** The parent id of a bulk send child *OR* the originating id of a web form agreement instance */
	parentId?: string | null;
	/** This value specifies the participants for whom the agreement is restricted */
	restrictedFor?: string | null;
	/** Top-level property, which contains information for a paused agreement. Present only If the agreement is paused. */
	pauseInfo?: AdobeSignPauseInfo | null;
	/** Optional parameter that sets how often you want to send reminders to the participants. If it is not specified, the default frequency set for the account will be used. Should not be provided in offline agreement creation. If provided in PUT as a different value than the current one, an error will… */
	reminderFrequency?: string | null;
	/** Enhanced redirect information for the specific page the user will be taken to after completing the signing process. redirectOptions should not be provided in offline agreement creation. Note - A query parameter agreementStatus=declined will be automatically appended to the redirect URL when a… */
	redirectOptions?: Array<AdobeSignRedirectOption> | null;
	/** Date when agreement was created. This is a server generated attributed and can not be provided in POST/PUT calls. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	createdDate?: string | null;
	/** A list of one or more participant set. A participant set may have one or more participant. If any member of the participant set takes the action that has been assigned to the set(Sign/Approve/Acknowledge etc), the action is considered as the action taken by whole participation set. For regular… */
	participantSetsInfo?: Array<AdobeSignParticipantSetInfo> | null;
	/** True if form field data is present. If provided in POST or PUT, it will simply be ignored. */
	hasFormFieldData?: boolean | null;
	/** Time after which Agreement expires and needs to be signed before it. Format should be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time. Should not be provided in offline agreement creation. Agreements in DRAFT and AUTHORING status do not expire. The expiration… */
	expirationTime?: string | null;
	/** Specifies the form field layer template or source of form fields to apply on the files in this transaction. If specified, the FileInfo for this parameter must refer to a form field layer template via libraryDocumentId or libraryDocumentName, or if specified via transientDocumentId or… */
	formFieldLayerTemplates?: Array<AdobeSignAgreementFileInfo> | null;
	/** The name of the agreement that will be used to identify it, in emails, website and other places */
	name?: string | null;
	/** Indicates the experience being used by the originator to send an agreement. FILL_SIGN: originator is using Fill and Sign experience SELF_SIGN: originator is using Self Signing experience REGULAR_SEND: originator is using regular Send experience */
	sendType?: string | null;
	/** A list of one or more files (or references to files) that will be sent out for signature. If more than one file is provided, they will be combined into one PDF before being sent out. Note: Only one of the four parameters in every FileInfo object must be specified */
	fileInfos?: Array<AdobeSignAgreementFileInfo> | null;
	/** The group id of agreement at the time of creation. */
	createdGroupId?: string | null;
	/** The identifier of custom workflow which defines the routing path of an agreement. Should not be provided in offline agreement creation. */
	workflowId?: string | null;
	/** This is a server generated attribute which provides the detailed status of an agreement. */
	status?: string | null;
};

export type AdobeSignFetchedMegaSignInfo = {
	/** The unique identifier of the group to which the bulk send will belong to when it is created. If it is not provided during agreement creation the primary group of the creator will be used */
	groupId?: string | null;
	/** Info corresponding to each child agreement of the bulk send */
	childAgreementsInfo?: AdobeSignChildAgreementsInfo | null;
	/** The locale associated with this agreement - specifies the language for the signing page and emails, for example en_US or fr_FR. If none specified, defaults to the language configured for the agreement sender */
	locale?: string | null;
	/** Vaulting properties that allows Acrobat Sign to securely store documents with a vault provider */
	vaultingInfo?: AdobeSignVaultingInfo | null;
	/** Optional security parameters for the bulk send */
	securityOption?: AdobeSignMegaSignSecurityOption | null;
	/** URL and associated properties for the success page the user will be taken to after completing the signing process. Should not be provided in offline agreement creation. Note - A query parameter agreementStatus=completed will be automatically appended to the redirect URL when the agreement is… */
	postSignOption?: AdobeSignPostSignOption | null;
	/** Projected download size (MB) of the PDF document associated with each child agreement */
	singlePdfDownloadSize?: AdobeSignJsonValue | null;
	/** A list of one or more CCs that will be copied in the bulk send transaction. The CCs will each receive an email at the beginning of the transaction and also when the final document is signed. The email addresses will also receive a copy of the document, attached as a PDF file */
	ccs?: Array<AdobeSignMegaSignCcInfo> | null;
	/** Is document retention applied for this resource. If provided in POST or PUT, it will simply be ignored. */
	isDocumentRetentionApplied?: boolean | null;
	/** The date of the last event that occurred for this bulk send. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	lastEventDate?: string | null;
	/** Email of agreement sender. Only provided in GET. Can not be provided in POST/PUT request. If provided in POST/PUT, it will be ignored */
	senderEmail?: string | null;
	/** The total number of bulk send children associated with the bulk send parent. If provided in POST, it will be ignored. If modified in PUT, it will throw error MODIFYING_IMMUTABLE_FIELDS */
	numChildren?: number | null;
	/** The unique identifier of bulk send */
	id?: string | null;
	/** State of the bulk send */
	state?: string | null;
	/** Integer which specifies the delay in hours before sending the first reminder. This is an optional field. The minimum value allowed is 1 hour and the maximum value can’t be more than the difference of agreement creation and expiry time of the agreement in hours. If this is not specified but the… */
	firstReminderDelay?: number | null;
	/** Specifies the type of signature you would like to request - written or e-signature. The possible values are ESIGN : Agreement needs to be signed electronically , WRITTEN : Agreement will be signed using handwritten signature and signed document will be uploaded into the system */
	signatureType?: string | null;
	/** An arbitrary value from your system, which can be specified at sending time and then later returned or queried. Note: the externalId value is visible to all participants through the API, so should not be used to contain a sensitive token. */
	externalId?: AdobeSignExternalId | null;
	/** An optional message to the participants, describing what is being sent or why their signature is required */
	message?: string | null;
	/** Optional parameter that sets how often you want to send reminders to the participants. If it is not specified, the default frequency set for the account will be used */
	reminderFrequency?: string | null;
	/** Enhanced redirect information for the specific page the user will be taken to after completing the signing process. redirectOptions should not be provided in offline agreement creation. Note - A query parameter agreementStatus=declined will be automatically appended to the redirect URL when a… */
	redirectOptions?: Array<AdobeSignRedirectOption> | null;
	/** Date when bulk send was created. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	createdDate?: string | null;
	/** Information about the bulk send participants set. */
	participantSetsInfo?: Array<AdobeSignBulkParticipantSetInfo> | null;
	/** Time after which Agreement expires and needs to be signed before it. Format should be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time. Should not be provided in offline agreement creation. Agreements in DRAFT and AUTHORING status do not expire. The expiration… */
	expirationTime?: string | null;
	/** The name of the agreement that will be used to identify it, in emails, website and other places */
	name?: string | null;
	/** A list of one or more files (or references to files) that will be sent out for signature. If more than one file is provided, they will be combined into one PDF before being sent out. Note: Only one of the four parameters in every FileInfo object must be specified */
	fileInfos?: Array<AdobeSignFileInfo> | null;
	/** Status of the bulk send */
	status?: string | null;
};

export type AdobeSignFetchedWidgetInfo = {
	/** List of all the participants in the web form except web form signer */
	additionalParticipantSetsInfo?: Array<AdobeSignWidgetAdditionalParticipationSetInfo> | null;
	/** Email of web form creator. Only returned in GET response. Cannot be provided in POST/PUT request. If provided in POST, it will simply be ignored */
	creatorEmail?: string | null;
	/** The ID of the group to which the web form belongs to. If not provided during creation, primary group of the creator will be used */
	groupId?: string | null;
	/** Name of web form creator. It will be ignored in POST/PUT requests */
	creatorName?: string | null;
	/** The locale associated with this web form - specifies the language for the signing page and emails, for example en_US or fr_FR. If none specified, defaults to the language configured for the web form creator */
	locale?: string | null;
	/** The unique identifier of the web form owner. It will be ignored in POST requests */
	ownerId?: string | null;
	/** Vaulting properties that allows Acrobat Sign to securely store documents with a vault provider */
	vaultingInfo?: AdobeSignVaultingInfo | null;
	/** Secondary security parameters for the web form */
	securityOption?: AdobeSignSecurityOption | null;
	/** Email of web form owner. It will be ignored in POST/PUT requests */
	ownerEmail?: string | null;
	/** Represents web form participant for whom email should not be provided */
	widgetParticipantSetInfo?: AdobeSignWidgetParticipantSetInfo | null;
	/** The custom message which will be displayed to the user or the URL to which user will be redirected when the web form is accessed in a disabled state. This can only be specified in PUT request */
	widgetInActiveInfo?: AdobeSignWidgetInActiveInfo | null;
	/** A list of one or more email addresses that you want to copy on this transaction. The email addresses will each receive an email when the final agreement created through web form is signed. The email addresses will also receive a copy of the document, attached as a PDF file */
	ccs?: Array<AdobeSignWidgetCcInfo> | null;
	/** Enhanced redirect information for the specific page the user will be taken to after completing the signing process. redirectOptions should not be provided in offline agreement creation. Note - A query parameter agreementStatus=declined will be automatically appended to the redirect URL when a… */
	redirectOptions?: Array<AdobeSignRedirectOption> | null;
	/** Date when web form was created. If provided in POST, it will simply be ignored. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	createdDate?: string | null;
	/** Is document retention applied for this resource. If provided in POST or PUT, it will simply be ignored. */
	isDocumentRetentionApplied?: boolean | null;
	/** Name of web form owner. It will be ignored in POST/PUT requests */
	ownerName?: string | null;
	/** The date of the last event that occurred for this web form. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	lastEventDate?: string | null;
	/** The name of the web form that will be used to identify it, in emails, website and other places */
	name?: string | null;
	/** URL and associated properties for the success page the web form signer will be taken to after performing desired action on the web form. Note - A query parameter agreementStatus=completed will be automatically appended to the redirect URL when the agreement is completed */
	completionInfo?: AdobeSignWidgetRedirectionInfo | null;
	/** URL and associated properties for the error page the web form signer will be taken after failing to authenticate */
	authFailureInfo?: AdobeSignWidgetRedirectionInfo | null;
	/** A list of one or more files (or references to files) that will be used to create the web form. If more than one file is provided, they will be combined before the web form is created. Library documents are not permitted. Note: Only one of the four parameters in every FileInfo object must be… */
	fileInfos?: Array<AdobeSignWidgetFileInfo> | null;
	/** A resource identifier that can be used to uniquely identify the web form in other apis. If provided in POST, it will simply be ignored */
	id?: string | null;
	/** The state in which the web form should land. For example in order to create a web form in DRAFT state, field should be DRAFT. The state field will never get returned in GET /widgets/{ID} and will be ignored if provided in PUT /widgets/{ID} call. The eventual status of the web form can be… */
	state?: string | null;
	/** Status of the Web Form. If provided in POST, it will simply be ignored */
	status?: string | null;
};

export type AdobeSignFileInfo = {
	/** Indicates that this document needs to be notarized */
	notarize?: boolean | null;
	/** ID for a transient document that will be added to the agreement */
	transientDocumentId?: string | null;
	/** ID for an existing Library document that will be added to the agreement */
	libraryDocumentId?: string | null;
	/** URL for an external document to add to the agreement */
	urlFileInfo?: AdobeSignURLFileInfo | null;
};

export type AdobeSignFileInfoLibraryDocument = {
	/** Indicates that this document needs to be notarized */
	notarize?: boolean | null;
	/** ID for a transient document that will be added to the library document */
	transientDocumentId?: string | null;
	/** ID for a agreement that will be added to the library document */
	agreementId?: string | null;
	/** URL for an external document to add to the library document */
	urlFileInfo?: AdobeSignURLFileInfo | null;
};

export type AdobeSignFileInfosDescription = {
	/** Name of the fileInfo element */
	name?: string | null;
	/** A list of workflow library documents out of which one workflow library document can be selected with this fileInfo object */
	workflowLibraryDocumentSelectorList?: Array<AdobeSignWorkflowLibraryDocument> | null;
	/** Display label of this field for external users */
	label?: string | null;
	/** Whether this field is required or optional */
	required?: boolean | null;
};

/** A form field for an agreement. */
export type AdobeSignFormField = {
	/** The type of radio button (if field is radio button, identified by inputType). */
	radioCheckType?: string | null;
	/** Color of the border of the field in RGB or HEX format */
	borderColor?: string | null;
	/** Expression to calculate value of the form field */
	valueExpression?: string | null;
	/** Text to mask the masked form field */
	maskingText?: string | null;
	/** Default value of the form field */
	defaultValue?: string | null;
	/** true if the input entered by the signer has to be masked (like password), false if it shouldn't be */
	masked?: boolean | null;
	/** Minimum length of the input text field in terms of no. of characters */
	minLength?: number | null;
	/** Origin of Form Field */
	origin?: string | null;
	/** Tooltip text for the form field */
	tooltip?: string | null;
	/** Text values which are hidden in a drop down form field */
	hiddenOptions?: Array<string> | null;
	/** true if it is a mandatory field to be filled by the signer, else false */
	required?: boolean | null;
	/** Further data for validating input with regards to the field's specified format. The contents and interpretation of formatData depends on the value of validation. */
	validationData?: string | null;
	/** Lower bound of the number that can be entered by the signer */
	minValue?: number | null;
	/** Width of the border of the field in default user space units */
	borderWidth?: number | null;
	/** For web form text fields only - true if the default value may come from the URL, else false */
	urlOverridable?: boolean | null;
	/** A currency ISO code. Only applicable for payment form fields. Should be one of the currencies supported in the payment integration merchant accounts. */
	currency?: string | null;
	/** Input type of the form field */
	inputType?: string | null;
	/** Style of the border of the field. */
	borderStyle?: string | null;
	/** true if this field's value is calculated from an expression, else false */
	calculated?: boolean | null;
	/** Content Type of the form field. */
	contentType?: string | null;
	/** Rule for validating the field value. */
	validation?: string | null;
	/** Display label attached to the field */
	displayLabel?: string | null;
	/** Hyperlink-specific data (e.g. as url, link type) */
	hyperlink?: AdobeSignFormFieldHyperlink | null;
	/** Background color of the form field in RGB or HEX format */
	backgroundColor?: string | null;
	/** If set to false, then the form field is hidden. Otherwise, it is visible. */
	visible?: boolean | null;
	/** Format type of the text field. */
	displayFormatType?: string | null;
	/** Upper bound of the number that can be entered by the signer */
	maxValue?: number | null;
	/** Error message to be shown to the signer if filled value doesn't match the validations of the form field */
	validationErrMsg?: string | null;
	/** Format of the value of the field to be displayed based on the displayFormatType property. */
	displayFormat?: string | null;
	/** Text values which are visible in a drop down form field */
	visibleOptions?: Array<string> | null;
	/** true if it is a read-only field, else false */
	readOnly?: boolean | null;
	/** Font name of the form field */
	fontName?: string | null;
	/** A predicate (or set of predicates) that determines whether this field is visible and enabled. */
	conditionalAction?: AdobeSignFormFieldConditionalAction | null;
	/** The name of the form field */
	name?: string | null;
	/** Font size of the form field in points */
	fontSize?: number | null;
	/** All locations in a document where the form field is placed */
	locations?: Array<AdobeSignFormFieldLocation> | null;
	/** Who the field is assigned to. Valid values are a participant set id, null, "NOBODY", "PREFILL" or "EVERYONE". If set to a participant set id, then any member of that participant set may fill out the field. A participant id associated with a participant whose role is HOST is not valid. "NOBODY"… */
	assignee?: string | null;
	/** Alignment of the text. */
	alignment?: string | null;
	/** Font color of the form field in RGB or HEX format */
	fontColor?: string | null;
	/** Maximum length of the input text field in terms of no. of characters */
	maxLength?: number | null;
};

/** A predicate used to determine whether the condtion succeeds */
export type AdobeSignFormFieldConditionPredicate = {
	/** Name of the field whose value is the basis of predicate */
	fieldName?: string | null;
	/** Value to compare against the value of the predicate's form field, using the specified operator */
	value?: string | null;
	/** Operator to be applied on the value of the predicate field. */
	operator?: string | null;
	/** Index of the location of the form field used in the predicate */
	fieldLocationIndex?: number | null;
};

/** Conditional actions to perfom on this form field. */
export type AdobeSignFormFieldConditionalAction = {
	/** The predicates to be evaluated in order to determine whether this condition is true */
	predicates?: Array<AdobeSignFormFieldConditionPredicate> | null;
	/** It indicates if any one of the conditions or all of them have to be true. */
	anyOrAll?: string | null;
	/** Action to show/hide the form field is to be taken on the basis of evaluation of conditions. */
	action?: string | null;
};

/** The descriptive attributes of a form field. */
export type AdobeSignFormFieldDescription = {
	/** The type of radio button (if field is radio button, identified by inputType). */
	radioCheckType?: string | null;
	/** Color of the border of the field in RGB or HEX format */
	borderColor?: string | null;
	/** Expression to calculate value of the form field */
	valueExpression?: string | null;
	/** Text to mask the masked form field */
	maskingText?: string | null;
	/** Default value of the form field */
	defaultValue?: string | null;
	/** true if the input entered by the signer has to be masked (like password), false if it shouldn't be */
	masked?: boolean | null;
	/** Minimum length of the input text field in terms of no. of characters */
	minLength?: number | null;
	/** Origin of Form Field */
	origin?: string | null;
	/** Tooltip text for the form field */
	tooltip?: string | null;
	/** Text values which are hidden in a drop down form field */
	hiddenOptions?: Array<string> | null;
	/** true if it is a mandatory field to be filled by the signer, else false */
	required?: boolean | null;
	/** Further data for validating input with regards to the field's specified format. The contents and interpretation of formatData depends on the value of validation. */
	validationData?: string | null;
	/** Lower bound of the number that can be entered by the signer */
	minValue?: number | null;
	/** Width of the border of the field in default user space units */
	borderWidth?: number | null;
	/** For web form text fields only - true if the default value may come from the URL, else false */
	urlOverridable?: boolean | null;
	/** A currency ISO code. Only applicable for payment form fields. Should be one of the currencies supported in the payment integration merchant accounts. */
	currency?: string | null;
	/** Input type of the form field */
	inputType?: string | null;
	/** Style of the border of the field. */
	borderStyle?: string | null;
	/** true if this field's value is calculated from an expression, else false */
	calculated?: boolean | null;
	/** Content Type of the form field. */
	contentType?: string | null;
	/** Rule for validating the field value. */
	validation?: string | null;
	/** Display label attached to the field */
	displayLabel?: string | null;
	/** Hyperlink-specific data (e.g. as url, link type) */
	hyperlink?: AdobeSignFormFieldHyperlink | null;
	/** Background color of the form field in RGB or HEX format */
	backgroundColor?: string | null;
	/** If set to false, then the form field is hidden. Otherwise, it is visible. */
	visible?: boolean | null;
	/** Format type of the text field. */
	displayFormatType?: string | null;
	/** Upper bound of the number that can be entered by the signer */
	maxValue?: number | null;
	/** Error message to be shown to the signer if filled value doesn't match the validations of the form field */
	validationErrMsg?: string | null;
	/** Format of the value of the field to be displayed based on the displayFormatType property. */
	displayFormat?: string | null;
	/** Text values which are visible in a drop down form field */
	visibleOptions?: Array<string> | null;
	/** true if it is a read-only field, else false */
	readOnly?: boolean | null;
	/** Font name of the form field */
	fontName?: string | null;
	/** A predicate (or set of predicates) that determines whether this field is visible and enabled. */
	conditionalAction?: AdobeSignFormFieldConditionalAction | null;
	/** Font size of the form field in points */
	fontSize?: number | null;
	/** Alignment of the text. */
	alignment?: string | null;
	/** Font color of the form field in RGB or HEX format */
	fontColor?: string | null;
	/** Maximum length of the input text field in terms of no. of characters */
	maxLength?: number | null;
};

/** Form Field Generator providing information for generating form fields relative to text in the content of the agreement documents */
export type AdobeSignFormFieldGenerator = {
	/** The prefix name of each generated form field */
	formFieldNamePrefix?: string | null;
	/** The name of the participant set to assign the generated form field with */
	participantSetName?: string | null;
	/** The description of the form field to generate */
	formFieldDescription?: AdobeSignFormFieldDescription | null;
	/** Anchored text and associated information used to generate form fields relative to */
	anchorTextInfo?: AdobeSignAnchorTextInfo | null;
	/** The type of form field generator, default ANCHOR_TEXT */
	generatorType?: string | null;
	/** By default duplicate generated form fields will be linked as references unless linked is false in which case unique form fields will be created */
	linked?: boolean | null;
};

/** Defines a group for a set of form fields. */
export type AdobeSignFormFieldGroup = {
	/** Validation rule applicable for the group. */
	validationRule?: AdobeSignFormFieldGroupValidationRule | null;
	/** List of form field names which are to be grouped. */
	fieldNames?: Array<string> | null;
	/** Name for the form field group. */
	name?: string | null;
};

/** Validation rule applicable for the group. At least one of minSelection or maxSelection should be specified. */
export type AdobeSignFormFieldGroupValidationRule = {
	/** Minimum number of fields to select for action in the group. */
	minSelection?: number | null;
	/** Maximum number of fields to select for action in the group. */
	maxSelection?: number | null;
};

/** Hyperlink-specific data for hyperlink form fields */
export type AdobeSignFormFieldHyperlink = {
	/** Type of link in an agreement. */
	linkType?: string | null;
	/** Location on the document pointed by the link in case of INTERNAL type link */
	documentLocation?: AdobeSignFormFieldLocation | null;
	/** URL, in case of EXTERNAL type link */
	url?: string | null;
};

/** Location information for form fields */
export type AdobeSignFormFieldLocation = {
	/** Number of the page where form field has to be placed, starting from 1. */
	pageNumber?: number | null;
	/** No. of default user space units from bottom of the page for form field placement */
	top?: number | null;
	/** No. of default user space units from left of the page for form field placement */
	left?: number | null;
	/** Width of the form field in default user space units */
	width?: number | null;
	/** Height of the form field in default user space units */
	height?: number | null;
};

/** Data for updating the default values of existing form fields */
export type AdobeSignFormFieldMergeInfo = {
	/** A mapping of field names to default values */
	fieldMergeInfos?: Array<AdobeSignMergefieldInfo> | null;
};

/** A JSON that contains id of the newly created group. */
export type AdobeSignGroupCreationResponse = {
	/** Unique identifier of the group created. */
	id?: string | null;
};

/** A JSON of one group event, null */
export type AdobeSignGroupEvent = {
	/** The date of the group event. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	date?: string | null;
	/** Identifier of the account. This is a server generated attributed and can not be provided in POST/PUT calls. */
	accountId?: string | null;
	/** Account admin user ID */
	adminUserId?: string | null;
	/** The identifier for the event. */
	groupEventId?: string | null;
	/** Unique identifier of the group */
	groupId?: string | null;
	/** Type of group event */
	event?: string | null;
	/** The user ID of the signing participant. */
	userId?: string | null;
};

/** A JSON list of all group events */
export type AdobeSignGroupEventsList = {
	/** Pagination information for navigating through the response */
	page?: AdobeSignPageInfo | null;
	/** List of group events */
	groupEvents?: Array<AdobeSignGroupEvent> | null;
};

export type AdobeSignGroupInfo = {
	/** Is the default group for the account */
	isDefaultGroup?: boolean | null;
	/** Name of the group */
	groupName?: string | null;
	/** Date group was created */
	createdDate?: AdobeSignJsonValue | null;
	/** Unique identifier of the group */
	groupId?: string | null;
};

export type AdobeSignGroupUserInfo = {
	/** The first name of the user */
	firstName?: string | null;
	/** The last name of the user */
	lastName?: string | null;
	/** True if user is group admin */
	isGroupAdmin?: boolean | null;
	/** The name of company of the user */
	company?: string | null;
	/** A unique identifier of the user resource for REST APIs. This identifier can not be used in SOAP APIs */
	id?: string | null;
	/** The email address of the user */
	email?: string | null;
};

export type AdobeSignGroupUsersInfo = {
	/** The list of users in the account. */
	userInfoList?: Array<AdobeSignGroupUserInfo> | null;
	/** Pagination information for navigating through the response */
	page?: AdobeSignPageInfo | null;
};

export type AdobeSignGroupsInfo = {
	/** The list of groups in the account. */
	groupInfoList?: Array<AdobeSignGroupInfo> | null;
	/** Pagination information for navigating through the response */
	page?: AdobeSignPageInfo | null;
};

export type AdobeSignIdentityCheckInfo = {
	/** Email matching details of the participant for the identity check */
	emailMatch?: AdobeSignEmailMatch | null;
	/** Name matching details of the participant for the identity check */
	nameMatch?: AdobeSignNameMatch | null;
};

export type AdobeSignLibDocEventDeviceLocation = {
	/** Latitude coordinate */
	latitude?: AdobeSignJsonValue | null;
	/** Longitude coordinate */
	longitude?: AdobeSignJsonValue | null;
};

export type AdobeSignLibraryDocument = {
	/** True if Library Document is hidden */
	hidden?: boolean | null;
	/** Email address of the library document creator. It will be ignored in POST/PUT requests */
	creatorEmail?: string | null;
	/** Specifies who should have access to this library document. GLOBAL sharing is a restricted operation. */
	sharingMode?: string | null;
	/** The unique identifier of the group to which the library template belongs to. If not provided during creation, primary group of the creator will be used */
	groupId?: string | null;
	/** Email address of the library document owner. It will be ignored in POST/PUT requests */
	ownerEmail?: string | null;
	/** A list of one or more library template types */
	templateTypes?: Array<string> | null;
	/** Name of the library document owner. It will be ignored in POST/PUT requests */
	ownerName?: string | null;
	/** The date on which the library document was last modified. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	modifiedDate?: string | null;
	/** The name of the library document */
	name?: string | null;
	/** List of sharees, valid only in case of USER share */
	sharingGroupInfos?: Array<AdobeSignSharingGroupInfo> | null;
	/** The unique identifier that is used to refer to the library template */
	id?: string | null;
	/** List of sharees to which library document is shared */
	sharees?: Array<AdobeSignSharingInfo> | null;
	/** Status of the library document */
	status?: string | null;
};

export type AdobeSignLibraryDocumentCreationInfoV6 = {
	/** Email address of the library document creator. It will be ignored in POST/PUT requests */
	creatorEmail?: string | null;
	/** Specifies who should have access to this library document. GLOBAL sharing is a restricted operation. */
	sharingMode?: string | null;
	/** The unique identifier of the group to which the library template belongs to. If not provided during creation, primary group of the creator will be used */
	groupId?: string | null;
	/** Name of the library document creator. It will be ignored in POST/PUT requests */
	creatorName?: string | null;
	/** The unique identifier of the library document owner. It will be ignored in POST requests */
	ownerId?: string | null;
	/** Email address of the library document owner. It will be ignored in POST/PUT requests */
	ownerEmail?: string | null;
	/** Date when library document was created. It will be ignored in POST/PUT requests. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	createdDate?: string | null;
	/** Is document retention applied for this resource. If provided in POST or PUT, it will simply be ignored. */
	isDocumentRetentionApplied?: boolean | null;
	/** A list of one or more library template types */
	templateTypes?: Array<string> | null;
	/** Name of the library document owner. It will be ignored in POST/PUT requests */
	ownerName?: string | null;
	/** The date of the last event that occurred for this library document */
	lastEventDate?: string | null;
	/** Date when library document was last modified. It will be ignored in POST/PUT requests. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	modifiedDate?: string | null;
	/** The name of the library template that will be used to identify it, in emails and on the website */
	name?: string | null;
	/** List of sharees, valid only in case of USER share */
	sharingGroupInfos?: Array<AdobeSignSharingGroupInfo> | null;
	/** A list of one or more files (or references to files) that will be used to create the template. If more than one file is provided, they will be combined into one PDF. Note: Only a single parameter in every FileInfo object must be specified */
	fileInfos?: Array<AdobeSignFileInfoLibraryDocument> | null;
	/** The unique identifier that is used to refer to the library template. It will be ignored in POST requests */
	id?: string | null;
	/** State of the library document. */
	state?: string | null;
	/** Status of the library document */
	status?: string | null;
};

/** A JSON object describing the library template */
export type AdobeSignLibraryDocumentCreationResponse = {
	/** The unique identifier that is used to refer to the library template */
	id?: string | null;
};

export type AdobeSignLibraryDocumentEvent = {
	/** The date of the audit event. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	date?: string | null;
	/** This is present for ACTION_REQUESTED event when participation is private */
	participantIsPrivate?: boolean | null;
	/** Signer changed name at signing : new name used to sign. */
	signerNewName?: string | null;
	/** Signing reason captured during ESIGN or DIGSIGN. Reasons are seperated by ;\n if there are more than one reason */
	signingReason?: string | null;
	/** Signer changed name at signing : name used previous to signing. */
	signerOldName?: string | null;
	/** A description of the audit event */
	description?: string | null;
	/** The signature input type selected by the signer */
	signatureInputType?: string | null;
	/** The IP address of the user that created the event */
	actingUserIpAddress?: string | null;
	/** Email address of the user that is the participant for the event. This may be different than the acting user for certain event types. For example, for a DELEGATION event, this is the user who was delegated to */
	participantEmail?: string | null;
	/** Type of library document event */
	type?: string | null;
	/** The unique identifier of the participant for the event. This may be different than the acting user for certain event types. For example, for a DELEGATION event, this is the user who was delegated to */
	participantId?: string | null;
	/** Email address of the user that created the event */
	actingUserEmail?: string | null;
	/** This is present for ESIGNED events when the participation is signed digitally */
	digitalSignatureInfo?: AdobeSignDigitalSignatureInfo | null;
	/** The device used to sign the agreement */
	signatureDevice?: string | null;
	/** The identifier for the event. */
	id?: string | null;
	/** Phone number of the participant to whom an agreement URL is sent */
	participantPhoneNumber?: string | null;
	/** Full name of the user that initiated the event on behalf of the acting user when the account is shared. Will be empty if there is no account sharing in effect */
	initiatingUserName?: string | null;
	/** A list of one or more participants who received the reminders */
	reminderParticipants?: Array<AdobeSignReminderParticipant> | null;
	/** The name of the acting user */
	actingUserName?: string | null;
	/** Email of the user that was replaced by the participant for the event. This may be different than the acting user for certain event types. For example, for a DELEGATION event, this is the user who was delegated to */
	replacedParticipantEmail?: string | null;
	/** Role assumed by all participants in the participant set the participant belongs to (signer, approver etc.). */
	participantRole?: string | null;
	/** The identifier assigned by the vault provider for the vault event (if vaulted, otherwise null) */
	vaultEventId?: string | null;
	/** An ID which uniquely identifies the version of the document associated with this audit event */
	versionId?: string | null;
	/** Phone number from the device used when the participation is completed on a mobile phone */
	devicePhoneNumber?: string | null;
	/** Email address of the user that initiated the event on behalf of the acting user when the account is shared. Will be empty if there is no account sharing in effect */
	initiatingUserEmail?: string | null;
	/** Full name of the user that was replaced by the participant for the event. This may be different than the acting user for certain event types. For example, for a DELEGATION event, this is the user who was delegated to */
	replacedParticipantName?: string | null;
	/** Name of the vault provider for the vault event (if vaulted, otherwise null) */
	vaultProviderName?: string | null;
	/** The event comment. For RECALLED or REJECTED, the reason given by the user that initiates the event. For DELEGATE or SHARE, the message from the acting user to the participant */
	comment?: string | null;
	/** The device used for the event. */
	device?: string | null;
	/** A unique identifier linking offline events to synchronization events (specified for offline signing events and synchronization events, else null) */
	synchronizationId?: string | null;
	/** Location of the device that generated the event (This value may be null due to limited privileges) */
	deviceLocation?: AdobeSignLibDocEventDeviceLocation | null;
};

export type AdobeSignLibraryDocumentEventList = {
	/** An array of event objects. */
	events?: Array<AdobeSignLibraryDocumentEvent> | null;
};

/** A JSON list of all of the fields for a form in a library document */
export type AdobeSignLibraryDocumentFormFieldsResponse = {
	/** List of the form field groups in a library document */
	formFieldGroups?: Array<AdobeSignFormFieldGroup> | null;
	/** List of the form fields in an agreement */
	fields?: Array<AdobeSignFormField> | null;
};

export type AdobeSignLibraryDocumentMembersInfo = {
	/** Information about the creator of the library document. */
	creatorInfo?: AdobeSignLibraryDocumentSenderInfo | null;
};

export type AdobeSignLibraryDocumentSenderInfo = {
	/** The unique identifier of the creator of the library document. */
	participantId?: string | null;
	/** The date when the sender was added. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	createdDate?: AdobeSignJsonValue | null;
	/** True if the library document is hidden for the user that is calling the API. Only returned if self is true. */
	hidden?: boolean | null;
	/** Name of the creator of the library document, if available. */
	name?: string | null;
	/** True if the creator of the library document is the same user that is calling the API. */
	self?: boolean | null;
	/** Company of the creator of the library document, if available. */
	company?: string | null;
	/** The user ID of the sender. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	userId?: string | null;
	/** Email of the creator of the library document. */
	email?: string | null;
};

export type AdobeSignLibraryDocumentShareResponse = {
	/** The unique identifier of the sharee. This Id can be either Group ID or User ID */
	id?: string | null;
};

export type AdobeSignLibraryDocumentShareResponseList = {
	/** Library document share creation response. */
	libraryDocumentShareResponseList?: Array<AdobeSignLibraryDocumentShareResponse> | null;
};

export type AdobeSignLibraryDocumentShareeList = {
	/** List of sharees to which library document is shared */
	sharees?: Array<AdobeSignSharingInfo> | null;
};

export type AdobeSignLibraryDocuments = {
	/** An array of document library items */
	libraryDocumentList?: Array<AdobeSignLibraryDocument> | null;
	/** Pagination information for navigating through the response */
	page?: AdobeSignPageInfo | null;
};

export type AdobeSignLocaleFieldInfoDescription = {
	/** Whether current field is visible or not. If visible attribute for this field is false then this field should not be visible in the agreement creation UI using this workflow to user */
	visible?: boolean | null;
	/** default value of the field if input for this field is not provided and this field is required */
	defaultValue?: string | null;
	/** Whether current field can be edited. If editable attribute for this field is false then this field should not be provided in the agreement creation request and default value of this field will be used in agreement creation */
	editable?: boolean | null;
	/** Whether this field is required or optional */
	required?: boolean | null;
	/** Which locales can be chosen for this workflow */
	availableLocales?: Array<string> | null;
};

export type AdobeSignMegaSign = {
	/** True, if bulk send is hidden for the user */
	hidden?: boolean | null;
	/** The display date for the bulk send parent agreement. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	displayDate?: string | null;
	/** Unique identifier of the group */
	groupId?: string | null;
	/** True, if the signature type of the bulk send parent agreement is ESIGN. False, if the signature type of the bulk send parent agreement is WRITTEN */
	esign?: boolean | null;
	/** Name of the bulk send parent agreement */
	name?: string | null;
	/** The unique identifier of the bulk send parent agreement */
	id?: string | null;
	/** Current status of the bulk send parent agreement from the perspective of the user */
	status?: string | null;
};

export type AdobeSignMegaSignAgreementDocuments = {
	/** A list of documents */
	documents?: Array<AdobeSignDocument> | null;
};

export type AdobeSignMegaSignCcInfo = {
	/** Email of the CC participant of the bulk send. */
	email?: string | null;
};

export type AdobeSignMegaSignChildAgreement = {
	/** The display date for the agreement. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	displayDate?: string | null;
	/** True if this is an e-sign document */
	esign?: boolean | null;
	/** Name of the Agreement */
	name?: string | null;
	/** The unique identifier of the agreement.If provided in POST, it will simply be ignored */
	id?: string | null;
	/** The kind of agreement */
	type?: string | null;
	/** The parent id of a bulk send child *OR* the originating id of a web form agreement instance */
	parentId?: string | null;
	/** This is a server generated attribute which provides the detailed status of an agreement with respect to the apiCaller */
	status?: string | null;
};

export type AdobeSignMegaSignChildAgreements = {
	/** Pagination information for navigating through the response */
	page?: AdobeSignPageInfo | null;
	/** A array of bulk send child agreements */
	megaSignChildAgreementList?: Array<AdobeSignMegaSignChildAgreement> | null;
};

export type AdobeSignMegaSignChildAgreementsFileInfo = {
	/** Transient id of the input file which contains participantSetsInfos. Currently only csv format is suppported. More details about CSV format here */
	transientDocumentId?: string | null;
	/** Input type through which participantSetsInfos will be provided. Whichever input type is provided, the values should be provided in its corresponding value object. Currently we are supporting CSV file format for providing Send in Bulk child recipients. */
	fileType?: string | null;
	/** id of the file containg information about the existing childAgreementsInfo associated with the bulk send. Will be ignored in POST and PUT calls and in the case of GET call, this is the only thing that will be returned. The content of the file can be fetched through GET… */
	childAgreementsInfoFileId?: string | null;
};

/** A JSON that contains the id of the newly created bulk send */
export type AdobeSignMegaSignCreationResponse = {
	/** Unique identifier of the bulk send parent agreement */
	id?: string | null;
};

export type AdobeSignMegaSignDocumentSenderInfo = {
	/** The unique identifier of the sender of the bulk send. */
	participantId?: string | null;
	/** The date when the sender was added. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	createdDate?: AdobeSignJsonValue | null;
	/** True if the bulk send is hidden for the user that is calling the API. Only returned if self is true. */
	hidden?: boolean | null;
	/** Name of the sender of the bulk send, if available. */
	name?: string | null;
	/** True if the sender of the bulk send is the same user that is calling the API. */
	self?: boolean | null;
	/** Company of the sender of the bulk send, if available. */
	company?: string | null;
	/** The user ID of the sender. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	userId?: string | null;
	/** Email of the sender of the bulk send. */
	email?: string | null;
	/** The bulk send status with respect to the participant set. */
	status?: string | null;
};

/** A form field for an agreement. */
export type AdobeSignMegaSignFormField = {
	/** The type of radio button (if field is radio button, identified by inputType). */
	radioCheckType?: string | null;
	/** Color of the border of the field in RGB or HEX format */
	borderColor?: string | null;
	/** Expression to calculate value of the form field */
	valueExpression?: string | null;
	/** Text to mask the masked form field */
	maskingText?: string | null;
	/** Default value of the form field */
	defaultValue?: string | null;
	/** true if the input entered by the signer has to be masked (like password), false if it shouldn't be */
	masked?: boolean | null;
	/** Minimum length of the input text field in terms of no. of characters */
	minLength?: number | null;
	/** Origin of Form Field */
	origin?: string | null;
	/** Tooltip text for the form field */
	tooltip?: string | null;
	/** Text values which are hidden in a drop down form field */
	hiddenOptions?: Array<string> | null;
	/** true if it is a mandatory field to be filled by the signer, else false */
	required?: boolean | null;
	/** Further data for validating input with regards to the field's specified format. The contents and interpretation of formatData depends on the value of validation. */
	validationData?: string | null;
	/** Lower bound of the number that can be entered by the signer */
	minValue?: number | null;
	/** Width of the border of the field in default user space units */
	borderWidth?: number | null;
	/** For web form text fields only - true if the default value may come from the URL, else false */
	urlOverridable?: boolean | null;
	/** A currency ISO code. Only applicable for payment form fields. Should be one of the currencies supported in the payment integration merchant accounts. */
	currency?: string | null;
	/** Input type of the form field */
	inputType?: string | null;
	/** Style of the border of the field. */
	borderStyle?: string | null;
	/** true if this field's value is calculated from an expression, else false */
	calculated?: boolean | null;
	/** Content Type of the form field. */
	contentType?: string | null;
	/** Rule for validating the field value. */
	validation?: string | null;
	/** Display label attached to the field */
	displayLabel?: string | null;
	/** Hyperlink-specific data (e.g. as url, link type) */
	hyperlink?: AdobeSignFormFieldHyperlink | null;
	/** Background color of the form field in RGB or HEX format */
	backgroundColor?: string | null;
	/** If set to false, then the form field is hidden. Otherwise, it is visible. */
	visible?: boolean | null;
	/** Format type of the text field. */
	displayFormatType?: string | null;
	/** Upper bound of the number that can be entered by the signer */
	maxValue?: number | null;
	/** Error message to be shown to the signer if filled value doesn't match the validations of the form field */
	validationErrMsg?: string | null;
	/** Format of the value of the field to be displayed based on the displayFormatType property. */
	displayFormat?: string | null;
	/** Text values which are visible in a drop down form field */
	visibleOptions?: Array<string> | null;
	/** true if it is a read-only field, else false */
	readOnly?: boolean | null;
	/** Font name of the form field */
	fontName?: string | null;
	/** A predicate (or set of predicates) that determines whether this field is visible and enabled. */
	conditionalAction?: AdobeSignFormFieldConditionalAction | null;
	/** The name of the form field */
	name?: string | null;
	/** Font size of the form field in points */
	fontSize?: number | null;
	/** All locations in a document where the form field is placed */
	locations?: Array<AdobeSignFormFieldLocation> | null;
	/** Who the field is assigned to. Valid values are a participant set id, null, "SIGNER", "SENDER", "NOBODY", "PREFILL" or "EVERYONE". If "SENDER" is specified, Sender Signs First/Last must also be defined (Sender is also a Signer of the bulk send). If set to a participant set id, then any member of… */
	assignee?: string | null;
	/** Alignment of the text. */
	alignment?: string | null;
	/** Font color of the form field in RGB or HEX format */
	fontColor?: string | null;
	/** Maximum length of the input text field in terms of no. of characters */
	maxLength?: number | null;
};

/** A JSON list of all of the fields for a bulk send parent agreement. */
export type AdobeSignMegaSignFormFields = {
	/** List of the form fields in an agreement */
	fields?: Array<AdobeSignMegaSignFormField> | null;
};

export type AdobeSignMegaSignMembersInfo = {
	/** Information about the participant Sets. */
	participantSets?: Array<AdobeSignDetailedParticipantSetInfo> | null;
	/** Information of CC participants of the bulk send. */
	ccsInfo?: Array<AdobeSignMegaSignCCParticipantInfo> | null;
	/** Information of the sender of the bulk send. */
	senderInfo?: AdobeSignMegaSignDocumentSenderInfo | null;
	/** Information of the participants with whom the bulk send has been shared. */
	sharesInfo?: Array<AdobeSignMegaSignShareParticipantInfo> | null;
};

export type AdobeSignMegaSignReminderInfo = {
	/** An optional message sent to the recipients, describing why their participation is required */
	note?: string | null;
	/** The date when the reminder was last sent. Only provided in GET. Cannot be provided in POST request. If provided in POST, it will be ignored. Cannot be updated in a PUT. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	lastSentDate?: string | null;
	/** The date when the reminder is scheduled to be sent next. When provided in POST request, frequency needs to be ONCE (or not specified), startReminderCounterFrom needs to be REMINDER_CREATION (or not specified) and firstReminderDelay needs to be 0 (or not specified). Cannot be updated in a PUT.… */
	nextSentDate?: string | null;
	/** An identifier of the reminder resource created on the server. If provided in POST or PUT, it will be ignored */
	reminderId?: string | null;
	/** Integer which specifies the delay in hours before sending the first reminder. This is an optional field. The minimum value allowed is 1 hour and the maximum value can’t be more than the difference of agreement creation and expiry time of the agreement in hours. If this is not specified but the… */
	firstReminderDelay?: number | null;
	/** A list of one or more participant IDs that the reminder should be sent to. These must be sharees or cc's on the bulk send. In order to remind any other participant who has not signed, use the allUnsigned boolean parameter. */
	recipientParticipantIds?: Array<string> | null;
	/** Reminder can be sent based on when the agreement becomes available or when the reminder is created AGREEMENT_AVAILABILITY: If the agreement is not available to the participant at the time of reminder creation, the reminder will be sent for the first time, only when the agreement becomes… */
	startReminderCounterFrom?: string | null;
	/** If true, set a reminder on all participants (non-CCs and non-sharees) that still need to sign the bulk send agreement */
	allUnsigned?: boolean | null;
	/** The frequency at which reminder will be sent until the agreement is completed. If frequency is not provided, the reminder will be sent once (if the agreement is available at the specified time) with the delay based on the firstReminderDelay field and will never repeat again. If the agreement is… */
	frequency?: string | null;
	/** Current status of the reminder. The only valid update in a PUT is from ACTIVE to CANCELED. Must be provided as ACTIVE in a POST. */
	status?: string | null;
};

export type AdobeSignMegaSignRemindersResponse = {
	/** A list of one or more reminders created on the bulk send parent specified by the unique identifier megasignId by the user invoking the API. */
	reminderInfoList?: Array<AdobeSignMegaSignReminderInfo> | null;
};

export type AdobeSignMegaSignSecurityOption = {
	/** The authentication method for the participants to have access to view and sign the document. */
	externalAuthenticationMethod?: string | null;
	/** The Content Protection Preference will be used to secure the view of the PDF document. It is an optional field */
	contentProtectionPreference?: AdobeSignContentProtectionPreferences | null;
	/** The authentication method for the participants to have access to view and sign the document. */
	internalAuthenticationMethod?: string | null;
	/** The secondary password that will be used to protect signing the document for internal signers. Note that Acrobat Sign will never show this password to anyone, so you will need to separately communicate it to any relevant parties. This password is applied only if password protection is specified… */
	externalPassword?: string | null;
	/** The secondary password that will be used to protect signing the document for external signers. Note that Acrobat Sign will never show this password to anyone, so you will need to separately communicate it to any relevant parties. This password is applied only if password protection is specified… */
	internalPassword?: string | null;
	/** The secondary password that will be used to secure the PDF document. Note that Acrobat Sign will never show this password to anyone, so you will need to separately communicate it to any relevant parties */
	openPassword?: string | null;
};

export type AdobeSignMegaSignShareParticipantInfo = {
	/** The unique identifier of the sharee participant of the bulk send. */
	participantId?: string | null;
	/** True if the bulk send parent is hidden for the user that is calling the API. Only returned if self is true. */
	hidden?: boolean | null;
	/** Name of the sharee participant of the bulk send, if available. */
	name?: string | null;
	/** True if the Share participant of the bulk send is the same user that is calling the API. */
	self?: boolean | null;
	/** The unique identifier of the participant who shared the bulk send. */
	sharerParticipantId?: string | null;
	/** Company of the sharee participant of the bulk send, if available. */
	company?: string | null;
	/** Email of the sharee participant of the bulk send. */
	email?: string | null;
};

export type AdobeSignMegaSigns = {
	/** An array of Send in Bulk parent agreements */
	megaSignList?: Array<AdobeSignMegaSign> | null;
	/** Pagination information for navigating through the response */
	page?: AdobeSignPageInfo | null;
};

export type AdobeSignMegaSignCCParticipantInfo = {
	/** The unique identifier of the CC participant of the bulk send. */
	participantId?: string | null;
	/** True if the bulk send parent is hidden for the user that is calling the API. Only returned if self is true. */
	hidden?: boolean | null;
	/** Name of the CC participant, if available. */
	name?: string | null;
	/** True if the CC participant of the bulk send is the same user that is calling the API. */
	self?: boolean | null;
	/** Company of the CC participant, if available. */
	company?: string | null;
	/** Email of the CC participant of the bulk send */
	email?: string | null;
};

export type AdobeSignMegasignEvent = {
	/** The date of the audit event. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	date?: string | null;
	/** This is present for ACTION_REQUESTED event when participation is private */
	participantIsPrivate?: boolean | null;
	/** Signer changed name at signing : new name used to sign. */
	signerNewName?: string | null;
	/** Signing reason captured during ESIGN or DIGSIGN. Reasons are seperated by ;\n if there are more than one reason */
	signingReason?: string | null;
	/** Signer changed name at signing : name used previous to signing. */
	signerOldName?: string | null;
	/** A description of the audit event */
	description?: string | null;
	/** The signature input type selected by the signer */
	signatureInputType?: string | null;
	/** The IP address of the user that created the event */
	actingUserIpAddress?: string | null;
	/** Email address of the user that is the participant for the event. This may be different than the acting user for certain event types. For example, for a DELEGATION event, this is the user who was delegated to */
	participantEmail?: string | null;
	/** Type of bulk send event */
	type?: string | null;
	/** The unique identifier of the participant for the event. This may be different than the acting user for certain event types. For example, for a DELEGATION event, this is the user who was delegated to */
	participantId?: string | null;
	/** Email address of the user that created the event */
	actingUserEmail?: string | null;
	/** This is present for ESIGNED events when the participation is signed digitally */
	digitalSignatureInfo?: AdobeSignDigitalSignatureInfo | null;
	/** The device used to sign the agreement */
	signatureDevice?: string | null;
	/** The identifier for the event. */
	id?: string | null;
	/** Phone number of the participant to whom an agreement URL is sent */
	participantPhoneNumber?: string | null;
	/** Full name of the user that initiated the event on behalf of the acting user when the account is shared. Will be empty if there is no account sharing in effect */
	initiatingUserName?: string | null;
	/** A list of one or more participants who received the reminders */
	reminderParticipants?: Array<AdobeSignReminderParticipant> | null;
	/** The name of the acting user */
	actingUserName?: string | null;
	/** Email of the user that was replaced by the participant for the event. This may be different than the acting user for certain event types. For example, for a DELEGATION event, this is the user who was delegated to */
	replacedParticipantEmail?: string | null;
	/** Role assumed by all participants in the participant set the participant belongs to (signer, approver etc.). */
	participantRole?: string | null;
	/** The identifier assigned by the vault provider for the vault event (if vaulted, otherwise null) */
	vaultEventId?: string | null;
	/** An ID which uniquely identifies the version of the document associated with this audit event */
	versionId?: string | null;
	/** Phone number from the device used when the participation is completed on a mobile phone */
	devicePhoneNumber?: string | null;
	/** Email address of the user that initiated the event on behalf of the acting user when the account is shared. Will be empty if there is no account sharing in effect */
	initiatingUserEmail?: string | null;
	/** Full name of the user that was replaced by the participant for the event. This may be different than the acting user for certain event types. For example, for a DELEGATION event, this is the user who was delegated to */
	replacedParticipantName?: string | null;
	/** Name of the vault provider for the vault event (if vaulted, otherwise null) */
	vaultProviderName?: string | null;
	/** The event comment. For RECALLED or REJECTED, the reason given by the user that initiates the event. For DELEGATE or SHARE, the message from the acting user to the participant */
	comment?: string | null;
	/** The device used for the event. */
	device?: string | null;
	/** A unique identifier linking offline events to synchronization events (specified for offline signing events and synchronization events, else null) */
	synchronizationId?: string | null;
	/** Location of the device that generated the event (This value may be null due to limited privileges) */
	deviceLocation?: AdobeSignDeviceLocation | null;
};

export type AdobeSignMegasignEventList = {
	/** An array of event objects. */
	events?: Array<AdobeSignMegasignEvent> | null;
};

export type AdobeSignMembersInfo = {
	/** Information about the participant Sets. */
	participantSets?: Array<AdobeSignAgreementDetailedParticipantSetInfo> | null;
	/** Information of CC participants of the agreement. */
	ccsInfo?: Array<AdobeSignCCParticipantInfo> | null;
	/** Information of next participant sets. */
	nextParticipantSets?: Array<AdobeSignAgreementDetailedParticipantSetInfo> | null;
	/** Information of the sender of the agreement. */
	senderInfo?: AdobeSignSenderInfo | null;
	/** Information of the participants with whom the agreement has been shared. */
	sharesInfo?: Array<AdobeSignShareParticipantInfo> | null;
};

export type AdobeSignMergeFieldInfoDescription = {
	/** Name of the custom field in this workflow */
	fieldName?: string | null;
	/** Whether current field should be visible on agreement creation page. If visible attribute for this field is false then this field should not be shown on the agreement creation page using this workflow */
	visible?: boolean | null;
	/** default value of the field if input for this field is not provided and this field is required */
	defaultValue?: string | null;
	/** The display text that can be shown for this custom field */
	displayName?: string | null;
	/** Whether current field can be edited. If editable attribute for this field is false then this field should not be provided in the agreement creation request and default value of this field will be used in agreement creation */
	editable?: boolean | null;
	/** Whether this field is required or optional */
	required?: boolean | null;
};

export type AdobeSignMergefieldInfo = {
	/** The name of the field */
	fieldName?: string | null;
	/** The default value of the field */
	defaultValue?: string | null;
};

/** Message template item */
export type AdobeSignMessageTemplate = {
	/** Message template name */
	name?: string | null;
	/** Unique identifier of the message template */
	messageTemplateId?: string | null;
	/** Message template text */
	text?: string | null;
	/** Message template locale */
	locale?: string | null;
};

/** List of message templates */
export type AdobeSignMessageTemplates = {
	/** An array of message template items */
	messageTemplateList?: Array<AdobeSignMessageTemplate> | null;
	/** Pagination information for navigating through the response */
	page?: AdobeSignPageInfo | null;
};

export type AdobeSignMyAgreementInfo = {
	/** A list of account sharer in relation to the api caller and this resource. */
	accountSharers?: Array<AdobeSignAccountSharerInfo> | null;
};

export type AdobeSignMyShareInfo = {
	/** Information of the participants with whom the agreement has been shared. */
	shareParticipantInfo?: Array<AdobeSignShareParticipantInfo> | null;
	/** Information of the participants with whom the agreement has been shared directly by the originator. */
	mySharesInfo?: Array<AdobeSignShareParticipantInfo> | null;
};

export type AdobeSignNameInfo = {
	/** Recipient's first name */
	firstName?: string | null;
	/** Recipient's last name */
	lastName?: string | null;
};

/** Additional information for agreements that require notarization */
export type AdobeSignNotaryInfo = {
	/** Notes for the notary session. */
	note?: string | null;
	/** Email address of provided notary when the notaryType is BYON_NOTARY */
	notaryEmail?: string | null;
	/** PROVIDER_NOTARY: Notary is provided by the notary provider BYON_NOTARY: In house Notary is provided by the customer */
	notaryType?: string | null;
	/** A proposed appointment time specified using the yyyy-MM-dd'T'HH:mm:ssZ format. */
	appointment?: string | null;
	/** BY_SENDER: When the notarization provider provides the notary and the notary fee will be paid by the sender BY_SIGNER: When the notarization provider provides the notary and the notary fee will be paid by the signer */
	payment?: string | null;
};

export type AdobeSignNote = {
	/** Content of Note field */
	note?: string | null;
};

export type AdobeSignOfflineDeviceInfo = {
	/** Device Description */
	deviceDescription?: string | null;
	/** Application Description */
	applicationDescription?: string | null;
	/** The device local time. The device time provided should not be before 30 days of current date.Format should be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time, while 2016-02-25T13:46:19-05:00 represents the same time in EST */
	deviceTime?: string | null;
};

/** Pagination information for navigating through the response. */
export type AdobeSignPageInfo = {
	nextCursor?: string | null;
};

export type AdobeSignParticipantSecurityOption = {
	/** The password required for the participant to view and sign the document. Note that Acrobat Sign will never show this password to anyone, so you will need to separately communicate it to any relevant parties. The password will not be returned in GET call. When replacing a participant that has… */
	password?: string | null;
	/** The authentication method for the participants to have access to view and sign the document. When replacing a participant that has PASSWORD or PHONE authentication specified, you must supply a password or phone number for the new participant, and you cannot change the authentication method */
	authenticationMethod?: string | null;
	/** The authentication method of the notary participant to the notary */
	notaryAuthentication?: string | null;
	/** Digital Identity Gateway Provider information. */
	digAuthInfo?: AdobeSignDigAuthInfo | null;
	/** Recipient's full name */
	nameInfo?: AdobeSignNameInfo | null;
	/** The phoneInfo required for the participant to view and sign the document */
	phoneInfo?: AdobeSignPhoneInfo | null;
	/** Additional information required for the participant identity check */
	identityCheckInfo?: AdobeSignIdentityCheckInfo | null;
};

export type AdobeSignParticipantSetInfo = {
	/** Role assumed by all participants in the set (signer, approver etc.) */
	role?: string | null;
	/** The allowed signature types for participants in the set. */
	signatureInputTypes?: Array<string> | null;
	/** Notification types to disable for all members in this participant set. Currently applies only to email notifications; SMS and WhatsApp notifications are not affected. INITIAL: first notification when agreement is sent to participant for action (e.g., 'please sign' email). INTERMEDIATE: status… */
	disabledNotificationTypes?: Array<string> | null;
	/** The unique label of a participant set. For custom workflows, label specified in the participation set should map it to the participation step in the custom workflow. */
	label?: string | null;
	/** Array of ParticipantInfo objects, containing participant-specific data (e.g. email). All participants in the array belong to the same set. Required, unless ParticipantSet has the ELECTRONIC_SEALER role. Email and/or phone delivery info field is expected. */
	memberInfos?: Array<AdobeSignParticipantSetMemberInfo> | null;
	/** When you enable limited document visibility (documentVisibilityEnabled), you can specify which file (fileInfo) should be made visible to which specific participant set. Specify one or more label values of a fileInfos element. Each signer participant sets must contain at least one required… */
	visiblePages?: Array<string> | null;
	/** Details of the participation who will provide the information of current participant. */
	providerParticipationInfo?: AdobeSignProviderParticipationInfo | null;
	/** ID of the sealing credential, which can be obtained through GET /autoseals call. */
	electronicSealId?: string | null;
	/** Name of the participant set (it can be empty, but if present it must be unique within a single agreement). Maximum no of characters in participant set name is restricted to 255 */
	name?: string | null;
	/** The unique identifier of the participant. This will be ignored as part of POST or PUT calls. The Id might be null in draft state */
	id?: string | null;
	/** Participant set's private message - all participants in the set will receive the same message */
	privateMessage?: string | null;
	/** Require recipient to sign agreement with digital signature */
	isDigitalSignatureRequired?: boolean | null;
	/** Index indicating position at which signing group needs to sign. Signing group to sign at first place is assigned a 1 index. Different signingOrder specified in input should form a valid consecutive increasing sequence of integers. Otherwise signingOrder will be considered invalid. Order for… */
	order?: number | null;
};

export type AdobeSignParticipantSetMemberInfo = {
	/** The phoneInfo required for the participant to send agreement URL via SMS */
	phoneDeliveryInfo?: AdobeSignPhoneDeliveryInfo | null;
	/** Time in UTC when the form data for the participant is auto saved during signing. If provided in a POST or a PUT, it will be ignored. The data is only available to the sender when there is existing form data for the participant */
	formDataLastAutoSavedTime?: AdobeSignJsonValue | null;
	/** Recipient's full name */
	name?: string | null;
	/** Indicates if the data in the email field is valid email and can be used for sending emails */
	deliverableEmail?: boolean | null;
	/** The unique identifier of the participant. This will be ignored as part of POST or PUT calls. The Id might be null in draft state */
	id?: string | null;
	/** The isPrivate flag indicates whether a participant receives the agreement privately or not. */
	isPrivate?: boolean | null;
	/** The extended status of the participant. If provided in POST/PUT, it will be ignored */
	extendedStatus?: string | null;
	/** Email of the participant. In case of creating new Agreements(POST/PUT), either email or phoneDeliveryInfo is required */
	email?: string | null;
	/** Security options that apply to the participant */
	securityOption?: AdobeSignParticipantSecurityOption | null;
	/** The status of the participant. This cannot be changed as part of the PUT call. New participants will be ignored if added with status that is not ACTIVE. */
	status?: string | null;
};

export type AdobeSignPasswordFieldInfoDescription = {
	/** Whether password info field is visible on agreement creation page */
	visible?: boolean | null;
	/** Default value of the password info field */
	defaultValue?: string | null;
	/** Whether workflow password info field is editable */
	editable?: boolean | null;
	/** Name of password field */
	name?: string | null;
	/** Label of password field */
	label?: string | null;
	/** Whether this field is required or optional */
	required?: boolean | null;
};

export type AdobeSignPauseInfo = {
	/** An enum value indicating the reason for the pause. */
	reason?: string | null;
	/** Timestamp (ISO 8601) when pause period ends */
	expiration?: AdobeSignJsonValue | null;
	/** Secure participant Id. Present only if the cause of the pause was a participant. */
	triggeredBy?: string | null;
};

export type AdobeSignPhoneDeliveryInfo = {
	/** The country ISO Alpha-2 code required for the participant to which the agreement URL is sent via SMS */
	countryIsoCode?: string | null;
	/** The phone number required for the participant to which the agreement URL is sent via SMS. The phone number is required when phoneDeliveryInfo attribute is defined */
	phone?: string | null;
	/** The numeric country calling code (ISD code) required for the participant to which the agreement URL is sent via SMS */
	countryCode?: string | null;
	/** The notification method via which the agreement will get delivered using the phone number. The possible values are SMS and WHATSAPP. If none specified, defaults to SMS notification method */
	notificationMethod?: string | null;
};

export type AdobeSignPhoneInfo = {
	/** The country ISO Alpha-2 code required for the participant to view and sign the document if authentication method is PHONE */
	countryIsoCode?: string | null;
	/** The phone number required for the participant to view and sign the document if authentication method is PHONE. When replacing a participant that has PHONE authentication specified, you must supply a phone number for the new participant. */
	phone?: string | null;
	/** The numeric country calling code (ISD code) required for the participant to view and sign the document if authentication type is PHONE */
	countryCode?: string | null;
};

export type AdobeSignPostSignOption = {
	/** A publicly accessible url to which the user will be sent after successfully completing the signing process */
	redirectUrl?: string | null;
	/** The delay (in seconds) before the user is taken to the success page. If this value is greater than 0, the user will first see the standard Acrobat Sign success message, and then after a delay will be redirected to your success page */
	redirectDelay?: number | null;
};

export type AdobeSignProviderParticipantSetInfo = {
	/** It indicates whether it is mandatory or not for the provider participant to provide the details for the unknown participant */
	actionRequired?: boolean | null;
	/** The description for the provider participant who is responsible to provide details like name, email for the unknown participant. */
	actionDescription?: string | null;
};

export type AdobeSignProviderParticipationInfo = {
	/** Participation set ID of provider participant (corresponding signer in case of witness, corresponding host in case of in-person-signer). Ignored as part of POST call */
	participationSetId?: string | null;
	/** Label of provider participant (corresponding signer in case of witness, corresponding host in case of in-person-signer. Ensure to have unique label across all signers to identify them uniquely.) */
	label?: string | null;
	/** Participation ID of provider participant (corresponding signer in case of witness, corresponding host in case of in-person-signer). Ignored as part of POST call */
	participationId?: string | null;
};

export type AdobeSignRecipientGroupInfo = {
	/** The type of ownership for this recipient group. */
	ownerType?: string | null;
	/** The date the recipient group was created. Format would be date-time with an offset from UTC/Greenwich in the ISO-8601 calendar system, such as 2007-12-03T10:15:30+01:00. */
	createdDate?: string | null;
	/** The user id for the creator of the recipient group. */
	createdBy?: string | null;
	/** The date the recipient group was last modified. Format would be date-time with an offset from UTC/Greenwich in the ISO-8601 calendar system, such as 2007-12-03T10:15:30+01:00. */
	lastModifiedDate?: string | null;
	/** The user id for the user who last modified the recipient group. */
	lastModifiedBy?: string | null;
	/** The number of members in the recipient group. */
	memberCount?: number | null;
	/** The list of the members of the recipient group. */
	members?: Array<AdobeSignRecipientGroupMemberInfo> | null;
	/** The display name for the recipient group. */
	name?: string | null;
	/** The type of permission the caller has for accessing the recipient group. */
	permission?: string | null;
	/** The unique identifier for the recipient group. */
	id?: string | null;
	/** The id for the owner of the recipient group. Could be a user id, group id, or account id, depending on ownerType below. */
	ownerId?: string | null;
};

export type AdobeSignRecipientGroupMemberInfo = {
	/** The email address for the recipient group member. */
	email?: string | null;
};

export type AdobeSignRecipientsListInfoDescription = {
	/** The current roles of the participant. A participant can have one or more roles */
	role?: Array<string> | null;
	/** Whether current field is visible. If visible attribute for this field is false then this field should not be shown in the agreement creation UI using this workflow to user */
	visible?: boolean | null;
	/** whether fax is allowed or not */
	allowfax?: boolean | null;
	/** A default email or fax number */
	defaultValue?: string | null;
	/** Whether current field can be edited. If editable attribute for this field is false then this field should not be provided in the agreement creation request and default value of this field will be used in agreement creation */
	editable?: boolean | null;
	/** Indicates CCs corresponding to recipient */
	recipientCcs?: Array<string> | null;
	/** maximum number of entries allowed in the current recipient list */
	maxListCount?: AdobeSignJsonValue | null;
	/** The isPrivate flag indicates whether a participant receives the agreement privately or not */
	isPrivate?: boolean | null;
	/** A display text for the workflow user that can be used for the current recipients list */
	label?: string | null;
	/** Identifier of the reusable recipient group */
	recipientGroupId?: string | null;
	/** whether sender is allowed as a recipient */
	allowSender?: boolean | null;
	/** minimum number of entries allowed in the current recipient list */
	minListCount?: AdobeSignJsonValue | null;
	/** authentication method for the current recipient list to have access to view and sign the document */
	authenticationMethod?: string | null;
	/** Name of the current RecipientInfo list */
	name?: string | null;
	/** Private message intended for the recipient. In case of a recipient group, all members of the recipient group will receive the same message */
	privateMessage?: string | null;
};

/** Enhanced redirect information for the specific page the user will be taken to after completing the signing process. redirectOptions should not be provided in offline agreement creation */
export type AdobeSignRedirectOption = {
	/** The delay (in seconds) before the user gets redirected to the specific page associated with an action. If delay is not 0, then the user will first see the standard Acrobat Sign message, and then after the delay will be redirect to the specified page */
	delay?: number | null;
	/** The specific action that this redirect applies to. Allowed action is DECLINED : Participant has rejected the agreement. More actions to be added in a future release */
	action?: string | null;
	/** The publicly accessible URL which the user will be redirected to */
	url?: string | null;
};

export type AdobeSignReminderCreationResult = {
	/** An identifier of the reminder resource created on the server. If provided in POST or PUT, it will be ignored */
	id?: string | null;
	/** Array of secure participant IDs for recipients who will not receive reminder notifications due to REMINDER notification disabling configuration. Returns null if no recipients are disabled. */
	disabledRecipients?: Array<string> | null;
};

export type AdobeSignReminderParticipant = {
	/** The unique identifier of the participant */
	participantId?: string | null;
	/** The phoneInfo required for the participant to send agreement URL via SMS */
	phoneDeliveryInfo?: AdobeSignPhoneDeliveryInfo | null;
	/** The full name of the participant */
	name?: string | null;
	/** Indicates if the data in the email field is valid email and can be used for sending emails */
	deliverableEmail?: boolean | null;
	/** The email address of the participant */
	email?: string | null;
};

export type AdobeSignRemindersResponse = {
	/** A list of one or more reminders created on the agreement specified by the unique identifier agreementId by the user invoking the API. */
	reminderInfoList?: Array<AdobeSignAgreementReminderInfo> | null;
};

export type AdobeSignRemovedParticipant = {
	/** The full name of the removed participant */
	name?: string | null;
	/** The email address of the removed participant */
	email?: string | null;
};

export type AdobeSignSearchPageInfo = {
	/** 0-based row number of the last returned result + 1. Set to 0 (or not set) if there are no more search results. Set to NULL if all search results were returned and there are no more search results for the next page. */
	nextIndex?: number | null;
};

export type AdobeSignSearchResultParticipant = {
	/** ['ORIGINATOR' or 'CC' or 'SENDER' or 'SIGNER' or 'APPROVER' or 'FORM_FILLER' or 'ACCEPTOR' or 'CERTIFIED_RECIPIENT' or 'DELEGATE_TO_SIGNER' or 'DELEGATE_TO_APPROVER' or 'DELEGATE_TO_FORM_FILLER' or 'DELEGATE_TO_ACCEPTOR' or 'DELEGATE_TO_CERTIFIED_RECIPIENT' or 'NOTARY_SIGNER' or… */
	role?: Array<string> | null;
	/** The full name of the participant, if available. */
	fullName?: string | null;
	/** The name of the company of the participant, if available. */
	company?: string | null;
	/** The names of the participant sets. Returned only if the participant belongs to any participant sets. */
	participantSetNames?: Array<string> | null;
	/** The email of the user. */
	email?: string | null;
};

export type AdobeSignSearchResults = {
	/** Object that contains AGREEMENT_ASSETS search results. */
	agreementAssetsResults?: AdobeSignAgreementAssetsResults | null;
	/** Total number of search results across all scopes. */
	totalHits?: number | null;
};

export type AdobeSignSearchStatusInfo = {
	/** Status code returned for the search response. */
	code?: number | null;
	/** Descriptive message corresponding to the status code. */
	message?: string | null;
};

export type AdobeSignSecurityOption = {
	/** The Content Protection Preference will be used to secure the view of the PDF document. It is an optional field */
	contentProtectionPreference?: AdobeSignContentProtectionPreferences | null;
	/** The secondary password that will be used to secure the PDF document. Note that Acrobat Sign will never show this password to anyone, so you will need to separately communicate it to any relevant parties */
	openPassword?: string | null;
};

export type AdobeSignSendOptions = {
	/** Control notification mails for Agreement initiation events - ACTION_REQUESTED and CREATED */
	initEmails?: string | null;
	/** Control notification mails for agreement-in-process events - DELEGATED, REPLACED */
	inFlightEmails?: string | null;
	/** Control notification mails for agreement completion events - COMPLETED, CANCELLED, EXPIRED and REJECTED */
	completionEmails?: string | null;
};

export type AdobeSignSenderInfo = {
	/** The unique identifier of the sender of the agreement. */
	participantId?: string | null;
	/** The date when the sender was added. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	createdDate?: AdobeSignJsonValue | null;
	/** True if the agreement is hidden for the user that is calling the API. Only returned if self is true. */
	hidden?: boolean | null;
	/** Name of the sender, if available. */
	name?: string | null;
	/** True if the sender is the same user that is calling the API. */
	self?: boolean | null;
	/** Company of the sender, if available. */
	company?: string | null;
	/** The user ID of the sender. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	userId?: string | null;
	/** Email of the sender of the agreement. */
	email?: string | null;
	/** The agreement status with respect to the participant set. This cannot be changed as part of the PUT call. */
	status?: string | null;
};

/** A setting data with name and value */
export type AdobeSignSettingData = {
	/** Name of the setting */
	name?: string | null;
	/** Value of the setting. */
	value?: Record<string, AdobeSignJsonValue> | null;
};

export type AdobeSignSettingsInfo = {
	/** Can user only create agreeements using workflows by uploading a document upload that matches an identifier specified on the first page? */
	sendRestrictedToWorkflowsFromMatchText?: AdobeSignBooleanSettingInfo | null;
	/** Can user create multicast workflows? */
	canUseMulticastWorkflows?: AdobeSignBooleanSettingInfo | null;
	/** Can user only create agreeements using workflows? */
	sendRestrictedToWorkflows?: AdobeSignBooleanSettingInfo | null;
	/** Can user create library documents? */
	libaryDocumentCreationVisible?: AdobeSignBooleanSettingInfo | null;
	/** Does user have self signing workflow enabled? */
	canUseSelfSigningWorkflows?: AdobeSignBooleanSettingInfo | null;
	/** Can user send agreements for signature to others? */
	userCanSend?: AdobeSignBooleanSettingInfo | null;
	/** Can user create web forms? */
	widgetCreationVisible?: AdobeSignBooleanSettingInfo | null;
};

/** Settings information searched for user */
export type AdobeSignSettingsQueryResponseInfo = {
	/** A list of setting data objects requested by user. If none were requested, all public setting data objects will be present. */
	settings?: Array<AdobeSignSettingData> | null;
	/** A list of invalid setting names requested by user. */
	notFound?: Array<string> | null;
};

export type AdobeSignShareCreationResponse = {
	/** The unique identifier of the participant */
	participantId?: string | null;
	/** The email address that was requested */
	email?: string | null;
};

export type AdobeSignShareCreationResponseList = {
	/** List of ShareCreationResponse */
	shareCreationResponseList?: Array<AdobeSignShareCreationResponse> | null;
};

export type AdobeSignShareParticipantInfo = {
	/** The unique identifier of the sharee participant of the agreement. */
	participantId?: string | null;
	/** True if the agreement is hidden for the user that is calling the API. Only returned if self is true. */
	hidden?: boolean | null;
	/** Name of the sharee participant, if available. */
	name?: string | null;
	/** True if the Share participant is the same user that is calling the API. */
	self?: boolean | null;
	/** The unique identifier of the participant who shared the agreement. */
	sharerParticipantId?: string | null;
	/** Company of the sharee participant, if available. */
	company?: string | null;
	/** Email of the sharee participant of the agreement. */
	email?: string | null;
};

export type AdobeSignSharingGroupInfo = {
	/** Full name of the sharee. This will be ignored if provided in POST or PUT calls */
	shareeName?: string | null;
	/** Email of existing Acrobat Sign user in the same account as the API caller. */
	shareeEmail?: string | null;
	/** The unique identifier of the sharee. This will be ignored if provided in POST or PUT calls */
	shareeId?: string | null;
};

export type AdobeSignSharingInfo = {
	/** Full name of the sharee. This will be ignored if provided in POST or PUT calls */
	name?: string | null;
	/** The unique identifier of the sharee. This Id can be either Group ID or User ID */
	id?: string | null;
	/** Sharee type. Only supports GROUP share. */
	type?: string | null;
};

export type AdobeSignSupportingDocument = {
	/** Display name of the document */
	displayLabel?: string | null;
	/** The unique identifier of the participant that uploaded the supporting document */
	participantId?: string | null;
	/** Number of pages in the document */
	numPages?: number | null;
	/** The name of the supporting document field */
	fieldName?: string | null;
	/** Id representing the document */
	id?: string | null;
	/** Mime-type of the document */
	mimeType?: string | null;
};

export type AdobeSignTransientDocumentResponse = {
	/** The unique identifier of the uploaded document that can be used in an agreement or a bulk send or web form creation call */
	transientDocumentId?: string | null;
};

export type AdobeSignURLFileInfo = {
	/** The original system file name of the document being sent */
	name?: string | null;
	/** The mime type of the referenced file, used to determine if the file can be accepted and the necessary conversion steps can be performed */
	mimeType?: string | null;
	/** A publicly accessible URL for retrieving the raw file content */
	url?: string | null;
};

export type AdobeSignUserCreationResponse = {
	/** Status of the user */
	userStatus?: string | null;
	/** The unique identifier for user in REST APIs. This identifier will not be compatible with any existing SOAP APIs and is different from user key that SOAP APIs provide and consume. userid being provided here and userkey that SOAP uses are different and the two can not be interchanged with each other */
	userId?: string | null;
};

/** A JSON of one user event, null */
export type AdobeSignUserEvent = {
	/** The date of the user event. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	date?: string | null;
	/** Account admin user ID */
	adminUserId?: string | null;
	/** The identifier for the group where user is moved from. */
	fromGroupId?: string | null;
	/** The identifier for the group where user is moved to. */
	toGroupId?: string | null;
	/** Type of user event */
	event?: string | null;
	/** The identifier for the event. */
	userEventId?: string | null;
	/** The user ID of the signing participant. */
	userId?: string | null;
	/** The identifier for participation. */
	participationId?: string | null;
};

/** A JSON list of all user events */
export type AdobeSignUserEventsList = {
	/** Pagination information for navigating through the response */
	page?: AdobeSignPageInfo | null;
	/** List of user events */
	userEvents?: Array<AdobeSignUserEvent> | null;
};

export type AdobeSignUserGroupInfo = {
	/** List of some group membership settings. */
	settings?: AdobeSignSettingsInfo | null;
	/** Date group was created */
	createdDate?: AdobeSignJsonValue | null;
	/** True if user is group admin. */
	isGroupAdmin?: boolean | null;
	/** True if the group is the user's primary group. */
	isPrimaryGroup?: boolean | null;
	/** Name of the group. This will be ignored as part of PUT call. */
	name?: string | null;
	/** Unique identifier of the group */
	id?: string | null;
	/** Status of the group membership */
	status?: string | null;
};

export type AdobeSignUserGroupsInfo = {
	/** The list of groups for given user. */
	groupInfoList?: Array<AdobeSignUserGroupInfo> | null;
};

export type AdobeSignUserInfo = {
	/** The account id of the user. This will be ignored as part of PUT calls. */
	accountId?: string | null;
	/** The first name of the user */
	firstName?: string | null;
	/** The last name of the user */
	lastName?: string | null;
	/** True if user is account admin */
	isAccountAdmin?: boolean | null;
	/** The name of company of the user */
	company?: string | null;
	/** A unique identifier of the user resource for REST APIs as issued by Acrobat Sign. */
	id?: string | null;
	/** The email address of the user */
	email?: string | null;
};

export type AdobeSignUserStatusUpdateResponse = {
	/** The result of the attempt to activate or deactivate the user */
	code?: string | null;
	/** A status value showing the result of this operation */
	state?: string | null;
	/** String result message if there was no error */
	message?: string | null;
};

export type AdobeSignUserWebhook = {
	/** Id of the resource type for which you want to create webhook. Provide agreementId if webhook needs to be created for an agreement. Similarly, widgetId if webhook needs to be created for a web form, megaSignId if webhook needs to be created for a bulk send and libraryDocumentId if webhook needs… */
	resourceId?: string | null;
	/** Info of webhook url */
	webhookUrlInfo?: AdobeSignWebhookUrlInfo | null;
	/** Determines events for which the webhook is triggered. The possible values are AGREEMENT_CREATED : When an agreement is created , AGREEMENT_ACTION_DELEGATED : When an agreement is delegated , AGREEMENT_RECALLED : When an agreement is recalled , AGREEMENT_REJECTED : When an agreement is rejected ,… */
	webhookSubscriptionEvents?: Array<string> | null;
	/** Scope of webhook. Can't be modified in PUT request. The possible values are ACCOUNT, GROUP, USER or RESOURCE */
	scope?: string | null;
	/** The name of the webhook */
	name?: string | null;
	/** The unique identifier of the webhook. Will only be returned in GET request. Can't be modified in PUT request */
	id?: string | null;
	/** Timestamp when the webhook was last updated. Will only be returned in GET request. Can't be modified in PUT request */
	lastModified?: string | null;
	/** The display name of the application through which webhook is created */
	applicationDisplayName?: string | null;
	/** The name of the application through which webhook is created */
	applicationName?: string | null;
	/** Emails of existing Acrobat Sign users to receive warnings and disablement notifications, only Admins can set this. */
	problemNotificationEmails?: Array<AdobeSignWebhookProblemNotificationEmails> | null;
	/** The resource for which you want to create webhook. Need to specify only if scope is 'RESOURCE'. Can't be modified in PUT request. The possible values are AGREEMENT, WIDGET, MEGASIGN AND LIBRARY_DOCUMENT */
	resourceType?: string | null;
	/** Status of the webhook. Determines whether the webhook will be actually triggered. Default: ACTIVE, if ACTIVE, this webhook will receive event requests. If INACTIVE, this webhook will not receive event requests. Can't provide status in POST/PUT requests. */
	status?: string | null;
};

export type AdobeSignUserWebhooks = {
	/** An array of web form items */
	userWebhookList?: Array<AdobeSignUserWebhook> | null;
	/** Pagination information for navigating through the response */
	page?: AdobeSignPageInfo | null;
};

export type AdobeSignUserWidget = {
	/** True if agreement is hidden for the user */
	hidden?: boolean | null;
	/** Unique identifier of the group */
	groupId?: string | null;
	/** The date on which the web form was last modified. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	modifiedDate?: string | null;
	/** The name of the web form. */
	name?: string | null;
	/** The unique identifier of a web form */
	id?: string | null;
	/** The embedded javascript code of the web form */
	javascript?: string | null;
	/** The hosted url of the web form */
	url?: string | null;
	/** The web form status (AUTHORING, ACTIVE, DRAFT, DISABLED) */
	status?: string | null;
};

export type AdobeSignUserWidgets = {
	/** An array of web form items */
	userWidgetList?: Array<AdobeSignUserWidget> | null;
	/** Pagination information for navigating through the response */
	page?: AdobeSignPageInfo | null;
};

export type AdobeSignUserWorkflow = {
	/** The full name of the workflow originator. It will be ignored in POST/PUT requests */
	originatorName?: string | null;
	/** Identifier of scope. Currently it is applicable for scope GROUP only and the value will be groupId. */
	scopeId?: string | null;
	/** The date on which the workflow was created. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	created?: string | null;
	/** The display name of the workflow. */
	displayName?: string | null;
	/** Description provided for this workflow at the time of its creation */
	description?: string | null;
	/** Unique string for matching a document to this workflow */
	matchText?: string | null;
	/** The workflow scope (ACCOUNT or GROUP or OTHER) */
	scope?: string | null;
	/** The name of the workflow. */
	name?: string | null;
	/** The date on which the workflow was modified. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	modified?: string | null;
	/** List of sharees, valid only in case of USER share */
	sharingGroupInfos?: Array<AdobeSignSharingGroupInfo> | null;
	/** The unique identifier of a workflow */
	id?: string | null;
	/** Initial originator of the workflow */
	originatorId?: string | null;
	/** The workflow status (ACTIVE or DRAFT or INACTIVE or OTHER) */
	status?: string | null;
};

export type AdobeSignUserWorkflows = {
	/** An array of workflows */
	userWorkflowList?: Array<AdobeSignUserWorkflow> | null;
};

export type AdobeSignUsersInfo = {
	/** The list of users in the account. */
	userInfoList?: Array<AdobeSignUserInfo> | null;
	/** Pagination information for navigating through the response */
	page?: AdobeSignPageInfo | null;
};

export type AdobeSignVaultingInfo = {
	/** For accounts set up for document vaulting and the option to enable per agreement, this determines whether the document is to be vaulted */
	enabled?: boolean | null;
};

export type AdobeSignWebhookAgreementEvents = {
	/** Determines whether agreement detailed info will be returned in the response payload */
	includeDetailedInfo?: boolean | null;
	/** Determines whether participants info will be returned in the response payload */
	includeParticipantsInfo?: boolean | null;
	/** Determines whether documents will be returned in webhook response payload. If set to true, signed document will be returned in base 64 encoded format in JSON when signing is complete */
	includeSignedDocuments?: boolean | null;
	/** Determines whether document info will be returned in the response payload */
	includeDocumentsInfo?: boolean | null;
};

export type AdobeSignWebhookConditionalParams = {
	/** Conditional parameters for webhook web form events */
	webhookWidgetEvents?: AdobeSignWebhookWidgetEvents | null;
	/** Conditional parameters for webhook Send in Bulk events */
	webhookMegaSignEvents?: AdobeSignWebhookMegaSignEvents | null;
	/** Conditional parameters for webhook library document events */
	webhookLibraryDocumentEvents?: AdobeSignWebhookLibraryDocumentEvents | null;
	/** Conditional parameters for webhook agreement events */
	webhookAgreementEvents?: AdobeSignWebhookAgreementEvents | null;
};

/** A JSON that contains the id of the newly created webhook */
export type AdobeSignWebhookCreationResponse = {
	/** An identifier of the webhook resource created */
	id?: string | null;
};

export type AdobeSignWebhookInfo = {
	/** Id of the resource type for which you want to create webhook. Provide agreementId if webhook needs to be created for an agreement. Similarly, widgetId if webhook needs to be created for a web form, megaSignId if webhook needs to be created for a bulk send and libraryDocumentId if webhook needs… */
	resourceId?: string | null;
	/** Info of webhook url */
	webhookUrlInfo?: AdobeSignWebhookUrlInfo | null;
	/** Conditions which webhook creator can specify for the payload while creating or updating a webhook */
	webhookConditionalParams?: AdobeSignWebhookConditionalParams | null;
	/** Timestamp when the webhook was created. Will only be returned in GET request. Can't be modified in PUT request */
	created?: string | null;
	/** Determines events for which the webhook is triggered. The possible values are AGREEMENT_CREATED : When an agreement is created , AGREEMENT_ACTION_DELEGATED : When an agreement is delegated , AGREEMENT_RECALLED : When an agreement is recalled , AGREEMENT_REJECTED : When an agreement is rejected ,… */
	webhookSubscriptionEvents?: Array<string> | null;
	/** The display name of the application through which webhook is created */
	applicationDisplayName?: string | null;
	/** Emails of existing Acrobat Sign users to receive warnings and disablement notifications, only Admins can set this. */
	problemNotificationEmails?: Array<AdobeSignWebhookProblemNotificationEmails> | null;
	/** Scope of webhook. Can't be modified in PUT request. The possible values are ACCOUNT, GROUP, USER or RESOURCE */
	scope?: string | null;
	/** The name of the webhook */
	name?: string | null;
	/** The unique identifier of the webhook. Will only be returned in GET request. Can't be modified in PUT request */
	id?: string | null;
	/** Timestamp when the webhook was last updated. Will only be returned in GET request. Can't be modified in PUT request */
	lastModified?: string | null;
	/** The state in which the webhook should be created */
	state?: string | null;
	/** The name of the application through which webhook is created */
	applicationName?: string | null;
	/** The resource for which you want to create webhook. Need to specify only if scope is 'RESOURCE'. Can't be modified in PUT request. The possible values are AGREEMENT, WIDGET, MEGASIGN AND LIBRARY_DOCUMENT */
	resourceType?: string | null;
	/** Status of the webhook. Determines whether the webhook will be actually triggered. Default: ACTIVE, if ACTIVE, this webhook will receive event requests. If INACTIVE, this webhook will not receive event requests. Can't provide status in POST/PUT requests. */
	status?: string | null;
	/** Link an Adobe OAuth 2.0 webhook endpoint. */
	webhookEndpointInfo?: {
		webhookEndpointId?: string | null;
		domainPrefix?: string | null;
		urlSuffix?: string | null;
	} | null;
};

export type AdobeSignWebhookLibraryDocumentEvents = {
	/** Determines whether agreement detailed info will be returned in the response payload */
	includeDetailedInfo?: boolean | null;
	/** Determines whether document info will be returned in the response payload */
	includeDocumentsInfo?: boolean | null;
};

export type AdobeSignWebhookMegaSignEvents = {
	/** Determines whether megaign detailed info will be returned in the response payload */
	includeDetailedInfo?: boolean | null;
};

export type AdobeSignWebhookProblemNotificationEmails = {
	/** Email of existing Acrobat Sign user in the same account or group as the API caller */
	email?: string | null;
};

export type AdobeSignWebhookUrlInfo = {
	/** Info of webhook url */
	url?: string | null;
};

export type AdobeSignWebhookWidgetEvents = {
	/** Determines whether agreement detailed info will be returned in the response payload */
	includeDetailedInfo?: boolean | null;
	/** Determines whether participants info will be returned in the response payload */
	includeParticipantsInfo?: boolean | null;
	/** Determines whether document info will be returned in the response payload */
	includeDocumentsInfo?: boolean | null;
};

export type AdobeSignWidegetCCParticipantInfo = {
	/** The unique identifier of the CC participant of the web form. */
	participantId?: string | null;
	/** True if the web form is hidden for the user that is calling the API. Only returned if self is true. */
	hidden?: boolean | null;
	/** Name of the CC participant, if available. */
	name?: string | null;
	/** True if the CC participant of the web form is the same user that is calling the API. */
	self?: boolean | null;
	/** Company of the CC participant, if available. */
	company?: string | null;
	/** Email of the CC participant of the web form */
	email?: string | null;
};

export type AdobeSignWidgetAdditionalParticipationSetInfo = {
	/** Represents all the attributes related to the unknown participant and its provider. If it is defined then the participant will be treated as an unknown participant. */
	providerParticipantSetInfo?: AdobeSignProviderParticipantSetInfo | null;
	/** Role assumed by all participants in the set (signer, approver, etc.) Web Form First Participant will only have roles - Signer, Approver, Acceptor and Form Filler */
	role?: string | null;
	/** ID of the sealing credential, which can be obtained through GET /autoseals call. */
	electronicSealId?: string | null;
	/** Name of ParticipantSet (it can be empty, but needs not to be unique in a single agreement). Maximum no of characters in participant set name is restricted to 255. This cannot be changed as part of the PUT call. */
	name?: string | null;
	/** The unique identifier of the Web form participant. This will be ignored as part of POST or PUT calls.The Id might be null in draft state, */
	id?: string | null;
	/** Private message for the participants in the set */
	privateMessage?: string | null;
	/** Array of ParticipantInfo objects, containing participant-specific data (email, e.g.) for all the additional participants in the web form. If the email of the participant is unknown at the time of web form creation, the email should be left empty. Required, unless ParticipantSet has the… */
	memberInfos?: Array<AdobeSignWidgetParticipantInfo> | null;
	/** Index indicating position at which signing group needs to sign. Additional participant to sign at first place is assigned a index of 1. Web Form participant should not have any order specified. Web Form participant should not have any email address and and can not have phone authentication… */
	order?: number | null;
};

export type AdobeSignWidgetAgreement = {
	/** True if agreement is hidden for the user */
	hidden?: boolean | null;
	/** The display date for the agreement. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	displayDate?: string | null;
	/** Unique identifier of the group */
	groupId?: string | null;
	/** True if this is an e-sign document */
	esign?: boolean | null;
	/** Name of the Agreement */
	name?: string | null;
	/** The most relevant current user set for the agreement. It is typically the next signer if the agreement is from the current user, or the sender if received from another user */
	displayParticipantSetInfos?: Array<AdobeSignDisplayWidgetParticipantSetInfo> | null;
	/** A version ID which uniquely identifies the current version of the agreement */
	latestVersionId?: string | null;
	/** The unique identifier of the agreement.If provided in POST, it will simply be ignored */
	id?: string | null;
	/** The kind of agreement */
	type?: string | null;
	/** The parent id of a bulk send child *OR* the originating id of a web form agreement instance */
	parentId?: string | null;
	/** The current status of the document from the perspective of the originator */
	status?: string | null;
};

export type AdobeSignWidgetAgreements = {
	/** An array of UserAgreement items */
	userAgreementList?: Array<AdobeSignWidgetAgreement> | null;
	/** Pagination information for navigating through the response */
	page?: AdobeSignPageInfo | null;
};

export type AdobeSignWidgetCcInfo = {
	/** Private message for the CCs */
	privateMessage?: string | null;
	/** Email of the CC participant of the web form */
	email?: string | null;
};

/** A JSON object describing the web form */
export type AdobeSignWidgetCreationResponse = {
	/** The unique identifier of web form which can be used to retrieve the data entered by the signers. */
	id?: string | null;
};

export type AdobeSignWidgetDetailedParticipantInfo = {
	/** True if the agreement is hidden for the user that is calling the API. Only returned if self is true. Ignored (not required) if modifying a participant (PUT). */
	hidden?: boolean | null;
	/** The isPrivate flag indicates whether a participant receives the agreement privately or not. */
	isPrivate?: boolean | null;
	/** The user ID of the participant. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	userId?: string | null;
	/** Security options that apply to the participant. */
	securityOption?: AdobeSignWidgetParticipantSecurityOption | null;
	/** The phoneInfo required for the participant to send agreement URL via SMS */
	phoneDeliveryInfo?: AdobeSignPhoneDeliveryInfo | null;
	/** The date when the participant was added. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	createdDate?: AdobeSignJsonValue | null;
	/** Time in UTC when the form data for the participant is auto saved during signing. If provided in a POST or a PUT, it will be ignored. The data is only available to the sender when there is existing form data for the participant */
	formDataLastAutoSavedTime?: AdobeSignJsonValue | null;
	/** The name of the participant, if available. Name is required for witness participants as part of the PUT call. */
	name?: string | null;
	/** True if this participant is the same user that is calling the API. Returned as part of Get. Ignored (not required) if modifying a participant set (PUT). */
	self?: boolean | null;
	/** The company of the participant, if available. This cannot be changed as part of the PUT call. */
	company?: string | null;
	/** Indicates if the data in the email field is valid email and can be used for sending emails */
	deliverableEmail?: boolean | null;
	/** The unique identifier of the participant. This will be returned as part of Get call. */
	id?: string | null;
	/** Email of the participant. In case of modifying a participant set (PUT) this is a required field. In case of GET, this is the required field and will always be returned unless it is a fax workflow (legacy agreements) that were created using fax as input */
	email?: string | null;
};

export type AdobeSignWidgetDetailedWidgetParticipantSetInfo = {
	/** Represents the attributes related to a unknown participant's provider. */
	providerParticipantSetInfo?: AdobeSignProviderParticipantSetInfo | null;
	/** Role assumed by all participants in the set (signer, approver etc.). This cannot be changed as part of the PUT call. */
	role?: string | null;
	/** Name of ParticipantSet (it can be empty, but needs not to be unique in a single agreement). Maximum no of characters in participant set name is restricted to 255. This cannot be changed as part of the PUT call. */
	name?: string | null;
	/** The unique identifier of the participant set. This cannot be changed as part of the PUT call. */
	id?: string | null;
	/** Array of ParticipantInfo objects, containing participant-specific data (e.g. email). All participants in the array belong to the same set */
	memberInfos?: Array<AdobeSignWidgetDetailedParticipantInfo> | null;
	/** Index indicating sequential signing group (specified for hybrid routing). This cannot be changed as part of the PUT call. */
	order?: number | null;
};

export type AdobeSignWidgetDocuments = {
	/** A list of documents */
	documents?: Array<AdobeSignDocument> | null;
};

export type AdobeSignWidgetEvent = {
	/** The date of the audit event. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	date?: string | null;
	/** This is present for ACTION_REQUESTED event when participation is private */
	participantIsPrivate?: boolean | null;
	/** Signer changed name at signing : new name used to sign. */
	signerNewName?: string | null;
	/** Signing reason captured during ESIGN or DIGSIGN. Reasons are seperated by ;\n if there are more than one reason */
	signingReason?: string | null;
	/** Signer changed name at signing : name used previous to signing. */
	signerOldName?: string | null;
	/** A description of the audit event */
	description?: string | null;
	/** The signature input type selected by the signer */
	signatureInputType?: string | null;
	/** The IP address of the user that created the event */
	actingUserIpAddress?: string | null;
	/** Email address of the user that is the participant for the event. This may be different than the acting user for certain event types. For example, for a DELEGATION event, this is the user who was delegated to */
	participantEmail?: string | null;
	/** Type of web form event */
	type?: string | null;
	/** The unique identifier of the participant for the event. This may be different than the acting user for certain event types. For example, for a DELEGATION event, this is the user who was delegated to */
	participantId?: string | null;
	/** Email address of the user that created the event */
	actingUserEmail?: string | null;
	/** This is present for ESIGNED events when the participation is signed digitally */
	digitalSignatureInfo?: AdobeSignDigitalSignatureInfo | null;
	/** The device used to sign the agreement */
	signatureDevice?: string | null;
	/** The identifier for the event. */
	id?: string | null;
	/** Phone number of the participant to whom an agreement URL is sent */
	participantPhoneNumber?: string | null;
	/** Full name of the user that initiated the event on behalf of the acting user when the account is shared. Will be empty if there is no account sharing in effect */
	initiatingUserName?: string | null;
	/** A list of one or more participants who received the reminders */
	reminderParticipants?: Array<AdobeSignReminderParticipant> | null;
	/** The name of the acting user */
	actingUserName?: string | null;
	/** Email of the user that was replaced by the participant for the event. This may be different than the acting user for certain event types. For example, for a DELEGATION event, this is the user who was delegated to */
	replacedParticipantEmail?: string | null;
	/** Role assumed by all participants in the participant set the participant belongs to (signer, approver etc.). */
	participantRole?: string | null;
	/** The identifier assigned by the vault provider for the vault event (if vaulted, otherwise null) */
	vaultEventId?: string | null;
	/** An ID which uniquely identifies the version of the document associated with this audit event */
	versionId?: string | null;
	/** Phone number from the device used when the participation is completed on a mobile phone */
	devicePhoneNumber?: string | null;
	/** Email address of the user that initiated the event on behalf of the acting user when the account is shared. Will be empty if there is no account sharing in effect */
	initiatingUserEmail?: string | null;
	/** Full name of the user that was replaced by the participant for the event. This may be different than the acting user for certain event types. For example, for a DELEGATION event, this is the user who was delegated to */
	replacedParticipantName?: string | null;
	/** Name of the vault provider for the vault event (if vaulted, otherwise null) */
	vaultProviderName?: string | null;
	/** The event comment. For RECALLED or REJECTED, the reason given by the user that initiates the event. For DELEGATE or SHARE, the message from the acting user to the participant */
	comment?: string | null;
	/** The device used for the event. */
	device?: string | null;
	/** A unique identifier linking offline events to synchronization events (specified for offline signing events and synchronization events, else null) */
	synchronizationId?: string | null;
	/** Location of the device that generated the event (This value may be null due to limited privileges) */
	deviceLocation?: AdobeSignWidgetEventDeviceLocation | null;
};

export type AdobeSignWidgetEventDeviceLocation = {
	/** Latitude coordinate */
	latitude?: AdobeSignJsonValue | null;
	/** Longitude coordinate */
	longitude?: AdobeSignJsonValue | null;
};

export type AdobeSignWidgetEventList = {
	/** An array of event objects. */
	events?: Array<AdobeSignWidgetEvent> | null;
};

export type AdobeSignWidgetFileInfo = {
	/** Indicates that this document needs to be notarized */
	notarize?: boolean | null;
	/** ID for a transient document that will be added to the web form */
	transientDocumentId?: string | null;
	/** A document that is associated with the web form. This field cannot be provided in POST call. In case of GET call, this is the only field returned in the response */
	document?: AdobeSignDocument | null;
	/** URL for an external document to add to the agreement */
	urlFileInfo?: AdobeSignURLFileInfo | null;
};

/** A JSON list of all of the fields for a form */
export type AdobeSignWidgetFormFields = {
	/** List of the form fields in an agreement */
	fields?: Array<AdobeSignFormField> | null;
};

export type AdobeSignWidgetInActiveInfo = {
	/** Redirect the user to this URL when the web form is accessed. This is required if message is not provided. Both message and redirectUrl cannot be specified. */
	redirectUrl?: string | null;
	/** Display this custom message to the user when the web form is accessed. Note that this can contain wiki markup to include clickable links in the message. This is required if redirectUrl is not provided. Both message and redirectUrl cannot be specified. */
	message?: string | null;
};

export type AdobeSignWidgetMembersInfo = {
	/** Information of CC participants of the web form. */
	ccsInfo?: Array<AdobeSignWidegetCCParticipantInfo> | null;
	/** Information about the web form additional participant Sets */
	additionalParticipantSets?: Array<AdobeSignWidgetDetailedWidgetParticipantSetInfo> | null;
	/** Information about the web form participant Set */
	widgetParticipantSet?: AdobeSignWidgetDetailedWidgetParticipantSetInfo | null;
	/** Information of the participants with whom the web form has been shared. */
	sharesInfo?: Array<AdobeSignWidgetShareParticipantInfo> | null;
	/** Information of the creator of the web form. */
	creatorInfo?: AdobeSignWidgeteDocumentSenderInfo | null;
};

export type AdobeSignWidgetParticipantInfo = {
	/** The phoneInfo required for the participant to send agreement URL via SMS */
	phoneDeliveryInfo?: AdobeSignPhoneDeliveryInfo | null;
	/** Time in UTC when the form data for the participant is auto saved during signing. If provided in a POST or a PUT, it will be ignored. The data is only available to the sender when there is existing form data for the participant */
	formDataLastAutoSavedTime?: AdobeSignJsonValue | null;
	/** Recipient's full name */
	name?: string | null;
	/** Indicates if the data in the email field is valid email and can be used for sending emails */
	deliverableEmail?: boolean | null;
	/** The unique identifier of the participant. This will be ignored as part of POST or PUT calls. The Id might be null in draft state */
	id?: string | null;
	/** The isPrivate flag indicates whether a participant receives the agreement privately or not. */
	isPrivate?: boolean | null;
	/** Email of the participant. It should be blank for the unknown participants. */
	email?: string | null;
	/** Security options that apply to the participant */
	securityOption?: AdobeSignWidgetParticipantSecurityOption | null;
};

export type AdobeSignWidgetParticipantSecurityOption = {
	/** The password required for the participant to view and sign the document. Note that Acrobat Sign will never show this password to anyone, so you will need to separately communicate it to any relevant parties. The password will not be returned in GET call. When replacing a participant that has… */
	password?: string | null;
	/** The authentication method for the participants to have access to view and sign the document. When replacing a participant that has PASSWORD or PHONE authentication specified, you must supply a password or phone number for the new participant, and you cannot change the authentication method. For… */
	authenticationMethod?: string | null;
	/** The authentication method of the notary participant to the notary */
	notaryAuthentication?: string | null;
	/** Digital Identity Gateway Provider information. */
	digAuthInfo?: AdobeSignDigAuthInfo | null;
	/** Recipient's full name */
	nameInfo?: AdobeSignNameInfo | null;
	/** The phoneInfo required for the participant to view and sign the document */
	phoneInfo?: AdobeSignPhoneInfo | null;
	/** Additional information required for the participant identity check */
	identityCheckInfo?: AdobeSignIdentityCheckInfo | null;
};

export type AdobeSignWidgetParticipantSetInfo = {
	/** Role assumed by all participants in the set (signer, approver, etc.) Web Form First Participant will only have roles - Signer, Approver, Acceptor and Form Filler */
	role?: string | null;
	/** Array of ParticipantInfo objects, containing participant - specific data (email, e.g.). All participants in the array belong to the same set. Currently we are supporting only one member in the set. Since the email of the web form signer is unknown at the time of web form creation, the email… */
	memberInfos?: Array<AdobeSignWidgetParticipantInfo> | null;
};

export type AdobeSignWidgetRedirectionInfo = {
	/** The delay (in seconds) before the user is taken to the resultant page. If this value is greater than 0, the user will first see the standard Acrobat Sign result message, and then after a delay will be redirected to your resultant page. Note that this parameter has no effect for embedded web… */
	delay?: number | null;
	/** If deframe is false, the resultant page will be shown inside the web form frame. If deframe is true, the resultant page will be shown in the full browser window. Note that in the case of embedded web forms, browser security restrictions do not permit automatic redirection in the full browser… */
	deframe?: boolean | null;
	/** A publicly accessible url to which the user will be sent after successfully completing the web form. If the URL you provide includes information that allows you to identify the specific transaction, such as your own unique identifier, you can use the browser request to this URL as a callback to… */
	url?: string | null;
};

export type AdobeSignWidgetShareParticipantInfo = {
	/** The unique identifier of the sharee participant of the web form. */
	participantId?: string | null;
	/** True if the web form is hidden for the user that is calling the API. Only returned if self is true. */
	hidden?: boolean | null;
	/** Name of the sharee participant of the web form, if available. */
	name?: string | null;
	/** True if the Share participant of the web form is the same user that is calling the API. */
	self?: boolean | null;
	/** The unique identifier of the participant who shared the web form. */
	sharerParticipantId?: string | null;
	/** Company of the sharee participant of the web form, if available. */
	company?: string | null;
	/** Email of the sharee participant of the web form. */
	email?: string | null;
};

export type AdobeSignWidgeteDocumentSenderInfo = {
	/** The unique identifier of the creator of the web form. */
	participantId?: string | null;
	/** The date when the sender was added. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	createdDate?: AdobeSignJsonValue | null;
	/** True if the web form is hidden for the user that is calling the API. Only returned if self is true. */
	hidden?: boolean | null;
	/** Name of the creator, if available. */
	name?: string | null;
	/** True if the creator of the web form is the same user that is calling the API. */
	self?: boolean | null;
	/** Company of the creator, if available. */
	company?: string | null;
	/** The user ID of the sender. This will be returned as part of GET call but is ignored if passed as part of PUT call. */
	userId?: string | null;
	/** Email of the creator of the web form. */
	email?: string | null;
};

export type AdobeSignWorkflowDefaultParams = {
	/** Whether current field is visible or not. If visible attribute for this field is false then this field should not be visible in the agreement creation UI using this workflow to user */
	visible?: boolean | null;
	/** default value of the field if input for this field is not provided and this field is required */
	defaultValue?: string | null;
	/** Whether current field can be edited. If editable attribute for this field is false then this field should not be provided in the agreement creation request and default value of this field will be used in agreement creation */
	editable?: boolean | null;
	/** Whether this field is required or optional */
	required?: boolean | null;
};

export type AdobeSignWorkflowDescription = {
	/** Identifier of scope. Currently it is applicable for scope GROUP only and the value will be groupId. */
	scopeId?: string | null;
	/** An id of the form field layer to be applied to the agreement */
	formFieldLayerId?: string | null;
	/** Information about message field in DocumentCreationInfo input field in the agreement creation request when using the API which creates an agreement in a workflow */
	messageInfo?: AdobeSignWorkflowDefaultParams | null;
	/** The day on which the workflow was created */
	created?: AdobeSignJsonValue | null;
	/** The display name of the workflow. */
	displayName?: string | null;
	/** Description provided for this workflow at the time of its creation */
	description?: string | null;
	/** Unique string for matching a document to this workflow */
	matchText?: string | null;
	/** Information about customFieldInfos in DocumentCreationInfo input field in the agreement creation request when using the API which creates an agreement in a workflow */
	mergeFieldsInfo?: Array<AdobeSignMergeFieldInfoDescription> | null;
	/** Information about name field in DocumentCreationInfo input field in the agreement creation request when using the API which creates an agreement in a workflow */
	agreementNameInfo?: AdobeSignWorkflowDefaultParams | null;
	/** Information about openPassword field in SecurityOptions input field in the agreement creation request when using the API which creates an agreement in a workflow */
	passwordInfo?: AdobeSignPasswordFieldInfoDescription | null;
	/** Information about authoringRequested field in SendDocumentInteractiveOptions input field in the agreement creation request when using the API which creates an agreement in a workflow */
	authoringInfo?: AdobeSignWorkflowDefaultParams | null;
	/** Information about RecepientsInfo input field in the agreement creation request when using the API which creates an agreement in a workflow */
	recipientsListInfo?: Array<AdobeSignRecipientsListInfoDescription> | null;
	/** The workflow scope (ACCOUNT or GROUP or OTHER) */
	scope?: string | null;
	/** Information about daysUntilSigningDeadline field in DocumentCreationInfo input field in the agreement creation request when using the API which creates an agreement in a workflow */
	expirationInfo?: AdobeSignExpirationFieldInfoDescription | null;
	/** The name of the workflow. */
	name?: string | null;
	/** The day on which the workflow was last modified */
	modified?: AdobeSignJsonValue | null;
	/** List of sharees, valid only in case of USER share */
	sharingGroupInfos?: Array<AdobeSignSharingGroupInfo> | null;
	/** Information about FileInfo input field in the agreement creation request when using the API which creates an agreement in a workflow */
	fileInfos?: Array<AdobeSignFileInfosDescription> | null;
	/** Initial originator of the workflow */
	originatorId?: string | null;
	/** Information about locale field in DocumentCreationInfo input field in the agreement creation request when using the API which creates an agreement in a workflow */
	localeInfo?: AdobeSignLocaleFieldInfoDescription | null;
	/** Information about CCList input field in the agreement creation request when using the API which creates an agreement in a workflow */
	ccsListInfo?: Array<AdobeSignCCsListInfoDescription> | null;
	/** The workflow status (ACTIVE or DRAFT or INACTIVE or OTHER) */
	status?: string | null;
};

export type AdobeSignWorkflowLibraryDocument = {
	/** A list of one or more library template types */
	templateTypes?: Array<string> | null;
	/** Specifies who should have access to this library document. GLOBAL sharing is a restricted operation. */
	sharingMode?: string | null;
	/** The date on which the library document was last modified. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
	modifiedDate?: string | null;
	/** An id of the workflow library document that can be provided as an input file in the custom workflow agreement creation request */
	workflowLibDoc?: string | null;
	/** A display text for this form for workflow users */
	label?: string | null;
};

export type AdobeSignContentProtectionPreferences = {
	/** Specifies the Content Protection Preference for External users you would like to request . The possible values are ENABLE : Enable Content Protection, DISABLE: Disable Content Protection */
	external?: string | null;
	/** Specifies the Content Protection Preference for Internal users you would like to request . The possible values are ENABLE : Enable Content Protection, DISABLE: Disable Content Protection */
	internal?: string | null;
};

export type AdobeSignEmailMatch = {
	/** Allow matching of custom alternate email of the participant for the email matching identity check */
	allowCustomAlternateEmail?: boolean | null;
	/** Allow registered alternate email of the participant for the email matching identity check */
	allowRegisteredAlternateEmail?: boolean | null;
	/** Alternate emails of the participant for the email matching identity check */
	alternateEmails?: Array<string> | null;
	/** Allow email matching of the participant for the email matching identity check */
	requireEmailMatching?: boolean | null;
};

export type AdobeSignNameMatch = {
	/** Criteria for the name matching identity check. */
	nameMatchCriteria?: string | null;
};

export type AdobeSignOperationInputs = {
	'accounts.createSigningReasons': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The account identifier, as returned by the account creation API or retrieved from the API to fetch accounts. For the account of the token owner, accountId can be replaced by "me" without quotes. */
		accountId: string;
		/** Signing reason name. */
		name: string;
		/** Signing reason text. */
		text: string;
		/** Signing reason locale. */
		locale: string;
	};
	'accounts.deleteLogo': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The account identifier, as returned by the account creation API or retrieved from the API to fetch accounts. For the account of the token owner, accountId can be replaced by "me" without quotes. */
		accountId: string;
	};
	'accounts.deleteSigningReason': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The account identifier, as returned by the account creation API or retrieved from the API to fetch accounts. For the account of the token owner, accountId can be replaced by "me" without quotes. */
		accountId: string;
		/** The signing reason identifier. */
		signingReasonId: string;
	};
	'accounts.deleteWebhookEndpoint': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The webhook endpoint identifier, as returned by the webhook endpoint creation API or retrieved from fetch webhook endpoints API. */
		webhookEndpointId: string;
		/** The account identifier */
		accountId: string;
	};
	'accounts.downloadLogo': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The account identifier, as returned by the account creation API or retrieved from the API to fetch accounts. For the account of the token owner, accountId can be replaced by "me" without quotes. */
		accountId: string;
	};
	'accounts.get': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The account identifier, as returned by the account creation API or retrieved from the API to fetch accounts. For the account of the token owner, accountId can be replaced by "me" without quotes. */
		accountId: string;
	};
	'accounts.getSigningReason': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The account identifier, as returned by the account creation API or retrieved from the API to fetch accounts. For the account of the token owner, accountId can be replaced by "me" without quotes. */
		accountId: string;
		/** The signing reason identifier. */
		signingReasonId: string;
	};
	'accounts.listEvents': {
		/** The account identifier, as returned by the account creation API or retrieved from the API to fetch accounts. For the account of the token owner, accountId can be replaced by "me" without quotes. */
		accountId: string;
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
	};
	'accounts.listSigningReasons': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The account identifier, as returned by the account creation API or retrieved from the API to fetch accounts. For the account of the token owner, accountId can be replaced by "me" without quotes. */
		accountId: string;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
	};
	'accounts.searchSettings': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The account identifier, as returned by the account creation API or retrieved from the API to fetch accounts. For the account of the token owner, accountId can be replaced by "me" without quotes. */
		accountId: string;
		/** An array of the external names for requested settings. At least one must be specified. */
		settings?: Array<string>;
	};
	'accounts.updateSettings': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The account identifier, as returned by the account creation API or retrieved from the API to fetch accounts. For the account of the token owner, accountId can be replaced by "me" without quotes. */
		accountId: string;
		/** Array of settings to be updated */
		settings: Array<AdobeSignSettingUpdateDataInfoInput>;
		/** Add comment */
		comment: string;
	};
	'accounts.updateSigningReason': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The account identifier, as returned by the account creation API or retrieved from the API to fetch accounts. For the account of the token owner, accountId can be replaced by "me" without quotes. */
		accountId: string;
		/** The signing reason identifier. */
		signingReasonId: string;
		/** Signing reason name. */
		name: string;
		/** Signing reason text. */
		text: string;
		/** Signing reason locale. */
		locale: string;
	};
	'accounts.uploadLogo': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The account identifier, as returned by the account creation API or retrieved from the API to fetch accounts. For the account of the token owner, accountId can be replaced by "me" without quotes. */
		accountId: string;
		/** The mime type of the image file being uploaded. If not specified here then mime type is picked up from the file object. If mime type is not present there either then mime type is inferred from file name extension. */
		mimeType?: string;
		/** A name for the image file being uploaded. Maximum number of characters in the name is restricted to 255. */
		fileName?: string;
		/** The file part of the multipart request for logo upload. You can upload only one file at a time. */
		file: FileInput;
	};
	'agreements.copy': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
	};
	'agreements.create': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** True if the agreement was created with a document containing valid digital signatures and is preserving them. If provided in POST or PUT, it will simply be ignored. */
		hasPreservedDigitalSignatures?: boolean;
		/** The unique identifier of the group to which the agreement belongs to. If not provided during agreement creation, primary group of the creator will be used */
		groupId?: string;
		/** The locale associated with this agreement - specifies the language for the signing page and emails, for example en_US or fr_FR. If none specified, defaults to the language configured for the agreement sender */
		locale?: string;
		/** The kind of agreement */
		type?: 'AGREEMENT' | 'MEGASIGN_CHILD' | 'WIDGET_INSTANCE';
		/** Vaulting properties that allows Acrobat Sign to securely store documents with a vault provider */
		vaultingInfo?: AdobeSignVaultingInfoInput;
		/** Optional secondary security parameters for the agreement. Should not be provided in offline agreement creation. */
		securityOption?: AdobeSignSecurityOptionInput;
		/** URL and associated properties for the success page the user will be taken to after completing the signing process. Should not be provided in offline agreement creation. Note - A query parameter agreementStatus=completed will be automatically appended to the redirect URL when the agreement is… */
		postSignOption?: AdobeSignPostSignOptionInput;
		/** Notary information */
		notaryInfo?: AdobeSignNotaryInfoInput;
		/** A list of one or more CCs that will be copied in the agreement transaction. The CCs will each receive an email at the beginning of the transaction and also when the final document is signed. The email addresses will also receive a copy of the document, attached as a PDF file. Should not be… */
		ccs?: Array<AdobeSignAgreementCcInfoInput>;
		/** Indicates the SenderSigns type that applies to the agreement. */
		senderSigns?:
			| 'FIRST'
			| 'LAST'
			| 'NEVER'
			| 'APPROVE'
			| 'ARCHIVE'
			| 'FORWARD'
			| 'SEQUENTIAL'
			| 'DELIVER'
			| 'FILL_SIGN'
			| 'SEND_ONLY_TO_SELF';
		/** If set to true, enable limited document visibility. Should not be provided in offline agreement creation. */
		documentVisibilityEnabled?: boolean;
		/** Is document retention applied for this resource. If provided in POST or PUT, it will simply be ignored. */
		isDocumentRetentionApplied?: boolean;
		/** Document retention applied date for this resource. If provided in POST or PUT, it will simply be ignored. */
		documentRetentionAppliedDate?: AdobeSignJsonValue;
		/** True if agreement has signer identity report available. If provided in POST or PUT, it will simply be ignored. */
		hasSignerIdentityReport?: boolean;
		/** The date of the last event that occurred for this agreement. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		lastEventDate?: AdobeSignJsonValue;
		/** Email of agreement sender. Only provided in GET. Can not be provided in POST/PUT request. If provided in POST/PUT, it will be ignored */
		senderEmail?: string;
		/** The unique identifier of the agreement.If provided in POST, it will simply be ignored */
		id?: string;
		/** The state in which the agreement should land. The state field can only be provided in POST calls, will never get returned in GET /agreements/{ID} and will be ignored if provided in PUT /agreements/{ID} call. The eventual status of the agreement can be obtained from GET /agreements/ID */
		state:
			| 'AUTHORING'
			| 'DRAFT'
			| 'IN_PROCESS'
			| 'RESTART'
			| 'IN_REVISION'
			| 'PAUSED';
		/** Optional default values for fields to merge into the document. The values will be presented to the signers for editable fields; for read-only fields the provided values will not be editable during the signing process. */
		mergeFieldInfo?: Array<AdobeSignMergefieldInfoInput>;
		/** Notification types to disable for the agreement sender. Currently applies only to email notifications; SMS and WhatsApp notifications are not affected. INITIAL: agreement sent confirmation when the agreement is first created and sent out. INTERMEDIATE: status update notifications during the… */
		senderDisabledNotificationTypes?: Array<
			'INITIAL' | 'INTERMEDIATE' | 'FINAL' | 'CANCELLATION' | 'REMINDER'
		>;
		/** Integer which specifies the delay in hours before sending the first reminder. This is an optional field. The minimum value allowed is 1 hour and the maximum value can’t be more than the difference of agreement creation and expiry time of the agreement in hours. If this is not specified but the… */
		firstReminderDelay?: number;
		/** Agreement Settings Info */
		agreementSettingsInfo?: AdobeSignAgreementSettingsInfoInput;
		/** Email configurations for the agreement. Should not be provided in offline agreement creation or when updating a non draft agreement. */
		emailOption?: AdobeSignEmailOptionInput;
		/** A list of form field generators that will produce form fields on the agreement once the agreement is placed in an AUTHORING or IN_PROCESS state */
		formFieldGenerators?: Array<AdobeSignFormFieldGeneratorInput>;
		/** Specifies the type of signature you would like to request - written or e-signature. The possible values are ESIGN : Agreement needs to be signed electronically , WRITTEN : Agreement will be signed using handwritten signature and signed document will be uploaded into the system */
		signatureType: 'ESIGN' | 'WRITTEN';
		/** An arbitrary value from your system, which can be specified at sending time and then later returned or queried. Should not be provided in offline agreement creation. Note: the externalId value is visible to all participants through the API, so should not be used to contain a sensitive token. */
		externalId?: AdobeSignExternalIdInput;
		/** An optional message to the participants, describing what is being sent or why their signature is required */
		message?: string;
		/** Device info of the offline device. It should only be provided in case of offline agreement creation. */
		deviceInfo?: AdobeSignOfflineDeviceInfoInput;
		/** The parent id of a bulk send child *OR* the originating id of a web form agreement instance */
		parentId?: string;
		/** This value specifies the participants for whom the agreement is restricted */
		restrictedFor?: 'NONE' | 'RECIPIENTS';
		/** Top-level property, which contains information for a paused agreement. Present only If the agreement is paused. */
		pauseInfo?: AdobeSignPauseInfoInput;
		/** Optional parameter that sets how often you want to send reminders to the participants. If it is not specified, the default frequency set for the account will be used. Should not be provided in offline agreement creation. If provided in PUT as a different value than the current one, an error will… */
		reminderFrequency?:
			| 'DAILY_UNTIL_SIGNED'
			| 'WEEKDAILY_UNTIL_SIGNED'
			| 'EVERY_OTHER_DAY_UNTIL_SIGNED'
			| 'EVERY_THIRD_DAY_UNTIL_SIGNED'
			| 'EVERY_FIFTH_DAY_UNTIL_SIGNED'
			| 'WEEKLY_UNTIL_SIGNED'
			| 'ONCE';
		/** Enhanced redirect information for the specific page the user will be taken to after completing the signing process. redirectOptions should not be provided in offline agreement creation. Note - A query parameter agreementStatus=declined will be automatically appended to the redirect URL when a… */
		redirectOptions?: Array<AdobeSignRedirectOptionInput>;
		/** Date when agreement was created. This is a server generated attributed and can not be provided in POST/PUT calls. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		createdDate?: string;
		/** A list of one or more participant set. A participant set may have one or more participant. If any member of the participant set takes the action that has been assigned to the set(Sign/Approve/Acknowledge etc), the action is considered as the action taken by whole participation set. For regular… */
		participantSetsInfo: Array<AdobeSignParticipantSetInfoInput>;
		/** True if form field data is present. If provided in POST or PUT, it will simply be ignored. */
		hasFormFieldData?: boolean;
		/** Time after which Agreement expires and needs to be signed before it. Format should be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time. Should not be provided in offline agreement creation. Agreements in DRAFT and AUTHORING status do not expire. The expiration… */
		expirationTime?: string;
		/** Specifies the form field layer template or source of form fields to apply on the files in this transaction. If specified, the FileInfo for this parameter must refer to a form field layer template via libraryDocumentId or libraryDocumentName, or if specified via transientDocumentId or… */
		formFieldLayerTemplates?: Array<AdobeSignAgreementFileInfoInput>;
		/** The name of the agreement that will be used to identify it, in emails, website and other places */
		name: string;
		/** Indicates the experience being used by the originator to send an agreement. FILL_SIGN: originator is using Fill and Sign experience SELF_SIGN: originator is using Self Signing experience REGULAR_SEND: originator is using regular Send experience */
		sendType?: 'FILL_SIGN' | 'SELF_SIGN' | 'REGULAR_SEND';
		/** A list of one or more files (or references to files) that will be sent out for signature. If more than one file is provided, they will be combined into one PDF before being sent out. Note: Only one of the four parameters in every FileInfo object must be specified */
		fileInfos: Array<AdobeSignAgreementFileInfoInput>;
		/** The group id of agreement at the time of creation. */
		createdGroupId?: string;
		/** The identifier of custom workflow which defines the routing path of an agreement. Should not be provided in offline agreement creation. */
		workflowId?: string;
		/** This is a server generated attribute which provides the detailed status of an agreement. */
		status?:
			| 'OUT_FOR_SIGNATURE'
			| 'OUT_FOR_DELIVERY'
			| 'OUT_FOR_ACCEPTANCE'
			| 'OUT_FOR_FORM_FILLING'
			| 'OUT_FOR_APPROVAL'
			| 'OUT_FOR_WITNESSING'
			| 'AUTHORING'
			| 'CANCELLED'
			| 'SIGNED'
			| 'APPROVED'
			| 'DELIVERED'
			| 'ACCEPTED'
			| 'FORM_FILLED'
			| 'EXPIRED'
			| 'ARCHIVED'
			| 'PREFILL'
			| 'WIDGET_WAITING_FOR_VERIFICATION'
			| 'DRAFT'
			| 'DOCUMENTS_NOT_YET_PROCESSED'
			| 'WAITING_FOR_FAXIN'
			| 'WAITING_FOR_VERIFICATION'
			| 'WAITING_FOR_NOTARIZATION'
			| 'WAITING_FOR_REVISION'
			| 'PAUSED';
	};
	'agreements.createFormFields': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** The ID of the template from which to add new fields */
		templateId: string;
	};
	'agreements.createMembersParticipantSetsDelegatedParticipantSets': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** The participant set identifier */
		participantSetId: string;
		/** Participant set's private message - all participants in the set will receive the same message. This cannot be changed as part of the PUT call. */
		privateMessage?: string;
		/** Array of ParticipantInfo objects, containing participant-specific data (e.g. email). All participants in the array belong to the same set. Required, unless ParticipantSet has the ELECTRONIC_SEALER role. Email and/or phone delivery info field is expected. */
		memberInfos?: Array<AdobeSignDelegatedParticipantInfoInput>;
	};
	'agreements.createMobileFocus': {
		/** agreementId */
		agreementId: string;
		libraryDocumentIds?: Array<string>;
	};
	'agreements.createReminders': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** An optional message sent to the recipients, describing why their participation is required */
		note?: string;
		/** The date when the reminder was last sent. Only provided in GET. Cannot be provided in POST request. If provided in POST, it will be ignored. Cannot be updated in a PUT. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		lastSentDate?: string;
		/** The date when the reminder is scheduled to be sent next. When provided in POST request, frequency needs to be ONCE (or not specified), startReminderCounterFrom needs to be REMINDER_CREATION (or not specified) and firstReminderDelay needs to be 0 (or not specified). Cannot be updated in a PUT.… */
		nextSentDate?: string;
		/** An identifier of the reminder resource created on the server. If provided in POST or PUT, it will be ignored */
		reminderId?: string;
		/** Integer which specifies the delay in hours before sending the first reminder. This is an optional field. The minimum value allowed is 1 hour and the maximum value can’t be more than the difference of agreement creation and expiry time of the agreement in hours. If this is not specified but the… */
		firstReminderDelay?: number;
		/** A list of one or more participant IDs that the reminder should be sent to. These must be recipients of the agreement and not sharees or cc's. */
		recipientParticipantIds: Array<string>;
		/** Reminder can be sent based on when the agreement becomes available or when the reminder is created AGREEMENT_AVAILABILITY: If the agreement is not available to the participant at the time of reminder creation, the reminder will be sent for the first time, only when the agreement becomes… */
		startReminderCounterFrom?: 'AGREEMENT_AVAILABILITY' | 'REMINDER_CREATION';
		/** The frequency at which reminder will be sent until the agreement is completed. If frequency is not provided, the reminder will be sent once (if the agreement is available at the specified time) with the delay based on the firstReminderDelay field and will never repeat again. If the agreement is… */
		frequency?:
			| 'DAILY_UNTIL_SIGNED'
			| 'WEEKDAILY_UNTIL_SIGNED'
			| 'EVERY_OTHER_DAY_UNTIL_SIGNED'
			| 'EVERY_THIRD_DAY_UNTIL_SIGNED'
			| 'EVERY_FIFTH_DAY_UNTIL_SIGNED'
			| 'WEEKLY_UNTIL_SIGNED'
			| 'ONCE';
		/** Current status of the reminder. The only valid update in a PUT is from ACTIVE to CANCELED. Must be provided as ACTIVE in a POST. */
		status: 'ACTIVE' | 'CANCELED' | 'COMPLETE';
	};
	'agreements.deleteDocuments': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
	};
	'agreements.deleteShares': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** The list of share deletions */
		deleteAgreementSharesInfo: Array<AdobeSignDeleteAgreementSharesInfoInput>;
	};
	'agreements.downloadAuditTrail': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
	};
	'agreements.downloadCombinedDocument': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** The version identifier of agreement as provided by the API which retrieves information of a specific agreement. If not provided then latest version will be used. */
		versionId?: string;
		/** The participant identifier to be used to retrieve documents. If not mentioned, the participation of api caller is used. */
		participantId?: string;
		/** When set to true, attach corresponding supporting documents to the signed agreement PDF. Default value of this parameter is true. */
		attachSupportingDocuments?: boolean;
		/** When set to true, attach an audit report to the signed agreement PDF. The default value is false. */
		attachAuditReport?: boolean;
		/** When set to true, include the fields and the default/merged data in the preview document. The default value is false. This query param will only affect the resulting PDF download when the agreement is in an AUTHORING state */
		includeMergedFieldData?: boolean;
		/** When defined, the generated output stream will include the specified watermark as part of the pdf. The default value is empty and will not apply any watermark. */
		userDefinedWatermark?: string;
	};
	'agreements.downloadDocument': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** The document identifier, as retrieved from the API which fetches the documents of a specified agreement */
		documentId: string;
	};
	'agreements.downloadFormData': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The unique identifier of the participant */
		participantId?: string;
		/** If true, form data will be returned for agreements that are IN_PROCESS instead of just completed agreements. Default value is false. */
		allowInProcessAgreement?: boolean;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
	};
	'agreements.downloadSignerIdentityReport': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** Optional secondary security parameters for the signer identity report. */
		securityOption?: AdobeSignSecurityOptionInput;
	};
	'agreements.get': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
	};
	'agreements.getCombinedDocumentPagesInfo': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** When set to true, returns info of all pages of supporting documents as well. Else, return the info of pages of only the original document. */
		includeSupportingDocumentsPagesInfo?: boolean;
	};
	'agreements.getFormFieldsMergeInfo': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
	};
	'agreements.getMe': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
	};
	'agreements.getMembersParticipantSets': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** The participant set identifier */
		participantSetId: string;
	};
	'agreements.getMembersParticipantSetsParticipantsSecurityOptions': {
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** The participant set identifier */
		participantSetId: string;
		/** The participant identifier */
		participantId: string;
	};
	'agreements.getNote': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
	};
	'agreements.getReminder': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** The reminder identifier */
		reminderId: string;
	};
	'agreements.getSettings': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
	};
	'agreements.list': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Case-sensitive ExternalID for which you would like to retrieve agreement information. ExternalId is passed in the call to the agreement creation API. Note: the externalId value is visible to all participants through the API, so should not be used to contain a sensitive token. */
		externalId?: string;
		/** The group identifier, as returned by the group creation API or retrieved from the API to fetch groups. */
		groupId?: string;
		/** A query parameter to fetch all the hidden agreements along with the visible agreements. Default value is false. */
		showHiddenAgreements?: boolean;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
	};
	'agreements.listDocuments': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** The version identifier of agreement as provided by the API which retrieves information of a specific agreement. If not provided then latest version will be used. */
		versionId?: string;
		/** The participant identifier to be used to retrieve documents. If not mentioned, the participation of api caller is used. */
		participantId?: string;
		/** Content format of the supported documents. It can have two possible values ORIGINAL or CONVERTED_PDF. Default value is CONVERTED_PDF. */
		supportingDocumentContentFormat?: 'ORIGINAL' | 'CONVERTED_PDF';
	};
	'agreements.listEvents': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
	};
	'agreements.listFormFields': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The email address of the participant to be used to retrieve its associated form fields. */
		participantEmail?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
	};
	'agreements.listMembers': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** A query parameter to fetch next active participation members. Default value is false. */
		includeNextParticipantSet?: boolean;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
	};
	'agreements.listReminders': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** A comma-separated list of reminder statuses of the reminders which should be returned in the response. Currently supported values are ACTIVE, CANCELED, COMPLETE */
		status?: string;
	};
	'agreements.listShares': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
	};
	'agreements.share': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** List of ShareCreationInfo */
		shareCreationInfo: Array<AdobeSignShareCreationInfoInput>;
	};
	'agreements.transferSender': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** The unique identifier of the new sender. */
		senderId: string;
	};
	'agreements.update': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** When set to true, only the underlying document of the agreement is replaced (used when editing the document during authoring); all other agreement metadata is left unchanged. The default value is false. */
		documentUpdateOnly?: boolean;
		/** True if the agreement was created with a document containing valid digital signatures and is preserving them. If provided in POST or PUT, it will simply be ignored. */
		hasPreservedDigitalSignatures?: boolean;
		/** The unique identifier of the group to which the agreement belongs to. If not provided during agreement creation, primary group of the creator will be used */
		groupId?: string;
		/** The locale associated with this agreement - specifies the language for the signing page and emails, for example en_US or fr_FR. If none specified, defaults to the language configured for the agreement sender */
		locale?: string;
		/** The kind of agreement */
		type?: 'AGREEMENT' | 'MEGASIGN_CHILD' | 'WIDGET_INSTANCE';
		/** Vaulting properties that allows Acrobat Sign to securely store documents with a vault provider */
		vaultingInfo?: AdobeSignVaultingInfoInput;
		/** Optional secondary security parameters for the agreement. Should not be provided in offline agreement creation. */
		securityOption?: AdobeSignSecurityOptionInput;
		/** URL and associated properties for the success page the user will be taken to after completing the signing process. Should not be provided in offline agreement creation. Note - A query parameter agreementStatus=completed will be automatically appended to the redirect URL when the agreement is… */
		postSignOption?: AdobeSignPostSignOptionInput;
		/** Notary information */
		notaryInfo?: AdobeSignNotaryInfoInput;
		/** A list of one or more CCs that will be copied in the agreement transaction. The CCs will each receive an email at the beginning of the transaction and also when the final document is signed. The email addresses will also receive a copy of the document, attached as a PDF file. Should not be… */
		ccs?: Array<AdobeSignAgreementCcInfoInput>;
		/** Indicates the SenderSigns type that applies to the agreement. */
		senderSigns?:
			| 'FIRST'
			| 'LAST'
			| 'NEVER'
			| 'APPROVE'
			| 'ARCHIVE'
			| 'FORWARD'
			| 'SEQUENTIAL'
			| 'DELIVER'
			| 'FILL_SIGN'
			| 'SEND_ONLY_TO_SELF';
		/** If set to true, enable limited document visibility. Should not be provided in offline agreement creation. */
		documentVisibilityEnabled?: boolean;
		/** Is document retention applied for this resource. If provided in POST or PUT, it will simply be ignored. */
		isDocumentRetentionApplied?: boolean;
		/** Document retention applied date for this resource. If provided in POST or PUT, it will simply be ignored. */
		documentRetentionAppliedDate?: AdobeSignJsonValue;
		/** True if agreement has signer identity report available. If provided in POST or PUT, it will simply be ignored. */
		hasSignerIdentityReport?: boolean;
		/** The date of the last event that occurred for this agreement. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		lastEventDate?: AdobeSignJsonValue;
		/** Email of agreement sender. Only provided in GET. Can not be provided in POST/PUT request. If provided in POST/PUT, it will be ignored */
		senderEmail?: string;
		/** The unique identifier of the agreement.If provided in POST, it will simply be ignored */
		id?: string;
		/** The state in which the agreement should land. The state field can only be provided in POST calls, will never get returned in GET /agreements/{ID} and will be ignored if provided in PUT /agreements/{ID} call. The eventual status of the agreement can be obtained from GET /agreements/ID */
		state?:
			| 'AUTHORING'
			| 'DRAFT'
			| 'IN_PROCESS'
			| 'RESTART'
			| 'IN_REVISION'
			| 'PAUSED';
		/** Optional default values for fields to merge into the document. The values will be presented to the signers for editable fields; for read-only fields the provided values will not be editable during the signing process. */
		mergeFieldInfo?: Array<AdobeSignMergefieldInfoInput>;
		/** Notification types to disable for the agreement sender. Currently applies only to email notifications; SMS and WhatsApp notifications are not affected. INITIAL: agreement sent confirmation when the agreement is first created and sent out. INTERMEDIATE: status update notifications during the… */
		senderDisabledNotificationTypes?: Array<
			'INITIAL' | 'INTERMEDIATE' | 'FINAL' | 'CANCELLATION' | 'REMINDER'
		>;
		/** Integer which specifies the delay in hours before sending the first reminder. This is an optional field. The minimum value allowed is 1 hour and the maximum value can’t be more than the difference of agreement creation and expiry time of the agreement in hours. If this is not specified but the… */
		firstReminderDelay?: number;
		/** Agreement Settings Info */
		agreementSettingsInfo?: AdobeSignAgreementSettingsInfoInput;
		/** Email configurations for the agreement. Should not be provided in offline agreement creation or when updating a non draft agreement. */
		emailOption?: AdobeSignEmailOptionInput;
		/** A list of form field generators that will produce form fields on the agreement once the agreement is placed in an AUTHORING or IN_PROCESS state */
		formFieldGenerators?: Array<AdobeSignFormFieldGeneratorInput>;
		/** Specifies the type of signature you would like to request - written or e-signature. The possible values are ESIGN : Agreement needs to be signed electronically , WRITTEN : Agreement will be signed using handwritten signature and signed document will be uploaded into the system */
		signatureType: 'ESIGN' | 'WRITTEN';
		/** An arbitrary value from your system, which can be specified at sending time and then later returned or queried. Should not be provided in offline agreement creation. Note: the externalId value is visible to all participants through the API, so should not be used to contain a sensitive token. */
		externalId?: AdobeSignExternalIdInput;
		/** An optional message to the participants, describing what is being sent or why their signature is required */
		message?: string;
		/** Device info of the offline device. It should only be provided in case of offline agreement creation. */
		deviceInfo?: AdobeSignOfflineDeviceInfoInput;
		/** The parent id of a bulk send child *OR* the originating id of a web form agreement instance */
		parentId?: string;
		/** This value specifies the participants for whom the agreement is restricted */
		restrictedFor?: 'NONE' | 'RECIPIENTS';
		/** Top-level property, which contains information for a paused agreement. Present only If the agreement is paused. */
		pauseInfo?: AdobeSignPauseInfoInput;
		/** Optional parameter that sets how often you want to send reminders to the participants. If it is not specified, the default frequency set for the account will be used. Should not be provided in offline agreement creation. If provided in PUT as a different value than the current one, an error will… */
		reminderFrequency?:
			| 'DAILY_UNTIL_SIGNED'
			| 'WEEKDAILY_UNTIL_SIGNED'
			| 'EVERY_OTHER_DAY_UNTIL_SIGNED'
			| 'EVERY_THIRD_DAY_UNTIL_SIGNED'
			| 'EVERY_FIFTH_DAY_UNTIL_SIGNED'
			| 'WEEKLY_UNTIL_SIGNED'
			| 'ONCE';
		/** Enhanced redirect information for the specific page the user will be taken to after completing the signing process. redirectOptions should not be provided in offline agreement creation. Note - A query parameter agreementStatus=declined will be automatically appended to the redirect URL when a… */
		redirectOptions?: Array<AdobeSignRedirectOptionInput>;
		/** Date when agreement was created. This is a server generated attributed and can not be provided in POST/PUT calls. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		createdDate?: string;
		/** A list of one or more participant set. A participant set may have one or more participant. If any member of the participant set takes the action that has been assigned to the set(Sign/Approve/Acknowledge etc), the action is considered as the action taken by whole participation set. For regular… */
		participantSetsInfo: Array<AdobeSignParticipantSetInfoInput>;
		/** True if form field data is present. If provided in POST or PUT, it will simply be ignored. */
		hasFormFieldData?: boolean;
		/** Time after which Agreement expires and needs to be signed before it. Format should be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time. Should not be provided in offline agreement creation. Agreements in DRAFT and AUTHORING status do not expire. The expiration… */
		expirationTime?: string;
		/** Specifies the form field layer template or source of form fields to apply on the files in this transaction. If specified, the FileInfo for this parameter must refer to a form field layer template via libraryDocumentId or libraryDocumentName, or if specified via transientDocumentId or… */
		formFieldLayerTemplates?: Array<AdobeSignAgreementFileInfoInput>;
		/** The name of the agreement that will be used to identify it, in emails, website and other places */
		name: string;
		/** Indicates the experience being used by the originator to send an agreement. FILL_SIGN: originator is using Fill and Sign experience SELF_SIGN: originator is using Self Signing experience REGULAR_SEND: originator is using regular Send experience */
		sendType?: 'FILL_SIGN' | 'SELF_SIGN' | 'REGULAR_SEND';
		/** A list of one or more files (or references to files) that will be sent out for signature. If more than one file is provided, they will be combined into one PDF before being sent out. Note: Only one of the four parameters in every FileInfo object must be specified */
		fileInfos: Array<AdobeSignAgreementFileInfoInput>;
		/** The group id of agreement at the time of creation. */
		createdGroupId?: string;
		/** The identifier of custom workflow which defines the routing path of an agreement. Should not be provided in offline agreement creation. */
		workflowId?: string;
		/** This is a server generated attribute which provides the detailed status of an agreement. */
		status:
			| 'OUT_FOR_SIGNATURE'
			| 'OUT_FOR_DELIVERY'
			| 'OUT_FOR_ACCEPTANCE'
			| 'OUT_FOR_FORM_FILLING'
			| 'OUT_FOR_APPROVAL'
			| 'OUT_FOR_WITNESSING'
			| 'AUTHORING'
			| 'CANCELLED'
			| 'SIGNED'
			| 'APPROVED'
			| 'DELIVERED'
			| 'ACCEPTED'
			| 'FORM_FILLED'
			| 'EXPIRED'
			| 'ARCHIVED'
			| 'PREFILL'
			| 'WIDGET_WAITING_FOR_VERIFICATION'
			| 'DRAFT'
			| 'DOCUMENTS_NOT_YET_PROCESSED'
			| 'WAITING_FOR_FAXIN'
			| 'WAITING_FOR_VERIFICATION'
			| 'WAITING_FOR_NOTARIZATION'
			| 'WAITING_FOR_REVISION'
			| 'PAUSED';
	};
	'agreements.updateFormFields': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** The list of groups of related form fields. Only supports checkbox groups. */
		formFieldGroups?: Array<AdobeSignFormFieldGroupInput>;
		/** The list of fields to update or replace. */
		fields: Array<AdobeSignFormFieldInput>;
	};
	'agreements.updateFormFieldsMergeInfo': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** A mapping of field names to default values */
		fieldMergeInfos?: Array<AdobeSignMergefieldInfoInput>;
	};
	'agreements.updateMembersParticipantSets': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** The participant set identifier */
		participantSetId: string;
		/** Role assumed by all participants in the set (signer, approver etc.). This cannot be changed as part of the PUT call. */
		role:
			| 'SIGNER'
			| 'SENDER'
			| 'APPROVER'
			| 'ACCEPTOR'
			| 'CERTIFIED_RECIPIENT'
			| 'FORM_FILLER'
			| 'DELEGATE_TO_SIGNER'
			| 'DELEGATE_TO_APPROVER'
			| 'DELEGATE_TO_ACCEPTOR'
			| 'DELEGATE_TO_CERTIFIED_RECIPIENT'
			| 'DELEGATE_TO_FORM_FILLER'
			| 'SHARE'
			| 'NOTARY_SIGNER'
			| 'ELECTRONIC_SEALER'
			| 'WITNESS'
			| 'IN_PERSON_SIGNER'
			| 'HOST';
		/** Details of the participation who will provide the information of current participant. This cannot be changed as part of the PUT call. */
		providerParticipationInfo?: AdobeSignProviderParticipationInfoInput;
		/** ID of the sealing credential, which can be obtained through GET /autoseals call. */
		electronicSealId?: string;
		/** The allowed signature types for participants in the set. */
		signatureInputTypes?: Array<'TYPED' | 'SCRIBBLE' | 'IMAGE'>;
		/** Name of ParticipantSet (it can be empty, but needs not to be unique in a single agreement). Maximum no of characters in participant set name is restricted to 255. This cannot be changed as part of the PUT call. */
		name?: string;
		/** The unique identifier of the participant set. This cannot be changed as part of the PUT call. */
		id?: string;
		/** Participant set's private message - all participants in the set will receive the same message. This cannot be changed as part of the PUT call. */
		privateMessage?: string;
		/** Array of ParticipantInfo objects, containing participant-specific data (e.g. email). All participants in the array belong to the same set. Required, unless ParticipantSet has the ELECTRONIC_SEALER role. Email and/or phone delivery info field is expected. */
		memberInfos?: Array<AdobeSignAgreementDetailedParticipantInfoInput>;
		/** Require recipient to sign agreement with digital signature */
		isDigitalSignatureRequired?: boolean;
		/** Index indicating sequential signing group (specified for hybrid routing). This cannot be changed as part of the PUT call. */
		order: number;
		/** The agreement status with respect to the participant set. This cannot be changed as part of the PUT call. */
		status?:
			| 'CANCELLED'
			| 'COMPLETED'
			| 'EXPIRED'
			| 'NOT_YET_VISIBLE'
			| 'WAITING_FOR_NOTARIZATION'
			| 'WAITING_FOR_OTHERS'
			| 'WAITING_FOR_MY_APPROVAL'
			| 'WAITING_FOR_AUTHORING'
			| 'WAITING_FOR_MY_ACKNOWLEDGEMENT'
			| 'WAITING_FOR_MY_ACCEPTANCE'
			| 'WAITING_FOR_MY_FORM_FILLING'
			| 'WAITING_FOR_MY_DELEGATION'
			| 'WAITING_FOR_MY_SIGNATURE'
			| 'WAITING_FOR_MY_VERIFICATION'
			| 'WAITING_FOR_MY_ATTESTATION'
			| 'WAITING_FOR_MY_HOSTING'
			| 'WAITING_FOR_PREFILL'
			| 'REMOVED'
			| 'WAITING_FOR_REVISION'
			| 'PAUSED';
	};
	'agreements.updateMembersParticipantSetsParticipantsReject': {
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** The participant set identifier */
		participantSetId: string;
		/** The participant identifier */
		participantId: string;
		/** Comment describing the reason to reject this agreement. */
		comment: string;
	};
	'agreements.updateMembersParticipantSetsParticipantsSecurityOptions': {
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** The participant set identifier */
		participantSetId: string;
		/** The participant identifier */
		participantId: string;
		/** The password required for the participant to view and sign the document. Note that Acrobat Sign will never show this password to anyone, so you will need to separately communicate it to any relevant parties. The password will not be returned in GET call. When replacing a participant that has… */
		password?: string;
		/** The authentication method for the participants to have access to view and sign the document. When replacing a participant that has PASSWORD or PHONE authentication specified, you must supply a password or phone number for the new participant, and you cannot change the authentication method */
		authenticationMethod:
			| 'NONE'
			| 'PASSWORD'
			| 'PHONE'
			| 'KBA'
			| 'WEB_IDENTITY'
			| 'ADOBE_SIGN'
			| 'GOV_ID'
			| 'DIG_ID'
			| 'EMAIL_OTP'
			| 'WHATSAPP';
		/** The authentication method of the notary participant to the notary */
		notaryAuthentication?: 'MULTI_FACTOR_AUTHENTICATION' | 'NONE';
		/** Digital Identity Gateway Provider information. */
		digAuthInfo?: AdobeSignDigAuthInfoInput;
		/** Recipient's full name */
		nameInfo?: AdobeSignNameInfoInput;
		/** The phoneInfo required for the participant to view and sign the document */
		phoneInfo?: AdobeSignPhoneInfoInput;
		/** Additional information required for the participant identity check */
		identityCheckInfo?: AdobeSignIdentityCheckInfoInput;
	};
	'agreements.updateNote': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** Content of Note field */
		note: string;
	};
	'agreements.updateReminder': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** The reminder identifier */
		reminderId: string;
		/** An optional message sent to the recipients, describing why their participation is required */
		note?: string;
		/** The date when the reminder was last sent. Only provided in GET. Cannot be provided in POST request. If provided in POST, it will be ignored. Cannot be updated in a PUT. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		lastSentDate?: string;
		/** The date when the reminder is scheduled to be sent next. When provided in POST request, frequency needs to be ONCE (or not specified), startReminderCounterFrom needs to be REMINDER_CREATION (or not specified) and firstReminderDelay needs to be 0 (or not specified). Cannot be updated in a PUT.… */
		nextSentDate?: string;
		/** Integer which specifies the delay in hours before sending the first reminder. This is an optional field. The minimum value allowed is 1 hour and the maximum value can’t be more than the difference of agreement creation and expiry time of the agreement in hours. If this is not specified but the… */
		firstReminderDelay?: number;
		/** A list of one or more participant IDs that the reminder should be sent to. These must be recipients of the agreement and not sharees or cc's. */
		recipientParticipantIds: Array<string>;
		/** Reminder can be sent based on when the agreement becomes available or when the reminder is created AGREEMENT_AVAILABILITY: If the agreement is not available to the participant at the time of reminder creation, the reminder will be sent for the first time, only when the agreement becomes… */
		startReminderCounterFrom?: 'AGREEMENT_AVAILABILITY' | 'REMINDER_CREATION';
		/** The frequency at which reminder will be sent until the agreement is completed. If frequency is not provided, the reminder will be sent once (if the agreement is available at the specified time) with the delay based on the firstReminderDelay field and will never repeat again. If the agreement is… */
		frequency?:
			| 'DAILY_UNTIL_SIGNED'
			| 'WEEKDAILY_UNTIL_SIGNED'
			| 'EVERY_OTHER_DAY_UNTIL_SIGNED'
			| 'EVERY_THIRD_DAY_UNTIL_SIGNED'
			| 'EVERY_FIFTH_DAY_UNTIL_SIGNED'
			| 'WEEKLY_UNTIL_SIGNED'
			| 'ONCE';
		/** Current status of the reminder. The only valid update in a PUT is from ACTIVE to CANCELED. Must be provided as ACTIVE in a POST. */
		status: 'ACTIVE' | 'CANCELED' | 'COMPLETE';
	};
	'agreements.updateState': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** Cancellation information for the agreement */
		agreementCancellationInfo?: AdobeSignAgreementAgreementCancellationInfoInput;
		/** Information regarding agreement restart */
		agreementRestartInfo?: AdobeSignAgreementRestartInfoInput;
		/** The state in which the agreement should land */
		state:
			| 'AUTHORING'
			| 'CANCELLED'
			| 'IN_PROCESS'
			| 'RESTART'
			| 'IN_REVISION'
			| 'PAUSED';
	};
	'agreements.updateVaulted': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** The description provided by the vault provider for the vault event */
		vaultEventComment?: string;
		/** The identifier assigned by the vault provider for the vault event */
		vaultEventId: string;
	};
	'agreements.updateVisibility': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The agreement identifier, as returned by the agreement creation API or retrieved from the API to fetch agreements. */
		agreementId: string;
		/** Specifies the visibility. The possible values are HIDE or SHOW */
		visibility: 'SHOW' | 'HIDE';
	};
	'baseUris.get': Record<string, never>;
	'electronicSeals.get': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The unique identifier of the electronic seal configuration */
		electronicSealId: string;
	};
	'electronicSeals.list': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The group identifier, as returned by the group creation API or retrieved from the API to fetch groups. */
		groupId?: string;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
	};
	'groups.create': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** Is the default group for the account */
		isDefaultGroup?: boolean;
		/** Date of creation of the group. This will be ignored as part of POST or PUT calls. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		created: string;
		/** Name of the group */
		name: string;
		/** The unique identifier of the Group. This will be returned as part of GET call but is not mandatory to be passed as part of PUT/POST call for groups/{groupId} */
		id?: string;
	};
	'groups.delete': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The group identifier, as returned by the group creation API or retrieved from the API to fetch groups */
		groupId: string;
	};
	'groups.deleteWebhookEndpoint': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The webhook endpoint identifier, as returned by the webhook endpoint creation API or retrieved from fetch webhook endpoints API. */
		webhookEndpointId: string;
		/** The group identifier */
		groupId: string;
	};
	'groups.get': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The group identifier, as returned by the group creation API or retrieved from the API to fetch groups */
		groupId: string;
	};
	'groups.list': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
	};
	'groups.listEvents': {
		/** The group identifier, as returned by the group creation API or retrieved from the API to fetch groups */
		groupId: string;
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
	};
	'groups.listUsers': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
		/** The group identifier, as returned by the group creation API or retrieved from the API to fetch groups */
		groupId: string;
	};
	'groups.update': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The group identifier, as returned by the group creation API or retrieved from the API to fetch groups */
		groupId: string;
		/** Is the default group for the account */
		isDefaultGroup?: boolean;
		/** Date of creation of the group. This will be ignored as part of POST or PUT calls. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		created: string;
		/** Name of the group */
		name: string;
		/** The unique identifier of the Group. This will be returned as part of GET call but is not mandatory to be passed as part of PUT/POST call for groups/{groupId} */
		id?: string;
	};
	'libraryDocuments.create': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Email address of the library document creator. It will be ignored in POST/PUT requests */
		creatorEmail?: string;
		/** Specifies who should have access to this library document. GLOBAL sharing is a restricted operation. */
		sharingMode: 'USER' | 'GROUP' | 'ACCOUNT' | 'GLOBAL' | 'MIXED';
		/** The unique identifier of the group to which the library template belongs to. If not provided during creation, primary group of the creator will be used */
		groupId?: string;
		/** Name of the library document creator. It will be ignored in POST/PUT requests */
		creatorName?: string;
		/** The unique identifier of the library document owner. It will be ignored in POST requests */
		ownerId?: string;
		/** Email address of the library document owner. It will be ignored in POST/PUT requests */
		ownerEmail?: string;
		/** Date when library document was created. It will be ignored in POST/PUT requests. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		createdDate?: string;
		/** Is document retention applied for this resource. If provided in POST or PUT, it will simply be ignored. */
		isDocumentRetentionApplied?: boolean;
		/** A list of one or more library template types */
		templateTypes: Array<'DOCUMENT' | 'FORM_FIELD_LAYER'>;
		/** Name of the library document owner. It will be ignored in POST/PUT requests */
		ownerName?: string;
		/** The date of the last event that occurred for this library document */
		lastEventDate?: string;
		/** Date when library document was last modified. It will be ignored in POST/PUT requests. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		modifiedDate?: string;
		/** The name of the library template that will be used to identify it, in emails and on the website */
		name: string;
		/** List of sharees, valid only in case of USER share */
		sharingGroupInfos?: Array<AdobeSignSharingGroupInfoInput>;
		/** A list of one or more files (or references to files) that will be used to create the template. If more than one file is provided, they will be combined into one PDF. Note: Only a single parameter in every FileInfo object must be specified */
		fileInfos: Array<AdobeSignFileInfoLibraryDocumentInput>;
		/** The unique identifier that is used to refer to the library template. It will be ignored in POST requests */
		id?: string;
		/** State of the library document. */
		state: 'AUTHORING' | 'ACTIVE';
		/** Status of the library document */
		status?: 'AUTHORING' | 'ACTIVE' | 'REMOVED';
	};
	'libraryDocuments.downloadAuditTrail': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
	};
	'libraryDocuments.downloadCombinedDocument': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
		/** When set to YES attach an audit report to the library document PDF. Default value will be false. */
		attachAuditReport?: boolean;
		/** When set to true, return non sealed library document PDF. This flag is ignored when the document is locked for editing (the source file was encrypted, certified, carries usage rights, or is digitally signed); in that case the sealed document is returned and the response's lockedForEditing is… */
		skipDocumentSealing?: boolean;
	};
	'libraryDocuments.downloadDocument': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
		/** The document identifier, as retrieved from the API which fetches the documents of a specified library document */
		documentId: string;
	};
	'libraryDocuments.downloadFormData': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
	};
	'libraryDocuments.get': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
	};
	'libraryDocuments.getMe': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
	};
	'libraryDocuments.getNote': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
	};
	'libraryDocuments.list': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The group identifier, as returned by the group creation API or retrieved from the API to fetch groups. */
		groupId?: string;
		/** A query parameter to fetch all the hidden library documents along with the visible library documents. Default value is false. */
		showHiddenLibraryDocuments?: boolean;
		/** A query parameter to fetch all library documents sharees. Default value is false. */
		includeSharees?: boolean;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
	};
	'libraryDocuments.listDocuments': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
		/** The version identifier of library_document as provided by the API which retrieves information of a specific library document. If not provided then latest version will be used. */
		versionId?: string;
	};
	'libraryDocuments.listEvents': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
	};
	'libraryDocuments.listFormFields': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
	};
	'libraryDocuments.listMembers': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
	};
	'libraryDocuments.listShares': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
	};
	'libraryDocuments.update': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
		/** When set to true, only the underlying document of the library template is replaced; all metadata (name, templateTypes, sharingMode) is left unchanged. The default value is false. */
		documentUpdateOnly?: boolean;
		/** Email address of the library document creator. It will be ignored in POST/PUT requests */
		creatorEmail?: string;
		/** Specifies who should have access to this library document. GLOBAL sharing is a restricted operation. */
		sharingMode: 'USER' | 'GROUP' | 'ACCOUNT' | 'GLOBAL' | 'MIXED';
		/** The unique identifier of the group to which the library template belongs to. If not provided during creation, primary group of the creator will be used */
		groupId?: string;
		/** Name of the library document creator. It will be ignored in POST/PUT requests */
		creatorName?: string;
		/** The unique identifier of the library document owner. It will be ignored in POST requests */
		ownerId?: string;
		/** Email address of the library document owner. It will be ignored in POST/PUT requests */
		ownerEmail?: string;
		/** Date when library document was created. It will be ignored in POST/PUT requests. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		createdDate?: string;
		/** Is document retention applied for this resource. If provided in POST or PUT, it will simply be ignored. */
		isDocumentRetentionApplied?: boolean;
		/** A list of one or more library template types */
		templateTypes: Array<'DOCUMENT' | 'FORM_FIELD_LAYER'>;
		/** Name of the library document owner. It will be ignored in POST/PUT requests */
		ownerName?: string;
		/** The date of the last event that occurred for this library document */
		lastEventDate?: string;
		/** Date when library document was last modified. It will be ignored in POST/PUT requests. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		modifiedDate?: string;
		/** The name of the library template that will be used to identify it, in emails and on the website */
		name: string;
		/** List of sharees, valid only in case of USER share */
		sharingGroupInfos?: Array<AdobeSignSharingGroupInfoInput>;
		/** A list of one or more files (or references to files) that will be used to create the template. If more than one file is provided, they will be combined into one PDF. Note: Only a single parameter in every FileInfo object must be specified */
		fileInfos: Array<AdobeSignFileInfoLibraryDocumentInput>;
		/** The unique identifier that is used to refer to the library template. It will be ignored in POST requests */
		id?: string;
		/** State of the library document. */
		state?: 'AUTHORING' | 'ACTIVE';
		/** Status of the library document */
		status: 'AUTHORING' | 'ACTIVE' | 'REMOVED';
	};
	'libraryDocuments.updateFormFields': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
		/** The list of groups of related form fields. Only supports checkbox groups. */
		formFieldGroups?: Array<AdobeSignFormFieldGroupInput>;
		/** The list of fields to update or replace. */
		fields: Array<AdobeSignFormFieldInput>;
	};
	'libraryDocuments.updateNote': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
		/** Content of Note field */
		note: string;
	};
	'libraryDocuments.updateShares': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
		/** List of sharees to which library document is shared */
		sharees?: Array<AdobeSignSharingInfoInput>;
	};
	'libraryDocuments.updateState': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
		/** State of the library document. */
		state: 'AUTHORING' | 'ACTIVE' | 'REMOVED';
	};
	'libraryDocuments.updateVisibility': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The document identifier, as retrieved from the API to fetch library documents. */
		libraryDocumentId: string;
		/** Specifies the visibility. The possible values are HIDE or SHOW */
		visibility: 'SHOW' | 'HIDE';
	};
	'megaSigns.create': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The unique identifier of the group to which the bulk send will belong to when it is created. If it is not provided during agreement creation the primary group of the creator will be used */
		groupId?: string;
		/** Info corresponding to each child agreement of the bulk send */
		childAgreementsInfo: AdobeSignChildAgreementsInfoInput;
		/** The locale associated with this agreement - specifies the language for the signing page and emails, for example en_US or fr_FR. If none specified, defaults to the language configured for the agreement sender */
		locale?: string;
		/** Vaulting properties that allows Acrobat Sign to securely store documents with a vault provider */
		vaultingInfo?: AdobeSignVaultingInfoInput;
		/** Optional security parameters for the bulk send */
		securityOption?: AdobeSignMegaSignSecurityOptionInput;
		/** URL and associated properties for the success page the user will be taken to after completing the signing process. Should not be provided in offline agreement creation. Note - A query parameter agreementStatus=completed will be automatically appended to the redirect URL when the agreement is… */
		postSignOption?: AdobeSignPostSignOptionInput;
		/** Projected download size (MB) of the PDF document associated with each child agreement */
		singlePdfDownloadSize?: AdobeSignJsonValue;
		/** A list of one or more CCs that will be copied in the bulk send transaction. The CCs will each receive an email at the beginning of the transaction and also when the final document is signed. The email addresses will also receive a copy of the document, attached as a PDF file */
		ccs?: Array<AdobeSignMegaSignCcInfoInput>;
		/** Is document retention applied for this resource. If provided in POST or PUT, it will simply be ignored. */
		isDocumentRetentionApplied?: boolean;
		/** The date of the last event that occurred for this bulk send. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		lastEventDate?: string;
		/** Email of agreement sender. Only provided in GET. Can not be provided in POST/PUT request. If provided in POST/PUT, it will be ignored */
		senderEmail?: string;
		/** The total number of bulk send children associated with the bulk send parent. If provided in POST, it will be ignored. If modified in PUT, it will throw error MODIFYING_IMMUTABLE_FIELDS */
		numChildren?: number;
		/** The unique identifier of bulk send */
		id?: string;
		/** State of the bulk send */
		state: 'AUTHORING' | 'IN_PROCESS';
		/** Integer which specifies the delay in hours before sending the first reminder. This is an optional field. The minimum value allowed is 1 hour and the maximum value can’t be more than the difference of agreement creation and expiry time of the agreement in hours. If this is not specified but the… */
		firstReminderDelay?: number;
		/** Specifies the type of signature you would like to request - written or e-signature. The possible values are ESIGN : Agreement needs to be signed electronically , WRITTEN : Agreement will be signed using handwritten signature and signed document will be uploaded into the system */
		signatureType: 'ESIGN' | 'WRITTEN';
		/** An arbitrary value from your system, which can be specified at sending time and then later returned or queried. Note: the externalId value is visible to all participants through the API, so should not be used to contain a sensitive token. */
		externalId?: AdobeSignExternalIdInput;
		/** An optional message to the participants, describing what is being sent or why their signature is required */
		message?: string;
		/** Optional parameter that sets how often you want to send reminders to the participants. If it is not specified, the default frequency set for the account will be used */
		reminderFrequency?:
			| 'DAILY_UNTIL_SIGNED'
			| 'WEEKDAILY_UNTIL_SIGNED'
			| 'EVERY_OTHER_DAY_UNTIL_SIGNED'
			| 'EVERY_THIRD_DAY_UNTIL_SIGNED'
			| 'EVERY_FIFTH_DAY_UNTIL_SIGNED'
			| 'WEEKLY_UNTIL_SIGNED';
		/** Enhanced redirect information for the specific page the user will be taken to after completing the signing process. redirectOptions should not be provided in offline agreement creation. Note - A query parameter agreementStatus=declined will be automatically appended to the redirect URL when a… */
		redirectOptions?: Array<AdobeSignRedirectOptionInput>;
		/** Date when bulk send was created. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		createdDate?: string;
		/** Information about the bulk send participants set. */
		participantSetsInfo?: Array<AdobeSignBulkParticipantSetInfoInput>;
		/** Time after which Agreement expires and needs to be signed before it. Format should be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time. Should not be provided in offline agreement creation. Agreements in DRAFT and AUTHORING status do not expire. The expiration… */
		expirationTime?: string;
		/** The name of the agreement that will be used to identify it, in emails, website and other places */
		name: string;
		/** A list of one or more files (or references to files) that will be sent out for signature. If more than one file is provided, they will be combined into one PDF before being sent out. Note: Only one of the four parameters in every FileInfo object must be specified */
		fileInfos: Array<AdobeSignFileInfoInput>;
		/** Status of the bulk send */
		status?:
			| 'AUTHORING'
			| 'IN_PROCESS'
			| 'CANCELLED'
			| 'COMPLETED'
			| 'EXPIRED'
			| 'PREFILL';
	};
	'megaSigns.createReminders': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
		/** An optional message sent to the recipients, describing why their participation is required */
		note?: string;
		/** The date when the reminder was last sent. Only provided in GET. Cannot be provided in POST request. If provided in POST, it will be ignored. Cannot be updated in a PUT. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		lastSentDate?: string;
		/** The date when the reminder is scheduled to be sent next. When provided in POST request, frequency needs to be ONCE (or not specified), startReminderCounterFrom needs to be REMINDER_CREATION (or not specified) and firstReminderDelay needs to be 0 (or not specified). Cannot be updated in a PUT.… */
		nextSentDate?: string;
		/** An identifier of the reminder resource created on the server. If provided in POST or PUT, it will be ignored */
		reminderId?: string;
		/** Integer which specifies the delay in hours before sending the first reminder. This is an optional field. The minimum value allowed is 1 hour and the maximum value can’t be more than the difference of agreement creation and expiry time of the agreement in hours. If this is not specified but the… */
		firstReminderDelay?: number;
		/** A list of one or more participant IDs that the reminder should be sent to. These must be sharees or cc's on the bulk send. In order to remind any other participant who has not signed, use the allUnsigned boolean parameter. */
		recipientParticipantIds: Array<string>;
		/** Reminder can be sent based on when the agreement becomes available or when the reminder is created AGREEMENT_AVAILABILITY: If the agreement is not available to the participant at the time of reminder creation, the reminder will be sent for the first time, only when the agreement becomes… */
		startReminderCounterFrom?: 'AGREEMENT_AVAILABILITY' | 'REMINDER_CREATION';
		/** If true, set a reminder on all participants (non-CCs and non-sharees) that still need to sign the bulk send agreement */
		allUnsigned?: boolean;
		/** The frequency at which reminder will be sent until the agreement is completed. If frequency is not provided, the reminder will be sent once (if the agreement is available at the specified time) with the delay based on the firstReminderDelay field and will never repeat again. If the agreement is… */
		frequency?:
			| 'DAILY_UNTIL_SIGNED'
			| 'WEEKDAILY_UNTIL_SIGNED'
			| 'EVERY_OTHER_DAY_UNTIL_SIGNED'
			| 'EVERY_THIRD_DAY_UNTIL_SIGNED'
			| 'EVERY_FIFTH_DAY_UNTIL_SIGNED'
			| 'WEEKLY_UNTIL_SIGNED'
			| 'ONCE';
		/** Current status of the reminder. The only valid update in a PUT is from ACTIVE to CANCELED. Must be provided as ACTIVE in a POST. */
		status: 'ACTIVE' | 'CANCELED' | 'COMPLETE';
	};
	'megaSigns.downloadChildAgreementsInfo': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
		/** The identifier of the childAgreementsInfoFile that has been uploaded by sender while creating the bulk send or retrieved from the API to fetch megaSignInfo */
		childAgreementsInfoFileId: string;
	};
	'megaSigns.downloadCombinedDocument': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
		/** When set to true attach an audit report to the bulk send document PDF. Default value will be false. */
		attachAuditReport?: boolean;
	};
	'megaSigns.downloadDocument': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
		/** The document identifier, as retrieved from the API which fetches the documents of a specified bulk send parent */
		documentId: string;
	};
	'megaSigns.downloadErrorReport': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
	};
	'megaSigns.downloadFormData': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
	};
	'megaSigns.get': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
	};
	'megaSigns.getMe': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
	};
	'megaSigns.getNote': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
	};
	'megaSigns.getReminder': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
		/** The reminder identifier */
		reminderId: string;
	};
	'megaSigns.list': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** A query parameter to fetch all the hidden bulk send agreements along with the visible bulk send agreements. Default value is false. */
		showHiddenMegaSigns?: boolean;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
		/** The group identifier, as returned by the group creation API or retrieved from the API to fetch groups. */
		groupId?: string;
	};
	'megaSigns.listAgreements': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
	};
	'megaSigns.listDocuments': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
	};
	'megaSigns.listEvents': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
	};
	'megaSigns.listFormFields': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
	};
	'megaSigns.listMembers': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
	};
	'megaSigns.listReminders': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
		/** A comma-separated list of reminder statuses of the reminders which should be returned in the response. Currently supported values are ACTIVE, CANCELED, COMPLETE */
		status?: string;
	};
	'megaSigns.share': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
		/** List of ShareCreationInfo */
		shareCreationInfo: Array<AdobeSignShareCreationInfoInput>;
	};
	'megaSigns.update': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
		/** The unique identifier of the group to which the bulk send will belong to when it is created. If it is not provided during agreement creation the primary group of the creator will be used */
		groupId?: string;
		/** Info corresponding to each child agreement of the bulk send */
		childAgreementsInfo: AdobeSignChildAgreementsInfoInput;
		/** The locale associated with this agreement - specifies the language for the signing page and emails, for example en_US or fr_FR. If none specified, defaults to the language configured for the agreement sender */
		locale?: string;
		/** Vaulting properties that allows Acrobat Sign to securely store documents with a vault provider */
		vaultingInfo?: AdobeSignVaultingInfoInput;
		/** Optional security parameters for the bulk send */
		securityOption?: AdobeSignMegaSignSecurityOptionInput;
		/** URL and associated properties for the success page the user will be taken to after completing the signing process. Should not be provided in offline agreement creation. Note - A query parameter agreementStatus=completed will be automatically appended to the redirect URL when the agreement is… */
		postSignOption?: AdobeSignPostSignOptionInput;
		/** Projected download size (MB) of the PDF document associated with each child agreement */
		singlePdfDownloadSize?: AdobeSignJsonValue;
		/** A list of one or more CCs that will be copied in the bulk send transaction. The CCs will each receive an email at the beginning of the transaction and also when the final document is signed. The email addresses will also receive a copy of the document, attached as a PDF file */
		ccs?: Array<AdobeSignMegaSignCcInfoInput>;
		/** Is document retention applied for this resource. If provided in POST or PUT, it will simply be ignored. */
		isDocumentRetentionApplied?: boolean;
		/** The date of the last event that occurred for this bulk send. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		lastEventDate?: string;
		/** Email of agreement sender. Only provided in GET. Can not be provided in POST/PUT request. If provided in POST/PUT, it will be ignored */
		senderEmail?: string;
		/** The total number of bulk send children associated with the bulk send parent. If provided in POST, it will be ignored. If modified in PUT, it will throw error MODIFYING_IMMUTABLE_FIELDS */
		numChildren?: number;
		/** The unique identifier of bulk send */
		id?: string;
		/** State of the bulk send */
		state: 'AUTHORING' | 'IN_PROCESS';
		/** Integer which specifies the delay in hours before sending the first reminder. This is an optional field. The minimum value allowed is 1 hour and the maximum value can’t be more than the difference of agreement creation and expiry time of the agreement in hours. If this is not specified but the… */
		firstReminderDelay?: number;
		/** Specifies the type of signature you would like to request - written or e-signature. The possible values are ESIGN : Agreement needs to be signed electronically , WRITTEN : Agreement will be signed using handwritten signature and signed document will be uploaded into the system */
		signatureType: 'ESIGN' | 'WRITTEN';
		/** An arbitrary value from your system, which can be specified at sending time and then later returned or queried. Note: the externalId value is visible to all participants through the API, so should not be used to contain a sensitive token. */
		externalId?: AdobeSignExternalIdInput;
		/** An optional message to the participants, describing what is being sent or why their signature is required */
		message?: string;
		/** Optional parameter that sets how often you want to send reminders to the participants. If it is not specified, the default frequency set for the account will be used */
		reminderFrequency?:
			| 'DAILY_UNTIL_SIGNED'
			| 'WEEKDAILY_UNTIL_SIGNED'
			| 'EVERY_OTHER_DAY_UNTIL_SIGNED'
			| 'EVERY_THIRD_DAY_UNTIL_SIGNED'
			| 'EVERY_FIFTH_DAY_UNTIL_SIGNED'
			| 'WEEKLY_UNTIL_SIGNED';
		/** Enhanced redirect information for the specific page the user will be taken to after completing the signing process. redirectOptions should not be provided in offline agreement creation. Note - A query parameter agreementStatus=declined will be automatically appended to the redirect URL when a… */
		redirectOptions?: Array<AdobeSignRedirectOptionInput>;
		/** Date when bulk send was created. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		createdDate?: string;
		/** Information about the bulk send participants set. */
		participantSetsInfo?: Array<AdobeSignBulkParticipantSetInfoInput>;
		/** Time after which Agreement expires and needs to be signed before it. Format should be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time. Should not be provided in offline agreement creation. Agreements in DRAFT and AUTHORING status do not expire. The expiration… */
		expirationTime?: string;
		/** The name of the agreement that will be used to identify it, in emails, website and other places */
		name: string;
		/** A list of one or more files (or references to files) that will be sent out for signature. If more than one file is provided, they will be combined into one PDF before being sent out. Note: Only one of the four parameters in every FileInfo object must be specified */
		fileInfos: Array<AdobeSignFileInfoInput>;
		/** Status of the bulk send */
		status?:
			| 'AUTHORING'
			| 'IN_PROCESS'
			| 'CANCELLED'
			| 'COMPLETED'
			| 'EXPIRED'
			| 'PREFILL';
	};
	'megaSigns.updateFormFields': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
		/** The list of fields to update or replace. */
		fields: Array<AdobeSignMegaSignFormFieldInput>;
	};
	'megaSigns.updateNote': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
		/** Content of Note field */
		note: string;
	};
	'megaSigns.updateReminder': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
		/** The reminder identifier */
		reminderId: string;
		/** An optional message sent to the recipients, describing why their participation is required */
		note?: string;
		/** The date when the reminder was last sent. Only provided in GET. Cannot be provided in POST request. If provided in POST, it will be ignored. Cannot be updated in a PUT. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		lastSentDate?: string;
		/** The date when the reminder is scheduled to be sent next. When provided in POST request, frequency needs to be ONCE (or not specified), startReminderCounterFrom needs to be REMINDER_CREATION (or not specified) and firstReminderDelay needs to be 0 (or not specified). Cannot be updated in a PUT.… */
		nextSentDate?: string;
		/** Integer which specifies the delay in hours before sending the first reminder. This is an optional field. The minimum value allowed is 1 hour and the maximum value can’t be more than the difference of agreement creation and expiry time of the agreement in hours. If this is not specified but the… */
		firstReminderDelay?: number;
		/** A list of one or more participant IDs that the reminder should be sent to. These must be sharees or cc's on the bulk send. In order to remind any other participant who has not signed, use the allUnsigned boolean parameter. */
		recipientParticipantIds: Array<string>;
		/** Reminder can be sent based on when the agreement becomes available or when the reminder is created AGREEMENT_AVAILABILITY: If the agreement is not available to the participant at the time of reminder creation, the reminder will be sent for the first time, only when the agreement becomes… */
		startReminderCounterFrom?: 'AGREEMENT_AVAILABILITY' | 'REMINDER_CREATION';
		/** If true, set a reminder on all participants (non-CCs and non-sharees) that still need to sign the bulk send agreement */
		allUnsigned?: boolean;
		/** The frequency at which reminder will be sent until the agreement is completed. If frequency is not provided, the reminder will be sent once (if the agreement is available at the specified time) with the delay based on the firstReminderDelay field and will never repeat again. If the agreement is… */
		frequency?:
			| 'DAILY_UNTIL_SIGNED'
			| 'WEEKDAILY_UNTIL_SIGNED'
			| 'EVERY_OTHER_DAY_UNTIL_SIGNED'
			| 'EVERY_THIRD_DAY_UNTIL_SIGNED'
			| 'EVERY_FIFTH_DAY_UNTIL_SIGNED'
			| 'WEEKLY_UNTIL_SIGNED'
			| 'ONCE';
		/** Current status of the reminder. The only valid update in a PUT is from ACTIVE to CANCELED. Must be provided as ACTIVE in a POST. */
		status: 'ACTIVE' | 'CANCELED' | 'COMPLETE';
	};
	'megaSigns.updateState': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
		/** The state to which the bulk send is to be updated */
		state: 'IN_PROCESS' | 'CANCELLED';
		/** Cancellation information for the agreement. Mandatory while cancelling a bulk send */
		megaSignCancellationInfo?: AdobeSignAgreementCancellationInfoInput;
	};
	'megaSigns.updateVisibility': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The identifier of the bulk send parent agreement, as returned by the bulk send creation API or retrieved from the API to fetch the bulk send agreements */
		megaSignId: string;
		/** Specifies the visibility. The possible values are HIDE or SHOW */
		visibility: 'SHOW' | 'HIDE';
	};
	'messageTemplates.list': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Message template locale */
		locale: string;
		/** The group identifier, as returned by the group creation API or retrieved from the API to fetch groups. */
		groupId?: string;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
	};
	'recipientGroups.get': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The recipient group identifier, as retrieved from a previous API call. */
		recipientGroupId: string;
	};
	'reports.downloadLatest': {
		/** Encrypted schedule ID. The raw schedule ID is encrypted using DataEncryption.encrypt(). This ID is obtained from the CFBI Reporting UI when setting up a scheduled report. */
		scheduleId: string;
	};
	'search.resources': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Ownership scope of the agreement documents to include in this search request (defaults to OWNED):OWNED - Fetch only agreement documents that belong to the requesting user (default). SHARED - Fetch all agreement documents that have been shared with the requesting user but exclude agreement… */
		ownershipScope?: string;
		/** This field provides text search capability against terms in the field values of agreements that are visible to the user making the request. To find more about how text searching works please refer here: How Adobe Sign Search Works (opens in separate window/tab). */
		query?: string;
		/** ['AGREEMENT_ASSETS']: a resource scope. 'AGREEMENT_ASSETS' is the only value that is supported right now which includes the following resources: agreements, megaSigns, libraryDocuments and widgets. */
		scope: Array<string>;
		/** Contains all of the necessary information about filtering and sorting agreement assets search results. */
		agreementAssetsCriteria?: AdobeSignAgreementAssetsCriteriaInput;
	};
	'transientDocuments.upload': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The mime type of the document being uploaded. If not specified here then mime type is picked up from the file object. If mime type is not present there either then mime type is inferred from file name extension. */
		mimeType?: string;
		/** A name for the document being uploaded. Maximum number of characters in the name is restricted to 255. */
		fileName?: string;
		/** The group identifier, as returned by the group creation API or retrieved from the API to fetch groups. */
		groupId?: string;
		/** The file part of the multipart request for document upload. You can upload only one file at a time. */
		file: FileInput;
	};
	'users.create': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The last name of the user */
		lastName?: string;
		/** The date of password expiration */
		passwordExpiration?: string;
		/** The initials of the user */
		initials?: string;
		/** Type of account to which the user belongs (null if no account). If provided in POST or PUT it will be ignored. */
		accountType:
			| 'FREE'
			| 'PRO'
			| 'TEAM'
			| 'TEAM_TRIAL'
			| 'ENTERPRISE'
			| 'ENTERPRISE_TRIAL'
			| 'GLOBAL'
			| 'GLOBAL_TRIAL';
		/** The UI locale of the user */
		locale?: string;
		/** The job title of the user */
		title?: string;
		/** The account id of the user. This will be ignored as part of PUT calls. */
		accountId?: string;
		/** The first name of the user */
		firstName?: string;
		/** The area code of the user's phone number */
		areaCode?: number;
		/** True if the user is account admin. This will be ignored as part of PUT calls. */
		isAccountAdmin: boolean;
		/** The date the user was created. If provided in POST or PUT it will be ignored */
		createdDate?: AdobeSignJsonValue;
		/** The phone number of the user */
		phone?: string;
		/** Primary group in which the new user should be added. Default is the default group for the account the user is being added to. This will be ignored as part of PUT calls */
		primaryGroupId?: string;
		/** The name of company of the user */
		company?: string;
		/** A unique identifier of the user resource for REST APIs as issued by Acrobat Sign. */
		id: string;
		/** The date of the user's last password change. Null if the user has never changed their password, or if the user has no password expiration set */
		lastPasswordChange?: string;
		/** The email address of the user */
		email: string;
		/** Status of the user. If provided in POST it will be ignored. */
		status: 'ACTIVE' | 'INACTIVE' | 'CREATED' | 'UNVERIFIED';
	};
	'users.get': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The user identifier, as returned by the user creation API or retrieved from the API to fetch users. To get the details for the token owner, UserId can be replaced by "me" without quotes. */
		userId: string;
	};
	'users.list': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
		/** Used to filter users based on account administrator status. Valid values: ADMIN_ONLY, NON_ADMIN_ONLY, ALL(Default) */
		accountAdminFilter?: 'ADMIN_ONLY' | 'NON_ADMIN_ONLY' | 'ALL';
	};
	'users.listEvents': {
		/** The user identifier, as provided by GET /users or POST /users */
		userId: string;
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
	};
	'users.listGroups': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The user identifier, as returned by the user creation API or retrieved from the API to fetch users. To get the details for the token owner, UserId can be replaced by "me" without quotes. */
		userId: string;
	};
	'users.update': {
		/** The user identifier, as provided by GET /users or POST /users */
		userId: string;
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The last name of the user */
		lastName?: string;
		/** The date of password expiration */
		passwordExpiration?: string;
		/** The initials of the user */
		initials?: string;
		/** Type of account to which the user belongs (null if no account). If provided in POST or PUT it will be ignored. */
		accountType:
			| 'FREE'
			| 'PRO'
			| 'TEAM'
			| 'TEAM_TRIAL'
			| 'ENTERPRISE'
			| 'ENTERPRISE_TRIAL'
			| 'GLOBAL'
			| 'GLOBAL_TRIAL';
		/** The UI locale of the user */
		locale?: string;
		/** The job title of the user */
		title?: string;
		/** The account id of the user. This will be ignored as part of PUT calls. */
		accountId?: string;
		/** The first name of the user */
		firstName?: string;
		/** The area code of the user's phone number */
		areaCode?: number;
		/** True if the user is account admin. This will be ignored as part of PUT calls. */
		isAccountAdmin: boolean;
		/** The date the user was created. If provided in POST or PUT it will be ignored */
		createdDate?: AdobeSignJsonValue;
		/** The phone number of the user */
		phone?: string;
		/** Primary group in which the new user should be added. Default is the default group for the account the user is being added to. This will be ignored as part of PUT calls */
		primaryGroupId?: string;
		/** The name of company of the user */
		company?: string;
		/** A unique identifier of the user resource for REST APIs as issued by Acrobat Sign. */
		id: string;
		/** The date of the user's last password change. Null if the user has never changed their password, or if the user has no password expiration set */
		lastPasswordChange?: string;
		/** The email address of the user */
		email: string;
		/** Status of the user. If provided in POST it will be ignored. */
		status: 'ACTIVE' | 'INACTIVE' | 'CREATED' | 'UNVERIFIED';
	};
	'users.updateGroups': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The user identifier, as returned by the user creation API or retrieved from the API to fetch users. To update the details for the token owner, UserId can be replaced by "me" without quotes. */
		userId: string;
		/** The list of groups for given user. */
		groupInfoList: Array<AdobeSignUserGroupInfoInput>;
	};
	'users.updateLocale': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The user identifier, as provided by GET /users or POST /users */
		userId: string;
		/** The UI locale of the user */
		locale?:
			| 'en_US'
			| 'in_ID'
			| 'ca_ES'
			| 'cs_CZ'
			| 'da_DK'
			| 'de_DE'
			| 'en_GB'
			| 'en_US_Echosign'
			| 'es_ES'
			| 'eu_ES'
			| 'fr_FR'
			| 'hr_HR'
			| 'is_IS'
			| 'it_IT'
			| 'hu_HU'
			| 'ms_MY'
			| 'nl_NL'
			| 'no_NO'
			| 'nb_NO'
			| 'nn_NO'
			| 'pl_PL'
			| 'pt_BR'
			| 'pt_PT'
			| 'ro_RO'
			| 'sk_SK'
			| 'sl_SI'
			| 'fi_FI'
			| 'sv_SE'
			| 'vi_VN'
			| 'tr_TR'
			| 'ru_RU'
			| 'uk_UA'
			| 'th_TH'
			| 'ja_JP'
			| 'zh_CN'
			| 'zh_TW'
			| 'ko_KR'
			| 'zz_ZZ';
	};
	'users.updateState': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The user identifier, as returned by the user creation API or retrieved from the API to fetch users. To update the details for the token owner, UserId can be replaced by "me" without quotes. */
		userId: string;
		/** An optional comment describing why you want to activate/deactivate a given user */
		comment?: string;
		/** The state to which the user is to be updated. The valid states for this variable is currently, ACTIVE and INACTIVE */
		state: 'ACTIVE' | 'INACTIVE';
	};
	'webhooks.create': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Id of the resource type for which you want to create webhook. Provide agreementId if webhook needs to be created for an agreement. Similarly, widgetId if webhook needs to be created for a web form, megaSignId if webhook needs to be created for a bulk send and libraryDocumentId if webhook needs… */
		resourceId?: string;
		/** Info of webhook url */
		webhookUrlInfo?: AdobeSignWebhookUrlInfoInput;
		/** Conditions which webhook creator can specify for the payload while creating or updating a webhook */
		webhookConditionalParams?: AdobeSignWebhookConditionalParamsInput;
		/** Determines events for which the webhook is triggered. The possible values are AGREEMENT_CREATED : When an agreement is created , AGREEMENT_ACTION_DELEGATED : When an agreement is delegated , AGREEMENT_RECALLED : When an agreement is recalled , AGREEMENT_REJECTED : When an agreement is rejected ,… */
		webhookSubscriptionEvents: Array<
			| 'AGREEMENT_CREATED'
			| 'AGREEMENT_ACTION_DELEGATED'
			| 'AGREEMENT_RECALLED'
			| 'AGREEMENT_REJECTED'
			| 'AGREEMENT_EXPIRED'
			| 'AGREEMENT_ACTION_COMPLETED'
			| 'AGREEMENT_WORKFLOW_COMPLETED'
			| 'AGREEMENT_RESTARTED'
			| 'AGREEMENT_EMAIL_VIEWED'
			| 'AGREEMENT_MODIFIED'
			| 'AGREEMENT_SHARED'
			| 'AGREEMENT_UNSHARED'
			| 'AGREEMENT_UNSHARED_AUTO'
			| 'AGREEMENT_READY_TO_VAULT'
			| 'AGREEMENT_VAULTED'
			| 'AGREEMENT_ACTION_REQUESTED'
			| 'AGREEMENT_ACTION_REPLACED_SIGNER'
			| 'AGREEMENT_AUTO_CANCELLED_CONVERSION_PROBLEM'
			| 'AGREEMENT_DOCUMENTS_DELETED'
			| 'AGREEMENT_EMAIL_BOUNCED'
			| 'AGREEMENT_SMS_MESSAGE_BOUNCED'
			| 'AGREEMENT_WHATSAPP_MESSAGE_BOUNCED'
			| 'AGREEMENT_KBA_AUTHENTICATED'
			| 'AGREEMENT_OFFLINE_SYNC'
			| 'AGREEMENT_EMAIL_OTP_AUTHENTICATED'
			| 'AGREEMENT_USER_ACK_AGREEMENT_MODIFIED'
			| 'AGREEMENT_WEB_IDENTITY_AUTHENTICATED'
			| 'AGREEMENT_READY_TO_NOTARIZE'
			| 'AGREEMENT_EXPIRATION_UPDATED'
			| 'AGREEMENT_REMINDER_SENT'
			| 'AGREEMENT_SIGNER_NAME_CHANGED_BY_SIGNER'
			| 'AGREEMENT_REMINDER_INITIATED'
			| 'AGREEMENT_DOCUMENTS_VIEWED'
			| 'AGREEMENT_DOCUMENTS_VIEWED_PASSWORD_PROTECTED'
			| 'AGREEMENT_PAUSED'
			| 'AGREEMENT_RESUMED'
			| 'AGREEMENT_PAUSED_EXPIRED'
			| 'AGREEMENT_PAUSE_EXPIRATION_WARNING_SENT'
			| 'AGREEMENT_ALL'
			| 'MEGASIGN_CREATED'
			| 'MEGASIGN_RECALLED'
			| 'MEGASIGN_SHARED'
			| 'MEGASIGN_REMINDER_SENT'
			| 'MEGASIGN_REMINDER_INITIATED'
			| 'MEGASIGN_ALL'
			| 'WIDGET_CREATED'
			| 'WIDGET_MODIFIED'
			| 'WIDGET_SHARED'
			| 'WIDGET_ENABLED'
			| 'WIDGET_DISABLED'
			| 'WIDGET_AUTO_CANCELLED_CONVERSION_PROBLEM'
			| 'WIDGET_ALL'
			| 'LIBRARY_DOCUMENT_CREATED'
			| 'LIBRARY_DOCUMENT_AUTO_CANCELLED_CONVERSION_PROBLEM'
			| 'LIBRARY_DOCUMENT_MODIFIED'
			| 'LIBRARY_DOCUMENT_ALL'
		>;
		/** The display name of the application through which webhook is created */
		applicationDisplayName?: string;
		/** Emails of existing Acrobat Sign users to receive warnings and disablement notifications, only Admins can set this. */
		problemNotificationEmails?: Array<AdobeSignWebhookProblemNotificationEmailsInput>;
		/** Scope of webhook. Can't be modified in PUT request. The possible values are ACCOUNT, GROUP, USER or RESOURCE */
		scope: 'ACCOUNT' | 'GROUP' | 'USER' | 'RESOURCE';
		/** The name of the webhook */
		name: string;
		/** The unique identifier of the webhook. Will only be returned in GET request. Can't be modified in PUT request */
		id?: string;
		/** Timestamp when the webhook was last updated. Will only be returned in GET request. Can't be modified in PUT request */
		lastModified?: string;
		/** The state in which the webhook should be created */
		state: 'ACTIVE';
		/** The name of the application through which webhook is created */
		applicationName?: string;
		/** The resource for which you want to create webhook. Need to specify only if scope is 'RESOURCE'. Can't be modified in PUT request. The possible values are AGREEMENT, WIDGET, MEGASIGN AND LIBRARY_DOCUMENT */
		resourceType?: 'AGREEMENT' | 'WIDGET' | 'MEGASIGN' | 'LIBRARY_DOCUMENT';
		/** Status of the webhook. Determines whether the webhook will be actually triggered. Default: ACTIVE, if ACTIVE, this webhook will receive event requests. If INACTIVE, this webhook will not receive event requests. Can't provide status in POST/PUT requests. */
		status?: 'ACTIVE' | 'INACTIVE';
		/** Link an Adobe OAuth 2.0 webhook endpoint. */
		webhookEndpointInfo?: {
			webhookEndpointId: string;
			domainPrefix?: string;
			urlSuffix?: string;
		};
	};
	'webhooks.delete': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The webhook identifier, as returned by the webhook creation API or retrieved from the API to fetch webhooks. */
		webhookId: string;
	};
	'webhooks.get': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The webhook identifier, as returned by the webhook creation API or retrieved from the API to fetch webhooks. */
		webhookId: string;
	};
	'webhooks.list': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** A query parameter to fetch all the inactive webhooks along with the active webhooks. */
		showInActiveWebhooks?: boolean;
		/** Scope of webhook. The possible values are ACCOUNT, GROUP, USER or RESOURCE */
		scope?: 'ACCOUNT' | 'GROUP' | 'USER' | 'RESOURCE';
		/** The type of resource on which webhook was created. The possible values are AGREEMENT, WIDGET, MEGASIGN and LIBRARY_DOCUMENT. */
		resourceType?: 'AGREEMENT' | 'WIDGET' | 'MEGASIGN' | 'LIBRARY_DOCUMENT';
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
	};
	'webhooks.update': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The webhook identifier, as returned by the webhook creation API or retrieved from the API to fetch webhooks. */
		webhookId: string;
		/** Id of the resource type for which you want to create webhook. Provide agreementId if webhook needs to be created for an agreement. Similarly, widgetId if webhook needs to be created for a web form, megaSignId if webhook needs to be created for a bulk send and libraryDocumentId if webhook needs… */
		resourceId?: string;
		/** Info of webhook url */
		webhookUrlInfo?: AdobeSignWebhookUrlInfoInput;
		/** Conditions which webhook creator can specify for the payload while creating or updating a webhook */
		webhookConditionalParams?: AdobeSignWebhookConditionalParamsInput;
		/** Determines events for which the webhook is triggered. The possible values are AGREEMENT_CREATED : When an agreement is created , AGREEMENT_ACTION_DELEGATED : When an agreement is delegated , AGREEMENT_RECALLED : When an agreement is recalled , AGREEMENT_REJECTED : When an agreement is rejected ,… */
		webhookSubscriptionEvents: Array<
			| 'AGREEMENT_CREATED'
			| 'AGREEMENT_ACTION_DELEGATED'
			| 'AGREEMENT_RECALLED'
			| 'AGREEMENT_REJECTED'
			| 'AGREEMENT_EXPIRED'
			| 'AGREEMENT_ACTION_COMPLETED'
			| 'AGREEMENT_WORKFLOW_COMPLETED'
			| 'AGREEMENT_RESTARTED'
			| 'AGREEMENT_EMAIL_VIEWED'
			| 'AGREEMENT_MODIFIED'
			| 'AGREEMENT_SHARED'
			| 'AGREEMENT_UNSHARED'
			| 'AGREEMENT_UNSHARED_AUTO'
			| 'AGREEMENT_READY_TO_VAULT'
			| 'AGREEMENT_VAULTED'
			| 'AGREEMENT_ACTION_REQUESTED'
			| 'AGREEMENT_ACTION_REPLACED_SIGNER'
			| 'AGREEMENT_AUTO_CANCELLED_CONVERSION_PROBLEM'
			| 'AGREEMENT_DOCUMENTS_DELETED'
			| 'AGREEMENT_EMAIL_BOUNCED'
			| 'AGREEMENT_SMS_MESSAGE_BOUNCED'
			| 'AGREEMENT_WHATSAPP_MESSAGE_BOUNCED'
			| 'AGREEMENT_KBA_AUTHENTICATED'
			| 'AGREEMENT_OFFLINE_SYNC'
			| 'AGREEMENT_EMAIL_OTP_AUTHENTICATED'
			| 'AGREEMENT_USER_ACK_AGREEMENT_MODIFIED'
			| 'AGREEMENT_WEB_IDENTITY_AUTHENTICATED'
			| 'AGREEMENT_READY_TO_NOTARIZE'
			| 'AGREEMENT_EXPIRATION_UPDATED'
			| 'AGREEMENT_REMINDER_SENT'
			| 'AGREEMENT_SIGNER_NAME_CHANGED_BY_SIGNER'
			| 'AGREEMENT_REMINDER_INITIATED'
			| 'AGREEMENT_DOCUMENTS_VIEWED'
			| 'AGREEMENT_DOCUMENTS_VIEWED_PASSWORD_PROTECTED'
			| 'AGREEMENT_PAUSED'
			| 'AGREEMENT_RESUMED'
			| 'AGREEMENT_PAUSED_EXPIRED'
			| 'AGREEMENT_PAUSE_EXPIRATION_WARNING_SENT'
			| 'AGREEMENT_ALL'
			| 'MEGASIGN_CREATED'
			| 'MEGASIGN_RECALLED'
			| 'MEGASIGN_SHARED'
			| 'MEGASIGN_REMINDER_SENT'
			| 'MEGASIGN_REMINDER_INITIATED'
			| 'MEGASIGN_ALL'
			| 'WIDGET_CREATED'
			| 'WIDGET_MODIFIED'
			| 'WIDGET_SHARED'
			| 'WIDGET_ENABLED'
			| 'WIDGET_DISABLED'
			| 'WIDGET_AUTO_CANCELLED_CONVERSION_PROBLEM'
			| 'WIDGET_ALL'
			| 'LIBRARY_DOCUMENT_CREATED'
			| 'LIBRARY_DOCUMENT_AUTO_CANCELLED_CONVERSION_PROBLEM'
			| 'LIBRARY_DOCUMENT_MODIFIED'
			| 'LIBRARY_DOCUMENT_ALL'
		>;
		/** The display name of the application through which webhook is created */
		applicationDisplayName?: string;
		/** Emails of existing Acrobat Sign users to receive warnings and disablement notifications, only Admins can set this. */
		problemNotificationEmails?: Array<AdobeSignWebhookProblemNotificationEmailsInput>;
		/** Scope of webhook. Can't be modified in PUT request. The possible values are ACCOUNT, GROUP, USER or RESOURCE */
		scope: 'ACCOUNT' | 'GROUP' | 'USER' | 'RESOURCE';
		/** The name of the webhook */
		name: string;
		/** The unique identifier of the webhook. Will only be returned in GET request. Can't be modified in PUT request */
		id?: string;
		/** Timestamp when the webhook was last updated. Will only be returned in GET request. Can't be modified in PUT request */
		lastModified?: string;
		/** The state in which the webhook should be created */
		state: 'ACTIVE';
		/** The name of the application through which webhook is created */
		applicationName?: string;
		/** The resource for which you want to create webhook. Need to specify only if scope is 'RESOURCE'. Can't be modified in PUT request. The possible values are AGREEMENT, WIDGET, MEGASIGN AND LIBRARY_DOCUMENT */
		resourceType?: 'AGREEMENT' | 'WIDGET' | 'MEGASIGN' | 'LIBRARY_DOCUMENT';
		/** Status of the webhook. Determines whether the webhook will be actually triggered. Default: ACTIVE, if ACTIVE, this webhook will receive event requests. If INACTIVE, this webhook will not receive event requests. Can't provide status in POST/PUT requests. */
		status?: 'ACTIVE' | 'INACTIVE';
		/** Link an Adobe OAuth 2.0 webhook endpoint. */
		webhookEndpointInfo?: {
			webhookEndpointId: string;
			domainPrefix?: string;
			urlSuffix?: string;
		};
	};
	'webhooks.updateState': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The webhook identifier, as returned by the webhook creation API or retrieved from the API to fetch webhooks. */
		webhookId: string;
		/** The state to which the webhook should be changed to */
		state: 'ACTIVE' | 'INACTIVE';
	};
	'widgets.create': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** List of all the participants in the web form except web form signer */
		additionalParticipantSetsInfo?: Array<AdobeSignWidgetAdditionalParticipationSetInfoInput>;
		/** Email of web form creator. Only returned in GET response. Cannot be provided in POST/PUT request. If provided in POST, it will simply be ignored */
		creatorEmail?: string;
		/** The ID of the group to which the web form belongs to. If not provided during creation, primary group of the creator will be used */
		groupId?: string;
		/** Name of web form creator. It will be ignored in POST/PUT requests */
		creatorName?: string;
		/** The locale associated with this web form - specifies the language for the signing page and emails, for example en_US or fr_FR. If none specified, defaults to the language configured for the web form creator */
		locale?: string;
		/** The unique identifier of the web form owner. It will be ignored in POST requests */
		ownerId?: string;
		/** Vaulting properties that allows Acrobat Sign to securely store documents with a vault provider */
		vaultingInfo?: AdobeSignVaultingInfoInput;
		/** Secondary security parameters for the web form */
		securityOption?: AdobeSignSecurityOptionInput;
		/** Email of web form owner. It will be ignored in POST/PUT requests */
		ownerEmail?: string;
		/** Represents web form participant for whom email should not be provided */
		widgetParticipantSetInfo: AdobeSignWidgetParticipantSetInfoInput;
		/** The custom message which will be displayed to the user or the URL to which user will be redirected when the web form is accessed in a disabled state. This can only be specified in PUT request */
		widgetInActiveInfo?: AdobeSignWidgetInActiveInfoInput;
		/** A list of one or more email addresses that you want to copy on this transaction. The email addresses will each receive an email when the final agreement created through web form is signed. The email addresses will also receive a copy of the document, attached as a PDF file */
		ccs?: Array<AdobeSignWidgetCcInfoInput>;
		/** Enhanced redirect information for the specific page the user will be taken to after completing the signing process. redirectOptions should not be provided in offline agreement creation. Note - A query parameter agreementStatus=declined will be automatically appended to the redirect URL when a… */
		redirectOptions?: Array<AdobeSignRedirectOptionInput>;
		/** Date when web form was created. If provided in POST, it will simply be ignored. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		createdDate?: string;
		/** Is document retention applied for this resource. If provided in POST or PUT, it will simply be ignored. */
		isDocumentRetentionApplied?: boolean;
		/** Name of web form owner. It will be ignored in POST/PUT requests */
		ownerName?: string;
		/** The date of the last event that occurred for this web form. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		lastEventDate?: string;
		/** The name of the web form that will be used to identify it, in emails, website and other places */
		name: string;
		/** URL and associated properties for the success page the web form signer will be taken to after performing desired action on the web form. Note - A query parameter agreementStatus=completed will be automatically appended to the redirect URL when the agreement is completed */
		completionInfo?: AdobeSignWidgetRedirectionInfoInput;
		/** URL and associated properties for the error page the web form signer will be taken after failing to authenticate */
		authFailureInfo?: AdobeSignWidgetRedirectionInfoInput;
		/** A list of one or more files (or references to files) that will be used to create the web form. If more than one file is provided, they will be combined before the web form is created. Library documents are not permitted. Note: Only one of the four parameters in every FileInfo object must be… */
		fileInfos: Array<AdobeSignWidgetFileInfoInput>;
		/** A resource identifier that can be used to uniquely identify the web form in other apis. If provided in POST, it will simply be ignored */
		id?: string;
		/** The state in which the web form should land. For example in order to create a web form in DRAFT state, field should be DRAFT. The state field will never get returned in GET /widgets/{ID} and will be ignored if provided in PUT /widgets/{ID} call. The eventual status of the web form can be… */
		state: 'DRAFT' | 'ACTIVE' | 'AUTHORING';
		/** Status of the Web Form. If provided in POST, it will simply be ignored */
		status?:
			| 'DRAFT'
			| 'AUTHORING'
			| 'ACTIVE'
			| 'DOCUMENTS_NOT_YET_PROCESSED'
			| 'DISABLED'
			| 'DISCARDED';
	};
	'widgets.downloadAuditTrail': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
	};
	'widgets.downloadCombinedDocument': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
		/** The version identifier of web form as provided by the API which retrieves information of a specific web form. If not provided then latest version will be used. */
		versionId?: string;
		/** The ID of the participant to be used to retrieve documents. If not mentioned, the participation of api caller is used. */
		participantId?: string;
		/** When set to YES, attach an audit report to the signed Web Form PDF. Default value is false */
		attachAuditReport?: boolean;
	};
	'widgets.downloadDocument': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
		/** The document identifier, as retrieved from the API which fetches the documents of a specified web form */
		documentId: string;
	};
	'widgets.downloadFormData': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
	};
	'widgets.get': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
	};
	'widgets.getMe': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
	};
	'widgets.getMembersParticipantSets': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
		/** The participant set identifier */
		participantSetId: string;
	};
	'widgets.getMembersParticipantSetsParticipantsSecurityOptions': {
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
		/** The participant set identifier */
		participantSetId: string;
		/** The participant identifier */
		participantId: string;
	};
	'widgets.getNote': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
	};
	'widgets.list': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The group identifier, as returned by the group creation API or retrieved from the API to fetch groups. */
		groupId?: string;
		/** A query parameter to fetch all the hidden web forms along with the visible web forms. Default value is false. */
		showHiddenWidgets?: boolean;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
		/** An optional field to provide the comma-separated list of parent domain urls where the returned URLs may be iframed. If provided with non-empty and valid list of parent domain urls, it will be used to allow framing for the same. By default the value is null and the Acrobat Sign pages will not be… */
		frameParent?: string;
	};
	'widgets.listAgreements': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
		/** A query parameter to fetch all the hidden agreements along with the visible agreements. Default value is false. */
		showHiddenAgreements?: boolean;
		/** A query parameter to fetch all the WIDGET_WAITING_FOR_VERIFICATION agreements along with the visible agreements. Default value is false. */
		showUnverifiedWidgetAgreements?: boolean;
		/** Used to navigate through the pages. If not provided, returns the first page. */
		cursor?: string;
		/** Number of intended items in the response page. If not provided, it is decided by the application settings. */
		pageSize?: number;
	};
	'widgets.listDocuments': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
		/** The version identifier of web form as provided by the API which retrieves information of a specific web form. If not provided then latest version will be used. */
		versionId?: string;
		/** The ID of the participant to be used to retrieve documents. If not mentioned, the participation of api caller is used. */
		participantId?: string;
	};
	'widgets.listEvents': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
	};
	'widgets.listFormFields': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
	};
	'widgets.listMembers': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
	};
	'widgets.share': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
		/** List of ShareCreationInfo */
		shareCreationInfo: Array<AdobeSignShareCreationInfoInput>;
	};
	'widgets.update': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
		/** List of all the participants in the web form except web form signer */
		additionalParticipantSetsInfo?: Array<AdobeSignWidgetAdditionalParticipationSetInfoInput>;
		/** Email of web form creator. Only returned in GET response. Cannot be provided in POST/PUT request. If provided in POST, it will simply be ignored */
		creatorEmail?: string;
		/** The ID of the group to which the web form belongs to. If not provided during creation, primary group of the creator will be used */
		groupId?: string;
		/** Name of web form creator. It will be ignored in POST/PUT requests */
		creatorName?: string;
		/** The locale associated with this web form - specifies the language for the signing page and emails, for example en_US or fr_FR. If none specified, defaults to the language configured for the web form creator */
		locale?: string;
		/** The unique identifier of the web form owner. It will be ignored in POST requests */
		ownerId?: string;
		/** Vaulting properties that allows Acrobat Sign to securely store documents with a vault provider */
		vaultingInfo?: AdobeSignVaultingInfoInput;
		/** Secondary security parameters for the web form */
		securityOption?: AdobeSignSecurityOptionInput;
		/** Email of web form owner. It will be ignored in POST/PUT requests */
		ownerEmail?: string;
		/** Represents web form participant for whom email should not be provided */
		widgetParticipantSetInfo: AdobeSignWidgetParticipantSetInfoInput;
		/** The custom message which will be displayed to the user or the URL to which user will be redirected when the web form is accessed in a disabled state. This can only be specified in PUT request */
		widgetInActiveInfo?: AdobeSignWidgetInActiveInfoInput;
		/** A list of one or more email addresses that you want to copy on this transaction. The email addresses will each receive an email when the final agreement created through web form is signed. The email addresses will also receive a copy of the document, attached as a PDF file */
		ccs?: Array<AdobeSignWidgetCcInfoInput>;
		/** Enhanced redirect information for the specific page the user will be taken to after completing the signing process. redirectOptions should not be provided in offline agreement creation. Note - A query parameter agreementStatus=declined will be automatically appended to the redirect URL when a… */
		redirectOptions?: Array<AdobeSignRedirectOptionInput>;
		/** Date when web form was created. If provided in POST, it will simply be ignored. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		createdDate?: string;
		/** Is document retention applied for this resource. If provided in POST or PUT, it will simply be ignored. */
		isDocumentRetentionApplied?: boolean;
		/** Name of web form owner. It will be ignored in POST/PUT requests */
		ownerName?: string;
		/** The date of the last event that occurred for this web form. Format would be yyyy-MM-dd'T'HH:mm:ssZ. For example, e.g 2016-02-25T18:46:19Z represents UTC time */
		lastEventDate?: string;
		/** The name of the web form that will be used to identify it, in emails, website and other places */
		name: string;
		/** URL and associated properties for the success page the web form signer will be taken to after performing desired action on the web form. Note - A query parameter agreementStatus=completed will be automatically appended to the redirect URL when the agreement is completed */
		completionInfo?: AdobeSignWidgetRedirectionInfoInput;
		/** URL and associated properties for the error page the web form signer will be taken after failing to authenticate */
		authFailureInfo?: AdobeSignWidgetRedirectionInfoInput;
		/** A list of one or more files (or references to files) that will be used to create the web form. If more than one file is provided, they will be combined before the web form is created. Library documents are not permitted. Note: Only one of the four parameters in every FileInfo object must be… */
		fileInfos: Array<AdobeSignWidgetFileInfoInput>;
		/** A resource identifier that can be used to uniquely identify the web form in other apis. If provided in POST, it will simply be ignored */
		id?: string;
		/** The state in which the web form should land. For example in order to create a web form in DRAFT state, field should be DRAFT. The state field will never get returned in GET /widgets/{ID} and will be ignored if provided in PUT /widgets/{ID} call. The eventual status of the web form can be… */
		state?: 'DRAFT' | 'ACTIVE' | 'AUTHORING';
		/** Status of the Web Form. If provided in POST, it will simply be ignored */
		status:
			| 'DRAFT'
			| 'AUTHORING'
			| 'ACTIVE'
			| 'DOCUMENTS_NOT_YET_PROCESSED'
			| 'DISABLED'
			| 'DISCARDED';
	};
	'widgets.updateFormFields': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** Pass the value of the e-tag header obtained from the previous response to the same request to get a RESOURCE_NOT_MODIFIED(304) if the resource hasn't changed. */
		ifNoneMatch?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
		/** The list of fields to update or replace. */
		fields: Array<AdobeSignFormFieldInput>;
	};
	'widgets.updateMembersCcParticipants': {
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
		/** List of emails of all the CC participant of the web form */
		ccInfoList: Array<AdobeSignWidgetCcInfoInput>;
	};
	'widgets.updateMembersParticipantSets': {
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
		/** The participant set identifier */
		participantSetId: string;
		/** Represents the attributes related to a unknown participant's provider. */
		providerParticipantSetInfo?: AdobeSignProviderParticipantSetInfoInput;
		/** Role assumed by all participants in the set (signer, approver etc.). This cannot be changed as part of the PUT call. */
		role:
			| 'SIGNER'
			| 'SENDER'
			| 'APPROVER'
			| 'ACCEPTOR'
			| 'CERTIFIED_RECIPIENT'
			| 'FORM_FILLER'
			| 'DELEGATE_TO_SIGNER'
			| 'DELEGATE_TO_APPROVER'
			| 'DELEGATE_TO_ACCEPTOR'
			| 'DELEGATE_TO_CERTIFIED_RECIPIENT'
			| 'DELEGATE_TO_FORM_FILLER'
			| 'SHARE'
			| 'NOTARY_SIGNER'
			| 'ELECTRONIC_SEALER'
			| 'WITNESS'
			| 'IN_PERSON_SIGNER'
			| 'HOST';
		/** Name of ParticipantSet (it can be empty, but needs not to be unique in a single agreement). Maximum no of characters in participant set name is restricted to 255. This cannot be changed as part of the PUT call. */
		name?: string;
		/** The unique identifier of the participant set. This cannot be changed as part of the PUT call. */
		id?: string;
		/** Array of ParticipantInfo objects, containing participant-specific data (e.g. email). All participants in the array belong to the same set */
		memberInfos: Array<AdobeSignWidgetDetailedParticipantInfoInput>;
		/** Index indicating sequential signing group (specified for hybrid routing). This cannot be changed as part of the PUT call. */
		order: number;
	};
	'widgets.updateMembersParticipantSetsParticipantsSecurityOptions': {
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
		/** The participant set identifier */
		participantSetId: string;
		/** The participant identifier */
		participantId: string;
		/** The password required for the participant to view and sign the document. Note that Acrobat Sign will never show this password to anyone, so you will need to separately communicate it to any relevant parties. The password will not be returned in GET call. When replacing a participant that has… */
		password?: string;
		/** The authentication method for the participants to have access to view and sign the document. When replacing a participant that has PASSWORD or PHONE authentication specified, you must supply a password or phone number for the new participant, and you cannot change the authentication method. For… */
		authenticationMethod:
			| 'NONE'
			| 'PASSWORD'
			| 'PHONE'
			| 'KBA'
			| 'WEB_IDENTITY'
			| 'ADOBE_SIGN'
			| 'DIG_ID'
			| 'EMAIL_OTP';
		/** The authentication method of the notary participant to the notary */
		notaryAuthentication?: 'MULTI_FACTOR_AUTHENTICATION' | 'NONE';
		/** Digital Identity Gateway Provider information. */
		digAuthInfo?: AdobeSignDigAuthInfoInput;
		/** Recipient's full name */
		nameInfo?: AdobeSignNameInfoInput;
		/** The phoneInfo required for the participant to view and sign the document */
		phoneInfo?: AdobeSignPhoneInfoInput;
		/** Additional information required for the participant identity check */
		identityCheckInfo?: AdobeSignIdentityCheckInfoInput;
	};
	'widgets.updateNote': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
		/** Content of Note field */
		note: string;
	};
	'widgets.updateState': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The server will only update the resource if it matches the listed ETag otherwise error RESOURCE_MODIFIED(412) is returned. */
		ifMatch?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
		/** The custom message which will be displayed to the user or the URL to which user will be redirected when the web form is accessed in a disabled state. This can only be specified in PUT request */
		widgetInActiveInfo?: AdobeSignWidgetInActiveInfoInput;
		/** State of the Web Form */
		state: 'ACTIVE' | 'INACTIVE' | 'AUTHORING' | 'CANCELLED';
	};
	'widgets.updateVisibility': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The web form identifier, as returned by the web form creation API or retrieved from the API to fetch web forms. */
		widgetId: string;
		/** Specifies the visibility. The possible values are HIDE or SHOW */
		visibility: 'SHOW' | 'HIDE';
	};
	'workflows.get': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The workflow identifier, as retrieved from the API to fetch workflows. */
		workflowId: string;
		/** The group identifier, as returned by the group creation API or retrieved from the API to fetch groups. */
		groupId?: string;
	};
	'workflows.list': {
		/** The userId or email of API caller using the account or group token in the format userid:{userId} OR email:{email}. If it is not specified, then the caller is inferred from the token. */
		apiUser?: string;
		/** The userId or email in the format userid:{userId} OR email:{email}. of the user that has shared his/her account */
		onBehalfOfUser?: string;
		/** The group identifier for which the workflows will be fetched */
		groupId?: string;
		/** Include draft workflows */
		includeDraftWorkflows?: boolean;
		/** Include inactive workflows */
		includeInactiveWorkflows?: boolean;
	};
};

type AdobeSignDocumentedOutputs = {
	'accounts.createSigningReasons': string;
	'accounts.deleteLogo': {
		/** AdobeSign accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.deleteSigningReason': {
		/** AdobeSign accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.deleteWebhookEndpoint': {
		success: true;
		status: number;
		body?: unknown;
	};
	'accounts.downloadLogo': FileOutput;
	'accounts.get': AdobeSignAccount;
	'accounts.getSigningReason': AdobeSignAccountSigningReason;
	'accounts.listEvents': AdobeSignAccountEventsList;
	'accounts.listSigningReasons': AdobeSignAccountSigningReasons;
	'accounts.searchSettings': AdobeSignSettingsQueryResponseInfo;
	'accounts.updateSettings': {
		/** AdobeSign accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.updateSigningReason': {
		/** AdobeSign accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.uploadLogo': string;
	'agreements.copy': string;
	'agreements.create': AdobeSignAgreementCreationResponse;
	'agreements.createFormFields': AdobeSignAgreementFormFields;
	'agreements.createMembersParticipantSetsDelegatedParticipantSets': AdobeSignDelegationResponse;
	'agreements.createMobileFocus': Record<string, AdobeSignJsonValue>;
	'agreements.createReminders': AdobeSignReminderCreationResult;
	'agreements.deleteDocuments': string;
	'agreements.deleteShares': string;
	'agreements.downloadAuditTrail': FileOutput;
	'agreements.downloadCombinedDocument': FileOutput;
	'agreements.downloadDocument': FileOutput;
	'agreements.downloadFormData': FileOutput;
	'agreements.downloadSignerIdentityReport': FileOutput;
	'agreements.get': AdobeSignFetchedAgreementInfo;
	'agreements.getCombinedDocumentPagesInfo': AdobeSignCombinedDocumentPagesInfo;
	'agreements.getFormFieldsMergeInfo': AdobeSignFormFieldMergeInfo;
	'agreements.getMe': AdobeSignMyAgreementInfo;
	'agreements.getMembersParticipantSets': AdobeSignAgreementDetailedParticipantSetInfo;
	'agreements.getMembersParticipantSetsParticipantsSecurityOptions': AdobeSignParticipantSecurityOption;
	'agreements.getNote': AdobeSignNote;
	'agreements.getReminder': AdobeSignAgreementReminderInfo;
	'agreements.getSettings': AdobeSignAgreementSettingsInfo;
	'agreements.list': AdobeSignAgreementsAgreements;
	'agreements.listDocuments': AdobeSignAgreementDocuments;
	'agreements.listEvents': AdobeSignAgreementEventList;
	'agreements.listFormFields': AdobeSignAgreementFormFieldsResponse;
	'agreements.listMembers': AdobeSignMembersInfo;
	'agreements.listReminders': AdobeSignRemindersResponse;
	'agreements.listShares': AdobeSignMyShareInfo;
	'agreements.share': AdobeSignShareCreationResponseList;
	'agreements.transferSender': string;
	'agreements.update': string;
	'agreements.updateFormFields': AdobeSignAgreementFormFieldsResponse;
	'agreements.updateFormFieldsMergeInfo': string;
	'agreements.updateMembersParticipantSets': string;
	'agreements.updateMembersParticipantSetsParticipantsReject': string;
	'agreements.updateMembersParticipantSetsParticipantsSecurityOptions': string;
	'agreements.updateNote': string;
	'agreements.updateReminder': string;
	'agreements.updateState': string;
	'agreements.updateVaulted': string;
	'agreements.updateVisibility': string;
	'baseUris.get': AdobeSignBaseUriInfo;
	'electronicSeals.get': AdobeSignElectronicSealInfo;
	'electronicSeals.list': AdobeSignElectronicSealsResponsePage;
	'groups.create': AdobeSignGroupCreationResponse;
	'groups.delete': string;
	'groups.deleteWebhookEndpoint': {
		success: true;
		status: number;
		body?: unknown;
	};
	'groups.get': AdobeSignDetailedGroupInfo;
	'groups.list': AdobeSignGroupsInfo;
	'groups.listEvents': AdobeSignGroupEventsList;
	'groups.listUsers': AdobeSignGroupUsersInfo;
	'groups.update': string;
	'libraryDocuments.create': AdobeSignLibraryDocumentCreationResponse;
	'libraryDocuments.downloadAuditTrail': FileOutput;
	'libraryDocuments.downloadCombinedDocument': FileOutput;
	'libraryDocuments.downloadDocument': FileOutput;
	'libraryDocuments.downloadFormData': FileOutput;
	'libraryDocuments.get': AdobeSignLibraryDocumentCreationInfoV6;
	'libraryDocuments.getMe': AdobeSignMyAgreementInfo;
	'libraryDocuments.getNote': AdobeSignNote;
	'libraryDocuments.list': AdobeSignLibraryDocuments;
	'libraryDocuments.listDocuments': AdobeSignDocuments;
	'libraryDocuments.listEvents': AdobeSignLibraryDocumentEventList;
	'libraryDocuments.listFormFields': AdobeSignLibraryDocumentFormFieldsResponse;
	'libraryDocuments.listMembers': AdobeSignLibraryDocumentMembersInfo;
	'libraryDocuments.listShares': AdobeSignLibraryDocumentShareeList;
	'libraryDocuments.update': {
		/** AdobeSign accepted the call; it answered with no body. */
		success: true;
	};
	'libraryDocuments.updateFormFields': AdobeSignLibraryDocumentFormFieldsResponse;
	'libraryDocuments.updateNote': string;
	'libraryDocuments.updateShares': AdobeSignLibraryDocumentShareResponseList;
	'libraryDocuments.updateState': string;
	'libraryDocuments.updateVisibility': string;
	'megaSigns.create': AdobeSignMegaSignCreationResponse;
	'megaSigns.createReminders': AdobeSignReminderCreationResult;
	'megaSigns.downloadChildAgreementsInfo': FileOutput;
	'megaSigns.downloadCombinedDocument': FileOutput;
	'megaSigns.downloadDocument': FileOutput;
	'megaSigns.downloadErrorReport': FileOutput;
	'megaSigns.downloadFormData': FileOutput;
	'megaSigns.get': AdobeSignFetchedMegaSignInfo;
	'megaSigns.getMe': AdobeSignMyAgreementInfo;
	'megaSigns.getNote': AdobeSignNote;
	'megaSigns.getReminder': AdobeSignMegaSignReminderInfo;
	'megaSigns.list': AdobeSignMegaSigns;
	'megaSigns.listAgreements': AdobeSignMegaSignChildAgreements;
	'megaSigns.listDocuments': AdobeSignMegaSignAgreementDocuments;
	'megaSigns.listEvents': AdobeSignMegasignEventList;
	'megaSigns.listFormFields': AdobeSignMegaSignFormFields;
	'megaSigns.listMembers': AdobeSignMegaSignMembersInfo;
	'megaSigns.listReminders': AdobeSignMegaSignRemindersResponse;
	'megaSigns.share': AdobeSignShareCreationResponseList;
	'megaSigns.update': string;
	'megaSigns.updateFormFields': AdobeSignMegaSignFormFields;
	'megaSigns.updateNote': string;
	'megaSigns.updateReminder': string;
	'megaSigns.updateState': string;
	'megaSigns.updateVisibility': string;
	'messageTemplates.list': AdobeSignMessageTemplates;
	'recipientGroups.get': AdobeSignRecipientGroupInfo;
	'reports.downloadLatest': FileOutput;
	'search.resources': AdobeSignSearchResults;
	'transientDocuments.upload': AdobeSignTransientDocumentResponse;
	'users.create': AdobeSignUserCreationResponse;
	'users.get': AdobeSignDetailedUserInfo;
	'users.list': AdobeSignUsersInfo;
	'users.listEvents': AdobeSignUserEventsList;
	'users.listGroups': AdobeSignUserGroupsInfo;
	'users.update': string;
	'users.updateGroups': string;
	'users.updateLocale': string;
	'users.updateState': AdobeSignUserStatusUpdateResponse;
	'webhooks.create': AdobeSignWebhookCreationResponse;
	'webhooks.delete': string;
	'webhooks.get': AdobeSignWebhookInfo;
	'webhooks.list': AdobeSignUserWebhooks;
	'webhooks.update': string;
	'webhooks.updateState': string;
	'widgets.create': AdobeSignWidgetCreationResponse;
	'widgets.downloadAuditTrail': FileOutput;
	'widgets.downloadCombinedDocument': FileOutput;
	'widgets.downloadDocument': FileOutput;
	'widgets.downloadFormData': FileOutput;
	'widgets.get': AdobeSignFetchedWidgetInfo;
	'widgets.getMe': AdobeSignMyAgreementInfo;
	'widgets.getMembersParticipantSets': AdobeSignWidgetDetailedWidgetParticipantSetInfo;
	'widgets.getMembersParticipantSetsParticipantsSecurityOptions': AdobeSignWidgetParticipantSecurityOption;
	'widgets.getNote': AdobeSignNote;
	'widgets.list': AdobeSignUserWidgets;
	'widgets.listAgreements': AdobeSignWidgetAgreements;
	'widgets.listDocuments': AdobeSignWidgetDocuments;
	'widgets.listEvents': AdobeSignWidgetEventList;
	'widgets.listFormFields': AdobeSignWidgetFormFields;
	'widgets.listMembers': AdobeSignWidgetMembersInfo;
	'widgets.share': AdobeSignShareCreationResponseList;
	'widgets.update': string;
	'widgets.updateFormFields': AdobeSignWidgetFormFields;
	'widgets.updateMembersCcParticipants': string;
	'widgets.updateMembersParticipantSets': string;
	'widgets.updateMembersParticipantSetsParticipantsSecurityOptions': string;
	'widgets.updateNote': string;
	'widgets.updateState': string;
	'widgets.updateVisibility': string;
	'workflows.get': AdobeSignWorkflowDescription;
	'workflows.list': AdobeSignUserWorkflows;
};

type ConditionalOperation =
	| 'agreements.downloadCombinedDocument'
	| 'widgets.listMembers'
	| 'agreements.listShares'
	| 'agreements.getCombinedDocumentPagesInfo'
	| 'widgets.downloadCombinedDocument'
	| 'widgets.getMembersParticipantSets'
	| 'libraryDocuments.get'
	| 'agreements.listMembers'
	| 'megaSigns.listMembers'
	| 'libraryDocuments.listEvents'
	| 'libraryDocuments.downloadDocument'
	| 'libraryDocuments.listMembers'
	| 'agreements.get'
	| 'agreements.listDocuments'
	| 'widgets.getMembersParticipantSetsParticipantsSecurityOptions'
	| 'widgets.listEvents'
	| 'agreements.getMembersParticipantSets'
	| 'libraryDocuments.listDocuments'
	| 'agreements.downloadFormData'
	| 'agreements.getMembersParticipantSetsParticipantsSecurityOptions'
	| 'libraryDocuments.listShares'
	| 'widgets.listDocuments'
	| 'libraryDocuments.downloadCombinedDocument'
	| 'agreements.listEvents'
	| 'agreements.downloadDocument'
	| 'webhooks.get'
	| 'widgets.downloadDocument'
	| 'agreements.listFormFields';

export type AdobeSignOperationOutputs = {
	[Id in keyof AdobeSignDocumentedOutputs]:
		| AdobeSignDocumentedOutputs[Id]
		| (Id extends ConditionalOperation
				? { notModified: true; status: 304 }
				: never)
		| { success: true; status: number; body?: unknown }
		| (Id extends 'reports.downloadLatest'
				? { pending: true; status: 202; retryAfterMs?: number }
				: never);
};
