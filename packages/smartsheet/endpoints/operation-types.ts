// Generated from Smartsheet's OpenAPI spec (https://developers.smartsheet.com/_bundle/api/smartsheet/openapi.json,
// fetched 2026-12-08); smartsheet-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type SmartsheetJsonValue =
	| null
	| boolean
	| number
	| string
	| SmartsheetJsonValue[]
	| { [key: string]: SmartsheetJsonValue | undefined };

export const SMARTSHEET_OPERATION_IDS = [
	'alternateEmails.add',
	'alternateEmails.delete',
	'alternateEmails.get',
	'alternateEmails.list',
	'alternateEmails.makePrimary',
	'attachmentVersions.deleteAll',
	'attachments.attachToComment',
	'attachments.attachToRow',
	'attachments.attachToSheet',
	'attachments.delete',
	'attachments.get',
	'attachments.listOnDiscussion',
	'attachments.listOnRow',
	'attachments.listOnSheet',
	'attachments.listVersions',
	'attachments.uploadVersion',
	'automationRules.delete',
	'automationRules.get',
	'automationRules.list',
	'automationRules.update',
	'cells.addImage',
	'cells.getHistory',
	'columns.add',
	'columns.delete',
	'columns.get',
	'columns.list',
	'columns.update',
	'comments.create',
	'comments.delete',
	'comments.get',
	'comments.update',
	'contacts.get',
	'contacts.list',
	'crossSheetReferences.create',
	'crossSheetReferences.get',
	'crossSheetReferences.list',
	'dashboards.copy',
	'dashboards.delete',
	'dashboards.get',
	'dashboards.getPath',
	'dashboards.getPublishStatus',
	'dashboards.list',
	'dashboards.move',
	'dashboards.setPublishStatus',
	'dashboards.update',
	'dataClassification.getSettings',
	'discussions.create',
	'discussions.createOnRow',
	'discussions.delete',
	'discussions.get',
	'discussions.list',
	'discussions.listOnRow',
	'events.list',
	'events.listFiltered',
	'favorites.add',
	'favorites.delete',
	'favorites.deleteMany',
	'favorites.get',
	'favorites.list',
	'folders.copy',
	'folders.createFolder',
	'folders.delete',
	'folders.getMetadata',
	'folders.getPath',
	'folders.listChildren',
	'folders.move',
	'folders.update',
	'groups.addMembers',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.removeMember',
	'groups.update',
	'images.listUrls',
	'proofRequests.deleteAll',
	'proofs.attachFile',
	'proofs.create',
	'proofs.createDiscussion',
	'proofs.createVersion',
	'proofs.delete',
	'proofs.deleteVersion',
	'proofs.get',
	'proofs.list',
	'proofs.listAttachments',
	'proofs.listDiscussions',
	'proofs.listRequestActions',
	'proofs.listVersions',
	'proofs.sendRequests',
	'proofs.update',
	'reports.addColumns',
	'reports.addScope',
	'reports.create',
	'reports.delete',
	'reports.deleteColumn',
	'reports.get',
	'reports.getColumn',
	'reports.getDefinition',
	'reports.getPath',
	'reports.getPublishStatus',
	'reports.getScope',
	'reports.list',
	'reports.listColumns',
	'reports.removeScope',
	'reports.sendEmail',
	'reports.setPublishStatus',
	'reports.updateColumn',
	'reports.updateDefinition',
	'rows.add',
	'rows.copy',
	'rows.deleteMany',
	'rows.get',
	'rows.move',
	'rows.sendEmail',
	'rows.sort',
	'rows.update',
	'search.run',
	'sentUpdateRequests.delete',
	'sentUpdateRequests.get',
	'sentUpdateRequests.list',
	'serverInfo.get',
	'shares.create',
	'shares.delete',
	'shares.get',
	'shares.list',
	'shares.update',
	'sheets.copy',
	'sheets.createInFolder',
	'sheets.createInWorkspace',
	'sheets.delete',
	'sheets.get',
	'sheets.getPath',
	'sheets.getPublishStatus',
	'sheets.getVersion',
	'sheets.importIntoFolder',
	'sheets.importIntoWorkspace',
	'sheets.list',
	'sheets.listOrg',
	'sheets.move',
	'sheets.search',
	'sheets.sendEmail',
	'sheets.setDataClassification',
	'sheets.setPublishStatus',
	'sheets.update',
	'summaryFields.add',
	'summaryFields.addImage',
	'summaryFields.deleteMany',
	'summaryFields.getSummary',
	'summaryFields.list',
	'summaryFields.update',
	'updateRequests.delete',
	'updateRequests.get',
	'updateRequests.list',
	'updateRequests.send',
	'updateRequests.update',
	'users.add',
	'users.deactivate',
	'users.downgrade',
	'users.get',
	'users.getMe',
	'users.list',
	'users.listPlans',
	'users.reactivate',
	'users.remove',
	'users.removeFromPlan',
	'users.update',
	'users.updateProfileImage',
	'users.upgrade',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.resetSharedSecret',
	'webhooks.update',
	'workspaces.copy',
	'workspaces.create',
	'workspaces.createFolder',
	'workspaces.delete',
	'workspaces.getMetadata',
	'workspaces.list',
	'workspaces.listChildren',
	'workspaces.update',
] as const;

export type SmartsheetOperationId = (typeof SMARTSHEET_OPERATION_IDS)[number];

/** Object representing a calculated datetime */
export type SmartsheetAbstractDatetimeObjectValueInput = {
	objectType?: 'ABSTRACT_DATETIME';
	/** Datetime, in the **date-time** format defined by <a href="https://tools.ietf.org/html/rfc3339#section-5.6" target="_blank" rel="noopener noreferrer">RFC 3339, section 5.6</a> */
	value?: string;
};

export type SmartsheetAbstractReportColumnIdentifierInput = {
	/** Title of a column to match. **Note:** If you specified `primary=true` to match primary columns, you can set the resulting report column title to this value. */
	title?: string;
	/** Type of column to match. See [Column Types](/api/smartsheet/openapi/columns). */
	type:
		| 'CHECKBOX'
		| 'DATE'
		| 'DATETIME'
		| 'DURATION'
		| 'CONTACT_LIST'
		| 'MULTI_CONTACT_LIST'
		| 'PICKLIST'
		| 'MULTI_PICKLIST'
		| 'PREDECESSOR'
		| 'TEXT_NUMBER';
	/** System column type to match. See [System Columns](/api/smartsheet/openapi/columns). */
	systemColumnType?:
		| 'CREATED_BY'
		| 'CREATED_DATE'
		| 'MODIFIED_BY'
		| 'MODIFIED_DATE'
		| 'AUTO_NUMBER';
	/** Set this to `true` to match the special "Sheet Name" report column. */
	sheetNameColumn?: boolean;
};

export type SmartsheetAccessLevelInput =
	| 'ADMIN'
	| 'COMMENTER'
	| 'EDITOR'
	| 'EDITOR_SHARE'
	| 'OWNER'
	| 'VIEWER';

export type SmartsheetAddAlternateEmailInput = {
	/** User's alternate email address. */
	email?: string;
};

export type SmartsheetAddReportColumnInput =
	SmartsheetAbstractReportColumnIdentifierInput &
		SmartsheetReportColumnAttributesInput;

/** Attachment Object */
export type SmartsheetAttachmentInput = {
	/** Attachment ID. */
	id?: number;
	/** The ID of the parent. */
	parentId?: number;
	/** Attachment type. Note--Dropbox, Egnyte, and Evernote are not supported for Smartsheet.gov accounts. */
	attachmentType?:
		| 'BOX_COM'
		| 'DROPBOX'
		| 'EGNYTE'
		| 'EVERNOTE'
		| 'FILE'
		| 'GOOGLE_DRIVE'
		| 'LINK'
		| 'ONEDRIVE'
		| 'TRELLO';
	/** Attachment sub type. Note--Folder type is for EGNYTE values and the rest are GOOGLE_DRIVE values. */
	attachmentSubType?:
		| 'DOCUMENT'
		| 'DRAWING'
		| 'FOLDER'
		| 'PDF'
		| 'PRESENTATION'
		| 'SPREADSHEET';
	/** Attachment MIME type. */
	mimeType?: string;
	/** The type of object the attachment belongs to. */
	parentType?: 'COMMENT' | 'PROOF' | 'ROW' | 'SHEET';
	createdAt?: SmartsheetTimestampInput;
	/** `User` object containing `name` and `email` of the user who created this attachment. */
	createdBy?: SmartsheetMiniUserInput;
	/** Attachment name. */
	name?: string;
	/** The size of the file, if the attachmentType is FILE. */
	sizeInKb?: number;
	/** Attachment temporary URL (files only). */
	url?: string;
	/** Attachment temporary URL time to live (files only). */
	urlExpiresInMillis?: number;
};

/** A column of auto-generated numbers. > **Note:** A sheet can have at most one auto number column. */
export type SmartsheetAutoNumberColumnInput = SmartsheetColumnBaseInput & {
	autoNumberFormat?: SmartsheetAutoNumberFormatInput;
	/** If this property is set, the column contains auto-generated numbers. Its [Auto-number format object](/api/smartsheet/openapi/schemas/autonumberformat) describes the mask used to generate column values. */
	systemColumnType?: 'AUTO_NUMBER';
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: 'TEXT_NUMBER';
};

/** A column of auto-generated numbers. > **Note:** A sheet can have at most one auto number column. */
export type SmartsheetAutoNumberColumnForCreateSheetInput =
	SmartsheetAutoNumberColumnInput &
		SmartsheetColumnPropsInvalidForCreateSheetInput;

/** Specifies how to format values for an auto-generated numbers column. */
export type SmartsheetAutoNumberFormatInput = {
	/** Indicates zero-padding. It must be between 0 and 10 "0" (zero) characters. */
	fill?: string;
	/** The prefix. Can include these date tokens: * {DD} * {MM} * {YY} * {YYYY} */
	prefix?: string;
	/** The starting number for the auto-ID. */
	startingNumber?: number;
	/** The suffix. Can include these date tokens: * {DD} * {MM} * {YY} * {YYYY} */
	suffix?: string;
};

export type SmartsheetCellInput = {
	/** The ID of the column that the cell is located in. */
	columnId?: number;
	/** Only returned if the include query string parameter contains **columnType**. */
	columnType?: string;
	/** The format descriptor describing this cell's conditional format. Only returned if the include query string parameter contains **format** and this cell has a conditional format applied. Refer to [Cell formatting](/api/smartsheet/guides/advanced-topics/cell-formatting), for format descriptor details. */
	conditionalFormat?: string;
	/** Visual representation of cell contents, as presented to the user in the UI. */
	displayValue?: string;
	/** The format descriptor. Only returned if the include query string parameter contains **format** and this cell has a non-default format applied. Refer to [Cell formatting](/api/smartsheet/guides/advanced-topics/cell-formatting), for format descriptor details. */
	format?: string;
	/** The formula for a cell, if set, for instance **=COUNTM([Assigned To]3)**. Note that calculation errors or problems with a formula do not cause the API call to return an error code. Instead, the response contains the same value as in the UI, such as **cell.value = "#CIRCULAR REFERENCE"**. */
	formula?: string;
	hyperlink?: SmartsheetHyperlinkInput;
	image?: SmartsheetImageInput;
	linkInFromCell?: SmartsheetCellLinkInput;
	linksOutToCells?: Array<SmartsheetCellLinkInput>;
	objectValue?:
		| string
		| number
		| boolean
		| SmartsheetAbstractDatetimeObjectValueInput
		| SmartsheetContactObjectValueInput
		| SmartsheetDateObjectValueInput
		| SmartsheetDatetimeObjectValueInput
		| SmartsheetDurationObjectValueInput
		| SmartsheetMultiContactObjectValueInput
		| SmartsheetMultiPicklistObjectValueInput
		| SmartsheetPredecessorListInput;
	/** (Admin only) Indicates whether the cell value can contain a value outside of the validation limits (value = **true**). When using this parameter, you must also set **strict** to **false** to bypass value type checking. This property is honored for POST or PUT actions that update rows. */
	overrideValidation?: boolean;
	/** Set to **false** to enable lenient parsing. Defaults to **true**. You can specify this attribute in a request, but it is never present in a response. */
	strict?: boolean;
	/** A string, number, or a Boolean value -- depending on the cell type and the data in the cell. Cell values larger than 4000 characters are silently truncated. An empty cell returns no value. */
	value?: string | number | boolean;
};

export type SmartsheetCellLinkInput = {
	/** Column ID of the linked cell. */
	columnId?: number;
	/** Row ID of the linked cell. */
	rowId?: number;
	/** Sheet ID of the sheet that the linked cell belongs to. */
	sheetId?: number;
	/** Sheet name of the linked cell. */
	sheetName?: string;
	/** * `BLOCKED` One of several other values indicating unusual error conditions. * `BROKEN` The row or sheet linked to was deleted. * `CIRCULAR` One of several other values indicating unusual error conditions. * `DISABLED` One of several other values indicating unusual error conditions. *… */
	status?:
		| 'BLOCKED'
		| 'BROKEN'
		| 'CIRCULAR'
		| 'DISABLED'
		| 'INACCESSIBLE'
		| 'INVALID'
		| 'NOT_SHARED'
		| 'OK';
};

/** A column of checkboxes that you can select or clear. You can display the column checkboxes as one of the following symbols: - box - flag - star */
export type SmartsheetCheckboxColumnInput = SmartsheetColumnBaseInput & {
	/** The formula for the column, if set. For example: "=ISODD([ID]@row)" */
	formula?: string;
	/** A checkbox column can use box (default), flag, or star symbols. See [Symbol Columns](/api/smartsheet/openapi/columns). If the box symbol is used, the `symbol` property is absent. */
	symbol?: 'FLAG' | 'STAR';
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: 'CHECKBOX';
};

/** The column represents a checkbox you can select or clear. You can display the checkbox as a box, a flag, or a single star, each of which you can select or unselect. */
export type SmartsheetCheckboxColumnForCreateSheetInput =
	SmartsheetCheckboxColumnInput &
		SmartsheetColumnPropsInvalidForCreateSheetInput;

export type SmartsheetColumnBaseInput = {
	/** Column description. */
	description?: string;
	/** The format descriptor (see [Cell formatting](/api/smartsheet/guides/advanced-topics/cell-formatting)). **Note:** It's only returned if the `include` query string parameter contains `format` and this column has a non-default format applied to it. */
	format?: string;
	/** If set to `true`, the column is hidden. */
	hidden?: boolean;
	/** The column's position in the sheet. Indexes start at `0`. */
	index?: number;
	/** If set to `true`, the column is locked. Locking a column requires owner or admin permissions on the sheet. */
	locked?: boolean;
	/** Column title. */
	title?: string;
	/** The column's display width in pixels. */
	width?: number;
};

/** An object that defines attributes for creating a column of one of the following types. */
export type SmartsheetColumnCreateRequestObjectInput = Record<
	string,
	SmartsheetJsonValue
> &
	(
		| SmartsheetAutoNumberColumnInput
		| SmartsheetCheckboxColumnInput
		| SmartsheetContactListColumnInput
		| SmartsheetCreatedByColumnInput
		| SmartsheetCreatedDateColumnInput
		| SmartsheetDateColumnInput
		| SmartsheetDropdownListColumnInput
		| SmartsheetModifiedByColumnInput
		| SmartsheetModifiedDateColumnInput
		| SmartsheetMultiContactListColumnInput
		| SmartsheetMultiDropdownListColumnInput
		| SmartsheetSymbolColumnInput
		| SmartsheetTextNumberColumnInput
	);

export type SmartsheetColumnPropsInvalidForCreateSheetInput = Record<
	string,
	SmartsheetJsonValue
>;

/** Specifies any type of symbol the column uses. For details and examples, see [Symbol Columns](/api/smartsheet/openapi/columns). */
export type SmartsheetColumnSymbolInput =
	| 'FLAG'
	| 'STAR'
	| 'HARVEY_BALLS'
	| 'PRIORITY'
	| 'RYG'
	| 'PRIORITY_HML'
	| 'DECISION_SYMBOLS'
	| 'DECISION_SHAPES'
	| 'VCR'
	| 'RYGB'
	| 'RYGG'
	| 'WEATHER'
	| 'PROGRESS'
	| 'ARROWS_3_WAY'
	| 'ARROWS_4_WAY'
	| 'ARROWS_5_WAY'
	| 'DIRECTIONS_3_WAY'
	| 'DIRECTIONS_4_WAY'
	| 'SKI'
	| 'SIGNAL'
	| 'STAR_RATING'
	| 'HEARTS'
	| 'MONEY'
	| 'EFFORT'
	| 'PAIN';

/** When creating a sheet, a column can be one of the following types. */
export type SmartsheetColumnToCreateASheetInput = Record<
	string,
	SmartsheetJsonValue
> &
	(
		| SmartsheetAutoNumberColumnForCreateSheetInput
		| SmartsheetCheckboxColumnForCreateSheetInput
		| SmartsheetContactListColumnForCreateSheetInput
		| SmartsheetCreatedByColumnForCreateSheetInput
		| SmartsheetCreatedDateColumnForCreateSheetInput
		| SmartsheetDateColumnForCreateSheetInput
		| SmartsheetDropdownListColumnForCreateSheetInput
		| SmartsheetModifiedByColumnForCreateSheetInput
		| SmartsheetModifiedDateColumnForCreateSheetInput
		| SmartsheetMultiContactListColumnForCreateSheetInput
		| SmartsheetMultiDropdownListColumnForCreateSheetInput
		| SmartsheetSymbolColumnForCreateSheetInput
		| SmartsheetTextNumberColumnForCreateSheetInput
	);

export type SmartsheetCommentInput = {
	/** Array of attachments on comments. */
	attachments?: Array<SmartsheetAttachmentInput>;
	createdAt?: SmartsheetTimestampInput;
	/** User object containing name and email of the creator of this comment. */
	createdBy?: SmartsheetMiniUserInput;
	/** Discussion ID of discussion that contains comment. */
	discussionId?: number;
	/** Comment ID. */
	id?: number;
	modifiedAt?: SmartsheetTimestampInput;
	/** Comment body. */
	text?: string;
};

/** Comment text object. */
export type SmartsheetCommentTextInput = {
	/** Comment text. */
	text?: string;
};

/** A column of predefined contacts from which you can choose up to one for each cell. */
export type SmartsheetContactListColumnInput = SmartsheetColumnBaseInput & {
	contactOptions?: SmartsheetContactOptionsInput;
	/** The formula for the column, if set. For example: =IF(Department@row = "Engineering", "jane.doe@company.com", IF(Department@row = "Marketing", "john.smith@company.com", "admin@company.com")) */
	formula?: string;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: 'CONTACT_LIST';
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean;
};

/** This column provides a predefined list of contacts from which you can choose up to one for a cell's value. */
export type SmartsheetContactListColumnForCreateSheetInput =
	SmartsheetContactListColumnInput &
		SmartsheetColumnPropsInvalidForCreateSheetInput;

/** Object containing a Contact */
export type SmartsheetContactObjectValueInput = {
	objectType?: 'CONTACT';
	/** Email address of the Contact */
	email?: string;
	/** Name of the Contact */
	name?: string;
	/** ID of an image associated with the Contact */
	imageId?: string;
	/** ID of the email address */
	emailId?: string;
	/** User ID of the contact */
	userId?: string;
	/** Whether or not to look up the contact's name based on their email address. */
	lookUpName?: boolean;
};

export type SmartsheetContactOptionInput = {
	/** A parsable email address. */
	email?: string;
	/** Can be a user's name, display name, or free text. */
	name?: string;
};

export type SmartsheetContainerDestinationForCreateInput = {
	/** The ID of the destination container. */
	destinationId: number;
	/** Type of destination container. */
	destinationType: 'folder' | 'workspace';
};

export type SmartsheetCopyOrMoveRowDestinationInput = {
	/** The ID of the destination sheet. */
	sheetId?: number;
};

export type SmartsheetCreateShareRequestInput = {
	/** The primary email address of a user to share to. Must be provided if `groupId` is not provided. */
	email?: string;
	/** The ID of the group to share to. Must be provided if `email` is not provided. */
	groupId?: number;
	accessLevel: SmartsheetAccessLevelInput;
	/** The subject of the email that is optionally sent to notify the recipient. Must set the `sendEmail` query parameter to **true** for this parameter to take effect. */
	subject?: string;
	/** The message included in the body of the email that is optionally sent to the recipient. Must set the `sendEmail` query parameter to **true** for this parameter to take effect. */
	message?: string;
	/** Indicates whether to send a copy of the email to the sharer of the sheet. Must set the `sendEmail` query parameter to **true** for this parameter to take effect. */
	ccMe?: boolean;
};

/** A system-populated column that identifies the user who created each row. > **Note:** A sheet has at most, one of these columns. */
export type SmartsheetCreatedByColumnInput = SmartsheetColumnBaseInput & {
	/** The contact represents the user who created the row. */
	systemColumnType?: 'CREATED_BY';
	type?: 'CONTACT_LIST';
};

/** A system-populated column that represents the user who created each row. > **Note:** A sheet has at most, one of these columns. */
export type SmartsheetCreatedByColumnForCreateSheetInput =
	SmartsheetCreatedByColumnInput &
		SmartsheetColumnPropsInvalidForCreateSheetInput;

/** A system-populated column of datetime values representing each row's creation datetime. > **Note:** This type of column can only be added via the web application, and a sheet can only have one column of this type. */
export type SmartsheetCreatedDateColumnInput = SmartsheetColumnBaseInput & {
	/** The system row creation datetime type. */
	systemColumnType?: 'CREATED_DATE';
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: 'DATETIME';
};

/** A system-populated column of datetime values representing each row's creation datetime. > **Note:** This type of column can only be added via the web application, and a sheet can only have one column of this type. */
export type SmartsheetCreatedDateColumnForCreateSheetInput =
	SmartsheetCreatedDateColumnInput &
		SmartsheetColumnPropsInvalidForCreateSheetInput;

/** Object representing the current user filter */
export type SmartsheetCurrentUserObjectValueInput = {
	objectType: 'CURRENT_USER';
};

/** A column of datetime values. */
export type SmartsheetDateColumnInput = SmartsheetColumnBaseInput & {
	/** The formula for the column, if set. For example: =TODAY(-1) */
	formula?: string;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: 'DATE';
};

/** Column for datetime values. */
export type SmartsheetDateColumnForCreateSheetInput =
	SmartsheetDateColumnInput & SmartsheetColumnPropsInvalidForCreateSheetInput;

/** Object representing a date. If you want to make the cell empty, set this to `null`. */
export type SmartsheetDateObjectValueInput = {
	objectType?: 'DATE';
	/** Date in the **full-date** format defined by <a href="https://tools.ietf.org/html/rfc3339#section-5.6" target="_blank" rel="noopener noreferrer">RFC 3339, section 5.6</a>. If you want to make the cell empty, set `objectValue` to `null` rather than `objectValue.value`; setting `objectValue.value`… */
	value?: string;
};

/** Object representing a datetime. If you want to make the cell empty, set this to `null`. */
export type SmartsheetDatetimeObjectValueInput = {
	objectType?: 'DATETIME';
	/** Datetime, in the **date-time** format defined by <a href="https://tools.ietf.org/html/rfc3339#section-5.6" target="_blank" rel="noopener noreferrer">RFC 3339, section 5.6</a>. If you want to make the cell empty, set `objectValue` to `null` rather than `objectValue.value`; setting… */
	value?: string;
};

export type SmartsheetDiscussionInput = {
	accessLevel?: SmartsheetAccessLevelInput;
	/** Discussion ID. */
	id?: number;
	/** Array of comments in discussion. Only returned if the include query string parameter contains comments. */
	comments?: Array<SmartsheetCommentInput>;
	/** Array of attachments on discussion comments. Only returned if the include query string parameter contains attachments. */
	commentAttachments?: Array<SmartsheetAttachmentInput>;
	/** Number of comments in the discussion. */
	commentCount?: number;
	/** `User` object containing `name` and `email` of the user who created the discussion. */
	createdBy?: SmartsheetMiniUserInput;
	lastCommentedAt?: SmartsheetTimestampInput;
	/** `User` object containing `name` and `email` of the user who last commented on the discussion. */
	lastCommentedUser?: SmartsheetMiniUserInput;
	/** The ID of the associated row or sheet. */
	parentId?: number;
	/** Type of parent object. */
	parentType?: 'ROW' | 'SHEET';
	/** Indicates whether the user can modify the discussion. */
	readOnly?: boolean;
};

/** A column of predefined values from which you can choose for each cell. */
export type SmartsheetDropdownListColumnInput = SmartsheetColumnBaseInput & {
	/** A formula that returns a string value that matches one of the symbol options exactly (for example, "Red", "Yellow", "Green"). For example: =[Literal Rating]@row */
	formula?: string;
	/** An array of the options available to use in the column. */
	options?: Array<string>;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: 'PICKLIST';
};

/** This column provides a predefined list of values from which to choose for each cell. */
export type SmartsheetDropdownListColumnForCreateSheetInput =
	SmartsheetDropdownListColumnInput &
		SmartsheetColumnPropsInvalidForCreateSheetInput;

/** In a project sheet, represents a value in a duration cell, or a lag value of a predecessor. */
export type SmartsheetDurationInput = {
	/** The number of days for this duration. */
	days?: number;
	/** If true, indicates this duration represents elapsed time, which ignores non-working time. */
	elapsed?: boolean;
	/** The number of hours for this duration. */
	hours?: number;
	/** The number of milliseconds for this duration. */
	milliseconds?: number;
	/** The number of minutes for this duration. */
	minutes?: number;
	/** When used as a predecessor's lag value, indicates whether the lag is negative (if true), or positive (false). The individual duration values themselves (for example, days, hours, or minutes) is always positive. */
	negative?: boolean;
	objectType?: 'DURATION';
	/** The number of seconds for this duration. */
	seconds?: number;
	/** The number of weeks for this duration. */
	weeks?: number;
};

/** Object representing a duration in days */
export type SmartsheetDurationObjectValueInput = {
	objectType?: 'DURATION';
	/** Number of days */
	days?: number;
};

/** The error caused by the failed item. */
export type SmartsheetErrorInput = {
	/** The ID of the specific error occurrence. Please include this information when contacting Smartsheet support. */
	refId?: string;
	/** Custom error code from Smartsheet. See the complete [Error Code List](/api/smartsheet/error-codes). */
	errorCode?: number;
	/** Descriptive error message. */
	message?: string;
};

export type SmartsheetFavoriteInput = {
	/** The ID of the favorited item. If type is template, only private sheet-type template ID is allowed. */
	objectId?: number;
	type?: 'folder' | 'report' | 'sheet' | 'sight' | 'template' | 'workspace';
};

export type SmartsheetFormatDetailsInput = {
	/** Specifies paper size. */
	paperSize?:
		| 'A0'
		| 'A1'
		| 'A2'
		| 'A3'
		| 'A4'
		| 'ARCHID'
		| 'LEGAL'
		| 'LETTER'
		| 'WIDE';
};

export type SmartsheetGroupMemberInput = {
	/** Group member's user ID. */
	id?: number;
	/** Group member's email address. */
	email?: string;
	/** Group member's first name. */
	firstName?: string;
	/** Group member's last name. */
	lastName?: string;
	/** Group member's full name. */
	name?: string;
};

export type SmartsheetHyperlinkInput = {
	/** If non-null, this hyperlink is a link to the report with this ID. */
	reportId?: number;
	/** If non-null, this hyperlink is a link to the sheet with this ID. */
	sheetId?: number;
	/** If non-null, this hyperlink is a link to the dashboard with this ID. */
	sightId?: number;
	/** When the hyperlink is a URL link, this property contains the URL value. When the hyperlink is a dashboard/report/sheet link (that is, dashboardId, reportId, or sheetId is non-null), this property contains the permalink to the dashboard, report, or sheet. */
	url?: string;
};

export type SmartsheetImageInput = {
	/** Alternate text for the image. */
	altText?: string;
	/** Original height (in pixels) of the uploaded image. */
	height?: number;
	/** Image ID. */
	id?: string;
	/** Original width (in pixels) of the uploaded image. */
	width?: number;
};

export type SmartsheetImageUrlInput = {
	/** Image ID. */
	imageId?: string;
	error?: SmartsheetErrorInput;
	/** Image height in pixels. */
	height?: number;
	/** Temporary URL that can be used to retrieve the image. This attribute can be present in a response but is never specified in a request. */
	url?: string;
	/** Image width in pixels. */
	width?: number;
};

/** MiniUser Object */
export type SmartsheetMiniUserInput = {
	email?: string;
};

/** A system-populated column that identifies the user who last modified each row. > **Note:** A sheet has at most, one of these columns. */
export type SmartsheetModifiedByColumnInput = SmartsheetColumnBaseInput & {
	/** If specified, the contact represents the user who created the row or last modified it. */
	systemColumnType?: 'MODIFIED_BY';
	type?: 'CONTACT_LIST';
};

/** A system-populated column that represents the user who last modified each row. > **Note:** A sheet has at most, one of these columns. */
export type SmartsheetModifiedByColumnForCreateSheetInput =
	SmartsheetModifiedByColumnInput &
		SmartsheetColumnPropsInvalidForCreateSheetInput;

/** A system-populated column of datetime values representing each row's last modification datetime. */
export type SmartsheetModifiedDateColumnInput = SmartsheetColumnBaseInput & {
	/** The system row modification datetime type. */
	systemColumnType?: 'MODIFIED_DATE';
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: 'DATETIME';
};

/** A system-populated column of datetime values representing each row's last modification datetime. */
export type SmartsheetModifiedDateColumnForCreateSheetInput =
	SmartsheetModifiedDateColumnInput &
		SmartsheetColumnPropsInvalidForCreateSheetInput;

/** A column of predefined contacts from which you can choose multiple for each cell. */
export type SmartsheetMultiContactListColumnInput =
	SmartsheetColumnBaseInput & {
		contactOptions?: SmartsheetContactOptionsInput;
		/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
		type?: 'MULTI_CONTACT_LIST';
	};

/** This column provides a predefined list of values from which you can choose multiple for a cell's value. */
export type SmartsheetMultiContactListColumnForCreateSheetInput =
	SmartsheetMultiContactListColumnInput &
		SmartsheetColumnPropsInvalidForCreateSheetInput;

/** Object containing a list of contacts. If you want to make the cell empty, set this to `null`. */
export type SmartsheetMultiContactObjectValueInput = {
	objectType?: 'MULTI_CONTACT';
	/** List of contacts. If you want to make the cell empty, set `objectValue` to `null` rather than `objectValue.values`; setting `objectValue.values` to `null` results in an error. */
	values?: Array<SmartsheetContactObjectValueInput>;
};

/** A column of predefined values from which you can choose multiple for each cell. */
export type SmartsheetMultiDropdownListColumnInput =
	SmartsheetColumnBaseInput & {
		/** A formula that returns a string value that matches a combination of the symbol options exactly, and include new line separators between multiple values. For example: =JOIN(Range1@row:Range3@row, CHAR(10)) **Important:** To match multiple symbol option values, the return string must use a new… */
		formula?: string;
		/** An array of the options available to use in the column. A cell value in this column can contain any number of these options. */
		options?: Array<string>;
		/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
		type?: 'MULTI_PICKLIST';
		/** If `true`, validation is enabled for the column values. */
		validation?: boolean;
	};

/** This column provides a predefined list of values from which you can choose multiple for a cell's value. */
export type SmartsheetMultiDropdownListColumnForCreateSheetInput =
	SmartsheetMultiDropdownListColumnInput &
		SmartsheetColumnPropsInvalidForCreateSheetInput;

/** Object containing a list of strings to choose from. If you want to make the cell empty, set this to `null`. */
export type SmartsheetMultiPicklistObjectValueInput = {
	objectType?: 'MULTI_PICKLIST';
	/** List of strings to choose from. If you want to make the cell empty, set `objectValue` to `null` rather than `objectValue.values`; setting `objectValue.values` to `null` results in an error. */
	values?: Array<string>;
};

export type SmartsheetPredecessorInput = {
	/** The ID of the predecessor row. */
	rowId?: number;
	/** Type of the predecessor: * FF (Finish-to-Finish) - finish at the same time the predecessor finishes. * FS (Finish-to-Start) - start after the predecessor finishes. * SF (Start-to-Finish) - finish before the predecessor starts. * SS (Start-to-Start) - start at the same time the predecessor starts. */
	type?: 'FF' | 'FS' | 'SF' | 'SS';
	lag?: SmartsheetDurationInput;
};

/** Object containing a list of references to rows on which the current row depends */
export type SmartsheetPredecessorListInput = {
	objectType?: 'PREDECESSOR_LIST';
	/** List of references to rows on which the current row depends */
	predecessors?: Array<SmartsheetPredecessorInput>;
};

export type SmartsheetProfileImageInput = {
	/** Unique image ID. */
	imageId?: string;
	/** Image height. */
	height?: number;
	/** Image width. */
	width?: number;
};

/** Represents the project settings dependencies for a specific sheet. Project settings may be updated on sheets that the user has editor access. */
export type SmartsheetProjectSettingsInput = {
	/** Length of a workday for a project sheet. */
	lengthOfDay?: number;
	/** Non-working days for a project sheet. */
	nonWorkingDays?: Array<string>;
	workingDays?: Array<
		| 'MONDAY'
		| 'TUESDAY'
		| 'WEDNESDAY'
		| 'THURSDAY'
		| 'FRIDAY'
		| 'SATURDAY'
		| 'SUNDAY'
	>;
};

/** Object containing zero or more media items, including images, videos, and documents, for review, editing, or approval. */
export type SmartsheetProofInput = {
	/** Proof ID of the proof version. */
	id?: number;
	/** Proof ID of the original proof version. */
	originalId?: number;
	/** Proof name. This is the same as primary column value. If the primary column value is empty, name is empty. */
	name?: string;
	/** File type for the proof version. */
	type?: 'DOCUMENT' | 'IMAGE' | 'MIXED' | 'NONE' | 'VIDEO';
	/** If `type=DOCUMENT`, then this indicates the type of file, such as PDF. */
	documentType?: string;
	/** URL to review a proofing request. */
	proofRequestUrl?: string;
	/** The version number of the proof. */
	version?: number;
	lastUpdatedAt?: SmartsheetTimestampInput;
	/** `User` object containing `name` and `email` of the user who last updated the proof. */
	lastUpdatedBy?: SmartsheetMiniUserInput;
	/** Indicates whether the proof is completed. */
	isCompleted?: boolean;
	/** Array of Attachment objects. Only returned if the include query string parameter contains attachments. */
	attachments?: Array<SmartsheetAttachmentInput>;
	/** Array of Discussion objects. Only returned if the include query string parameter contains discussions. */
	discussions?: Array<SmartsheetDiscussionInput>;
};

/** Specifies the recipient of an email. The recipient may be either an individual or a group. To specify an individual, set the email attribute; to specify a group, set the groupId attribute. Either email and groupId may be set, but not both. */
export type SmartsheetRecipientInput =
	| SmartsheetRecipientIndividualInput
	| SmartsheetRecipientGroupInput;

/** Specifies the recipient of an [Email](/api/smartsheet/openapi/schemas/email). The recipient may be either an individual or a group. To specify an individual, set the `email` attribute; to specify a group, set the `groupId` attribute. Either **email** and `groupId` may be set, but not both. */
export type SmartsheetRecipientGroupInput = {
	/** The ID of a group recipient. */
	groupId?: number;
};

/** Specifies the recipient of an [Email](/api/smartsheet/openapi/schemas/email). The recipient may be either an individual or a group. To specify an individual, set the `email` attribute; to specify a group, set the `groupId` attribute. Either `email` and `groupId` may be set, but not both. */
export type SmartsheetRecipientIndividualInput = {
	/** The email address of an individual recipient. */
	email?: string;
};

export type SmartsheetReportColumnInput =
	SmartsheetReportColumnIdentifierInput & SmartsheetReportColumnAttributesInput;

export type SmartsheetReportColumnAttributesInput = {
	/** Column index or position. This number is zero-based. Indicates the position of the column in the generated report. */
	index?: number;
	/** Indicates whether the column is hidden. */
	hidden?: boolean;
	/** Display width of the column in pixels. */
	width?: number;
	autoNumberFormat?: SmartsheetAutoNumberFormatInput & SmartsheetJsonValue;
};

export type SmartsheetReportColumnIdentifierInput =
	SmartsheetAbstractReportColumnIdentifierInput & {
		/** Set this to `true` to match the primary column. */
		primary?: boolean;
	};

/** An object for matching a source sheet column for a report. It requires one of: - [`type`, `title`] for **regular columns** - [`type`, `systemColumnType`] for **system columns** - [`type=TEXT_NUMBER`, `primary=true`] for the **primary column** - [`type=TEXT_NUMBER`, `sheetNameColumn=true`] for… */
export type SmartsheetReportColumnIdentifierVariantsInput =
	SmartsheetReportColumnIdentifierInput;

/** The report definition contains `filters`, `grouping` and `sorting` properties of the report. **Note:** When groupingCriteria is defined the primary column of the report will move to the index 0 when it is first rendered by the app. */
export type SmartsheetReportDefinitionInput = {
	filters?: SmartsheetReportFilterExpressionInput;
	/** List of report grouping criteria. */
	groupingCriteria?: Array<SmartsheetReportGroupingCriterionInput>;
	/** List of report summarizing criteria. */
	summarizingCriteria?: Array<SmartsheetReportSummarizingCriterionInput>;
	/** List of report sorting criteria. */
	sortingCriteria?: Array<SmartsheetReportSortingCriterionInput>;
};

/** An expression to filter on report columns. It is a recursive object that allows at most three levels. It must include `operator` and at least one of the following: `criteria` or `nestedCriteria` Here is a two-level example: ```json { "operator": "OR", "nestedCriteria": [ { "operator": "AND",… */
export type SmartsheetReportFilterExpressionInput = {
	/** The boolean operator to apply to the list of `criteria` and `nestedCriteria`. */
	operator: 'AND' | 'OR';
	/** A recursive list of report filter expressions. Each item is joined to the filter expression with the AND/OR operator defined on this level. */
	nestedCriteria?: Array<SmartsheetReportFilterExpressionInput>;
	/** Criteria objects specifying custom criteria against which to match cell values. Each item is joined to the filter expression with the AND/OR operator defined on this level. */
	criteria?: Array<{
		column: SmartsheetReportColumnIdentifierVariantsInput;
		/** Condition operator. */
		operator:
			| 'EQUAL'
			| 'NOT_EQUAL'
			| 'GREATER_THAN'
			| 'LESS_THAN'
			| 'CONTAINS'
			| 'BETWEEN'
			| 'TODAY'
			| 'PAST'
			| 'FUTURE'
			| 'LAST_N_DAYS'
			| 'NEXT_N_DAYS'
			| 'IS_BLANK'
			| 'IS_NOT_BLANK'
			| 'IS_NUMBER'
			| 'IS_NOT_NUMBER'
			| 'IS_DATE'
			| 'IS_NOT_DATE'
			| 'IS_CHECKED'
			| 'IS_UNCHECKED'
			| 'IS_ONE_OF'
			| 'IS_NOT_ONE_OF'
			| 'LESS_THAN_OR_EQUAL'
			| 'GREATER_THAN_OR_EQUAL'
			| 'DOES_NOT_CONTAIN'
			| 'NOT_BETWEEN'
			| 'NOT_TODAY'
			| 'NOT_PAST'
			| 'NOT_FUTURE'
			| 'NOT_LAST_N_DAYS'
			| 'NOT_NEXT_N_DAYS'
			| 'HAS_ANY_OF'
			| 'HAS_NONE_OF'
			| 'HAS_ALL_OF'
			| 'NOT_ALL_OF'
			| 'MULTI_IS_EQUAL'
			| 'MULTI_IS_NOT_EQUAL';
		/** List of filter values. */
		values?: Array<
			| string
			| null
			| number
			| SmartsheetDateObjectValueInput
			| SmartsheetCurrentUserObjectValueInput
		>;
	}>;
};

/** Report grouping criterion. */
export type SmartsheetReportGroupingCriterionInput = {
	column: SmartsheetReportColumnIdentifierVariantsInput;
	/** Sorting direction within the group. */
	sortingDirection: 'ASCENDING' | 'DESCENDING';
	/** Indicates whether the group is expanded in the UI. */
	isExpanded?: boolean;
};

/** An object representing a sheet or workspace with ties to a report's scope. */
export type SmartsheetReportScopeInput = {
	/** The asset's type. */
	assetType: 'sheet' | 'workspace';
	/** The ID of the asset according to its `assetType`. */
	assetId: number;
};

/** Report sorting criterion. */
export type SmartsheetReportSortingCriterionInput = {
	column: SmartsheetReportColumnIdentifierVariantsInput;
	/** Sorting direction. */
	sortingDirection: 'ASCENDING' | 'DESCENDING';
};

/** Report summarizing criterion. */
export type SmartsheetReportSummarizingCriterionInput = {
	column: SmartsheetReportColumnIdentifierVariantsInput;
	/** Type of aggregation. */
	aggregationType: 'SUM' | 'AVG' | 'MIN' | 'MAX' | 'COUNT' | 'FIRST' | 'LAST';
};

export type SmartsheetRowInput = {
	/** Identifies the row immediately above this row, if one exists. If you use this property as the only location specifier in a write operation, this row is placed immediately below the `siblingId` row. If you include this property and an `above` property in a write operation, this row is placed… */
	siblingId?: number;
	/** Identifies a row that is the hierarchical parent of this row, if one exists. If you use this property as the only location specifier in a write operation, this row becomes the child row immediately below the `parentId` row. If you include this property and a `toBottom` property in a write… */
	parentId?: number;
	/** Places the row at the top of the sheet. This property can't be used with a `siblingId` property. */
	toTop?: true;
	/** Use this property with a `parentId` property to make this row the last child below the `parentId` row. */
	toBottom?: true;
	/** Use this property with a `siblingId` to place this row immediately above the `siblingId` row. */
	above?: true;
	/** Attachments on row. Only returned if the include query string parameter contains `attachments`. */
	attachments?: Array<SmartsheetAttachmentInput>;
	/** Cells belonging to the row. */
	cells?: Array<SmartsheetCellInput>;
	/** Describes this row's conditional format. Only returned if the include query string parameter contains `format` and this row has a conditional format applied. */
	conditionalFormat?: string;
	createdAt?: SmartsheetTimestampInput;
	/** Discussions on the row. Only returned if the include query string parameter contains `discussions`. */
	discussions?: Array<SmartsheetDiscussionInput>;
	proof?: SmartsheetProofInput;
	/** Format descriptor. Only returned if the include query string parameter contains `format` and this row has a non-default format applied. Refer to [Cell formatting](/api/smartsheet/guides/advanced-topics/cell-formatting), for format descriptor details. */
	format?: string;
	/** Only returned, with a value of true, if the sheet is a project sheet with dependencies enabled and this row is in the critical path. */
	inCriticalPath?: boolean;
	/** Indicates whether the row is locked. */
	locked?: boolean;
	/** Indicates whether the row is locked for the requesting user. */
	lockedForUser?: boolean;
	modifiedAt?: SmartsheetTimestampInput;
};

export type SmartsheetRowIndentInput = {
	/** Makes this row the first child of the current sibling row (that is, the row immediately above this row). */
	indent?: 1;
};

export type SmartsheetRowOutdentInput = {
	/** Promotes this row to the same hierarchical level as its parent row. */
	outdent?: 1;
};

export type SmartsheetRowUpdateRequestObjectInput = SmartsheetRowIndentInput &
	SmartsheetRowOutdentInput &
	SmartsheetRowInput;

export type SmartsheetScheduleInput = {
	/** Type of schedule. */
	type?: 'ONCE' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY';
	/** A string array consists of one or more of the following values: * **DAY**, **WEEKDAY**, **WEEKEND** * **SUNDAY**, **MONDAY**, **TUESDAY**, **WEDNESDAY**, **THURSDAY**, **FRIDAY**, **SATURDAY** The subset of values applicable to the schedule type are as followed: | Value | Daily schedule | Weekly… */
	dayDescriptors?: Array<
		| 'DAY'
		| 'WEEKDAY'
		| 'WEEKEND'
		| 'SUNDAY'
		| 'MONDAY'
		| 'TUESDAY'
		| 'WEDNESDAY'
		| 'THURSDAY'
		| 'FRIDAY'
		| 'SATURDAY'
	>;
	/** The day within the month. Valid range is 1 to 28. This attribute is applicable to the following schedule type: * **MONTHLY** For more details, refer to the Table of Schedule Object's Attributes below. */
	dayOfMonth?: number;
	/** Must be one of the following values: * **FIRST** or **LAST** * **SECOND**, **THIRD**, or **FOURTH** This attribute is applicable to the following schedule type: * **MONTHLY** For more details, refer to the Table of Schedule Object's Attributes below. */
	dayOrdinal?: 'FIRST' | 'LAST' | 'SECOND' | 'THIRD' | 'FOURTH';
	/** Frequency on which the request is delivered. The unit is a function of the **type** attribute. For example, for **MONTHLY** schedule, **repeatEvery=1** means every month. Valid range is 1 to 99. This attribute is applicable to the following schedule types: **DAILY**, **WEEKLY**, **MONTHLY**, or… */
	repeatEvery?: number;
	endAt?: SmartsheetJsonValue & SmartsheetTimestampWriteableInput;
	lastSentAt?: SmartsheetJsonValue & SmartsheetTimestampInput;
	nextSendAt?: SmartsheetJsonValue & SmartsheetTimestampInput;
	startAt?: SmartsheetJsonValue & SmartsheetTimestampWriteableInput;
};

/** Represents individual user settings for a specific sheet. User settings may be updated even on sheets where the current user only has read access (for example, viewer permissions or a read-only sheet). */
export type SmartsheetSheetUserSettingsInput = {
	/** Does this user have "Show Critical Path" turned on for this sheet? **NOTE**: This setting only has an effect on project sheets with dependencies enabled. */
	criticalPathEnabled?: boolean;
	/** Does this user have "Display Summary Tasks" turned on for this sheet? Applies only to sheets where "Calendar View" has been configured. */
	displaySummaryTasks?: boolean;
};

export type SmartsheetSortCriterionInput = {
	columnId?: number;
	/** Direction of the sort. */
	direction?: 'ASCENDING' | 'DESCENDING';
};

/** SummaryField object to create. */
export type SmartsheetSummaryFieldCreateRequestInput = {
	contactOptions?: SmartsheetContactOptionsInput;
	/** A custom format for the summary field. In the [Server info](/api/smartsheet/openapi/serverinfo/serverinfo) schema, refer to the `defaults` property as an example of specifying indexes of values to use for formatting properties, such as background color, horizontal alignment, and number… */
	format?: string;
	/** The formula for a cell, if set. */
	formula?: string;
	hyperlink?: SmartsheetHyperlinkInput;
	image?: SmartsheetImageInput;
	/** Field index or position. This number is zero-based. */
	index?: number;
	/** Indicates whether the field is locked. */
	locked?: boolean;
	objectValue?:
		| string
		| number
		| boolean
		| SmartsheetContactObjectValueInput
		| SmartsheetDateObjectValueInput;
	/** When applicable for PICKLIST column type. Array of the options available for the field. */
	options?: Array<string>;
	/** When applicable for PICKLIST column type. */
	symbol?: string;
	/** Arbitrary name, must be unique within summary. */
	title?: string;
	type?:
		| 'ABSTRACT_DATETIME'
		| 'CHECKBOX'
		| 'CONTACT_LIST'
		| 'DATE'
		| 'DATETIME'
		| 'DURATION'
		| 'MULTI_CONTACT_LIST'
		| 'MULTI_PICKLIST'
		| 'PICKLIST'
		| 'PREDECESSOR'
		| 'TEXT_NUMBER';
	/** Indicates whether summary field values are restricted to the type. */
	validation?: boolean;
};

/** A column of predefined symbols from which you can choose for each cell. */
export type SmartsheetSymbolColumnInput = SmartsheetColumnBaseInput & {
	/** A formula that returns a string value that matches one of the symbol options exactly (for example, "Red", "Yellow", "Green"). For example: =[Literal Rating]@row */
	formula?: string;
	/** An array of the options available to use in the column. **Note:** All applicable `options` values are set automatically when you specify the `symbol`. **Important:** You can't specify or update `options` at the same time you're specifying `symbol`. So leave it unspecified when you're creating a… */
	options?: Array<string>;
	symbol?: SmartsheetColumnSymbolInput;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: 'PICKLIST';
};

/** This column provides a predefined list of symbols from which to choose for cells. */
export type SmartsheetSymbolColumnForCreateSheetInput =
	SmartsheetSymbolColumnInput & SmartsheetColumnPropsInvalidForCreateSheetInput;

/** A column of numeric values or text. */
export type SmartsheetTextNumberColumnInput = SmartsheetColumnBaseInput & {
	/** The formula for the column, if set. For example: =[Column A]@row + [Column B]@row */
	formula?: string;
	/** If set to `true`, the column is the sheet's Primary Column. This property is returned only if the property is set to `true`. */
	primary?: boolean;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: 'TEXT_NUMBER';
};

/** Column for numeric values or text. */
export type SmartsheetTextNumberColumnForCreateSheetInput =
	SmartsheetTextNumberColumnInput &
		SmartsheetColumnPropsInvalidForCreateSheetInput;

export type SmartsheetTimestampInput =
	| SmartsheetTimestampDateTimeInput
	| SmartsheetTimestampNumberInput;

export type SmartsheetTimestampWriteableInput =
	| SmartsheetTimestampDateTimeInput
	| SmartsheetTimestampNumberInput;

export type SmartsheetTimestampDateTimeInput = string;

export type SmartsheetTimestampNumberInput = number;

/** Array of ContactOption objects to specify a pre-defined list of values for the column. */
export type SmartsheetContactOptionsInput = Array<SmartsheetContactOptionInput>;

/** Column for datetime values in dependency-enabled project sheets. > **Important:** For the column to represent Gantt or baseline start/end dates, the project sheet must have dependencies enabled. Workload tracking requires connection to the Resource Management product. > > For details on… */
export type SmartsheetAbstractDatetimeColumn = SmartsheetColumnBase & {
	/** The formula for the column, if set. For example: =TODAY(-1) */
	formula?: string | null;
	/** This property is only present for dependency-enabled project sheets. It indicates what the date represents in terms of the dependency-enabled project. */
	tags?: Array<string> | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** Object representing a calculated datetime */
export type SmartsheetAbstractDatetimeObjectValue = {
	objectType?: string | null;
	/** Datetime, in the **date-time** format defined by <a href="https://tools.ietf.org/html/rfc3339#section-5.6" target="_blank" rel="noopener noreferrer">RFC 3339, section 5.6</a> */
	value?: string | null;
};

export type SmartsheetAbstractReportColumnIdentifier = {
	/** Title of a column to match. **Note:** If you specified `primary=true` to match primary columns, you can set the resulting report column title to this value. */
	title?: string | null;
	/** Type of column to match. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** System column type to match. See [System Columns](/api/smartsheet/openapi/columns). */
	systemColumnType?: string | null;
	/** Set this to `true` to match the special "Sheet Name" report column. */
	sheetNameColumn?: boolean | null;
};

export type SmartsheetAccessLevel = string;

export type SmartsheetAccesstokenAuthorize = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Name of the newly created access token. (Only included in cases when a name was given to the token) */
		tokenName?: string | null;
		/** Four or more characters used as a mnemonic to represent this access token. Even though this value serves as a visual token differentiator, this value isn't an ID because it isn't guaranteed to be unique across all tokens. This value is the same displayed by Smartsheet UI for each access token… */
		tokenDisplayValue?: string | null;
		/** Date and time when this access token expires. */
		tokenExpirationTimestamp?: string | null;
		/** Comma-delimited list of access scopes granted to this access token. See these [access scopes](/api/smartsheet/guides/advanced-topics/oauth#access-scopes) for details. */
		accessScopes?: string | null;
		/** The client ID of the app to which this access token was granted. (Only included in cases when the access token was generated for an app) */
		appClientId?: string | null;
		/** The name of the app to which this access token was granted. (Only included in cases when the access token was generated for an app) */
		appName?: string | null;
	} | null;
};

export type SmartsheetAccesstokenRefresh = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Four or more characters used as a mnemonic to represent this access token. Even though this value serves as a visual token differentiator, this value isn't an ID because it isn't guaranteed to be unique across all tokens. This value is the same displayed by Smartsheet UI for each access token… */
		tokenDisplayValue?: string | null;
		/** Date and time when this access token expires. */
		tokenExpirationTimestamp?: string | null;
	} | null;
};

export type SmartsheetAccesstokenRevoke = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Four or more characters used as a mnemonic to represent this access token. Even though this value serves as a visual token differentiator, this value isn't an ID because it isn't guaranteed to be unique across all tokens. This value is the same displayed by Smartsheet UI for each access token… */
		tokenDisplayValue?: string | null;
		/** The ID of the user who owns this token. */
		tokenUserId?: string | null;
	} | null;
};

export type SmartsheetAccount = {
	/** Account ID. */
	id?: number | null;
	/** Account name. */
	name?: string | null;
};

export type SmartsheetAccountBulkUpdate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetAccountDownloadLoginHistory = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetAccountDownloadPublishedItemsReport =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Email address of the user responsible for the event. */
			emailAddress?: string | null;
		} | null;
	};

export type SmartsheetAccountDownloadSheetAccessReport = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetAccountDownloadUserList = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetAccountImportUsers = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetAccountListSheets = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetAccountRename = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** New name of the organization account */
		newName?: string | null;
		/** Previous name of the organization account */
		oldName?: string | null;
	} | null;
};

export type SmartsheetAccountUpdateMainContact = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the new main contact */
		newContactUserId?: string | null;
		/** ID of the former main contact */
		oldContactUserId?: string | null;
	} | null;
};

/** An added row response list item. */
export type SmartsheetAddedRowResponseListItem = {
	/** Row ID. */
	id?: number | null;
	/** Parent sheet ID. */
	sheetId?: number | null;
	/** Row number within the sheet. */
	rowNumber?: number | null;
	/** Indicates whether the row is expanded or collapsed. */
	expanded?: boolean | null;
	createdAt?: SmartsheetTimestamp | null;
	modifiedAt?: SmartsheetTimestamp | null;
	/** Cells objects. */
	cells?: Array<SmartsheetCellObjectForRows> | null;
	/** Sheet version number that is incremented every time a sheet is modified. */
	version?: number | null;
};

export type SmartsheetAiGovernanceActivationControlDisabled =
	SmartsheetEventBase & {
		objectId?: SmartsheetJsonValue | null;
		/** For AI governance events, this field does not represent a meaningful object identifier. AI governance feature flag events are not associated with a specific object ID. This field may contain a placeholder value and should not be used for identifying or referencing the event object. */
		objectIdStr?: SmartsheetJsonValue | null;
		/** The name of the AI governance feature flag impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Email address of the user who performed the action. */
			emailAddress?: string | null;
			/** The name of the AI governance feature flag that was disabled. */
			featureName?: string | null;
		} | null;
	};

export type SmartsheetAiGovernanceActivationControlEnabled =
	SmartsheetEventBase & {
		objectId?: SmartsheetJsonValue | null;
		/** For AI governance events, this field does not represent a meaningful object identifier. AI governance feature flag events are not associated with a specific object ID. This field may contain a placeholder value and should not be used for identifying or referencing the event object. */
		objectIdStr?: SmartsheetJsonValue | null;
		/** The name of the AI governance feature flag impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Email address of the user who performed the action. */
			emailAddress?: string | null;
			/** The name of the AI governance feature flag that was enabled. */
			featureName?: string | null;
		} | null;
	};

export type SmartsheetAlternateEmail = {
	/** AlternateEmail ID. */
	id?: number | null;
	/** Indicates whether the alternate email address has been confirmed. */
	confirmed?: boolean | null;
	/** User's alternate email address. */
	email?: string | null;
};

/** Attachment Object */
export type SmartsheetAttachment = {
	/** Attachment ID. */
	id?: number | null;
	/** The ID of the parent. */
	parentId?: number | null;
	/** Attachment type. Note--Dropbox, Egnyte, and Evernote are not supported for Smartsheet.gov accounts. */
	attachmentType?: string | null;
	/** Attachment sub type. Note--Folder type is for EGNYTE values and the rest are GOOGLE_DRIVE values. */
	attachmentSubType?: string | null;
	/** Attachment MIME type. */
	mimeType?: string | null;
	/** The type of object the attachment belongs to. */
	parentType?: string | null;
	createdAt?: SmartsheetTimestamp | null;
	/** `User` object containing `name` and `email` of the user who created this attachment. */
	createdBy?: SmartsheetMiniUser | null;
	/** Attachment name. */
	name?: string | null;
	/** The size of the file, if the attachmentType is FILE. */
	sizeInKb?: number | null;
	/** Attachment temporary URL (files only). */
	url?: string | null;
	/** Attachment temporary URL time to live (files only). */
	urlExpiresInMillis?: number | null;
};

export type SmartsheetAttachmentCreate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the sheet that contains the attachment. (This property is included only if the `workspaceId` property below isn't included) */
		sheetId?: string | null;
		/** ID of the workspace that directly contains the attachment. (This property is included only if the `sheetId` property above isn't included) */
		workspaceId?: string | null;
		/** Name of the attachment. */
		attachmentName?: string | null;
	} | null;
};

export type SmartsheetAttachmentDelete = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the sheet that contains the attachment. (This property is included only if the `workspaceId` property below isn't included) */
		sheetId?: string | null;
		/** ID of the workspace that directly contains the attachment. (This property is included only if the `sheetId` property above isn't included) */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetAttachmentLoad = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the sheet that contains the attachment. (This property is included only if the `workspaceId` property below isn't included) */
		sheetId?: string | null;
		/** ID of the workspace that directly contains the attachment. (This property is included only if the `sheetId` property above isn't included) */
		workspaceId?: string | null;
		/** Name of the compressed file containing the multiple attachments downloaded at once. (Only included if more than one attachment was selected to be downloaded in the same user action. Please notice that multi-attachment download action allows the user to specify the name of the zip file that… */
		multiFileDownloadName?: string | null;
	} | null;
};

export type SmartsheetAttachmentSend = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Single email address either of a user explicitly included in the recipient list or of the sender (when *CC sender* is requested). (This property is included only if the recipientGroupId property below isn't included) */
		recipientEmail?: string | null;
		/** Single ID of a user group explicitly included in the recipient list. (This property is included only if the `recipientEmail` property above isn't included) */
		recipientGroupId?: string | null;
		/** ID of the sheet that contains the attachment. (This property is included only if the `workspaceId` property below isn't included) */
		sheetId?: string | null;
		/** ID of the workspace that directly contains the attachment. (This property is included only if the `sheetId` property above isn't included) */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetAttachmentUpdate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the sheet that contains the attachment. (This property is included only if the `workspaceId` property below isn't included) */
		sheetId?: string | null;
		/** ID of the workspace that directly contains the attachment. (This property is included only if the `sheetId` property above isn't included) */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetAuthenticationActivateDomainStrict =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Comma-separated list of FQDNs where domain strict is activated */
			domains?: string | null;
			/** "true" or "false" indicating whether MFA is enabled for this policy */
			mfaEnabled?: string | null;
		} | null;
	};

export type SmartsheetAuthenticationActivateEmailBasedTotp =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Comma-separated list of FQDNs where email TOTP is activated */
			domains?: string | null;
			/** "true" or "false" indicating whether MFA is enabled */
			mfaEnabled?: string | null;
		} | null;
	};

export type SmartsheetAuthenticationActivateMfaEmailBasedTotp =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Comma-separated list of FQDNs affected */
			domains?: string | null;
		} | null;
	};

export type SmartsheetAuthenticationActivateMfaSysadminTotpFallback =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Comma-separated list of FQDNs affected */
			domains?: string | null;
		} | null;
	};

export type SmartsheetAuthenticationActivateSamlIdpConfig =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** The domains for which this policy is activated */
			domains?: string | null;
		} | null;
	};

export type SmartsheetAuthenticationActivateSysadminTotpFallback =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Comma-separated list of FQDNs where system admin TOTP fallback is activated */
			domains?: string | null;
			/** "true" or "false" indicating whether MFA is enabled */
			mfaEnabled?: string | null;
		} | null;
	};

export type SmartsheetAuthenticationAddSamlIdp = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** "true" or "false" indicating whether this is an Okta IdP */
		isOkta?: string | null;
		/** Human-readable name of the IdP */
		displayName?: string | null;
		/** "true" or "false" indicating whether metadata is URL-based vs file-based */
		urlBased?: string | null;
	} | null;
};

export type SmartsheetAuthenticationDeactivateDomainStrict =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Comma-separated list of FQDNs where domain strict is deactivated */
			domains?: string | null;
			/** "true" or "false" indicating whether MFA was enabled for this policy */
			mfaEnabled?: string | null;
		} | null;
	};

export type SmartsheetAuthenticationDeactivateEmailBasedTotp =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Comma-separated list of FQDNs where email TOTP is deactivated */
			domains?: string | null;
			/** "true" or "false" indicating whether MFA was enabled */
			mfaEnabled?: string | null;
		} | null;
	};

export type SmartsheetAuthenticationDeactivateMfaEmailBasedTotp =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Comma-separated list of FQDNs affected */
			domains?: string | null;
		} | null;
	};

export type SmartsheetAuthenticationDeactivateMfaSysadminTotpFallback =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Comma-separated list of FQDNs affected */
			domains?: string | null;
		} | null;
	};

export type SmartsheetAuthenticationDeactivateSamlIdpConfig =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** The domains for which this policy is deactivated */
			domains?: string | null;
		} | null;
	};

export type SmartsheetAuthenticationDeactivateSysadminTotpFallback =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Comma-separated list of FQDNs where system admin TOTP fallback is deactivated */
			domains?: string | null;
			/** "true" or "false" indicating whether MFA was enabled */
			mfaEnabled?: string | null;
		} | null;
	};

export type SmartsheetAuthenticationDeleteSamlIdp = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Name of the deleted IdP */
		displayName?: string | null;
	} | null;
};

export type SmartsheetAuthenticationLogin = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Result of the login attempt: "success" or "failure" */
		loginResult?: string | null;
		/** Authentication method used (e.g., "EMAIL_PASSWORD") */
		loginMethod?: string | null;
		/** Failure reason (only included when loginResult is "failure"), e.g., "AUTH_NO_MATCHING_USER" */
		reason?: string | null;
	} | null;
};

export type SmartsheetAuthenticationLogout = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** How the logout was initiated (e.g., "user_signout") */
		logoutMethod?: string | null;
		/** Result of the logout (e.g., "success") */
		logoutResult?: string | null;
	} | null;
};

export type SmartsheetAuthenticationUpdateSamlIdp = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** "true" or "false" (only if the Okta flag changed) */
		isOkta?: string | null;
	} | null;
};

/** A column of auto-generated numbers. > **Note:** A sheet can have at most one auto number column. */
export type SmartsheetAutoNumberColumn = SmartsheetColumnBase & {
	autoNumberFormat?: SmartsheetAutoNumberFormat | null;
	/** If this property is set, the column contains auto-generated numbers. Its [Auto-number format object](/api/smartsheet/openapi/schemas/autonumberformat) describes the mask used to generate column values. */
	systemColumnType?: string | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** Specifies how to format values for an auto-generated numbers column. */
export type SmartsheetAutoNumberFormat = {
	/** Indicates zero-padding. It must be between 0 and 10 "0" (zero) characters. */
	fill?: string | null;
	/** The prefix. Can include these date tokens: * {DD} * {MM} * {YY} * {YYYY} */
	prefix?: string | null;
	/** The starting number for the auto-ID. */
	startingNumber?: number | null;
	/** The suffix. Can include these date tokens: * {DD} * {MM} * {YY} * {YYYY} */
	suffix?: string | null;
};

export type SmartsheetAutomationRule = {
	/** AutomationRule ID. */
	id?: number | null;
	/** An [AutomationAction object](/api/smartsheet/openapi/automationrules/automationaction) containing information for this rule, such as type, recipients, and frequency. */
	action?: SmartsheetJsonValue | null;
	/** A timestamp of when the rule was originally added. */
	createdAt?: SmartsheetTimestamp | null;
	/** `User` object containing `name` and `email` of the creator of this rule. */
	createdBy?: SmartsheetMiniUser | null;
	/** Machine-readable reason a rule is disabled: * `APPROVAL_COLUMN_MISSING` This rule's approval status column has been deleted. * `APPROVAL_COLUMN_WRONG_TYPE` The approval column must be a dropdown column. * `AUTOMATION_NOT_ENABLED_FOR_ORG` To create or edit automated actions, you need to upgrade… */
	disabledReason?: string | null;
	/** Descriptive reason a rule is disabled. */
	disabledReasonText?: string | null;
	/** If true, indicates that the rule is active. */
	enabled?: boolean | null;
	/** The datetime for when the change was made to the rule. */
	modifiedAt?: SmartsheetTimestamp | null;
	/** `User` object containing the `name` and `email` of the user that made the change. */
	modifiedBy?: SmartsheetMiniUser | null;
	/** Rule name as shown in the UI. */
	name?: string | null;
	/** If true, indicates that the current user can modify the rule. */
	userCanModify?: boolean | null;
};

export type SmartsheetAxes = {
	/** Describes location of the axis. */
	location?: string | null;
	/** Axis title. */
	title?: string | null;
	titleInfo?: SmartsheetChartColumnInfo | null;
	axisTitleFont?: SmartsheetDashboardFont | null;
	/** Describes the axis format (see [Formatting](/api/smartsheet/guides/advanced-topics/cell-formatting)). */
	axisLabelFormat?: string | null;
	axisLabelFont?: SmartsheetDashboardFont | null;
	/** Includes 0 in the axis. */
	includeZero?: boolean | null;
};

export type SmartsheetBulkItemFailure = {
	/** The ID of the row that failed. Applicable only to bulk row operations. */
	rowId?: number | null;
	error?: SmartsheetError | null;
	/** The index of the failed item in the bulk request array. */
	index?: number | null;
};

export type SmartsheetCell = {
	/** The ID of the column that the cell is located in. */
	columnId?: number | null;
	/** Only returned if the include query string parameter contains **columnType**. */
	columnType?: string | null;
	/** The format descriptor describing this cell's conditional format. Only returned if the include query string parameter contains **format** and this cell has a conditional format applied. Refer to [Cell formatting](/api/smartsheet/guides/advanced-topics/cell-formatting), for format descriptor details. */
	conditionalFormat?: string | null;
	/** Visual representation of cell contents, as presented to the user in the UI. */
	displayValue?: string | null;
	/** The format descriptor. Only returned if the include query string parameter contains **format** and this cell has a non-default format applied. Refer to [Cell formatting](/api/smartsheet/guides/advanced-topics/cell-formatting), for format descriptor details. */
	format?: string | null;
	/** The formula for a cell, if set, for instance **=COUNTM([Assigned To]3)**. Note that calculation errors or problems with a formula do not cause the API call to return an error code. Instead, the response contains the same value as in the UI, such as **cell.value = "#CIRCULAR REFERENCE"**. */
	formula?: string | null;
	hyperlink?: SmartsheetHyperlink | null;
	image?: SmartsheetImage | null;
	linkInFromCell?: SmartsheetCellLink | null;
	linksOutToCells?: Array<SmartsheetCellLink> | null;
	objectValue?:
		| (
				| string
				| number
				| boolean
				| SmartsheetAbstractDatetimeObjectValue
				| SmartsheetContactObjectValue
				| SmartsheetDateObjectValue
				| SmartsheetDatetimeObjectValue
				| SmartsheetDurationObjectValue
				| SmartsheetMultiContactObjectValue
				| SmartsheetMultiPicklistObjectValue
				| SmartsheetPredecessorList
		  )
		| null;
	/** (Admin only) Indicates whether the cell value can contain a value outside of the validation limits (value = **true**). When using this parameter, you must also set **strict** to **false** to bypass value type checking. This property is honored for POST or PUT actions that update rows. */
	overrideValidation?: boolean | null;
	/** Set to **false** to enable lenient parsing. Defaults to **true**. You can specify this attribute in a request, but it is never present in a response. */
	strict?: boolean | null;
	/** A string, number, or a Boolean value -- depending on the cell type and the data in the cell. Cell values larger than 4000 characters are silently truncated. An empty cell returns no value. */
	value?: (string | number | boolean) | null;
};

export type SmartsheetCellDataItem = {
	/** Column ID for each item. */
	columnId?: number | null;
	/** Row ID for each item. */
	rowId?: number | null;
	/** Sheet ID for each item. */
	sheetId?: number | null;
	/** The type of data returned depends on the cell type and the data in the cell. */
	objectValue?:
		| (
				| boolean
				| number
				| string
				| SmartsheetAbstractDatetimeObjectValue
				| SmartsheetContactObjectValue
				| SmartsheetDateObjectValue
				| SmartsheetDatetimeObjectValue
				| SmartsheetDurationObjectValue
				| SmartsheetMultiContactObjectValue
				| SmartsheetMultiPicklistObjectValue
				| SmartsheetPredecessorList
		  )
		| null;
	cell?: SmartsheetCell | null;
	dataSource?: string | null;
	/** Specifies if valueFormat is inherited from the underlying cell value */
	inheritCellValue?: boolean | null;
	/** Label for the data point. This is either the column name or a user-provided string. */
	label?: string | null;
	/** Format description for label. */
	labelFormat?: string | null;
	labelFont?: SmartsheetDashboardFont | null;
	/** The display order for the CellDataItem. */
	order?: number | null;
	profileField?: SmartsheetSummaryField | null;
	/** Format description for value. */
	valueFormat?: string | null;
	valueFont?: SmartsheetDashboardFont | null;
};

export type SmartsheetCellHistory = SmartsheetCell & {
	modifiedAt?: SmartsheetTimestamp | null;
	/** User object containing the name and email of the user that made the change. */
	modifiedBy?: SmartsheetMiniUser | null;
};

export type SmartsheetCellLink = {
	/** Column ID of the linked cell. */
	columnId?: number | null;
	/** Row ID of the linked cell. */
	rowId?: number | null;
	/** Sheet ID of the sheet that the linked cell belongs to. */
	sheetId?: number | null;
	/** Sheet name of the linked cell. */
	sheetName?: string | null;
	/** * `BLOCKED` One of several other values indicating unusual error conditions. * `BROKEN` The row or sheet linked to was deleted. * `CIRCULAR` One of several other values indicating unusual error conditions. * `DISABLED` One of several other values indicating unusual error conditions. *… */
	status?: string | null;
};

export type SmartsheetCellLinkWidgetContent = {
	type?: string | null;
	/** Sheet ID from which the cell data originates. */
	sheetId?: number | null;
	cellData?: Array<SmartsheetCellDataItem> | null;
	columns?: Array<SmartsheetColumn> | null;
	hyperlink?: SmartsheetWidgetHyperlink | null;
};

export type SmartsheetChartColumnInfo = {
	type?: string | null;
};

export type SmartsheetChartTooltipStyle = {
	labelType?: string | null;
};

export type SmartsheetChartWidgetContent = {
	type?: string | null;
	/** Report ID denoting container source, if applicable. */
	reportId?: number | null;
	/** Sheet ID denoting container source, if applicable. */
	sheetId?: number | null;
	axes?: Array<SmartsheetAxes> | null;
	hyperlink?: SmartsheetWidgetHyperlink | null;
	/** Array of column Ids if the range was selected through the UI. */
	includedColumnIds?: Array<number> | null;
	legend?: SmartsheetLegend | null;
	selectionRanges?: Array<SmartsheetSelectionRange> | null;
	series?: Array<SmartsheetSeries> | null;
	verticalGridLines?: SmartsheetWidgetChartGridLine | null;
	horizontalGridLines?: SmartsheetWidgetChartGridLine | null;
};

/** A column of checkboxes that you can select or clear. You can display the column checkboxes as one of the following symbols: - box - flag - star */
export type SmartsheetCheckboxColumn = SmartsheetColumnBase & {
	/** The formula for the column, if set. For example: "=ISODD([ID]@row)" */
	formula?: string | null;
	/** A checkbox column can use box (default), flag, or star symbols. See [Symbol Columns](/api/smartsheet/openapi/columns). If the box symbol is used, the `symbol` property is absent. */
	symbol?: string | null;
	/** If present, `true` cell values indicate completed tasks. This property is only present for dependency-enabled project sheets. For details on Gantt view, refer to <a href="https://help.smartsheet.com/articles/765675-work-with-gantt-chart" target="_blank" rel="noopener noreferrer">Create and work… */
	tags?: Array<string> | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** A column can be one of the following types. */
export type SmartsheetColumn = Record<string, SmartsheetJsonValue> &
	(
		| SmartsheetTextNumberColumn
		| SmartsheetAutoNumberColumn
		| SmartsheetCheckboxColumn
		| SmartsheetContactListColumn
		| SmartsheetCreatedByColumn
		| SmartsheetCreatedDateColumn
		| SmartsheetDateColumn
		| SmartsheetAbstractDatetimeColumn
		| SmartsheetDropdownListColumn
		| SmartsheetDurationColumn
		| SmartsheetModifiedByColumn
		| SmartsheetModifiedDateColumn
		| SmartsheetMultiContactListColumn
		| SmartsheetMultiDropdownListColumn
		| SmartsheetPercentCompleteColumn
		| SmartsheetPredecessorColumn
		| SmartsheetRMAssignedResourceContactColumn
		| SmartsheetRMAssignedResourceTextColumn
		| SmartsheetRMPercentAllocationColumn
		| SmartsheetSymbolColumn
	);

export type SmartsheetColumnBase = {
	/** Column description. */
	description?: string | null;
	/** The format descriptor (see [Cell formatting](/api/smartsheet/guides/advanced-topics/cell-formatting)). **Note:** It's only returned if the `include` query string parameter contains `format` and this column has a non-default format applied to it. */
	format?: string | null;
	/** If set to `true`, the column is hidden. */
	hidden?: boolean | null;
	/** The column's unique identifier. */
	id?: number | null;
	/** The column's position in the sheet. Indexes start at `0`. */
	index?: number | null;
	/** If set to `true`, the column is locked. Locking a column requires owner or admin permissions on the sheet. */
	locked?: boolean | null;
	/** Indicates whether the column is locked for the requesting user. */
	lockedForUser?: boolean | null;
	/** Column title. */
	title?: string | null;
	/** The column's display width in pixels. */
	width?: number | null;
};

/** Specifies any type of symbol the column uses. For details and examples, see [Symbol Columns](/api/smartsheet/openapi/columns). */
export type SmartsheetColumnSymbol = string;

export type SmartsheetComment = {
	/** Array of attachments on comments. */
	attachments?: Array<SmartsheetAttachment> | null;
	createdAt?: SmartsheetTimestamp | null;
	/** User object containing name and email of the creator of this comment. */
	createdBy?: SmartsheetMiniUser | null;
	/** Discussion ID of discussion that contains comment. */
	discussionId?: number | null;
	/** Comment ID. */
	id?: number | null;
	modifiedAt?: SmartsheetTimestamp | null;
	/** Comment body. */
	text?: string | null;
};

export type SmartsheetContact = {
	/** Contact ID. */
	id?: string | null;
	/** Contact's full name. */
	name?: string | null;
	/** Contact's email address. */
	email?: string | null;
};

/** A column of predefined contacts from which you can choose up to one for each cell. */
export type SmartsheetContactListColumn = SmartsheetColumnBase & {
	contactOptions?: SmartsheetContactOptions | null;
	/** The formula for the column, if set. For example: =IF(Department@row = "Engineering", "jane.doe@company.com", IF(Department@row = "Marketing", "john.smith@company.com", "admin@company.com")) */
	formula?: string | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** Object containing a Contact */
export type SmartsheetContactObjectValue = {
	objectType?: string | null;
	/** Email address of the Contact */
	email?: string | null;
	/** Name of the Contact */
	name?: string | null;
	/** ID of an image associated with the Contact */
	imageId?: string | null;
	/** ID of the email address */
	emailId?: string | null;
	/** User ID of the contact */
	userId?: string | null;
	/** Whether or not to look up the contact's name based on their email address. */
	lookUpName?: boolean | null;
};

export type SmartsheetContactOption = {
	/** A parsable email address. */
	email?: string | null;
	/** Can be a user's name, display name, or free text. */
	name?: string | null;
};

export type SmartsheetCopyOrMoveRowResult = {
	/** The ID of the destination sheet. */
	destinationSheetId?: number | null;
	/** Array of rowMapping objects. */
	rowMappings?: Array<SmartsheetRowMapping> | null;
};

export type SmartsheetCreateReportResult = {
	/** The report's unique identifier. */
	id?: number | null;
	/** The report's name. */
	name?: string | null;
	accessLevel?: SmartsheetAccessLevel | null;
	/** URL to the report in Smartsheet. */
	permalink?: string | null;
	/** It is `true` if the report is a sheet summary; otherwise it is a row report. */
	isSummaryReport?: boolean | null;
	columns?: Array<SmartsheetReportColumn> | null;
};

/** A system-populated column that identifies the user who created each row. > **Note:** A sheet has at most, one of these columns. */
export type SmartsheetCreatedByColumn = SmartsheetColumnBase & {
	/** The contact represents the user who created the row. */
	systemColumnType?: string | null;
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** A system-populated column of datetime values representing each row's creation datetime. > **Note:** This type of column can only be added via the web application, and a sheet can only have one column of this type. */
export type SmartsheetCreatedDateColumn = SmartsheetColumnBase & {
	/** The system row creation datetime type. */
	systemColumnType?: string | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

export type SmartsheetCrossSheetReference = {
	/** Defines ending edge of range when specifying one or more columns. To specify an entire column, omit the startRowId and endRowId parameters. */
	endColumnId?: number | null;
	/** Defines ending edge of range when specifying one or more rows. To specify an entire row, omit the startColumnId and endColumnId parameters. */
	endRowId?: number | null;
	/** Cross-sheet reference ID, guaranteed unique within referencing sheet. */
	id?: number | null;
	/** Friendly name of reference. Auto-generated unless specified in Create Cross-sheet References. */
	name?: string | null;
	/** Defines beginning edge of range when specifying one or more columns. To specify an entire column, omit the startRowId and endRowId parameters. */
	startColumnId?: number | null;
	/** Defines beginning edge of range when specifying one or more rows. To specify an entire row, omit the startColumnId and endColumnId parameters. */
	startRowId?: number | null;
	/** Status of request: * 'BLOCKED' - A reference is downstream of a circular issue. * 'BROKEN' - The data source location (column, row or sheet) was deleted. * 'CIRCULAR' - The formula reference is self referencing and cannot be resolved. * 'DISABLED' - Updating the reference is temporarily disabled… */
	status?: string | null;
	/** Sheet ID of source sheet. */
	sourceSheetId?: number | null;
};

export type SmartsheetCurrency = {
	/** The ISO 4217 currency code. */
	code?: string | null;
	/** The currency symbol. */
	symbol?: string | null;
};

/** Object representing the current user filter */
export type SmartsheetCurrentUserObjectValue = {
	objectType?: string | null;
};

/** List of supported fonts in Dashboards */
export type SmartsheetDashboardFont = string;

export type SmartsheetDashboardAddPublish = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates who can use the link to view the dashboard: `"ALL"` (accessible to any person with the link), `"ORG"` (accessible only by those belonging to the org). */
		accessibleBy?: string | null;
		/** Indicates permissions granted to users with a valid link. All dashboard publishes are read only: `"read_only"`. */
		publishType?: string | null;
		/** Indicates format of the published dashboard. Dashboards are published in a rich media format: `"FULL"`, */
		publishFormat?: string | null;
	} | null;
};

export type SmartsheetDashboardAddShare = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates the access level granted to the user. Note that this access level represents the access level that has been granted to the user via group membership; it is not the user's effective access level for the dashboard. */
		accessLevel?: string | null;
		/** ID of the user that was added to the group. */
		userId?: string | null;
		/** ID of the group the user was added to. */
		groupId?: string | null;
		/** ID of the workspace that the group is shared to. (Specific to cases where the dashboard is shared to the group via a workspace's sharing list) */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetDashboardAddShareMember = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates the access level granted to the group or user. Note that this access level represents the access level granted by this specific sharing action; it is not the group or user's effective access level for the dashboard. */
		accessLevel?: string | null;
		/** ID of the user that was added to the dashboard's sharing list. (Specific to share to user actions) */
		userId?: string | null;
		/** ID of the group that was added to the dashboard's sharing list. (Specific to share to group actions) */
		groupId?: string | null;
	} | null;
};

export type SmartsheetDashboardAddWorkspaceShare = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates the access level granted to the group or user. Note that this access level represents the access level granted by this specific sharing action; it is not the group or user's effective access level for the dashboard. */
		accessLevel?: string | null;
		/** ID of the user that the workspace was shared to. (Specific to share to user actions) */
		userId?: string | null;
		/** ID of the group that the workspace was shared to. (Specific to share to group actions) */
		groupId?: string | null;
		/** ID of the workspace that was shared to the group or user. */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetDashboardCreate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Name of the newly created dashboard. */
		dashboardName?: string | null;
		/** ID of the global template that was used to create the dashboard. (Specific to `Create New` actions). */
		sourceGlobalTemplateId?: string | null;
		/** ID of the source dashboard. (Specific to `Save As New` actions). */
		sourceObjectId?: string | null;
		/** The source object used to create the dashboard, currently only 'global_template' is valid. */
		sourceType?: string | null;
	} | null;
};

export type SmartsheetDashboardDelete = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetDashboardLoad = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetDashboardMove = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the destination folder for the move event. (Specific to actions where the dashboard was moved to a different folder). */
		newParentContainerId?: string | null;
		/** ID of the parent container of the dashboard. (Specific to move events where a folder containing the dashboard is moved to a folder in a different workspace, indicates that the dashboard has moved to a new workspace but is still within the same folder) */
		parentContainerId?: string | null;
		/** Name of the destination folder for the move event. (Specific to actions where the dashboard was moved to a different folder). */
		folderName?: string | null;
		/** ID of the workspace the dashboard is currently in. If the move was between two workspaces the `workspaceId` will be the ID of the destination workspace. */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetDashboardPurge = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetDashboardRemovePublish = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetDashboardRemoveShare = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the user that was removed from the dashboard's sharing list. (Specific to remove share from user actions) */
		userId?: string | null;
		/** ID of the group that was removed from the dashboard's sharing list. (Specific to remove share from group actions) */
		groupId?: string | null;
	} | null;
};

export type SmartsheetDashboardRemoveShareMember = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of user that was removed from the group. */
		userId?: string | null;
		/** ID of the group that the user was removed from. */
		groupId?: string | null;
		/** ID of the workspace that the group is shared to. (Specific to cases where the dashboard is shared to the group via a workspace's sharing list) */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetDashboardRemoveWorkspaceShare = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the user that was removed from the workspace. (Specific to remove share from user actions) */
		userId?: string | null;
		/** ID of the group that was removed from the workspace. (Specific to remove share from group actions) */
		groupId?: string | null;
		/** ID of the workspace the group or user was removed from. */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetDashboardRename = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** New name of the dashboard. */
		newName?: string | null;
		/** Previous name of the dashboard. */
		oldName?: string | null;
	} | null;
};

export type SmartsheetDashboardRestore = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetDashboardSaveAsNew = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetDashboardTransferOwnership = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the former dashboard owner. */
		oldUserId?: string | null;
		/** New access level of the former owner: `"ADMIN"`. */
		oldAccessLevel?: string | null;
		/** ID of the new dashboard owner. */
		newUserId?: string | null;
		/** New access level of the new owner: `"OWNER"`. */
		newAccessLevel?: string | null;
	} | null;
};

export type SmartsheetDashboardUpdate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

/** An approver entry identifying a set of users or groups who can approve classification downgrades. */
export type SmartsheetDataClassificationApproverEntry = {
	/** The type of approver. */
	type?: string | null;
	/** The IDs of the groups or users who are approvers. */
	ids?: Array<number> | null;
};

/** Configuration for approval workflows when a classification label is downgraded to a less sensitive level. */
export type SmartsheetDataClassificationDowngradeApprovalSettings = {
	/** The approval mode for classification downgrades: - `NONE` — No approval required. - `APPROVAL_NEEDED` — Approval is required from designated approvers. - `CUSTOM` — Per-label approver configuration applies. */
	mode?: string | null;
	/** The list of approvers when mode is `APPROVAL_NEEDED`. Empty or absent when mode is `NONE` or `CUSTOM`. */
	approvers?: Array<SmartsheetDataClassificationApproverEntry> | null;
	/** Per-label approver overrides when mode is `CUSTOM`. Empty or absent otherwise. */
	labelApprovers?: Array<SmartsheetDataClassificationLabelApproverEntry> | null;
};

/** A classification label published by the plan administrator. */
export type SmartsheetDataClassificationLabel = {
	/** The unique identifier of this label. */
	id?: string | null;
	/** The display name of the label (for example, "Confidential", "Internal"). */
	name?: string | null;
	/** An optional description of what this classification level means. */
	description?: string | null;
	/** The hex color of this label, selected from the approved palette (for example, `#ffe0e3`). Values are always lowercase 6-digit hex codes. The approved set may change over time; colors are validated server-side when labels are created or updated. */
	color?: string | null;
	/** The ordinal ranking of this label's sensitivity, where 1 is the most sensitive. */
	sensitivityOrder?: number | null;
	/** Whether this label is the default classification applied to new items. */
	isDefault?: boolean | null;
};

/** Per-label approver configuration for classification downgrades in CUSTOM mode. */
export type SmartsheetDataClassificationLabelApproverEntry = {
	/** The classification label ID this approver entry applies to. */
	labelId?: string | null;
	/** The approvers for downgrades to this label. */
	approvers?: Array<SmartsheetDataClassificationApproverEntry> | null;
};

/** Classification settings for a plan, including published classification labels, guidelines, manual change permissions, and downgrade approval configuration. */
export type SmartsheetDataClassificationSettings = {
	/** The organization ID that owns this plan. */
	orgId?: number | null;
	/** The plan ID these settings apply to. */
	planId?: number | null;
	/** Whether data classification is disabled for this plan. */
	isDisabled?: boolean | null;
	/** URL to the organization's classification guidelines document. */
	guidelinesUrl?: string | null;
	/** Whether users are allowed to manually change the classification label on items. */
	allowManualChange?: boolean | null;
	/** The list of published classification labels for this plan, ordered by sensitivity. */
	labels?: Array<SmartsheetDataClassificationLabel> | null;
	downgradeApprovalSettings?: SmartsheetDataClassificationDowngradeApprovalSettings | null;
};

/** A column of datetime values. */
export type SmartsheetDateColumn = SmartsheetColumnBase & {
	/** The formula for the column, if set. For example: =TODAY(-1) */
	formula?: string | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** Object representing a date. If you want to make the cell empty, set this to `null`. */
export type SmartsheetDateObjectValue = {
	objectType?: string | null;
	/** Date in the **full-date** format defined by <a href="https://tools.ietf.org/html/rfc3339#section-5.6" target="_blank" rel="noopener noreferrer">RFC 3339, section 5.6</a>. If you want to make the cell empty, set `objectValue` to `null` rather than `objectValue.value`; setting `objectValue.value`… */
	value?: string | null;
};

/** Object representing a datetime. If you want to make the cell empty, set this to `null`. */
export type SmartsheetDatetimeObjectValue = {
	objectType?: string | null;
	/** Datetime, in the **date-time** format defined by <a href="https://tools.ietf.org/html/rfc3339#section-5.6" target="_blank" rel="noopener noreferrer">RFC 3339, section 5.6</a>. If you want to make the cell empty, set `objectValue` to `null` rather than `objectValue.value`; setting… */
	value?: string | null;
};

export type SmartsheetDiscussion = {
	accessLevel?: SmartsheetAccessLevel | null;
	/** Discussion ID. */
	id?: number | null;
	/** Array of comments in discussion. Only returned if the include query string parameter contains comments. */
	comments?: Array<SmartsheetComment> | null;
	/** Array of attachments on discussion comments. Only returned if the include query string parameter contains attachments. */
	commentAttachments?: Array<SmartsheetAttachment> | null;
	/** Number of comments in the discussion. */
	commentCount?: number | null;
	/** `User` object containing `name` and `email` of the user who created the discussion. */
	createdBy?: SmartsheetMiniUser | null;
	lastCommentedAt?: SmartsheetTimestamp | null;
	/** `User` object containing `name` and `email` of the user who last commented on the discussion. */
	lastCommentedUser?: SmartsheetMiniUser | null;
	/** The ID of the associated row or sheet. */
	parentId?: number | null;
	/** Type of parent object. */
	parentType?: string | null;
	/** Indicates whether the user can modify the discussion. */
	readOnly?: boolean | null;
	/** Title automatically created by duplicating the first 100 characters of top-level comment. */
	title?: string | null;
};

export type SmartsheetDiscussionCreate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the sheet row containing the discussion. (this property is included only if the discussion is on a sheet row) */
		sheetRowId?: string | null;
		/** ID of the sheet the discussion is on. (This property is included only if the `workspaceId` property below isn't included) */
		sheetId?: string | null;
		/** ID of the workspace the discussion is directly on. (This property is included only if the `sheetId` property above isn't included) */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetDiscussionDelete = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the sheet row containing the discussion. (this property is included only if the discussion is on a sheet row) */
		sheetRowId?: string | null;
		/** ID of the sheet the discussion is on. (This property is included only if the `workspaceId` property below isn't included) */
		sheetId?: string | null;
		/** ID of the workspace the discussion is directly on. (This property is included only if the `sheetId` property above isn't included) */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetDiscussionSend = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Single email address either of a user explicitly included in the recipient list or of the sender (when *CC sender* is requested). (This property is included only if the `recipientGroupId` property below isn't included) */
		recipientEmail?: string | null;
		/** Single ID of a user group explicitly included in the recipient list. (This property is included only if the `recipientEmail` property above isn't included) */
		recipientGroupId?: string | null;
		/** ID of the sheet row containing the discussion. (this property is included only if the discussion is on a sheet row) */
		sheetRowId?: string | null;
		/** ID of the sheet the discussion is on. (This property is included only if the `workspaceId` property below isn't included) */
		sheetId?: string | null;
		/** ID of the workspace the discussion is directly on. (This property is included only if the `sheetId` property above isn't included) */
		workspaceId?: string | null;
		/** Indicates whether the discussion was sent with its respective attachments. The value is a string formatted boolean ("true" or "false"). */
		includeAttachments?: string | null;
	} | null;
};

export type SmartsheetDiscussionSendcomment = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Single email address either of a user explicitly included in the recipient list or of the sender (when *CC sender* is requested). (This property is included only if the `recipientGroupId` property below isn't included) */
		recipientEmail?: string | null;
		/** Single ID of a user group explicitly included in the recipient list. (This property is included only if the `recipientEmail` property above isn't included) */
		recipientGroupId?: string | null;
		/** ID of the sheet row containing the discussion. (this property is included only if the discussion is on a sheet row) */
		sheetRowId?: string | null;
		/** ID of the comment. */
		commentId?: string | null;
		/** ID of the sheet the discussion is on. (This property is included only if the `workspaceId` property below isn't included) */
		sheetId?: string | null;
		/** ID of the workspace the discussion is directly on. (This property is included only if the `sheetId` property above isn't included) */
		workspaceId?: string | null;
		/** Indicates whether the discussion comment (or discussion comment reply) was sent with its respective attachments. The value is a string formatted boolean ("true" or "false"). */
		includeAttachments?: string | null;
	} | null;
};

export type SmartsheetDiscussionUpdate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the sheet row containing the discussion. (this property is included only if the discussion is on a sheet row) */
		sheetRowId?: string | null;
		/** ID of the sheet the discussion is on. (This property is included only if the `workspaceId` property below isn't included) */
		sheetId?: string | null;
		/** ID of the workspace the discussion is directly on. (This property is included only if the `sheetId` property above isn't included) */
		workspaceId?: string | null;
	} | null;
};

/** A column of predefined values from which you can choose for each cell. */
export type SmartsheetDropdownListColumn = SmartsheetColumnBase & {
	/** A formula that returns a string value that matches one of the symbol options exactly (for example, "Red", "Yellow", "Green"). For example: =[Literal Rating]@row */
	formula?: string | null;
	/** An array of the options available to use in the column. */
	options?: Array<string> | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** In a project sheet, represents a value in a duration cell, or a lag value of a predecessor. */
export type SmartsheetDuration = {
	/** The number of days for this duration. */
	days?: number | null;
	/** If true, indicates this duration represents elapsed time, which ignores non-working time. */
	elapsed?: boolean | null;
	/** The number of hours for this duration. */
	hours?: number | null;
	/** The number of milliseconds for this duration. */
	milliseconds?: number | null;
	/** The number of minutes for this duration. */
	minutes?: number | null;
	/** When used as a predecessor's lag value, indicates whether the lag is negative (if true), or positive (false). The individual duration values themselves (for example, days, hours, or minutes) is always positive. */
	negative?: boolean | null;
	objectType?: string | null;
	/** The number of seconds for this duration. */
	seconds?: number | null;
	/** The number of weeks for this duration. */
	weeks?: number | null;
};

/** Cell values in a duration column represent the amount of working time between the current row's start time and its end time. > **Important:** The API doesn't support creating duration columns-you can only create them in the web application. > > Note, duration columns are for *dependency-enabled… */
export type SmartsheetDurationColumn = SmartsheetColumnBase & {
	/** This property is only present in dependency-enabled project sheets. It indicates what the duration represents in terms of the dependency-enabled project. */
	tags?: Array<string> | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** Object representing a duration in days */
export type SmartsheetDurationObjectValue = {
	objectType?: string | null;
	/** Number of days */
	days?: number | null;
};

export type SmartsheetEmail = {
	/** Indicates whether to send a copy of the email to the sender. */
	ccMe?: boolean | null;
	/** The message of the email. */
	message?: string | null;
	/** Array of recipients. */
	sendTo?: Array<SmartsheetRecipient> | null;
	/** The subject of the email. */
	subject?: string | null;
};

/** The error caused by the failed item. */
export type SmartsheetError = {
	/** The ID of the specific error occurrence. Please include this information when contacting Smartsheet support. */
	refId?: string | null;
	/** Custom error code from Smartsheet. See the complete [Error Code List](/api/smartsheet/error-codes). */
	errorCode?: number | null;
	/** Descriptive error message. */
	message?: string | null;
};

/** The base object for Event Reporting events. > **Note:** Event Reporting is a premium add-on available for Enterprise and Advanced Work Management plans. For details on the Event Reporting add-on, please contact our <a href="https://www.smartsheet.com/contact/sales" target="_blank" rel="noopener… */
export type SmartsheetEvent = {
	/** Unique event identifier. */
	eventId?: string | null;
	/** The type of Smartsheet resource object impacted by the event. See [Event types](/api/smartsheet/event-types) for all the event object types. */
	objectType?: string | null;
	/** The action applied to the specified object, such as CREATE, UPDATE, or DELETE. See [Event types](/api/smartsheet/event-types) for actions associated with each event object type. */
	action?: string | null;
	/** The identifier of the object impacted by the event. This property's value depends on the type of the ID in the event object: - If the object ID is a number, this property's value is a numeric ID. - If the object ID is a string, this property's value is `-1`; the `objectIdStr` property's value is… */
	objectId?: number | null;
	/** The identifier of the object impacted by the event. For objects with numeric IDs, this field contains the string representation of the numeric ID. For objects with string IDs, this field contains the string ID. */
	objectIdStr?: string | null;
	/** Date and time of the event. Defaults to ISO-8601 format. See dates and times for more information. */
	eventTimestamp?: string | null;
	/** User assumed as the one who initiated the event. Usually the userId property and the requestUserId property (below) have the same value. However, if the request is an API call with Assume-User header then the userId property identifies the user whose email matches the value in the Assume-User… */
	userId?: number | null;
	/** User whose authentication credential is embedded in the request that initiated the event. For example, if the request is an API call with an access token then requestUserId identifies the user whose data can be accessed via the access token (i.e., the user who authorized the creation of the… */
	requestUserId?: number | null;
	/** Name of the access token embedded in the request. This property is omitted if there's no access token in the request (i.e., it isn't an API call) or if the access token wasn't given a name when created (only access tokens generated via the Smartsheet desktop UI can be given a name at creation time). */
	accessTokenName?: string | null;
	/** Identifies the client or user agent used to initiate the action. */
	source?: string | null;
	/** Container object for additional event-specific properties. Properties depend upon the event type, but all events include an `emailAddress` property, representing the user responsible for the event as well as a `sourceIpAddress` property, representing the responsible's user IP address, if the… */
	additionalDetails?: {
		/** Email address of the user responsible for the event. For the five impacted-user `USER` events listed above, this may instead contain the impacted user's email address (legacy behavior); use `impactedUserEmail` for those events. */
		emailAddress?: string | null;
		/** IP address of the user responsible for the event. */
		sourceIpAddress?: string | null;
	} | null;
};

/** The base object for Event Reporting event properties. > **Note:** Event Reporting is a premium add-on available for Enterprise and Advanced Work Management plans. For details on the Event Reporting add-on, please contact our <a href="https://www.smartsheet.com/contact/sales" target="_blank"… */
export type SmartsheetEventBase = {
	/** Unique event identifier. */
	eventId?: string | null;
	/** Date and time of the event. Defaults to ISO-8601 format. See dates and times for more information. */
	eventTimestamp?: string | null;
	/** User whose authentication credential is embedded in the request that initiated the event. For example, if the request is an API call with an access token then requestUserId identifies the user whose data can be accessed via the access token (i.e., the user who authorized the creation of the… */
	requestUserId?: number | null;
	/** Name of the access token embedded in the request. This property is omitted if there's no access token in the request (i.e., it isn't an API call) or if the access token wasn't given a name when created (only access tokens generated via the Smartsheet desktop UI can be given a name at creation time). */
	accessTokenName?: string | null;
	/** Identifies the client or user agent used to initiate the action. */
	source?: string | null;
};

export type SmartsheetFavorite = {
	/** The ID of the favorited item. If type is template, only private sheet-type template ID is allowed. */
	objectId?: number | null;
	type?: string | null;
};

export type SmartsheetFolderListing = {
	/** Folder ID. */
	id?: number | null;
	/** Folder name. */
	name?: string | null;
	/** URL that represents a direct link to the folder in Smartsheet. */
	permalink?: string | null;
};

/** The metadata of a Folder */
export type SmartsheetFolderMetadata = {
	/** Folder ID. */
	id?: number | null;
	/** Folder name. */
	name?: string | null;
	/** URL to the folder in Smartsheet. */
	permalink?: string | null;
	createdAt?: SmartsheetTimestamp2 | null;
	modifiedAt?: SmartsheetTimestamp2 | null;
};

export type SmartsheetFolderCreate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Name of the destination folder for the move event. (Specific to actions where the folder was moved to a different folder). */
		folderName?: string | null;
		/** ID of folder that was copied to create the new folder. (Only included if the folder was created as a result of a *save as new* or *copy*) */
		sourceFolderId?: string | null;
	} | null;
};

export type SmartsheetFolderDelete = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetFolderExport = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** The format that the folder was exported. Notice that the same value "excel" is displayed either when exporting to Microsoft Excel or when exporting to Google Sheets. */
		formatType?: string | null;
	} | null;
};

export type SmartsheetFolderRename = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Old name of the folder. */
		oldName?: string | null;
		/** New name of the folder. */
		newName?: string | null;
	} | null;
};

export type SmartsheetFolderRequestBackup = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates whether attachments should be included in the recurring backup. The value is a string formatted boolean ("true" or "false"). */
		includeAttachments?: string | null;
		/** Indicates whether an email should be sent to the workspace's owner every time a recurring backup completes. The value is a string formatted boolean ("true" or "false"). */
		sendCompletionEmail?: string | null;
	} | null;
};

export type SmartsheetFolderSaveAsNew = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetFontFamily = {
	/** Name of the font family. */
	name?: string | null;
	/** Platform-independent traits of the font family. Contains one of the listed enum values. */
	traits?: Array<string> | null;
};

export type SmartsheetFormActivate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the form's sheet. */
		sheetId?: string | null;
	} | null;
};

export type SmartsheetFormCreate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Name of the form. */
		formName?: string | null;
		/** ID of the form's sheet. */
		sheetId?: string | null;
	} | null;
};

export type SmartsheetFormDeactivate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the form's sheet. */
		sheetId?: string | null;
	} | null;
};

export type SmartsheetFormDelete = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the form's sheet. */
		sheetId?: string | null;
	} | null;
};

export type SmartsheetFormUpdate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the form's sheet. */
		sheetId?: string | null;
	} | null;
};

/** Contains all of the lookup tables that the format descriptor indexes refer to. Here the examples show the formatting options, the default value is used to denote each option. For example, consider the following format table: `"format": ",,,,,,,,31,,,7,2,1,2,,"` It sets these options: -… */
export type SmartsheetFormatTables = {
	/** A format descriptor where each element describes the formats the Smartsheet Web app displays for format values that have not been set. Each value refers to an index of the following properties (that is, `fontFamily`, `fontSize, `bold`, and so on). */
	defaults?: string | null;
	/** Index 0 sets the font family. */
	fontFamily?: Array<SmartsheetFontFamily> | null;
	/** Index 1 sets the font size. */
	fontSize?: Array<string> | null;
	/** Index 2 toggles bold. */
	bold?: Array<string> | null;
	/** Index 3 toggles italics. */
	italic?: Array<string> | null;
	/** Index 4 toggles underline. */
	underline?: Array<string> | null;
	/** Index 5 toggles strikethrough. */
	strikethrough?: Array<string> | null;
	/** Index 6 sets horizontal text alignment. The "default" which is equivalent to "left". */
	horizontalAlign?: Array<string> | null;
	/** Index 7 sets vertical text alignment. The default setting is "default" which is equivalent to "top". */
	verticalAlign?: Array<string> | null;
	/** Index 8 sets the foreground color. The default is "#000000" (black). */
	colorForeground?: Array<string> | null;
	/** Index 9 sets the background color. The default is "#FFFFFF" (white). */
	colorBackground?: Array<string> | null;
	/** Index 10 sets the task bar color */
	colorTaskBar?: Array<string> | null;
	/** Index 11 sets the currency. */
	currency?: Array<SmartsheetCurrency> | null;
	/** Index 12 sets the number of significant decimal places to include. */
	decimalCount?: Array<string> | null;
	/** Index 13 toggles the thousands separator character. */
	thousandsSeparator?: Array<string> | null;
	/** Index 14 sets the number format. */
	numberFormat?: Array<string> | null;
	/** Index 15 toggles text wrap. */
	textWrap?: Array<string> | null;
	/** Index 16 sets the date format. */
	dateFormat?: Array<string> | null;
};

export type SmartsheetGenericResult = {
	/** Message that indicates the outcome of the request. (One of `SUCCESS` or `PARTIAL_SUCCESS`.) */
	message?: string | null;
	/** * '0' Success * '3' Partial Success of Bulk Operation */
	resultCode?: number | null;
};

export type SmartsheetGroup = {
	/** Group ID. */
	id?: number | null;
	/** Group name. */
	name?: string | null;
	/** Group description. */
	description?: string | null;
	/** Group owner’s email address. */
	owner?: string | null;
	/** Group owner's user ID. */
	ownerId?: number | null;
	createdAt?: SmartsheetTimestamp | null;
	modifiedAt?: SmartsheetTimestamp | null;
};

export type SmartsheetGroupMember = {
	/** Group member's user ID. */
	id?: number | null;
	/** Group member's email address. */
	email?: string | null;
	/** Group member's first name. */
	firstName?: string | null;
	/** Group member's last name. */
	lastName?: string | null;
	/** Group member's full name. */
	name?: string | null;
};

export type SmartsheetGroupAddMember = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the user that was added to the group. */
		memberUserId?: string | null;
	} | null;
};

export type SmartsheetGroupCreate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Name of the group. */
		groupName?: string | null;
	} | null;
};

export type SmartsheetGroupDelete = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetGroupDownloadSheetAccessReport = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetGroupRemoveMember = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the user that was removed from the group. */
		memberUserId?: string | null;
	} | null;
};

export type SmartsheetGroupRename = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Old name of the group. */
		oldName?: string | null;
		/** New name of the group. */
		newName?: string | null;
	} | null;
};

export type SmartsheetGroupTransferOwnership = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the former group owner. */
		oldOwnerUserId?: string | null;
		/** ID of the new group owner. */
		newOwnerUserId?: string | null;
	} | null;
};

export type SmartsheetGroupUpdate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetHyperlink = {
	/** If non-null, this hyperlink is a link to the report with this ID. */
	reportId?: number | null;
	/** If non-null, this hyperlink is a link to the sheet with this ID. */
	sheetId?: number | null;
	/** If non-null, this hyperlink is a link to the dashboard with this ID. */
	sightId?: number | null;
	/** When the hyperlink is a URL link, this property contains the URL value. When the hyperlink is a dashboard/report/sheet link (that is, dashboardId, reportId, or sheetId is non-null), this property contains the permalink to the dashboard, report, or sheet. */
	url?: string | null;
};

export type SmartsheetImage = {
	/** Alternate text for the image. */
	altText?: string | null;
	/** Original height (in pixels) of the uploaded image. */
	height?: number | null;
	/** Image ID. */
	id?: string | null;
	/** Original width (in pixels) of the uploaded image. */
	width?: number | null;
};

export type SmartsheetImageUrl = {
	/** Image ID. */
	imageId?: string | null;
	error?: SmartsheetError | null;
	/** Image height in pixels. */
	height?: number | null;
	/** Temporary URL that can be used to retrieve the image. This attribute can be present in a response but is never specified in a request. */
	url?: string | null;
	/** Image width in pixels. */
	width?: number | null;
};

export type SmartsheetImageUrlMap = {
	imageUrls?: Array<SmartsheetImageUrl> | null;
	/** Milliseconds before the URLs within imageUrls expire. */
	urlExpiresInMillis?: number | null;
};

export type SmartsheetImageWidgetContent = {
	type?: string | null;
	/** The image private ID. */
	privateId?: string | null;
	/** Name of the image file. */
	fileName?: string | null;
	/** Describes how the image occupies the available space of its widget. * ACTUAL_SIZE - Uses the original image width and height dimensions. * FILL - Scales the image to maintain its aspect ratio while filling its entire widget. If the image aspect ratio does not match the aspect ratio of its… */
	fit?: string | null;
	/** Format descriptor. Follows the pattern in FormatTables. */
	format?: string | null;
	height?: number | null;
	hyperlink?: SmartsheetWidgetHyperlink | null;
	/** Indicates whether there is margin between the image and its widget borders. * MARGIN - Default value for existing image widgets where this property has not been explicitly set. * NO_MARGIN - Default value for new image widgets. */
	margin?: string | null;
	/** Original width of the image in pixels. */
	width?: number | null;
};

export type SmartsheetIndexResult = {
	/** The current page in the full result set that the data array represents. NOTE when a page number greater than totalPages is requested, the last page is instead returned. */
	pageNumber?: number | null;
	/** The number of items in a page. Omitted if there is no limit to page size (and hence, all results are included). Unless otherwise specified, this defaults to 100 for most endpoints. */
	pageSize?: number | null;
	/** The total number of pages in the full result set. */
	totalPages?: number | null;
	/** The total number of items in the full result set. */
	totalCount?: number | null;
};

export type SmartsheetIndexResultUnknownPages = {
	/** The current page in the full result set that the data array represents. NOTE when a page number greater than totalPages is requested, the last page is instead returned. */
	pageNumber?: number | null;
	/** The number of items in a page. Omitted if there is no limit to page size (and hence, all results are included). Unless otherwise specified, this defaults to 100 for most endpoints. */
	pageSize?: number | null;
	/** If the data field value is not empty, returns a static value of -1. When you reach the first empty page after the end of the result set, then all four fields are set with a static value of “0”. */
	totalPages?: number | null;
	/** If the data field value is not empty, returns a static value of -1. When you reach the first empty page after the end of the result set, then all four fields are set with a static value of “0”. */
	totalCount?: number | null;
};

export type SmartsheetItemResult = SmartsheetGenericResult & {
	/** Array of BulkItemFailure objects which represents the items that failed to be added or updated. See [Bulk operations > Partial success](/api/smartsheet/guides/advanced-topics/scalability-options) for more information. Applicable only for bulk operations that support partial success. */
	failedItems?: Array<SmartsheetBulkItemFailure> | null;
};

/** A token that is used to retrieve the next page of results when passed as the `lastKey` query parameter. This value will be absent when there are no further pages. */
export type SmartsheetLastKey = string;

export type SmartsheetLegend = {
	location?: string | null;
	/** The format descriptor (see [Formatting](/api/smartsheet/guides/advanced-topics/cell-formatting)). Only returned if the legend has a non-default format applied to it. */
	legendFormat?: string | null;
	legendFont?: SmartsheetDashboardFont | null;
};

export type SmartsheetLicenseRequestsDeclineLicense = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user who requested the license. If the email cannot be retrieved from the database, the event is published without this field (empty map) */
		userEmail?: string | null;
	} | null;
};

export type SmartsheetLicenseRequestsGrantLicense = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user who requested the license. If the email cannot be retrieved from the database, the event is published without this field (empty map) */
		userEmail?: string | null;
	} | null;
};

/** MiniUser Object */
export type SmartsheetMiniUser = {
	email?: string | null;
	name?: string | null;
};

/** A system-populated column that identifies the user who last modified each row. > **Note:** A sheet has at most, one of these columns. */
export type SmartsheetModifiedByColumn = SmartsheetColumnBase & {
	/** If specified, the contact represents the user who created the row or last modified it. */
	systemColumnType?: string | null;
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** A system-populated column of datetime values representing each row's last modification datetime. */
export type SmartsheetModifiedDateColumn = SmartsheetColumnBase & {
	/** The system row modification datetime type. */
	systemColumnType?: string | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** A column of predefined contacts from which you can choose multiple for each cell. */
export type SmartsheetMultiContactListColumn = SmartsheetColumnBase & {
	contactOptions?: SmartsheetContactOptions | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** Object containing a list of contacts. If you want to make the cell empty, set this to `null`. */
export type SmartsheetMultiContactObjectValue = {
	objectType?: string | null;
	/** List of contacts. If you want to make the cell empty, set `objectValue` to `null` rather than `objectValue.values`; setting `objectValue.values` to `null` results in an error. */
	values?: Array<SmartsheetContactObjectValue> | null;
};

/** A column of predefined values from which you can choose multiple for each cell. */
export type SmartsheetMultiDropdownListColumn = SmartsheetColumnBase & {
	/** A formula that returns a string value that matches a combination of the symbol options exactly, and include new line separators between multiple values. For example: =JOIN(Range1@row:Range3@row, CHAR(10)) **Important:** To match multiple symbol option values, the return string must use a new… */
	formula?: string | null;
	/** An array of the options available to use in the column. A cell value in this column can contain any number of these options. */
	options?: Array<string> | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** Object containing a list of strings to choose from. If you want to make the cell empty, set this to `null`. */
export type SmartsheetMultiPicklistObjectValue = {
	objectType?: string | null;
	/** List of strings to choose from. If you want to make the cell empty, set `objectValue` to `null` rather than `objectValue.values`; setting `objectValue.values` to `null` results in an error. */
	values?: Array<string> | null;
};

export type SmartsheetMultiRowEmail = SmartsheetRowEmail & {
	/** The Ids of rows to be included. */
	rowIds?: Array<number> | null;
};

export type SmartsheetPaginatedChildrenListItem = {
	/** Resource ID. */
	id?: number | null;
	/** Resource name. */
	name?: string | null;
	/** URL to the resource in Smartsheet. */
	permalink?: string | null;
	createdAt?: SmartsheetTimestamp2 | null;
	modifiedAt?: SmartsheetTimestamp2 | null;
	accessLevel?: SmartsheetAccessLevel | null;
	/** The type of the child resource */
	resourceType?: string | null;
};

/** Paginated response object containing an array of asset references. Call again with the `lastKey` query parameter to retrieve the next page of results. */
export type SmartsheetPaginatedChildrenResponse = {
	/** Array of assets of the requested type in this folder. */
	data?: Array<
		SmartsheetPaginatedChildrenListItem | SmartsheetPaginatedFolderListItem
	> | null;
	lastKey?: SmartsheetLastKey | null;
};

export type SmartsheetPaginatedFolderListItem = {
	/** Resource ID. */
	id?: number | null;
	/** Resource name. */
	name?: string | null;
	/** URL to the resource in Smartsheet. */
	permalink?: string | null;
	createdAt?: SmartsheetTimestamp2 | null;
	modifiedAt?: SmartsheetTimestamp2 | null;
	/** The type of the resource */
	resourceType?: string | null;
};

export type SmartsheetPathFolderResponse = SmartsheetPathWorkspace &
	SmartsheetPathFoldersOnly;

export type SmartsheetPathFoldersOnly =
	| {
			folders?: Array<{
				/** Folder ID. */
				id?: number | null;
				/** Folder name. */
				name?: string | null;
				/** URL that represents a direct link to the folder in Smartsheet. */
				permalink?: string | null;
			}> | null;
	  }
	| {
			/** Array of a single folder on the path from the asset to its workspace. */
			folders?: Array<
				{
					/** Folder ID. */
					id?: number | null;
					/** Folder name. */
					name?: string | null;
					/** URL that represents a direct link to the folder in Smartsheet. */
					permalink?: string | null;
				} & SmartsheetPathFoldersOnly
			> | null;
	  };

export type SmartsheetPathFoldersOrReports =
	| {
			reports?: Array<{
				/** Report ID. */
				id?: number | null;
				/** Report name. */
				name?: string | null;
				/** URL that represents a direct link to the report in Smartsheet. */
				permalink?: string | null;
				createdAt?: string | null;
				modifiedAt?: string | null;
				accessLevel?: (SmartsheetAccessLevel & SmartsheetJsonValue) | null;
			}> | null;
	  }
	| {
			/** Array of a single folder on the path from the asset to its workspace. */
			folders?: Array<
				{
					/** Folder ID. */
					id?: number | null;
					/** Folder name. */
					name?: string | null;
					/** URL that represents a direct link to the folder in Smartsheet. */
					permalink?: string | null;
				} & SmartsheetPathFoldersOrReports
			> | null;
	  };

export type SmartsheetPathFoldersOrSheets =
	| {
			sheets?: Array<{
				/** Sheet ID. */
				id?: number | null;
				/** Sheet name. */
				name?: string | null;
				/** URL that represents a direct link to the sheet in Smartsheet. */
				permalink?: string | null;
				createdAt?: string | null;
				modifiedAt?: string | null;
				accessLevel?: (SmartsheetAccessLevel & SmartsheetJsonValue) | null;
			}> | null;
	  }
	| {
			/** Array of a single folder on the path from the asset to its workspace. */
			folders?: Array<
				{
					/** Folder ID. */
					id?: number | null;
					/** Folder name. */
					name?: string | null;
					/** URL that represents a direct link to the folder in Smartsheet. */
					permalink?: string | null;
				} & SmartsheetPathFoldersOrSheets
			> | null;
	  };

export type SmartsheetPathFoldersOrSights =
	| {
			sights?: Array<{
				/** Sight ID. */
				id?: number | null;
				/** Sight name. */
				name?: string | null;
				/** URL that represents a direct link to the sight in Smartsheet. */
				permalink?: string | null;
				createdAt?: string | null;
				modifiedAt?: string | null;
				accessLevel?: (SmartsheetAccessLevel & SmartsheetJsonValue) | null;
			}> | null;
	  }
	| {
			/** Array of a single folder on the path from the asset to its workspace. */
			folders?: Array<
				{
					/** Folder ID. */
					id?: number | null;
					/** Folder name. */
					name?: string | null;
					/** URL that represents a direct link to the folder in Smartsheet. */
					permalink?: string | null;
				} & SmartsheetPathFoldersOrSights
			> | null;
	  };

export type SmartsheetPathReportResponse = SmartsheetPathWorkspace &
	SmartsheetPathFoldersOrReports;

export type SmartsheetPathSheetResponse = SmartsheetPathWorkspace &
	SmartsheetPathFoldersOrSheets;

export type SmartsheetPathSightResponse = SmartsheetPathWorkspace &
	SmartsheetPathFoldersOrSights;

export type SmartsheetPathWorkspace = {
	/** Workspace ID. */
	id?: number | null;
	/** Workspace name. */
	name?: string | null;
	/** URL that represents a direct link to the workspace in Smartsheet. */
	permalink?: string | null;
	accessLevel?: (SmartsheetAccessLevel & SmartsheetJsonValue) | null;
};

/** This column tracks each row's progress in terms of percentage complete. - general description > **Important:** This column type is for *dependency-enabled project sheets only*. > > For details on dependency-enabled projects and Gantt view, refer to <a… */
export type SmartsheetPercentCompleteColumn = SmartsheetColumnBase & {
	/** This property is only present for dependency-enabled project sheets. For details on Gantt view, refer to <a href="https://help.smartsheet.com/articles/765675-work-with-gantt-chart" target="_blank" rel="noopener noreferrer">Create and work with a Gantt view</a>. For details on workload tracking… */
	tags?: Array<string> | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

export type SmartsheetPlanWebhook = SmartsheetWebhookCoreAttributes & {
	/** Array of patterns for matching plan event types. Can contain either '\*.\*' (all events) and/or 'user.seatType.updated' (to monitor user seat type changes). */
	events?: Array<string> | null;
	/** The type of object (that is, `plan`) whose events this webhook is subscribed to. */
	scope?: string | null;
	/** ID of the plan whose events this webhook is subscribed to. After creating a webhook, this value is immutable. **Note:** You can access a plan's ID in the Admin Center UI by clicking on your profile icon in the top-right corner. See the <a… */
	scopeObjectId?: number | null;
	/** The webhook's status. See [Webhook Status](/api/smartsheet/guides/webhooks/webhook-status) for details. */
	status?: string | null;
	/** Webhook version. Currently, the only supported value is 1. This attribute is intended to ensure backward compatibility as new webhook functionality is released. For example, a webhook with a version of 1 is guaranteed to always be sent callback objects that are compatible with the version 1… */
	version?: number | null;
	/** A set of custom headers that your webhook sends in all requests to your callback URL, where each key-value pair represents a header name and its corresponding value. This can be useful for passing authentication tokens or other information that your application needs to process the webhook… */
	customHeaders?: Record<string, string> | null;
};

export type SmartsheetPolicyDataEgressActivate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Policy name */
		name?: string | null;
		/** Array notation string of restricted actions */
		restrictedActions?: string | null;
		/** Array notation string of asset types */
		scope?: string | null;
	} | null;
};

export type SmartsheetPolicyDataEgressCreate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Human-readable policy name */
		name?: string | null;
		/** Comma-separated list in array notation, e.g., "[EXPORT, SAVE_AS_NEW]". Valid actions: EXPORT, PUBLISH, SAVE_AS_NEW, SAVE_AS_TEMPLATE */
		restrictedActions?: string | null;
		/** Comma-separated list of asset types in array notation, e.g., "[sheets, reports]". Valid types: sheets, reports, dashboards, dynamicviews */
		scope?: string | null;
	} | null;
};

export type SmartsheetPolicyDataEgressDeactivate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Policy name */
		name?: string | null;
		/** Array notation string of restricted actions */
		restrictedActions?: string | null;
		/** Array notation string of asset types */
		scope?: string | null;
	} | null;
};

export type SmartsheetPolicyDataEgressDelete = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Name of deleted policy */
		name?: string | null;
		/** Array notation string of restricted actions that were in effect */
		restrictedActions?: string | null;
		/** Array notation string of asset types that were covered */
		scope?: string | null;
		/** Whether the policy was disabled at time of deletion */
		isDisabled?: boolean | null;
	} | null;
};

export type SmartsheetPolicyDataEgressUpdate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Policy name */
		name?: string | null;
		/** Array notation string of restricted actions */
		restrictedActions?: string | null;
		/** Array notation string of asset types */
		scope?: string | null;
		/** Whether the policy is disabled */
		isDisabled?: boolean | null;
	} | null;
};

export type SmartsheetPolicyDataRetentionActivate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Array notation string of asset types subject to retention policy */
		scope?: string | null;
	} | null;
};

export type SmartsheetPolicyDataRetentionCreate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Comma-separated list in array notation, e.g., "[sheets, reports]". Valid types: sheets, reports, dashboards */
		scope?: string | null;
		/** Whether the policy is created in disabled state */
		isDisabled?: boolean | null;
	} | null;
};

export type SmartsheetPolicyDataRetentionDeactivate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Array notation string of asset types */
		scope?: string | null;
	} | null;
};

export type SmartsheetPolicyDataRetentionUpdate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Array notation string of asset types */
		scope?: string | null;
		/** Current disabled state */
		isDisabled?: boolean | null;
	} | null;
};

export type SmartsheetPolicySafeSharingActivate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
	} | null;
};

export type SmartsheetPolicySafeSharingAddRequestForm = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Current policy activation state */
		isDisabled?: boolean | null;
	} | null;
};

export type SmartsheetPolicySafeSharingDeactivate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
	} | null;
};

export type SmartsheetPredecessor = {
	/** The ID of the predecessor row. */
	rowId?: number | null;
	/** Type of the predecessor: * FF (Finish-to-Finish) - finish at the same time the predecessor finishes. * FS (Finish-to-Start) - start after the predecessor finishes. * SF (Start-to-Finish) - finish before the predecessor starts. * SS (Start-to-Start) - start at the same time the predecessor starts. */
	type?: string | null;
	/** True if this predecessor is in the critical path. */
	inCriticalPath?: boolean | null;
	/** True if the row referenced by rowId is not a valid row in this sheet, or there is a circular reference (displayed in the Smartsheet app as "#REF") Omitted if false. */
	invalid?: boolean | null;
	lag?: SmartsheetDuration | null;
	/** The row number of the predecessor row. Omitted if invalid is true. */
	rowNumber?: number | null;
};

/** This column specifies zero or more rows on which the current row depends. > **Important:** This column type is for *dependency-enabled project sheets only*. > > For details on dependency-enabled projects and Gantt view, refer to <a… */
export type SmartsheetPredecessorColumn = SmartsheetColumnBase & {
	tags?: Array<string> | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** Object containing a list of references to rows on which the current row depends */
export type SmartsheetPredecessorList = {
	objectType?: string | null;
	/** List of references to rows on which the current row depends */
	predecessors?: Array<SmartsheetPredecessor> | null;
};

export type SmartsheetProfileImage = {
	/** Unique image ID. */
	imageId?: string | null;
	/** Image height. */
	height?: number | null;
	/** Image width. */
	width?: number | null;
};

/** Represents the project settings dependencies for a specific sheet. Project settings may be updated on sheets that the user has editor access. */
export type SmartsheetProjectSettings = {
	/** Length of a workday for a project sheet. */
	lengthOfDay?: number | null;
	/** Non-working days for a project sheet. */
	nonWorkingDays?: Array<string> | null;
	workingDays?: Array<string> | null;
};

/** Object containing zero or more media items, including images, videos, and documents, for review, editing, or approval. */
export type SmartsheetProof = {
	/** Proof ID of the proof version. */
	id?: number | null;
	/** Proof ID of the original proof version. */
	originalId?: number | null;
	/** Proof name. This is the same as primary column value. If the primary column value is empty, name is empty. */
	name?: string | null;
	/** File type for the proof version. */
	type?: string | null;
	/** If `type=DOCUMENT`, then this indicates the type of file, such as PDF. */
	documentType?: string | null;
	/** URL to review a proofing request. */
	proofRequestUrl?: string | null;
	/** The version number of the proof. */
	version?: number | null;
	lastUpdatedAt?: SmartsheetTimestamp | null;
	/** `User` object containing `name` and `email` of the user who last updated the proof. */
	lastUpdatedBy?: SmartsheetMiniUser | null;
	/** Indicates whether the proof is completed. */
	isCompleted?: boolean | null;
	/** Array of Attachment objects. Only returned if the include query string parameter contains attachments. */
	attachments?: Array<SmartsheetAttachment> | null;
	/** Array of Discussion objects. Only returned if the include query string parameter contains discussions. */
	discussions?: Array<SmartsheetDiscussion> | null;
};

export type SmartsheetProofRequest = SmartsheetProofRequestBody & {
	/** Proof request ID. */
	id?: number | null;
	/** Proof ID of the original proof. */
	proofId?: number | null;
	/** `User` object containing `name` and `email` of the sender. */
	sentBy?: SmartsheetMiniUser | null;
	sentAt?: SmartsheetTimestamp | null;
	/** Indicates whether the description is downloadable. */
	isDownloadable?: boolean | null;
	/** Proof request status. */
	status?: string | null;
};

export type SmartsheetProofRequestAction = {
	/** `User` object containing `name` and `email` of the user performing the action. */
	user?: SmartsheetMiniUser | null;
	/** Proof request action status. */
	actionStatus?: string | null;
};

export type SmartsheetProofRequestBody = SmartsheetEmail & {
	/** Whether the description is downloadable. */
	isDownloadable?: boolean | null;
};

/** This column provides a predefined list of contacts from which you can choose a task's assigned resource. > **Important:** This column type is only for *dependency-enabled project sheets that use Resource Management*. > > For details on workload tracking and Resource Management, see <a… */
export type SmartsheetRMAssignedResourceContactColumn = SmartsheetColumnBase & {
	/** An array of contacts available to use in the column. A cell value in this column can contain one contact. */
	options?: Array<string> | null;
	/** This property is only present for dependency-enabled project sheets. */
	tags?: Array<string> | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** This column represents a resource assigned to each task (row). > **Important:** This column type is only for *dependency-enabled project sheets that use Resource Management*. > > For details on workload tracking and Resource Management, see <a… */
export type SmartsheetRMAssignedResourceTextColumn = SmartsheetColumnBase & {
	/** Returned only if the column is the Primary Column (value = **true**). */
	primary?: boolean | null;
	/** This property is only present for dependency-enabled project sheets. */
	tags?: Array<string> | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** This column specifies how much of a person's (or placeholder's) time can be allotted to a project assignment (task). > **Important:** This column type is only for *dependency-enabled project sheets that use Resource Management*. > > For details on workload tracking and Resource Management, see… */
export type SmartsheetRMPercentAllocationColumn = SmartsheetColumnBase & {
	/** This property is only present for dependency-enabled project sheets. For details on Gantt view, refer to <a href="https://help.smartsheet.com/articles/765675-work-with-gantt-chart" target="_blank" rel="noopener noreferrer">Create and work with a Gantt view</a>. For details on workload tracking… */
	tags?: Array<string> | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** Specifies the recipient of an email. The recipient may be either an individual or a group. To specify an individual, set the email attribute; to specify a group, set the groupId attribute. Either email and groupId may be set, but not both. */
export type SmartsheetRecipient =
	| SmartsheetRecipientIndividual
	| SmartsheetRecipientGroup;

/** Specifies the recipient of an [Email](/api/smartsheet/openapi/schemas/email). The recipient may be either an individual or a group. To specify an individual, set the `email` attribute; to specify a group, set the `groupId` attribute. Either **email** and `groupId` may be set, but not both. */
export type SmartsheetRecipientGroup = {
	/** The ID of a group recipient. */
	groupId?: number | null;
};

/** Specifies the recipient of an [Email](/api/smartsheet/openapi/schemas/email). The recipient may be either an individual or a group. To specify an individual, set the `email` attribute; to specify a group, set the `groupId` attribute. Either `email` and `groupId` may be set, but not both. */
export type SmartsheetRecipientIndividual = {
	/** The email address of an individual recipient. */
	email?: string | null;
};

export type SmartsheetReport = {
	/** The report's unique identifier. */
	id?: number | null;
	/** The report's name. */
	name?: string | null;
	/** The number of rows in the report. */
	totalRowCount?: number | null;
	accessLevel?: SmartsheetAccessLevel | null;
	/** Array of enum strings (see [Attachment.attachmentType](/api/smartsheet/openapi/attachments) indicating the allowable attachment options for the current user and report. */
	effectiveAttachmentOptions?: Array<string> | null;
	/** Indicates whether "Gantt View" is enabled. */
	ganttEnabled?: boolean | null;
	/** If true,images can be uploaded to the report's cells. */
	cellImageUploadEnabled?: boolean | null;
	/** The workspace in which the report resides. */
	workspace?: {
		/** Workspace ID. */
		id?: number | null;
		/** Workspace name. */
		name?: string | null;
	} | null;
	/** URL that represents a direct link to this item in Smartsheet. */
	permalink?: string | null;
	createdAt?: SmartsheetTimestamp | null;
	modifiedAt?: SmartsheetTimestamp | null;
	columns?: Array<SmartsheetReportColumn> | null;
	rows?: Array<SmartsheetReportRow> | null;
	/** If true, this is a sheet summary report; otherwise, it's a row report. */
	isSummaryReport?: boolean | null;
};

export type SmartsheetReportCell = {
	/** The ID of the column that the cell is located in. */
	columnId?: number | null;
	/** This property refers to the cell's parent column in the report, while the `columnId` property refers to the cell's parent column in its originating source sheet. */
	virtualColumnId?: number | null;
	/** A string, number, or a Boolean value -- depending on the cell type and the data in the cell. Cell values larger than 4000 characters are silently truncated. An empty cell returns no value. */
	value?: (string | number | boolean) | null;
	/** Visual representation of cell contents, as presented to the user in the UI. */
	displayValue?: string | null;
};

export type SmartsheetReportColumn = SmartsheetReportColumnIdentifier &
	SmartsheetReportColumnAttributes;

export type SmartsheetReportColumnAttributes = {
	/** The virtual ID of this report column. */
	virtualId?: number | null;
	/** Column index or position. This number is zero-based. Indicates the position of the column in the generated report. */
	index?: number | null;
	/** Indicates whether the column is hidden. */
	hidden?: boolean | null;
	/** * `0`: CONTACT_LIST, PICKLIST, or TEXT_NUMBER. * `1`: MULTI_CONTACT_LIST. * `2`: MULTI_PICKLIST. */
	version?: number | null;
	/** Display width of the column in pixels. */
	width?: number | null;
	/** Indicates whether validation has been enabled for the column (value = **true**). */
	validation?: boolean | null;
	autoNumberFormat?: (SmartsheetAutoNumberFormat & SmartsheetJsonValue) | null;
};

export type SmartsheetReportColumnIdentifier =
	SmartsheetAbstractReportColumnIdentifier & {
		/** Set this to `true` to match the primary column. */
		primary?: boolean | null;
	};

/** An object for matching a source sheet column for a report. It requires one of: - [`type`, `title`] for **regular columns** - [`type`, `systemColumnType`] for **system columns** - [`type=TEXT_NUMBER`, `primary=true`] for the **primary column** - [`type=TEXT_NUMBER`, `sheetNameColumn=true`] for… */
export type SmartsheetReportColumnIdentifierVariants =
	SmartsheetReportColumnIdentifier;

/** The report definition contains `filters`, `grouping` and `sorting` properties of the report. **Note:** When groupingCriteria is defined the primary column of the report will move to the index 0 when it is first rendered by the app. */
export type SmartsheetReportDefinition = {
	filters?: SmartsheetReportFilterExpression | null;
	/** List of report grouping criteria. */
	groupingCriteria?: Array<SmartsheetReportGroupingCriterion> | null;
	/** List of report summarizing criteria. */
	summarizingCriteria?: Array<SmartsheetReportSummarizingCriterion> | null;
	/** List of report sorting criteria. */
	sortingCriteria?: Array<SmartsheetReportSortingCriterion> | null;
};

/** An expression to filter on report columns. It is a recursive object that allows at most three levels. It must include `operator` and at least one of the following: `criteria` or `nestedCriteria` Here is a two-level example: ```json { "operator": "OR", "nestedCriteria": [ { "operator": "AND",… */
export type SmartsheetReportFilterExpression = {
	/** The boolean operator to apply to the list of `criteria` and `nestedCriteria`. */
	operator?: string | null;
	/** A recursive list of report filter expressions. Each item is joined to the filter expression with the AND/OR operator defined on this level. */
	nestedCriteria?: Array<SmartsheetReportFilterExpression> | null;
	/** Criteria objects specifying custom criteria against which to match cell values. Each item is joined to the filter expression with the AND/OR operator defined on this level. */
	criteria?: Array<{
		column?: SmartsheetReportColumnIdentifierVariants | null;
		/** Condition operator. */
		operator?: string | null;
		/** List of filter values. */
		values?: Array<
			| string
			| null
			| number
			| SmartsheetDateObjectValue
			| SmartsheetCurrentUserObjectValue
		> | null;
	}> | null;
};

/** Report grouping criterion. */
export type SmartsheetReportGroupingCriterion = {
	column?: SmartsheetReportColumnIdentifierVariants | null;
	/** Sorting direction within the group. */
	sortingDirection?: string | null;
	/** Indicates whether the group is expanded in the UI. */
	isExpanded?: boolean | null;
};

export type SmartsheetReportPublish = {
	/** Indicates who can access the 'Read-Only Full' view of the published report: * If **ALL**, it is available to anyone who has the link. * If **ORG**, it is available only to members of the report owner's Smartsheet organization account. * If **SHARED**, it is available only to users shared to the… */
	readOnlyFullAccessibleBy?: string | null;
	/** Indicates which view the user has set for a read-only, default view of the published report. Must be one of the following values: **CALENDAR**, **CARD**, or **GRID**. */
	readOnlyFullDefaultView?: string | null;
	/** (Required) If **true**, a rich version of the report is published with the ability to download row attachments and discussions. */
	readOnlyFullEnabled?: boolean | null;
	/** **Deprecated** Indicates whether the left nav toolbar is displayed. The default, or **true**, is to display the toolbar. If **false**, hides the toolbar. */
	readOnlyFullShowToolbar?: boolean | null;
	/** URL for 'Read-Only Full' view of the published report. Only returned in a response if **readOnlyFullEnabled** = **true**. */
	readOnlyFullUrl?: string | null;
};

export type SmartsheetReportRow = {
	/** Row ID. */
	id?: number | null;
	/** The ID of the sheet from which the row originates. */
	sheetId?: number | null;
	/** Row number within the report. */
	rowNumber?: number | null;
	/** Sibling ID. */
	siblingId?: number | null;
	/** Indicates whether the row is locked. */
	locked?: boolean | null;
	/** Indicates whether the row is locked for the requesting user. */
	lockedForUser?: boolean | null;
	/** Indicates whether the row is expanded or collapsed. */
	expanded?: boolean | null;
	accessLevel?: SmartsheetAccessLevel | null;
	createdAt?: SmartsheetTimestamp | null;
	modifiedAt?: SmartsheetTimestamp | null;
	dataModifiedAt?: SmartsheetTimestamp | null;
	/** Cells belonging to the row. */
	cells?: Array<SmartsheetReportCell> | null;
	proof?: SmartsheetProof | null;
};

/** An object representing a sheet or workspace with ties to a report's scope. */
export type SmartsheetReportScope = {
	/** The asset's type. */
	assetType?: string | null;
	/** The ID of the asset according to its `assetType`. */
	assetId?: number | null;
};

/** Report sorting criterion. */
export type SmartsheetReportSortingCriterion = {
	column?: SmartsheetReportColumnIdentifierVariants | null;
	/** Sorting direction. */
	sortingDirection?: string | null;
};

/** Report summarizing criterion. */
export type SmartsheetReportSummarizingCriterion = {
	column?: SmartsheetReportColumnIdentifierVariants | null;
	/** Type of aggregation. */
	aggregationType?: string | null;
};

export type SmartsheetReportWidgetContent = {
	type?: string | null;
	/** Report ID denoting container source. */
	reportId?: number | null;
	/** HTMl snippet to render report. */
	htmlContent?: string | null;
	/** The hex color. */
	backgroundColor?: string | null;
	hyperlink?: SmartsheetWidgetHyperlink | null;
};

export type SmartsheetReportAddShare = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates the access level granted to the group or user. Note that this access level represents the access level granted by this specific sharing action; it is not the group or user's effective access level for the report. */
		accessLevel?: string | null;
		/** ID of the user that was added to the report's sharing list. (Specific to share to user actions) */
		userId?: string | null;
		/** ID of the group that was added to the report's sharing list. (Specific to share to group actions) */
		groupId?: string | null;
	} | null;
};

export type SmartsheetReportAddShareMember = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates the access level granted to the user. Note that this access level represents the access level that has been granted to the user via group membership; it is not the user's effective access level for the report. */
		accessLevel?: string | null;
		/** ID of the user that was added to the group. */
		userId?: string | null;
		/** ID of the group the user was added to. */
		groupId?: string | null;
		/** ID of the workspace that the group is shared to. (Specific to cases where the report is shared to the group via a workspace's sharing list) */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetReportAddWorkspaceShare = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates the access level granted to the group or user. Note that this access level represents the access level granted by this specific sharing action; it is not the group or user's effective access level for the report. */
		accessLevel?: string | null;
		/** ID of the user that the workspace was shared to. (Specific to share to user actions) */
		userId?: string | null;
		/** ID of the group that the workspace was shared to. (Specific to share to group actions) */
		groupId?: string | null;
		/** ID of the workspace that was shared to the group or user. */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetReportCreate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Name of the new report. */
		reportName?: string | null;
		/** ID of report that was copied to create the new report. (Only included if the report was created as a result of a *copy* or *save as new*) */
		sourceObjectId?: string | null;
		/** ID of the global template that was used to create the new report (Only included if the report was created using a global template. "New Blank Report" is a global template) */
		sourceGlobalTemplateId?: string | null;
		/** Type of object used to create the new report. */
		sourceType?: string | null;
	} | null;
};

export type SmartsheetReportDelete = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetReportExport = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** The format that the report was exported in "png_gantt" (gantt image), "mspdi" (Microsoft Project), "excel", or "pdf". */
		formatType?: string | null;
	} | null;
};

export type SmartsheetReportLoad = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetReportMove = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the destination folder for the move event. (Specific to actions where the report was moved to a different folder). */
		newParentContainerId?: string | null;
		/** ID of the parent container of the report. (Specific to move events where a folder containing the report is moved to a folder in a different workspace, indicates that the report has moved to a new workspace but is still within the same folder) */
		parentContainerId?: string | null;
		/** Name of the destination folder for the move event. (Specific to actions where the report was moved to a different folder). */
		folderName?: string | null;
		/** ID of the workspace the report is currently in. If the move was between two workspaces the `workspaceId` will be the ID of the destination workspace. */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetReportPurge = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetReportRemoveShare = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the user that was added to the report's sharing list. (Specific to share to user actions) */
		userId?: string | null;
		/** ID of the group that was added to the report's sharing list. (Specific to share to group actions) */
		groupId?: string | null;
	} | null;
};

export type SmartsheetReportRemoveShareMember = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of user that was removed from the group. */
		userId?: string | null;
		/** ID of the group that the user was removed from. */
		groupId?: string | null;
		/** ID of the workspace that the group is shared to. (Specific to cases where the report is shared to the group via a workspace's sharing list) */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetReportRemoveWorkspaceShare = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the user that was removed from the workspace. (Specific to remove share from user actions) */
		userId?: string | null;
		/** ID of the group that was removed from the workspace. (Specific to remove share from group actions) */
		groupId?: string | null;
		/** ID of the workspace the group or user was removed from. */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetReportRename = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** New name of the report. */
		newName?: string | null;
		/** Previous name of the report. */
		oldName?: string | null;
	} | null;
};

export type SmartsheetReportRestore = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetReportSaveAsNew = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetReportSendAsAttachment = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Single email address either of a user explicitly included in the recipient list or of the sender (when *CC sender* is requested). (This property is included only if the `recipientGroupId` property below isn't included) */
		recipientEmail?: string | null;
		/** Single ID of a user group explicitly included in the recipient list. (This property is included only if the `recipientEmail` property above isn't included) */
		recipientGroupId?: string | null;
		/** The format in which the report was sent. */
		formatType?: string | null;
	} | null;
};

export type SmartsheetReportTransferOwnership = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the former owner. */
		oldUserId?: string | null;
		/** New access level of the former owner: `"ADMIN"`. */
		oldAccessLevel?: string | null;
		/** ID of the new owner. */
		newUserId?: string | null;
		/** New access level of the new owner: `"OWNER"`. */
		newAccessLevel?: string | null;
	} | null;
};

export type SmartsheetReportUpdate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetResult = SmartsheetItemResult & {
	/** New version of the sheet. Applicable only for operations which update sheet data. */
	version?: number | null;
};

export type SmartsheetRichTextWidgetContent = {
	type?: string | null;
	/** The widget contents as HTML. The Rich Text widget supports the following subset of HTML tags and CSS Styles. HTML: * a - hyperlink * br - line break * li - list item * ol - ordered list * p - paragraph * span - section of the document * ul - unordered list CSS: * color * font-family * font-size… */
	htmlContent?: string | null;
};

export type SmartsheetRow = {
	/** Row ID. */
	id?: number | null;
	/** Identifies the row immediately above this row, if one exists. If you use this property as the only location specifier in a write operation, this row is placed immediately below the `siblingId` row. If you include this property and an `above` property in a write operation, this row is placed… */
	siblingId?: number | null;
	/** Identifies a row that is the hierarchical parent of this row, if one exists. If you use this property as the only location specifier in a write operation, this row becomes the child row immediately below the `parentId` row. If you include this property and a `toBottom` property in a write… */
	parentId?: number | null;
	/** Places the row at the top of the sheet. This property can't be used with a `siblingId` property. */
	toTop?: boolean | null;
	/** Use this property with a `parentId` property to make this row the last child below the `parentId` row. */
	toBottom?: boolean | null;
	/** Use this property with a `siblingId` to place this row immediately above the `siblingId` row. */
	above?: boolean | null;
	/** Attachments on row. Only returned if the include query string parameter contains `attachments`. */
	attachments?: Array<SmartsheetAttachment> | null;
	/** Cells belonging to the row. */
	cells?: Array<SmartsheetCell> | null;
	/** Columns of row. Only returned if the include query string parameter contains `columns`. */
	columns?: Array<SmartsheetColumn> | null;
	/** Describes this row's conditional format. Only returned if the include query string parameter contains `format` and this row has a conditional format applied. */
	conditionalFormat?: string | null;
	createdAt?: SmartsheetTimestamp | null;
	/** User object containing name and email of the creator of this row. */
	createdBy?: SmartsheetMiniUser | null;
	/** Discussions on the row. Only returned if the include query string parameter contains `discussions`. */
	discussions?: Array<SmartsheetDiscussion> | null;
	proof?: SmartsheetProof | null;
	/** Indicates if the row is filtered out by a column filter. Only returned if the include query string parameter contains `filters`. */
	filteredOut?: boolean | null;
	/** Format descriptor. Only returned if the include query string parameter contains `format` and this row has a non-default format applied. Refer to [Cell formatting](/api/smartsheet/guides/advanced-topics/cell-formatting), for format descriptor details. */
	format?: string | null;
	/** Only returned, with a value of true, if the sheet is a project sheet with dependencies enabled and this row is in the critical path. */
	inCriticalPath?: boolean | null;
	/** Indicates whether the row is locked. */
	locked?: boolean | null;
	/** Indicates whether the row is locked for the requesting user. */
	lockedForUser?: boolean | null;
	modifiedAt?: SmartsheetTimestamp | null;
	/** User object containing name and email of the last person to modify this row. */
	modifiedBy?: SmartsheetMiniUser | null;
	/** URL that represents a direct link to the row in Smartsheet. Only returned if the include query string parameter contains `rowPermalink`. */
	permaLink?: string | null;
	/** Row number within the sheet. */
	rowNumber?: number | null;
};

export type SmartsheetRowEmail = SmartsheetEmail & {
	/** The ID of the columns to be included. */
	columnIds?: Array<number> | null;
	/** Indicates whether to include attachments in the email. */
	includeAttachments?: boolean | null;
	/** Indicates whether to include discussions in the email. */
	includeDiscussions?: boolean | null;
	/** One of the following values: **HORIZONTAL** or **VERTICAL**. Optional, defaults to **HORIZONTAL** when multiple rows are being sent and to **VERTICAL** when a single row is being sent. **HORIZONTAL** formats the rows being sent as a grid, whereas **VERTICAL** formats the rows being sent as… */
	layout?: boolean | null;
};

export type SmartsheetRowMapping = {
	/** Row ID in the source sheet. */
	from?: number | null;
	/** Row ID in the destination sheet. */
	to?: number | null;
};

export type SmartsheetSchedule = {
	/** Type of schedule. */
	type?: string | null;
	/** A string array consists of one or more of the following values: * **DAY**, **WEEKDAY**, **WEEKEND** * **SUNDAY**, **MONDAY**, **TUESDAY**, **WEDNESDAY**, **THURSDAY**, **FRIDAY**, **SATURDAY** The subset of values applicable to the schedule type are as followed: | Value | Daily schedule | Weekly… */
	dayDescriptors?: Array<string> | null;
	/** The day within the month. Valid range is 1 to 28. This attribute is applicable to the following schedule type: * **MONTHLY** For more details, refer to the Table of Schedule Object's Attributes below. */
	dayOfMonth?: number | null;
	/** Must be one of the following values: * **FIRST** or **LAST** * **SECOND**, **THIRD**, or **FOURTH** This attribute is applicable to the following schedule type: * **MONTHLY** For more details, refer to the Table of Schedule Object's Attributes below. */
	dayOrdinal?: string | null;
	/** Frequency on which the request is delivered. The unit is a function of the **type** attribute. For example, for **MONTHLY** schedule, **repeatEvery=1** means every month. Valid range is 1 to 99. This attribute is applicable to the following schedule types: **DAILY**, **WEEKLY**, **MONTHLY**, or… */
	repeatEvery?: number | null;
	endAt?: (SmartsheetJsonValue & SmartsheetTimestampWriteable) | null;
	lastSentAt?: (SmartsheetJsonValue & SmartsheetTimestamp) | null;
	nextSendAt?: (SmartsheetJsonValue & SmartsheetTimestamp) | null;
	startAt?: (SmartsheetJsonValue & SmartsheetTimestampWriteable) | null;
};

export type SmartsheetSearchResult = {
	/** Array of matching items. */
	results?: Array<
		SmartsheetSearchResultItem | SmartsheetSearchResultSubItem
	> | null;
	/** Total number of search results in the `results` array. */
	totalCount?: number | null;
};

/** Represents an item that matches the search query. */
export type SmartsheetSearchResultItem =
	SmartsheetSearchResultItemCoreAttributes & {
		/** `true` if the item is one of the user's favorites. */
		favorite?: boolean | null;
	};

export type SmartsheetSearchResultItemCoreAttributes = {
	/** Excerpt of the item's matching text. */
	text?: string | null;
	/** The matching item's type. */
	objectType?: string | null;
	/** The matching item's ID. */
	objectId?: number | null;
	/** Additional information about the matching item. If the item has a discussion or attachment belonging to a proof, the context data includes the URL of that proof (for example, `"proofUrl: https://app.smartsheet.com/b/proofs/sheets/abc123/proofs/def456"`). */
	contextData?: Array<string> | null;
};

/** Represents an item that matches the search query and is a sub-component of another item. For example, a row is a sub-component of a sheet. Both are items that can match a search query. */
export type SmartsheetSearchResultSubItem =
	SmartsheetSearchResultItemCoreAttributes & {
		/** The type of the item's parent. */
		parentObjectType?: string | null;
		/** The ID of the item's parent. */
		parentObjectId?: number | null;
		/** The name of the item's parent. */
		parentObjectName?: string | null;
		/** `true` if the parent is one of the user's favorites. */
		parentObjectFavorite?: boolean | null;
	};

export type SmartsheetSecureExternalAccessActivateMfa = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** MFA enforcement scope. Valid values: "PLAN" (enforce at plan level) or "WORKSPACE" (allow workspace admins to opt-in) */
		enforcementLevel?: string | null;
	} | null;
};

export type SmartsheetSecureExternalAccessActivateSsoForExternalCollaborators =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecureExternalAccessDeactivateMfa =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** MFA enforcement scope. Valid values: "PLAN" (enforce at plan level) or "WORKSPACE" (allow workspace admins to opt-in) */
			enforcementLevel?: string | null;
		} | null;
	};

export type SmartsheetSecureExternalAccessDeactivateSsoForExternalCollaborators =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecureExternalAccessMfaOptionEnforceAllPlan =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecureExternalAccessMfaOptionWorkspaceOptIn =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsActivateAccountDiscovery =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsActivateApiTokenExpirationPeriod =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsActivateAttachment =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Attachment provider type; one of: "upload" | "google_drive" | "onedrive" | "box" | "dropbox" | "evernote" | "egnyte" | "link_url" */
			type?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsActivateCalendarPublishing =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Type of calendar publishing: "iCal" or "calendarApp" */
			publicationType?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsActivateDashboardPublishing =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsActivateDirectoryIntegration =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsActivateImagesInSheetCells =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsActivateOfflineFormSubmission =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsActivateReportPublishing =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsActivateSheetPublishing =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsActivateSmartsheetTenantId =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsActivateWebContentWidget =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Whether validated domains are included: "true" | "false" */
			includeValidatedDomains?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsDeactivateAccountDiscovery =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsDeactivateApiTokenExpirationPeriod =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsDeactivateAttachment =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Attachment provider type; one of: "upload" | "google_drive" | "onedrive" | "box" | "dropbox" | "evernote" | "egnyte" | "link_url" */
			type?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsDeactivateCalendarPublishing =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Type of calendar publishing: "iCal" or "calendarApp" */
			publicationType?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsDeactivateDashboardPublishing =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsDeactivateDirectoryIntegration =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsDeactivateImagesInSheetCells =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsDeactivateOfflineFormSubmission =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsDeactivateReportPublishing =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsDeactivateSheetPublishing =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsDeactivateSmartsheetTenantId =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsDeactivateWebContentWidget =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Whether validated domains are included: "true" | "false" */
			includeValidatedDomains?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsUpdateApiTokenExpirationPeriod =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Previous expiration period in days as numeric string (e.g., "90") */
			oldValue?: string | null;
			/** New expiration period in days as numeric string (e.g., "180") */
			newValue?: string | null;
			/** Previous interval string representation (e.g., "P90D") */
			oldInterval?: string | null;
			/** New interval string representation (e.g., "P180D") */
			newInterval?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsUpdateDashboardPublishingOptions =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Previous permission: "anyone_with_link" | "same_plan_users_only" */
			oldValue?: string | null;
			/** New permission: "anyone_with_link" | "same_plan_users_only" */
			newValue?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsUpdateDirectoryIntegration =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Previous "remove from sharing" flag: "true" | "false" */
			oldRemoveFromSharing?: string | null;
			/** New "remove from sharing" flag: "true" | "false" */
			newRemoveFromSharing?: string | null;
			/** Previous "transfer sheets" flag: "true" | "false" */
			oldTransferSheets?: string | null;
			/** New "transfer sheets" flag: "true" | "false" */
			newTransferSheets?: string | null;
			/** (optional) Email of previous escrow user (only present if user ID changed) */
			oldEscrowEmail?: string | null;
			/** (optional) Email of new escrow user (only present if user ID changed) */
			newEscrowEmail?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsUpdateFormAccessPermissions =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Previous permission: "anyone_with_link" | "smartsheet_login" | "safe_sharing" */
			oldValue?: string | null;
			/** New permission: "anyone_with_link" | "smartsheet_login" | "safe_sharing" */
			newValue?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsUpdateGroupMembershipScope =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Previous scope: "people_in_account_and_external_contacts" | "only_people_in_account" */
			oldValue?: string | null;
			/** New scope: "people_in_account_and_external_contacts" | "only_people_in_account" */
			newValue?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsUpdateNotificationsAndRequests =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Previous permission level; one of: */
			oldValue?: string | null;
			/** New permission level (same options as oldValue) */
			newValue?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsUpdateReportPublishingOptions =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Previous permission: "anyone_with_link" | "same_plan_users_only" */
			oldValue?: string | null;
			/** New permission: "anyone_with_link" | "same_plan_users_only" */
			newValue?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsUpdateSheetPublishingOptions =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Previous permission: "anyone_with_link" | "same_plan_users_only" */
			oldValue?: string | null;
			/** New permission: "anyone_with_link" | "same_plan_users_only" */
			newValue?: string | null;
		} | null;
	};

export type SmartsheetSecurityControlsUpdateWebContentWidget =
	SmartsheetEventBase & {
		/** The Smartsheet resource impacted by the event. */
		objectType?: string | null;
		/** The action applied to the specified object */
		action?: string | null;
		additionalDetails?: {
			/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
			sourceIpAddress?: string | null;
			/** Whether validated domains are included: "true" | "false" */
			includeValidatedDomains?: string | null;
		} | null;
	};

/** Defines a block of cells in a sheet. */
export type SmartsheetSelectionRange = {
	/** Defines beginning edge of range when specifying one or more columns. */
	sourceColumnId1?: number | null;
	/** Defines ending edge of range when specifying one or more columns. */
	sourceColumnId2?: number | null;
	/** Defines beginning edge of range when specifying one or more rows. */
	sourceRowId1?: number | null;
	/** Defines ending edge of range when specifying one or more rows. */
	sourceRowId2?: number | null;
};

/** A sent update request. */
export type SmartsheetSentUpdateRequest =
	SmartsheetSentUpdateRequestListItem & {
		/** The IDs of columns included in the request. */
		columnIds?: Array<number> | null;
		/** The IDs of rows where an update is requested. */
		rowIds?: Array<number> | null;
		/** Indicates whether the attachments were included in the email. */
		includeAttachments?: boolean | null;
		/** Indicates whether the discussions were included in the email. */
		includeDiscussions?: boolean | null;
	};

/** An abbreviated representation of a sent update request. */
export type SmartsheetSentUpdateRequestListItem = {
	/** The ID of the sent update request. */
	id?: number | null;
	/** The ID of the originating update request. */
	updateRequestId?: number | null;
	/** The message of the email. Max 10000 characters. */
	message?: string | null;
	/** The date and time for when the sent update request was sent to the recipient. */
	sentAt?: SmartsheetTimestamp | null;
	/** `User` object containing `name` and `email` of the sender. */
	sentBy?: SmartsheetMiniUser | null;
	/** Recipient object. */
	sentTo?: SmartsheetRecipient | null;
	/** The status of the sent update request. */
	status?: string | null;
	/** The subject of the email. */
	subject?: string | null;
};

export type SmartsheetSeries = {
	title?: string | null;
	titleInfo?: SmartsheetChartColumnInfo | null;
	/** Series title format (see [Formatting](/api/smartsheet/guides/advanced-topics/cell-formatting)). */
	seriesTitleFormat?: string | null;
	seriesType?: string | null;
	dataLabels?: SmartsheetWidgetChartDataLabel | null;
	tooltips?: SmartsheetChartTooltipStyle | null;
	lineType?: string | null;
	holeSize?: number | null;
	isFilled?: boolean | null;
	isHalf?: boolean | null;
	isStacked?: boolean | null;
	/** The format descriptor (see [Formatting](/api/smartsheet/guides/advanced-topics/cell-formatting)). Only returned if the series has a non-default format applied to it. */
	xFormat?: string | null;
	/** The format descriptor (see [Formatting](/api/smartsheet/guides/advanced-topics/cell-formatting)). Only returned if the series has a non-default format applied to it. */
	yFormat?: string | null;
	color?: string | null;
	axisLocationX?: string | null;
	axisLocationY?: string | null;
	yColumnInfo?: SmartsheetChartColumnInfo | null;
	xColumnInfo?: SmartsheetChartColumnInfo | null;
	seriesSelectionOrder?: string | null;
	seriesData?: Array<SmartsheetSeriesData> | null;
	selectionRanges?: Array<SmartsheetSelectionRange> | null;
};

export type SmartsheetSeriesData = {
	x?: number | null;
	y?: number | null;
	/** The format descriptor (see [Formatting](/api/smartsheet/guides/advanced-topics/cell-formatting)). Only returned if the series has a non-default format applied to it. */
	xFormat?: string | null;
	/** The format descriptor (see [Formatting](/api/smartsheet/guides/advanced-topics/cell-formatting)). Only returned if the series has a non-default format applied to it. */
	yFormat?: string | null;
	color?: string | null;
};

export type SmartsheetServerInfo = {
	formats?: SmartsheetFormatTables | null;
	/** Array of strings representing all Smartsheet-supported locales. */
	supportedLocales?: Array<string> | null;
};

export type SmartsheetShareResponse = {
	/** The ID of the share. */
	id?: string | null;
	/** User's primary email address for user shares. */
	email?: string | null;
	/** User ID if the share is a user share. */
	userId?: number | null;
	/** Group ID if the share is a group share. */
	groupId?: number | null;
	/** If present, the name of the user or group to which the asset is shared. */
	name?: string | null;
	/** The type of this share. One of the following values: GROUP or USER. */
	type?: string | null;
	accessLevel?: SmartsheetAccessLevel | null;
	/** The scope of this share. One of the following values: * **ITEM**: an item-level share (that is, the specific object to which the share applies is shared with the user or group). * **WORKSPACE**: a workspace-level share (that is, the workspace that contains the asset to which the share applies is… */
	scope?: string | null;
};

export type SmartsheetSharedSecret = {
	/** Value for the shared secret. */
	sharedSecret?: string | null;
};

export type SmartsheetSheet = {
	/** Sheet ID. */
	id?: number | null;
	/** The ID of the template from which to create the sheet. This attribute can be specified in a request, but is never present in a response. */
	fromId?: number | null;
	/** User ID of the sheet owner. */
	ownerId?: number | null;
	accessLevel?: SmartsheetAccessLevel | null;
	/** Array of Attachment objects. Only returned if the [include](/api/smartsheet/openapi/sheets/getsheet) query string parameter contains **attachments**. */
	attachments?: Array<SmartsheetAttachment> | null;
	/** The sheet is enabled for cell images to be uploaded. */
	cellImageUploadEnabled?: boolean | null;
	columns?: Array<SmartsheetColumn> | null;
	createdAt?: SmartsheetTimestamp | null;
	/** Array of CrossSheetReference objects. Only returned if the [include](/api/smartsheet/openapi/sheets/getsheet) query string parameter contains **crossSheetReferences**. */
	crossSheetReferences?: Array<SmartsheetCrossSheetReference> | null;
	/** The name of the data classification label currently applied to the sheet, as published in Admin Center for the sheet's plan. Only returned if data classification is enabled for the sheet's plan. */
	dataClassification?: string | null;
	/** Indicates whether dependencies are enabled. */
	dependenciesEnabled?: boolean | null;
	/** Array of Discussion objects Only returned if the [include](/api/smartsheet/openapi/sheets/getsheet) query string parameter contains **discussions**. */
	discussions?: Array<SmartsheetDiscussion> | null;
	/** Array of enum strings (see [Attachment.attachmentType](/api/smartsheet/openapi/attachments) indicating the allowable attachment options for the current user and sheet. */
	effectiveAttachmentOptions?: Array<string> | null;
	/** **Deprecated** Returned only if the user has marked this sheet as a favorite in their Home tab (value = **true**). */
	favorite?: boolean | null;
	/** Indicates whether "Gantt View" is enabled. */
	ganttEnabled?: boolean | null;
	/** Indicates whether a sheet summary is present. */
	hasSummaryFields?: boolean | null;
	/** Indicates whether multi-select is enabled. */
	isMultiPicklistEnabled?: boolean | null;
	modifiedAt?: SmartsheetTimestamp | null;
	/** Sheet name. */
	name?: string | null;
	/** Email address of the sheet owner. */
	owner?: string | null;
	/** URL that represents a direct link to the sheet in Smartsheet. */
	permalink?: string | null;
	projectSettings?: SmartsheetProjectSettings | null;
	/** Returned only if the sheet belongs to an expired trial (value = **true**). */
	readOnly?: boolean | null;
	/** Indicates that resource management is enabled. */
	resourceManagementEnabled?: boolean | null;
	/** Resource Management type. Indicates the type of RM that is enabled. */
	resourceManagementType?: string | null;
	rows?: Array<SmartsheetRow> | null;
	/** Returned only if there are column filters on the sheet. Value = **true** if "show parent rows" is enabled for the filters. */
	showParentRowsForFilters?: boolean | null;
	source?: SmartsheetSource | null;
	summary?: SmartsheetSheetSummary | null;
	/** The total number of rows in the sheet. */
	totalRowCount?: number | null;
	userPermissions?: SmartsheetSheetUserPermissions | null;
	userSettings?: SmartsheetSheetUserSettings | null;
	/** A number that is incremented every time a sheet is modified. */
	version?: number | null;
	workspace?: SmartsheetWorkspaceListing | null;
};

export type SmartsheetSheetCopyMoveResponse = {
	/** Sheet ID. */
	id?: number | null;
	accessLevel?: SmartsheetAccessLevel | null;
	/** Sheet name. */
	name?: string | null;
	/** URL that represents a direct link to the sheet in Smartsheet. */
	permalink?: string | null;
};

/** Sheet created from scratch using the specified columns. */
export type SmartsheetSheetCreated = {
	accessLevel?: SmartsheetAccessLevel | null;
	columns?: Array<SmartsheetColumn> | null;
	/** Sheet ID. */
	id?: number | null;
	/** Sheet name. */
	name?: string | null;
	/** URL that represents a direct link to the sheet in Smartsheet. */
	permalink?: string | null;
};

/** Sheet created from template. */
export type SmartsheetSheetCreatedFromTemplate = {
	accessLevel?: SmartsheetAccessLevel | null;
	/** Sheet ID. */
	id?: number | null;
	/** Sheet name. */
	name?: string | null;
	/** URL that represents a direct link to the sheet in Smartsheet. */
	permalink?: string | null;
};

/** Sheet imported from CSV / XLSX file. */
export type SmartsheetSheetImported = {
	accessLevel?: SmartsheetAccessLevel | null;
	/** Sheet ID. */
	id?: number | null;
	/** Sheet name. */
	name?: string | null;
	/** Container type. Has 'sheet' value for the imported sheet. */
	type?: string | null;
	/** URL that represents a direct link to the sheet in Smartsheet. */
	permalink?: string | null;
};

export type SmartsheetSheetList = {
	/** Sheet ID. */
	id?: number | null;
	/** Sheet name. */
	name?: string | null;
	/** Empty string */
	owner?: string | null;
	/** Set to a static value of "0". */
	ownerId?: number | null;
};

/** Describes the sheet's publish settings. */
export type SmartsheetSheetPublish = SmartsheetSheetPublishRequest & {
	/** URL for `iCal` view of the published sheet. Only returned in a response if `icalEnabled = true`. */
	icalUrl?: SmartsheetJsonValue | null;
	/** URL for 'Read-Only Full' view of the published sheet. Only returned in a response if `readOnlyFullEnabled = true`. */
	readOnlyFullUrl?: string | null;
	/** URL for 'Read-Only' view of the published sheet when SSL is enabled. */
	readOnlyLiteSslUrl?: string | null;
	/** URL for 'Read-Only HTML' view of the published sheet. Only returned in a response if `readOnlyLiteEnabled = true`. */
	readOnlyLiteUrl?: string | null;
	/** URL for 'Edit by Anyone' view of the published sheet. Only returned in a response if `readWriteEnabled = true`. */
	readWriteUrl?: string | null;
	/** If `true`, a webcal is available for the calendar in the sheet. */
	icalEnabled?: boolean | null;
};

/** Describes the sheet's publish settings. Used as a request body to set publish status. */
export type SmartsheetSheetPublishRequest = {
	/** Indicates who can access the 'Read-Only Full' view of the published sheet: * ALL - available to anyone who has the link. * ORG - available only to members of the sheet owner's Smartsheet organization account. * SHARED - available only to users shared to the item. Only returned in the response if… */
	readOnlyFullAccessibleBy?: string | null;
	/** Indicates which view the user has set for a read-only, default view of the published sheet. Must be one of the listed enum values. */
	readOnlyFullDefaultView?: string | null;
	/** If `true`, a rich version of the sheet is published with the ability to download row attachments and discussions. */
	readOnlyFullEnabled?: boolean | null;
	/** Indicates whether the left nav toolbar is displayed. The default, or **true**, is to display the toolbar. If `false`, hides the toolbar. */
	readOnlyFullShowToolbar?: boolean | null;
	/** If `true`, a lightweight version of the sheet is published without row attachments and discussions. */
	readOnlyLiteEnabled?: boolean | null;
	/** Indicates who can access the 'Edit by Anyone' view of the published sheet: * ALL - available to anyone who has the link. * ORG - available only to members of the sheet owner's Smartsheet organization account. * SHARED - available only to users shared to the item. Only returned in the response if… */
	readWriteAccessibleBy?: string | null;
	/** Indicates which view the user has set for a read-write, default view of the published sheet. Must be one of the listed enum values. */
	readWriteDefaultView?: string | null;
	/** If `true`,a rich version of the sheet is published with the ability to edit cells and manage attachments and discussions. */
	readWriteEnabled?: boolean | null;
	/** Indicates whether the left nav toolbar is displayed. The default, or **true**, is to display the toolbar. If **false**, hides the toolbar. */
	readWriteShowToolbar?: boolean | null;
};

/** Represents the entire summary, or a list of defined fields and values, for a specific sheet. */
export type SmartsheetSheetSummary = {
	/** Array of summary (or metadata) fields defined on the sheet. */
	fields?: Array<SmartsheetSummaryField> | null;
};

/** Describes the current user's editing permissions for a specific sheet. */
export type SmartsheetSheetUserPermissions = {
	/** One of: * ADMIN: full control over fields. * READ_DELETE: sheet is owned by an individual account that doesn't have summary capabilities. If a summary exists, the only possible operations are GET and DELETE fields. * READ_ONLY. * READ_WRITE: can edit values of existing fields, but not create or… */
	summaryPermissions?: string | null;
};

/** Represents individual user settings for a specific sheet. User settings may be updated even on sheets where the current user only has read access (for example, viewer permissions or a read-only sheet). */
export type SmartsheetSheetUserSettings = {
	/** Does this user have "Show Critical Path" turned on for this sheet? **NOTE**: This setting only has an effect on project sheets with dependencies enabled. */
	criticalPathEnabled?: boolean | null;
	/** Does this user have "Display Summary Tasks" turned on for this sheet? Applies only to sheets where "Calendar View" has been configured. */
	displaySummaryTasks?: boolean | null;
};

export type SmartsheetSheetVersion = {
	/** A number that represents the current sheet version. */
	version?: number | null;
};

export type SmartsheetSheetWebhook = SmartsheetWebhookCoreAttributes & {
	/** Array of patterns for matching sheet event types. You can use `"*.*"` to subscribe to all event types (default), or specify one or more supported event patterns to receive only matching events: **Supported patterns:** | Pattern | Matches | |---|---| | `*.*` | All sheet event types | | `cell.*` |… */
	events?: Array<string> | null;
	/** The type of object (that is, `sheet`) whose events this webhook is subscribed to. */
	scope?: string | null;
	/** ID of the sheet whose events this webhook is subscribed to. After creating a webhook, this value is immutable. **Note:** You can access a sheet's ID in the Smartsheet UI by looking at the sheet's properties under **File > Properties**. */
	scopeObjectId?: number | null;
	/** The webhook's status. See [Webhook Status](/api/smartsheet/guides/webhooks/webhook-status) for details. */
	status?: string | null;
	/** Limits the webhook to monitor specific columns designated by an array of sheet column IDs. **Note:** If a cell in one of the columns is deleted as part of a row deletion, the webhook still sends a `"row.deleted"` callback event. */
	subscope?: {
		/** Array of IDs of the sheet columns to monitor. */
		columnIds?: Array<number> | null;
	} | null;
	/** A set of custom headers that your webhook sends in all requests to your callback URL, where each key-value pair represents a header name and its corresponding value. This can be useful for passing authentication tokens or other information that your application needs to process the webhook… */
	customHeaders?: Record<string, string> | null;
	/** Webhook version. Currently, the only supported value is 1. This attribute is intended to ensure backward compatibility as new webhook functionality is released. For example, a webhook with a version of 1 is guaranteed to always be sent callback objects that are compatible with the version 1… */
	version?: number | null;
};

export type SmartsheetSheetAddShare = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates the access level granted to the group or user. Note that this access level represents the access level granted by this specific sharing action; it is not the group or user's effective access level for the sheet. */
		accessLevel?: string | null;
		/** ID of the user that was added to the sheet's sharing list. (Specific to share to user actions) */
		userId?: string | null;
		/** ID of the group that was added to the sheet's sharing list. (Specific to share to group actions) */
		groupId?: string | null;
	} | null;
};

export type SmartsheetSheetAddShareMember = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates the access level granted to the user. Note that this access level represents the access level that has been granted to the user via group membership; it is not the user's effective access level for the sheet. */
		accessLevel?: string | null;
		/** ID of the user that was added to the group. */
		userId?: string | null;
		/** ID of the group the user was added to. */
		groupId?: string | null;
		/** ID of the workspace that the group is shared to. (Specific to cases where the sheet is shared to the group via a workspace's sharing list) */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetSheetAddWorkspaceShare = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates the access level granted to the group or user. Note that this access level represents the access level granted by this specific sharing action; it is not the group or user's effective access level for the sheet. */
		accessLevel?: string | null;
		/** ID of the user that the workspace was shared to. (Specific to share to user actions) */
		userId?: string | null;
		/** ID of the group that the workspace was shared to. (Specific to share to group actions) */
		groupId?: string | null;
		/** ID of the workspace that was shared to the group or user. */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetSheetCopyRow = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates whether the row(s) were copied with their respective attachments. The value is a string encoded boolean - "true" or "false". */
		includeAttachments?: string | null;
		/** Indicates whether the row(s) were copied with their respective discussion comments. The value is a string encoded boolean - "true" or "false". */
		includeDiscussions?: string | null;
		/** ID of sheet from where the rows copied. (Only included when the `objectId` property contains the ID of the destination sheet) */
		sourceSheetId?: string | null;
		/** ID of sheet to where the rows copied. (Only included when the `objectId` property contains the ID of the source sheet) */
		destinationSheetId?: string | null;
		/** Number of rows copied encoded as a string. */
		rowsCopied?: string | null;
	} | null;
};

export type SmartsheetSheetCreate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of sheet that was copied to create the new sheet. (Only included if the sheet was created as a result of a *copy* or *save as new*) */
		sourceObjectId?: string | null;
		/** ID of the global template that was used to create the new sheet (Only included if the sheet was created using a global template) */
		sourceGlobalTemplateId?: string | null;
		/** ID of the template used to create the sheet. (Only included if the sheet was created using a template, that is not a global template) */
		sourceTemplateId?: string | null;
		sourceType?: string | null;
		/** Name of the newly created Sheets. */
		sheetName?: string | null;
	} | null;
};

export type SmartsheetSheetCreateCellLink = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of sheet referenced by the cell link. */
		cellLinkSourceSheetId?: string | null;
	} | null;
};

export type SmartsheetSheetDelete = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetSheetExport = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** The format that the sheet was exported in "png_gantt" (gantt image), "mspdi" (Microsoft Project), "excel", or "pdf". */
		formatType?: string | null;
	} | null;
};

export type SmartsheetSheetLoad = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetSheetMove = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the destination folder for the move event. (Specific to actions where the sheet was moved to a different folder). */
		newParentContainerId?: string | null;
		/** ID of the parent container of the sheet. (Specific to move events where a folder containing the sheet is moved to a folder in a different workspace, indicates that the sheet has moved to a new workspace but is still within the same folder) */
		parentContainerId?: string | null;
		/** Name of the destination folder for the move event. (Specific to actions where the sheet was moved to a different folder). */
		folderName?: string | null;
		/** ID of the workspace the sheet is currently in. If the move was between two workspaces the `workspaceId` will be the ID of the destination workspace. */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetSheetMoveRow = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates whether the row(s) were moved with their respective attachments. The value us a string encoded boolean - "true" or "false". */
		includeAttachments?: string | null;
		/** Indicates whether the row(s) were moved with their respective discussion comments. The value us a string encoded boolean - "true" or "false". */
		includeDiscussions?: string | null;
		/** ID of sheet from where the rows moved. (Only included when the `objectId` property contains the ID of the destination sheet) */
		sourceSheetId?: string | null;
		/** ID of sheet to where the rows moved. (Only included when the `objectId` property contains the ID of the source sheet) */
		destinationSheetId?: string | null;
		/** Number of rows moved formatted as a string. */
		rowsMoved?: string | null;
	} | null;
};

export type SmartsheetSheetPurge = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetSheetRemoveShare = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the user that was removed from the sheet's sharing list. (Specific to remove share from user actions) */
		userId?: string | null;
		/** ID of the group that was removed from the sheet's sharing list. (Specific to remove share from group actions) */
		groupId?: string | null;
	} | null;
};

export type SmartsheetSheetRemoveShareMember = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of user that was removed from the group. */
		userId?: string | null;
		/** ID of the group that the user was removed from. */
		groupId?: string | null;
		/** ID of the workspace that the group is shared to. (Specific to cases where the sheet is shared to the group via a workspace's sharing list) */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetSheetRemoveWorkspaceShare = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the user that was removed from the workspace. (Specific to remove share from user actions) */
		userId?: string | null;
		/** ID of the group that was removed from the workspace. (Specific to remove share from group actions) */
		groupId?: string | null;
		/** ID of the workspace the group or user was removed from. */
		workspaceId?: string | null;
	} | null;
};

export type SmartsheetSheetRename = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** New name of the sheet. */
		newName?: string | null;
		/** Previous name of the sheet. */
		oldName?: string | null;
	} | null;
};

export type SmartsheetSheetRequestBackup = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates whether attachments should be included in the recurring backup. The value is a string formatted boolean (i.e. "true" or "false"). */
		includeAttachments?: string | null;
		/** Indicates whether an email should be sent to the workspace's owner every time a recurring backup completes. The value is a string formatted boolean (i.e. "true" or "false"). */
		sendCompletionEmail?: string | null;
	} | null;
};

export type SmartsheetSheetRestore = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetSheetSaveAsNew = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetSheetSaveAsTemplate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetSheetSendAsAttachment = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Single email address either of a user explicitly included in the recipient list or of the sender (when *CC sender* is requested). (This property is included only if the `recipientGroupId` property below isn't included) */
		recipientEmail?: string | null;
		/** Single ID of a user group explicitly included in the recipient list. (This property is included only if the `recipientEmail` property above isn't included) */
		recipientGroupId?: string | null;
		/** The format in which the sheet was sent. */
		formatType?: string | null;
	} | null;
};

export type SmartsheetSheetSendRow = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Single email address either of a user explicitly included in the recipient list or of the sender (when *CC sender* is requested). (This property is included only if the `recipientGroupId` property below isn't included) */
		recipientEmail?: string | null;
		/** Single ID of a user group explicitly included in the recipient list. (This property is included only if the `recipientEmail` property above isn't included) */
		recipientGroupId?: string | null;
		/** Number of rows sent formatted as a string value. */
		rowCount?: string | null;
		/** Indicates whether the row(s) were sent with their respective attachments. The value is a string formatted boolean (i.e. "true" or "false"). */
		includeAttachments?: string | null;
		/** Indicates whether the row(s) were sent with their respective discussion comments. The value is a string formatted boolean (i.e. "true" or "false"). */
		includeDiscussions?: string | null;
	} | null;
};

export type SmartsheetSheetTransferOwnership = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the former owner. */
		oldUserId?: string | null;
		/** New access level of the former owner: `"ADMIN"`. */
		oldAccessLevel?: string | null;
		/** ID of the new owner. */
		newUserId?: string | null;
		/** New access level of the new owner: `"OWNER"`. */
		newAccessLevel?: string | null;
	} | null;
};

export type SmartsheetSheetUpdate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetShortcutDataItem = {
	attachmentType?: string | null;
	hyperlink?: SmartsheetHyperlink | null;
	/** Label for the data point. */
	label?: string | null;
	/** Format description of label. */
	labelFormat?: string | null;
	labelFont?: SmartsheetDashboardFont | null;
	mimeType?: string | null;
	/** The display order for the ShortcutWidgetItem object. */
	order?: number | null;
};

export type SmartsheetShortcutWidgetContent = {
	type?: string | null;
	shortcutData?: Array<SmartsheetShortcutDataItem> | null;
};

export type SmartsheetSight = SmartsheetSightListItem & {
	/** The hex color, for instance `#E6F5FE`. */
	backgroundColor?: string | null;
	/** The hex color of the background color for all widgets except for title widgets on the dashboard, for instance `#E6F5FEF4` or `#E6F5FE`. */
	defaultWidgetBackgroundColor?: string | null;
	/** Number of columns that the dashboard contains. */
	columnCount?: number | null;
	/** Indicates whether the dashboard is managed by its source and locked against changes. If `true`, requests that modify the dashboard fail with [error code](/api/smartsheet/error-codes) 1379. Always `false` if managed-by-source locking isn't enabled for the caller. */
	isManagedBySource?: boolean | null;
	source?: SmartsheetSource | null;
	widgets?: Array<SmartsheetWidget> | null;
	/** A reference to the dashboard's workspace, if the dashboard is in a workspace; otherwise an empty value. */
	workspace?: {
		/** Workspace ID. */
		id?: number | null;
		/** Workspace name. */
		name?: string | null;
	} | null;
};

export type SmartsheetSightListItem = SmartsheetSightResult & {
	createdAt?: SmartsheetTimestamp | null;
	modifiedAt?: SmartsheetTimestamp | null;
};

export type SmartsheetSightName = {
	/** Dashboard name. */
	name?: string | null;
};

/** Describes the dashboard's publish settings. */
export type SmartsheetSightPublish = {
	/** Indicates who can access the 'Read-Only Full' view of the published dashboard. Only returned in the response if **readOnlyFullEnabled = true**. * **ALL** - available to anyone who has the link. * **ORG** - available only to members of the dashboard owner's Smartsheet organization account. *… */
	readOnlyFullAccessibleBy?: string | null;
	/** If true, a rich version of the dashboard is published with the ability to use shortcuts and widget interactions. */
	readOnlyFullEnabled?: boolean | null;
	/** URL for 'Read-Only Full' view of the published dashboard. Only returned in a response if readOnlyFullEnabled = true. */
	readOnlyFullUrl?: string | null;
};

export type SmartsheetSightResult = SmartsheetSightName & {
	/** Dashboard ID. */
	id?: number | null;
	accessLevel?: SmartsheetAccessLevel | null;
	/** URL that represents a direct link to the dashboard in Smartsheet. */
	permalink?: string | null;
};

export type SmartsheetSource = {
	/** The ID of the dashboard, report, sheet, or template from which the enclosing dashboard, report, sheet, or template was created. */
	id?: number | null;
	/** **report**, **sheet**, **sight** (aka dashboard), or **template**. */
	type?: string | null;
};

/** Stream result properties */
export type SmartsheetStreamResult = {
	/** This string should be passed back to the next GET events call to obtain subsequent events. */
	nextStreamPosition?: string | null;
	/** True if more results are available. This is typically due to event counts exceeding the maxCount parameter passed in. */
	moreAvailable?: boolean | null;
};

export type SmartsheetSuccessResult = {
	/** Message that indicates the request was successful. */
	message?: string | null;
	/** * '0' Success */
	resultCode?: number | null;
};

export type SmartsheetSummaryField = {
	/** SummaryField ID. */
	id?: number | null;
	/** Array of ContactOption objects to specify a pre-defined list of values for the column. Column type must be CONTACT_LIST. */
	contactOptions?: Array<SmartsheetContactOption> | null;
	createdAt?: SmartsheetTimestamp | null;
	/** User object containing name and email of the creator of this summary field. */
	createdBy?: SmartsheetMiniUser | null;
	/** Visual representation of cell contents, as presented to the user in the UI. */
	displayValue?: string | null;
	/** The format descriptor. Only returned if the include query string parameter contains format and this column has a non-default format applied to it. */
	format?: string | null;
	/** The formula for a cell, if set. */
	formula?: string | null;
	hyperlink?: SmartsheetHyperlink | null;
	image?: SmartsheetImage | null;
	/** Field index or position. This number is zero-based. */
	index?: number | null;
	/** Indicates whether the field is locked. */
	locked?: boolean | null;
	/** Indicates whether the field is locked for the requesting user. */
	lockedForUser?: boolean | null;
	modifiedAt?: SmartsheetTimestamp | null;
	/** User object containing name and email of the user who most recently modified this summary field. */
	modifiedBy?: SmartsheetMiniUser | null;
	objectValue?:
		| (
				| string
				| number
				| boolean
				| SmartsheetContactObjectValue
				| SmartsheetDateObjectValue
		  )
		| null;
	/** When applicable for PICKLIST column type. Array of the options available for the field. */
	options?: Array<string> | null;
	/** When applicable for PICKLIST column type. */
	symbol?: string | null;
	/** Arbitrary name, must be unique within summary. */
	title?: string | null;
	type?: string | null;
	/** Indicates whether summary field values are restricted to the type. */
	validation?: boolean | null;
};

export type SmartsheetSummaryFieldAddImage = {
	/** SummaryField ID. */
	id?: number | null;
	/** Field index or position. This number is zero-based. */
	index?: number | null;
	/** Arbitrary name, must be unique within summary. */
	title?: string | null;
	type?: string | null;
	/** Indicates whether the field is locked. */
	locked?: boolean | null;
	/** Indicates whether the field is locked for the requesting user. */
	lockedForUser?: boolean | null;
	objectValue?:
		| (
				| string
				| number
				| boolean
				| SmartsheetContactObjectValue
				| SmartsheetDateObjectValue
		  )
		| null;
	/** The formula for a cell, if set. */
	formula?: string | null;
	image?: SmartsheetImage | null;
	createdAt?: SmartsheetTimestamp | null;
	modifiedAt?: SmartsheetTimestamp | null;
	/** Sheet version number that is incremented every time a sheet is modified. */
	version?: number | null;
};

/** A column of predefined symbols from which you can choose for each cell. */
export type SmartsheetSymbolColumn = SmartsheetColumnBase & {
	/** A formula that returns a string value that matches one of the symbol options exactly (for example, "Red", "Yellow", "Green"). For example: =[Literal Rating]@row */
	formula?: string | null;
	/** An array of the options available to use in the column. **Note:** All applicable `options` values are set automatically when you specify the `symbol`. **Important:** You can't specify or update `options` at the same time you're specifying `symbol`. So leave it unspecified when you're creating a… */
	options?: Array<string> | null;
	symbol?: SmartsheetColumnSymbol | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	/** If `true`, validation is enabled for the column values. */
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

/** A column of numeric values or text. */
export type SmartsheetTextNumberColumn = SmartsheetColumnBase & {
	/** The formula for the column, if set. For example: =[Column A]@row + [Column B]@row */
	formula?: string | null;
	/** If set to `true`, the column is the sheet's Primary Column. This property is returned only if the property is set to `true`. */
	primary?: boolean | null;
	/** This property is only present for *dependency-enabled project sheets.* For details on Gantt view, refer to <a href="https://help.smartsheet.com/articles/765675-work-with-gantt-chart" target="_blank" rel="noopener noreferrer">Create and work with a Gantt view</a>. */
	tags?: Array<string> | null;
	/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
	type?: string | null;
	validation?: boolean | null;
	/** The column's compatibility level. For details, refer to [Complex data types and compatibility](/api/smartsheet/guides/advanced-topics/complex-column-types-and-compatibility). */
	version?: number | null;
};

export type SmartsheetTimestamp =
	| SmartsheetTimestampDateTime
	| SmartsheetTimestampNumber;

export type SmartsheetTimestamp2 =
	| SmartsheetTimestampDateTime
	| SmartsheetTimestampLong;

export type SmartsheetTimestampWriteable =
	| SmartsheetTimestampDateTime
	| SmartsheetTimestampNumber;

export type SmartsheetTimestampDateTime = string;

export type SmartsheetTimestampLong = number;

export type SmartsheetTimestampNumber = number;

export type SmartsheetTitleWidgetContent = {
	type?: string | null;
	backgroundColor?: string | null;
	/** The widget contents as HTML. The Title widget supports the following subset of HTML tags and CSS Styles. HTML: * br - line break * p - paragraph * span - section of the document CSS: * color * font-family * font-size * font-style * font-weight * text-align * text-decoration */
	htmlContent?: string | null;
};

export type SmartsheetTokenBasedIndexResult = {
	/** The ID of the last item returned in the set. Use as `lastKey` (query parameter) in the request for the next page. */
	lastKey?: string | null;
};

export type SmartsheetUpdateRequest = SmartsheetMultiRowEmail & {
	/** ID of the update request. */
	id?: number | null;
	/** The date and time for when this request was originally created. Read-only. */
	createdAt?: SmartsheetTimestamp | null;
	/** The date and time for when the last change was made to this request. Read-only. */
	modifiedAt?: SmartsheetTimestamp | null;
	/** The schedule for which update requests are sent out. */
	schedule?: SmartsheetSchedule | null;
	/** `User` object containing `name` and `email` of the sender. */
	sentBy?: SmartsheetMiniUser | null;
};

export type SmartsheetUpdateRequestCreate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the sheet that owns the rows sent in the update request. */
		sheetId?: string | null;
		/** Number of rows sent in the update request formatted as a string */
		rowCount?: string | null;
		/** Indicates whether the row(s) were sent with their respective attachments. The value is a string formatted boolean (i.e. "true" or "false"). */
		includeAttachments?: string | null;
		/** Indicates whether the row(s) were sent with their respective discussion comments. The value is a string formatted boolean (i.e. "true" or "false"). */
		includeDiscussions?: string | null;
	} | null;
};

export type SmartsheetUpdateRowsObject = {
	/** Row ID. */
	id?: number | null;
	/** Row number within the sheet. */
	rowNumber?: number | null;
	/** The row number of the parent. */
	parentRowNumber?: number | null;
	/** The ID of the parent. */
	parentId?: number | null;
	/** Indicates whether the row is expanded or collapsed. */
	expanded?: boolean | null;
	createdAt?: SmartsheetTimestamp | null;
	modifiedAt?: SmartsheetTimestamp | null;
	/** Cells objects. */
	cells?: Array<SmartsheetCellObjectForRows> | null;
	/** Sheet version number that is incremented every time a sheet is modified. */
	version?: number | null;
};

/** User object. */
export type SmartsheetUser = {
	/** User ID. */
	id?: number | null;
	/** Plan ID. **Note:** It's only present when **either or both** the `planId` and `seatType` query parameters are supplied (available to system admins only). If only `seatType` is provided then `planId` is taken from the user's organization */
	planId?: number | null;
	/** Indicates whether the user is a system admin (can manage user accounts and organization account). */
	admin?: boolean | null;
	/** Timestamp of viewing an Enterprise Custom Welcome Screen by the current user. */
	customWelcomeScreenViewed?: string | null;
	/** User's primary email address. */
	email?: string | null;
	/** User's first name. */
	firstName?: string | null;
	/** Indicates whether the user is a group admin (can create and edit groups). */
	groupAdmin?: boolean | null;
	/** Indicates whether the user is internal to the plan's domain. **Note:** It's present only when a `planId` query parameter is supplied. */
	isInternal?: boolean | null;
	/** The timestamp of the user's last login to Smartsheet. This property is only included in the response when **all** of the following conditions are met: - The `include=lastLogin` query parameter is present - The user has logged in to Smartsheet at least once - The caller has System Admin… */
	lastLogin?: string | null;
	/** User's last name. */
	lastName?: string | null;
	/** Indicates whether the user is a licensed user (can create and own sheets). **Note:** On user model plans, the [`POST /users`](/api/smartsheet/openapi/users/add-user) operation sets `licensedSheetCreator` to `true`, regardless of the value provided in the request body. */
	licensedSheetCreator?: boolean | null;
	/** User's full name (read-only). */
	name?: string | null;
	profileImage?: SmartsheetProfileImage | null;
	/** The expiration timestamp of the user's provisional seat type. It's null if the user doesn't have a `PROVISIONAL_MEMBER` seat type. **Note:** It's present only when a `planId` query parameter is supplied. */
	provisionalExpirationDate?: string | null;
	/** Indicates whether the user is a resource viewer (can access resource views). */
	resourceViewer?: boolean | null;
	/** User's seat type. **Note:** It's only present when **either or both** the `planId` and `seatType` query parameters are supplied (available to system admins only). */
	seatType?: string | null;
	/** Timestamp of the user's last seat type change. **Note:** It's only present when **either or both** the `planId` and `seatType` query parameters are supplied (available to system admins only). */
	seatTypeLastChangedAt?: string | null;
	/** **SUNSET** - The `sheetCount` attribute now holds the value `-1` and is included only if the retrieved user's `status` is `ACTIVE`. */
	sheetCount?: number | null;
	/** User status, set to one of the listed enum values. */
	status?: string | null;
};

/** User's plan object. */
export type SmartsheetUserPlan = {
	/** Unique identifier for the plan. */
	planId?: number | null;
	/** User's seat type. */
	seatType?: string | null;
	/** Timestamp of the user's last seat type change. */
	seatTypeLastChangedAt?: string | null;
	/** Indicates whether the user is internal to the plan's domain. */
	isInternal?: boolean | null;
	/** The expiration timestamp of the user's provisional seat type. It's null if the user doesn't have a `PROVISIONAL_MEMBER` seat type. */
	provisionalExpirationDate?: string | null;
	/** Name of the organization that owns the plan. **Note:** This property only shows when you pass `include=planName` on the request. */
	planName?: string | null;
};

export type SmartsheetUserProfile = {
	/** Current user's ID. */
	id?: number | null;
	account?: SmartsheetAccount | null;
	/** Indicates whether the user is a system admin (can manage user accounts and organization account). */
	admin?: boolean | null;
	/** The user's additional email addresses. */
	alternateEmails?: Array<SmartsheetAlternateEmail> | null;
	/** User's company. */
	company?: string | null;
	/** Timestamp of viewing an Enterprise Custom Welcome Screen by the current user. */
	customWelcomeScreenViewed?: string | null;
	/** User's department. */
	department?: string | null;
	/** Current user's primary email address. */
	email?: string | null;
	/** Current user's first name. */
	firstName?: string | null;
	/** Indicates whether the user is a group admin (can create and edit groups). */
	groupAdmin?: boolean | null;
	/** Indicates whether the user is a JIRA admin. */
	jiraAdmin?: boolean | null;
	/** Last login time of the current user. */
	lastLogin?: string | null;
	/** Current user's last name. */
	lastName?: string | null;
	/** Indicates whether the user is a licensed user (can create and own sheets). */
	licensedSheetCreator?: boolean | null;
	/** Current user's locale (see [ServerInfo](/api/smartsheet/openapi/serverinfo/serverinfo)). */
	locale?: string | null;
	/** User's mobile phone number. */
	mobilePhone?: string | null;
	profileImage?: SmartsheetProfileImage | null;
	/** Indicates whether the user is a resource viewer (can access resource views). */
	resourceViewer?: boolean | null;
	/** User's role. */
	role?: string | null;
	/** Indicates whether the user is a Salesforce admin. */
	salesforceAdmin?: boolean | null;
	/** Indicates whether the user is a registered Salesforce user. */
	salesforceUser?: boolean | null;
	/** **SUNSET** - The `sheetCount` attribute now holds the value `-1` and is included only if the retrieved user's `status` is `ACTIVE`. */
	sheetCount?: number | null;
	/** Current user's time zone ID. */
	timeZone?: string | null;
	/** User's title. */
	title?: string | null;
	/** User's work phone number. */
	workPhone?: string | null;
};

/** User profile image response. */
export type SmartsheetUserProfileImageResponse = {
	/** User's primary email address. */
	email?: string | null;
	/** User's full name (read-only). */
	name?: string | null;
	/** User's first name. */
	firstName?: string | null;
	/** User's last name. */
	lastName?: string | null;
	profileImage?: SmartsheetProfileImage | null;
	/** User ID. */
	id?: number | null;
};

export type SmartsheetUserAcceptInvite = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. > **Note:** Depending on the account's configuration, this property may instead contain the email address of the user who accepted the invitation (legacy behavior). Use `impactedUserEmail` to reliably identify the user who accepted the invitation. */
		emailAddress?: string | null;
		/** Email address of the user who accepted the invitation to join the organization account. This property is omitted if the email address isn't available. */
		impactedUserEmail?: string | null;
	} | null;
};

export type SmartsheetUserAddToAccount = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. > **Note:** Depending on the account's configuration, this property may instead contain the email address of the user added to the account (legacy behavior). Use `impactedUserEmail` to reliably identify the user added to the account. */
		emailAddress?: string | null;
		/** Email address of the user added to the organization account. This property is omitted if the email address isn't available. */
		impactedUserEmail?: string | null;
		/** Comma-delimited list of user types, e.g. `SYSTEM_ADMIN`, `LICENSED_USER`, `GROUP_ADMIN`, `RESOURCE_VIEWER`, `JIRA_ADMIN`, `JIRA_USER`, `SALESFORCE_ADMIN`, `SALESFORCE_USER`. The full list of available user types can be seen <a… */
		userTypes?: string | null;
	} | null;
};

export type SmartsheetUserDeactivate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user being deactivated */
		userEmail?: string | null;
	} | null;
};

export type SmartsheetUserDeclineInvite = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. > **Note:** Depending on the account's configuration, this property may instead contain the email address of the user who declined the invitation (legacy behavior). Use `impactedUserEmail` to reliably identify the user who declined the invitation. */
		emailAddress?: string | null;
		/** Email address of the user who declined the invitation to join the organization account. This property is omitted if the email address isn't available. */
		impactedUserEmail?: string | null;
		declineReason?: string | null;
	} | null;
};

export type SmartsheetUserDownloadSheetAccessReport = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetUserMergeUsers = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the source user being merged (account that will be removed) */
		sourceEmail?: string | null;
		/** Email address of the destination user (account that receives merged data) */
		destinationEmail?: string | null;
	} | null;
};

export type SmartsheetUserRemoveFromAccount = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. > **Note:** Depending on the account's configuration, this property may instead contain the email address of the user removed from the account (legacy behavior). Use `impactedUserEmail` to reliably identify the user removed from the account. */
		emailAddress?: string | null;
		/** Email address of the user removed from the organization account. This property is omitted if the email address isn't available. */
		impactedUserEmail?: string | null;
	} | null;
};

export type SmartsheetUserRemoveFromGroups = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetUserRemoveShares = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetUserSendInvite = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. > **Note:** Depending on the account's configuration, this property may instead contain the email address of the invited user (legacy behavior). Use `impactedUserEmail` to reliably identify the invited user. */
		emailAddress?: string | null;
		/** Email address of the user invited to the organization account. This property is omitted if the email address isn't available. */
		impactedUserEmail?: string | null;
		/** Comma-delimited list of user types, e.g. `SYSTEM_ADMIN`, `LICENSED_USER`, `GROUP_ADMIN`, `RESOURCE_VIEWER`, `JIRA_ADMIN`, `JIRA_USER`, `SALESFORCE_ADMIN`, `SALESFORCE_USER`. The full list of available user types can be seen <a… */
		userTypes?: string | null;
	} | null;
};

export type SmartsheetUserSendPasswordReset = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetUserTransferOwnedGroups = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the former group owner. */
		oldOwnerUserId?: string | null;
		/** ID of the new group owner. */
		newOwnerUserId?: string | null;
	} | null;
};

export type SmartsheetUserTransferOwnedItems = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the former group owner. */
		oldOwnerUserId?: string | null;
		/** ID of the new group owner. */
		newOwnerUserId?: string | null;
	} | null;
};

export type SmartsheetUserUpdateUser = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetUserViewUserRolesAndReports = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	/** Container object for additional event-specific properties. Properties depend upon the event type, but all events include an `emailAddress` property, representing the user responsible for the event as well as a `sourceIpAddress` property, representing the responsible's user IP address, if the… */
	additionalDetails?: {
		/** Email address of the user responsible for the event. For the five impacted-user `USER` events listed above, this may instead contain the impacted user's email address (legacy behavior); use `impactedUserEmail` for those events. */
		emailAddress?: string | null;
		/** IP address of the user responsible for the event. */
		sourceIpAddress?: string | null;
	} | null;
};

export type SmartsheetWebContentWidgetContent = {
	type?: string | null;
	/** The URL for the web content. */
	url?: string | null;
};

/** The webhook object. */
export type SmartsheetWebhook =
	| (SmartsheetPlanWebhook & {
			/** If `true`, the webhook is activated; Otherwise, it's inactive or deactivated. */
			enabled?: boolean | null;
			/** Scope of the subscription. */
			scope?: string | null;
			/** ID of the object whose events this webhook is subscribed to. */
			scopeObjectId?: number | null;
	  })
	| (SmartsheetSheetWebhook & {
			/** If `true`, the webhook is activated; Otherwise, it's inactive or deactivated. */
			enabled?: boolean | null;
			/** Scope of the subscription. */
			scope?: string | null;
			/** ID of the object whose events this webhook is subscribed to. */
			scopeObjectId?: number | null;
	  });

export type SmartsheetWebhookCoreAttributes = {
	/** HTTPS URL where callbacks are sent. */
	callbackUrl?: string | null;
	/** Webhook name. */
	name?: string | null;
	/** ID of the webhook. */
	id?: number | null;
	/** ID of the corresponding third-party app that created the webhook. It's only present if the webhook was created by a third-party app. */
	apiClientId?: string | null;
	/** API client name corresponding to third-party app that created the webhook. It's only present if the webhook was created by a third-party app. */
	apiClientName?: string | null;
	createdAt?: SmartsheetTimestamp | null;
	/** Details about the reason the webhook was disabled. It's only present when enabled=false. */
	disabledDetails?: string | null;
	modifiedAt?: SmartsheetTimestamp | null;
	/** Shared secret for this webhook, randomly generated by Smartsheet. See [Authenticating Callbacks](/api/smartsheet/guides/webhooks/webhook-callbacks#authenticating-callbacks-optional) for details about how this value can be used. */
	sharedSecret?: string | null;
	stats?: {
		/** When this webhook last made a callback attempt. */
		lastCallbackAttempt?: string | null;
		/** The number of retries the webhook had performed as of the last callback attempt. */
		lastCallbackAttemptRetryCount?: number | null;
		/** When this webhook last made a successful callback. */
		lastSuccessfulCallback?: string | null;
	} | null;
};

export type SmartsheetWidget = {
	/** Widget ID. */
	id?: number | null;
	/** Type of widget. */
	type?: string | null;
	/** The type of widget content depends on the value of widget.type. */
	contents?:
		| (
				| SmartsheetChartWidgetContent
				| SmartsheetCellLinkWidgetContent
				| SmartsheetImageWidgetContent
				| SmartsheetReportWidgetContent
				| SmartsheetRichTextWidgetContent
				| SmartsheetShortcutWidgetContent
				| SmartsheetTitleWidgetContent
				| SmartsheetWebContentWidgetContent
		  )
		| null;
	/** Number of rows that the widget occupies on the dashboard. */
	height?: number | null;
	/** True indicates that the client should display the widget title. This is independent of the title string which may be null or empty. */
	showTitle?: boolean | null;
	/** True indicates that the client should display the sheet icon in the widget title. */
	showTitleIcon?: boolean | null;
	/** Title of the widget. */
	title?: string | null;
	/** Title format descriptor (see [Cell formatting](/api/smartsheet/guides/advanced-topics/cell-formatting)). */
	titleFormat?: string | null;
	titleFont?: SmartsheetDashboardFont | null;
	/** Widget version number. */
	version?: number | null;
	/** Indicates the content layout. Must use a query parameter of level=2 to see this information. * 1 - centered * 2 - left aligned */
	viewMode?: number | null;
	/** Number of columns that the widget occupies on the dashboard. */
	width?: number | null;
	/** X-coordinate of widget's position on the dashboard. */
	xPosition?: number | null;
	/** Y-coordinate of widget's position on the dashboard. */
	yPosition?: number | null;
};

export type SmartsheetWidgetChartDataLabel = {
	labelType?: string | null;
};

export type SmartsheetWidgetChartGridLine = {
	lineStyle?: string | null;
};

/** Specifies what happens (the widget behavior) when a user clicks on the widget. */
export type SmartsheetWidgetHyperlink =
	| {
			/** Do nothing. */
			interactionType?: string | null;
	  }
	| {
			/** Opens the current org's distribution link; it's only available if the org has distribution links enabled. */
			interactionType?: string | null;
			url?: string | null;
	  }
	| {
			/** Opens the specified folder. */
			interactionType?: string | null;
			url?: string | null;
			folderId?: number | null;
	  }
	| {
			/** Opens the specified report. */
			interactionType?: string | null;
			url?: string | null;
			reportId?: number | null;
	  }
	| {
			/** Opens the specified sheet. */
			interactionType?: string | null;
			url?: string | null;
			sheetId?: number | null;
	  }
	| {
			/** Opens the specified dashboard. */
			interactionType?: string | null;
			url?: string | null;
			sightId?: number | null;
	  }
	| {
			/** Opens the specified workspace. */
			interactionType?: string | null;
			url?: string | null;
			workspaceId?: number | null;
	  }
	| {
			/** Opens the widget's source sheet. */
			interactionType?: string | null;
			url?: string | null;
			sheetId?: number | null;
	  }
	| {
			/** Opens the widget's source report. */
			interactionType?: string | null;
			url?: string | null;
			reportId?: number | null;
	  }
	| {
			/** Opens the website specified by the URL. */
			interactionType?: string | null;
			url?: string | null;
	  };

export type SmartsheetWorkspaceListing = {
	/** Workspace ID. */
	id?: number | null;
	/** Workspace name. */
	name?: string | null;
	accessLevel?: SmartsheetAccessLevel | null;
	/** URL that represents a direct link to the workspace in Smartsheet. */
	permalink?: string | null;
};

/** The metadata of a Workspace */
export type SmartsheetWorkspaceMetadata = {
	/** Workspace ID. */
	id?: number | null;
	/** Workspace name. */
	name?: string | null;
	/** URL to the workspace in Smartsheet. */
	permalink?: string | null;
	createdAt?: SmartsheetTimestamp2 | null;
	modifiedAt?: SmartsheetTimestamp2 | null;
	accessLevel?: (SmartsheetAccessLevel & SmartsheetJsonValue) | null;
};

export type SmartsheetWorkspaceAddShare = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates the access level granted to the group or user. Note that this access level represents the access level granted by this specific sharing action; it is not the group or user's effective access level for the workspace. */
		accessLevel?: string | null;
		/** ID of the user that was added to the workspace's sharing list. (Specific to share to user actions) */
		userId?: string | null;
		/** ID of the group that was added to the workspace's sharing list. (Specific to share to group actions) */
		groupId?: string | null;
	} | null;
};

export type SmartsheetWorkspaceAddShareMember = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates the access level granted to the user. Note that this access level represents the access level that has been granted to the user via group membership; it is not the user's effective access level for the workspace. */
		accessLevel?: string | null;
		/** ID of the user that was added to the group. */
		userId?: string | null;
		/** ID of the group the user was added to. */
		groupId?: string | null;
	} | null;
};

export type SmartsheetWorkspaceCreate = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Name of the workspace. */
		workspaceName?: string | null;
		/** ID of workspace that was copied to create the new workspace. (Only included if the workspace was created as a result of a *save as new* or *copy*) */
		sourceWorkspaceId?: string | null;
	} | null;
};

export type SmartsheetWorkspaceCreateRecurringBackup = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates whether attachments should be included in the recurring backup. The value is a string formatted boolean ("true" or "false"). */
		includeAttachments?: string | null;
		/** Indicates whether an email should be sent to the workspace's owner every time a recurring backup completes. The value is a string formatted boolean ("true" or "false"). */
		sendCompletionEmail?: string | null;
	} | null;
};

export type SmartsheetWorkspaceDelete = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetWorkspaceDeleteRecurringBackup = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetWorkspaceExport = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** The format that the workspace was exported ("excel" or "pdf"). Notice that the same value "excel" is displayed either when exporting to Microsoft Excel or when exporting to Google Sheets. */
		formatType?: string | null;
	} | null;
};

export type SmartsheetWorkspaceRemoveShare = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** ID of the user that was removed from the workspace's sharing list. (Specific to remove share from user actions) */
		userId?: string | null;
		/** ID of the group that was removed from the workspace's sharing list. (Specific to remove share from group actions) */
		groupId?: string | null;
	} | null;
};

export type SmartsheetWorkspaceRemoveShareMember = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetWorkspaceRename = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** New name of the workspace. */
		newName?: string | null;
		/** Previous name of the workspace. */
		oldName?: string | null;
	} | null;
};

export type SmartsheetWorkspaceRequestBackup = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates whether attachments should be included in the recurring backup. The value is a string formatted boolean ("true" or "false"). */
		includeAttachments?: string | null;
		/** Indicates whether an email should be sent to the workspace's owner every time a recurring backup completes. The value is a string formatted boolean ("true" or "false"). */
		sendCompletionEmail?: string | null;
	} | null;
};

export type SmartsheetWorkspaceSaveAsNew = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetWorkspaceTransferOwnership = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
	} | null;
};

export type SmartsheetWorkspaceUpdateRecurringBackup = SmartsheetEventBase & {
	/** The Smartsheet resource impacted by the event. */
	objectType?: string | null;
	/** The action applied to the specified object */
	action?: string | null;
	additionalDetails?: {
		/** IP address of the user responsible for the event. This field is only present if the source of the event is "WEB_APP". */
		sourceIpAddress?: string | null;
		/** Email address of the user responsible for the event. */
		emailAddress?: string | null;
		/** Indicates whether attachments should be included in the recurring backup. The value is a string formatted boolean ("true" or "false"). */
		includeAttachments?: string | null;
		/** Indicates whether an email should be sent to the workspace's owner every time a recurring backup completes. The value is a string formatted boolean ("true" or "false"). */
		sendCompletionEmail?: string | null;
	} | null;
};

export type SmartsheetCellObjectForRows = {
	/** The ID of the column that the cell is located in. */
	columnId?: number | null;
	/** Only returned if the include query string parameter contains **columnType**. */
	columnType?: string | null;
	/** A string, number, or a Boolean value -- depending on the cell type and the data in the cell. Cell values larger than 4000 characters are silently truncated. An empty cell returns no value. */
	value?: (string | number | boolean) | null;
	/** Visual representation of cell contents, as presented to the user in the UI. */
	displayValue?: string | null;
};

/** Array of ContactOption objects to specify a pre-defined list of values for the column. */
export type SmartsheetContactOptions = Array<SmartsheetContactOption>;

export type SmartsheetSchemasSheet = {
	/** Sheet ID. */
	id?: number | null;
	accessLevel?: SmartsheetAccessLevel | null;
	createdAt?: SmartsheetTimestamp | null;
	modifiedAt?: SmartsheetTimestamp | null;
	/** Sheet name. */
	name?: string | null;
	/** URL that represents a direct link to the sheet in Smartsheet. */
	permalink?: string | null;
	/** A number that is incremented every time a sheet is modified. */
	version?: number | null;
	source?: SmartsheetSource | null;
};

export type SmartsheetOperationInputs = {
	'alternateEmails.add': {
		/** ID of the user being accessed. */
		userId: number | string;
		body:
			| SmartsheetAddAlternateEmailInput
			| Array<SmartsheetAddAlternateEmailInput>;
	};
	'alternateEmails.delete': {
		/** ID of the user being accessed. */
		userId: number | string;
		/** ID of the alternate email being accessed. */
		alternateEmailId: number | string;
	};
	'alternateEmails.get': {
		/** ID of the user being accessed. */
		userId: number | string;
		/** ID of the alternate email being accessed. */
		alternateEmailId: number | string;
	};
	'alternateEmails.list': {
		/** ID of the user being accessed. */
		userId: number | string;
	};
	'alternateEmails.makePrimary': {
		/** ID of the user being accessed. */
		userId: number | string;
		/** ID of the alternate email being accessed. */
		alternateEmailId: number | string;
	};
	'attachmentVersions.deleteAll': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the attachment being accessed. */
		attachmentId: number | string;
	};
	'attachments.attachToComment': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the comment being accessed. */
		commentId: number | string;
		/** The file to upload. */
		file: FileInput;
	};
	'attachments.attachToRow': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the sheet row being accessed. */
		rowId: number | string;
		/** The file to upload. */
		file: FileInput;
	};
	'attachments.attachToSheet': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** The file to upload. */
		file: FileInput;
	};
	'attachments.delete': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the attachment being accessed. */
		attachmentId: number | string;
	};
	'attachments.get': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the attachment being accessed. */
		attachmentId: number | string;
	};
	'attachments.listOnDiscussion': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the discussion being accessed. */
		discussionId: number | string;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
	};
	'attachments.listOnRow': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the sheet row being accessed. */
		rowId: number | string;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
	};
	'attachments.listOnSheet': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
	};
	'attachments.listVersions': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the attachment being accessed. */
		attachmentId: number | string;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
	};
	'attachments.uploadVersion': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the attachment being accessed. */
		attachmentId: number | string;
		/** The file to upload. */
		file: FileInput;
	};
	'automationRules.delete': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the automation rule being accessed */
		automationRuleId: number | string;
	};
	'automationRules.get': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the automation rule being accessed */
		automationRuleId: number | string;
	};
	'automationRules.list': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
	};
	'automationRules.update': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the automation rule being accessed */
		automationRuleId: number | string;
		/** AutomationRule ID. */
		id?: number;
		/** An [AutomationAction object](/api/smartsheet/openapi/automationrules/automationaction) containing information for this rule, such as type, recipients, and frequency. */
		action?: SmartsheetJsonValue;
		/** A timestamp of when the rule was originally added. */
		createdAt?: SmartsheetTimestampInput;
		/** `User` object containing `name` and `email` of the creator of this rule. */
		createdBy?: SmartsheetMiniUserInput;
		/** Machine-readable reason a rule is disabled: * `APPROVAL_COLUMN_MISSING` This rule's approval status column has been deleted. * `APPROVAL_COLUMN_WRONG_TYPE` The approval column must be a dropdown column. * `AUTOMATION_NOT_ENABLED_FOR_ORG` To create or edit automated actions, you need to upgrade… */
		disabledReason?:
			| 'APPROVAL_COLUMN_MISSING'
			| 'APPROVAL_COLUMN_WRONG_TYPE'
			| 'AUTOMATION_NOT_ENABLED_FOR_ORG'
			| 'COLUMN_MISSING'
			| 'COLUMN_TYPE_INCOMPATIBLE'
			| 'NO_POTENTIAL_RECIPIENTS'
			| 'NO_VALID_SELECTED_COLUMNS';
		/** Descriptive reason a rule is disabled. */
		disabledReasonText?: string;
		/** If true, indicates that the rule is active. */
		enabled?: boolean;
		/** The datetime for when the change was made to the rule. */
		modifiedAt?: SmartsheetTimestampInput;
		/** `User` object containing the `name` and `email` of the user that made the change. */
		modifiedBy?: SmartsheetMiniUserInput;
		/** Rule name as shown in the UI. */
		name?: string;
		/** If true, indicates that the current user can modify the rule. */
		userCanModify?: boolean;
	};
	'cells.addImage': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the sheet row being accessed. */
		rowId: number | string;
		/** ID of the sheet column being accessed. */
		columnId: number | string;
		/** Url-encoded alternate text for the image */
		altText?: string;
		/** You may use the query string parameter **overrideValidation** with a value of **true** to allow a cell value outside of the validation limits. You must specify **strict** with a value of **false** to bypass value type checking. */
		overrideValidation?: boolean;
		/** The file to upload. */
		file: FileInput;
	};
	'cells.getHistory': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the sheet row being accessed. */
		rowId: number | string;
		/** ID of the sheet column being accessed. */
		columnId: number | string;
		/** A comma-separated list of elements to copy: * **columnType** - includes the columnType attribute for each Cell object * **objectValue** - when used in combination with a level query parameter, includes the email addresses for a multi-contact cell. */
		include?: 'columnType' | 'objectValue';
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** Specifies whether object data types, such as multi-contact data are returned in a backwards-compatible, text format in text/number columns. - Set `level=0` (default) to use text/number columns for multi-contact data and multi-picklist data. - Set `level=1` to use multiple-entry contact list… */
		level?: number;
	};
	'columns.add': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		body:
			| SmartsheetColumnCreateRequestObjectInput
			| Array<SmartsheetColumnCreateRequestObjectInput>;
	};
	'columns.delete': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the sheet column being accessed. */
		columnId: number | string;
	};
	'columns.get': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the sheet column being accessed. */
		columnId: number | string;
		/** Specifies whether object data types, such as multi-contact data are returned in a backwards-compatible, text format in text/number columns. - Set `level=0` (default) to use text/number columns for multi-contact data and multi-picklist data. - Set `level=1` to use multiple-entry contact list… */
		level?: number;
	};
	'columns.list': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** Specifies whether object data types, such as multi-contact data are returned in a backwards-compatible, text format in text/number columns. - Set `level=0` (default) to use text/number columns for multi-contact data and multi-picklist data. - Set `level=1` to use multiple-entry contact list… */
		level?: number;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
	};
	'columns.update': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the sheet column being accessed. */
		columnId: number | string;
		/** Column description. */
		description?: string;
		/** The format descriptor (see [Cell formatting](/api/smartsheet/guides/advanced-topics/cell-formatting)). **Note:** It's only returned if the `include` query string parameter contains `format` and this column has a non-default format applied to it. */
		format?: string;
		/** If set to `true`, the column is hidden. */
		hidden?: boolean;
		/** The column's position in the sheet. Indexes start at `0`. */
		index?: number;
		/** If set to `true`, the column is locked. Locking a column requires owner or admin permissions on the sheet. */
		locked?: boolean;
		/** Column title. */
		title?: string;
		/** The column's display width in pixels. */
		width?: number;
		formula?: string;
		primary?: boolean;
		tags?:
			| Array<'GANTT_DISPLAY_LABEL'>
			| Array<'CARD_DONE'>
			| Array<
					| 'GANTT_START_DATE'
					| 'GANTT_END_DATE'
					| 'BASELINE_START_DATE'
					| 'BASELINE_END_DATE'
					| 'CALENDAR_START_DATE'
					| 'CALENDAR_END_DATE'
			  >
			| Array<'GANTT_DURATION' | 'BASELINE_VARIANCE'>
			| Array<'GANTT_PERCENT_COMPLETE'>
			| Array<'GANTT_PREDECESSOR'>
			| Array<'GANTT_ASSIGNED_RESOURCE'>
			| Array<'GANTT_ALLOCATION'>;
		/** The column's type. See [Column Types](/api/smartsheet/openapi/columns). */
		type?:
			| 'TEXT_NUMBER'
			| 'CHECKBOX'
			| 'CONTACT_LIST'
			| 'DATETIME'
			| 'DATE'
			| 'ABSTRACT_DATETIME'
			| 'PICKLIST'
			| 'DURATION'
			| 'MULTI_CONTACT_LIST'
			| 'MULTI_PICKLIST'
			| 'PREDECESSOR';
		validation?: boolean;
		autoNumberFormat?: SmartsheetAutoNumberFormatInput;
		/** If this property is set, the column contains auto-generated numbers. Its [Auto-number format object](/api/smartsheet/openapi/schemas/autonumberformat) describes the mask used to generate column values. */
		systemColumnType?:
			| 'AUTO_NUMBER'
			| 'CREATED_BY'
			| 'CREATED_DATE'
			| 'MODIFIED_BY'
			| 'MODIFIED_DATE';
		symbol?: 'FLAG' | 'STAR' | SmartsheetColumnSymbolInput;
		contactOptions?: SmartsheetContactOptionsInput;
		options?: Array<string>;
	};
	'comments.create': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the discussion being accessed. */
		discussionId: number | string;
		/** Comment body. */
		text?: string;
	};
	'comments.delete': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the comment being accessed. */
		commentId: number | string;
	};
	'comments.get': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the comment being accessed. */
		commentId: number | string;
	};
	'comments.update': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the comment being accessed. */
		commentId: number | string;
		/** Comment body. */
		text?: string;
	};
	'contacts.get': {
		/** ID of the contact being accessed. */
		contactId: string;
		/** A comma-separated list of optional elements to include in the response: * **profileImage** */
		include?: 'profileImage';
	};
	'contacts.list': {
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
		/** When specified with a date and time value, response only includes the objects that are modified on or after the date and time specified. If you need to keep track of frequent changes, it may be more useful to use Get Sheet Version. */
		modifiedSince?: SmartsheetTimestampInput;
		/** Set to `true` to use Unix timestamps--milliseconds since the Epoch (January 1, 1970, UTC)--for all date/time fields. **Important:** If you're also specifying date criteria (such as a modified since date) using another input parameter, use the same date format you're specifying here. */
		numericDates?: boolean;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
	};
	'crossSheetReferences.create': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** Sheet ID of source sheet. */
		sourceSheetId?: number;
		/** Friendly name of reference. Auto-generated unless specified in Create Cross-sheet References. */
		name?: string;
		endColumnId?: number;
		startColumnId?: number;
		endRowId?: number;
		startRowId?: number;
	};
	'crossSheetReferences.get': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the cross-sheet reference being accessed. */
		crossSheetReferenceId: number | string;
	};
	'crossSheetReferences.list': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
	};
	'dashboards.copy': {
		/** ID of the dashboard (sight) being accessed. */
		sightId: number | string;
		/** The ID of the destination container. */
		destinationId: number;
		/** Type of destination container. The `"home"` enum is **Deprecated** since March 25, 2025, and will be removed. */
		destinationType?: 'folder' | 'home' | 'workspace' | null;
		/** Name of the newly created object (when copying a dashboard, folder, or sheet). */
		newName?: string;
	};
	'dashboards.delete': {
		/** ID of the dashboard (sight) being accessed. */
		sightId: number | string;
	};
	'dashboards.get': {
		/** ID of the dashboard (sight) being accessed. */
		sightId: number | string;
		/** Allows COMMENTER access for inputs and return values. For backwards-compatibility, VIEWER is the default. For example, to see whether a user has COMMENTER access for a sheet, use accessApiLevel=1. */
		accessApiLevel?: number;
		/** A comma-separated list of optional elements to include in the response: * **objectValue** - when used in combination with a **level** query parameter, includes the email addresses for multi-contact data. * **source** - the Source object for any Sight that was created from another Sight, if any */
		include?: 'objectValue' | 'source';
		/** Specifies whether new functionality, such as multi-contact data is returned in a backwards-compatible, text format (**level=0**, default), multi-contact data (**level=2**), multi-picklist data (**level=3**), or Metric widget with sheet summary (**level=4**). */
		level?: number;
		/** Set to `true` to use Unix timestamps--milliseconds since the Epoch (January 1, 1970, UTC)--for all date/time fields. **Important:** If you're also specifying date criteria (such as a modified since date) using another input parameter, use the same date format you're specifying here. */
		numericDates?: boolean;
	};
	'dashboards.getPath': {
		/** ID of the dashboard (sight) being accessed. */
		sightId: number | string;
	};
	'dashboards.getPublishStatus': {
		/** ID of the dashboard (sight) being accessed. */
		sightId: number | string;
	};
	'dashboards.list': {
		/** Set to `true` to use Unix timestamps--milliseconds since the Epoch (January 1, 1970, UTC)--for all date/time fields. **Important:** If you're also specifying date criteria (such as a modified since date) using another input parameter, use the same date format you're specifying here. */
		numericDates?: boolean;
		/** The lastKey token returned from the previous page of results. If not specified, the first page of results is returned. */
		lastKey?: string;
		/** The maximum number of items to return in the response. The actual number of items returned may be less than `maxItems`. If the total number of dashboards the user has access to exceeds `maxItems`, the response will include a `lastKey` field. This key can be used as a parameter in subsequent… */
		maxItems?: number;
	};
	'dashboards.move': {
		/** ID of the dashboard (sight) being accessed. */
		sightId: number | string;
		/** The ID of the destination container. */
		destinationId: number;
		/** Type of destination container. The `"home"` enum is **Deprecated** since March 25, 2025, and will be removed. */
		destinationType: 'folder' | 'home' | 'workspace' | null;
	};
	'dashboards.setPublishStatus': {
		/** ID of the dashboard (sight) being accessed. */
		sightId: number | string;
		/** Indicates who can access the 'Read-Only Full' view of the published dashboard. Only returned in the response if **readOnlyFullEnabled = true**. * **ALL** - available to anyone who has the link. * **ORG** - available only to members of the dashboard owner's Smartsheet organization account. *… */
		readOnlyFullAccessibleBy?: 'ALL' | 'ORG';
		/** If true, a rich version of the dashboard is published with the ability to use shortcuts and widget interactions. */
		readOnlyFullEnabled: boolean;
	};
	'dashboards.update': {
		/** ID of the dashboard (sight) being accessed. */
		sightId: number | string;
		/** Set to `true` to use Unix timestamps--milliseconds since the Epoch (January 1, 1970, UTC)--for all date/time fields. **Important:** If you're also specifying date criteria (such as a modified since date) using another input parameter, use the same date format you're specifying here. */
		numericDates?: boolean;
		/** Dashboard name. */
		name?: string;
	};
	'dataClassification.getSettings': {
		/** The ID of the plan whose classification settings to return. Required unless `assetType` and `assetId` are provided. If all three parameters are provided, `assetType` and `assetId` take precedence. */
		planId?: number;
		/** The type of the asset: `sheet`, `report`, or `sight` (dashboard). Must be provided together with `assetId`. */
		assetType?: 'sheet' | 'report' | 'sight';
		/** The ID of the sheet, report, or dashboard. Must be provided together with `assetType`. */
		assetId?: number;
	};
	'discussions.create': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		comment?: SmartsheetCommentTextInput;
	};
	'discussions.createOnRow': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the sheet row being accessed. */
		rowId: number | string;
		comment?: SmartsheetCommentTextInput;
	};
	'discussions.delete': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the discussion being accessed. */
		discussionId: number | string;
	};
	'discussions.get': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the discussion being accessed. */
		discussionId: number | string;
	};
	'discussions.list': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** A comma-separated list of optional elements to include in the response: * **attachments** - effective only if comments is present, otherwise ignored * **comments** - include all comments in threads */
		include?: 'attachments' | 'comments';
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
	};
	'discussions.listOnRow': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the sheet row being accessed. */
		rowId: number | string;
		/** A comma-separated list of optional elements to include in the response: * **attachments** - effective only if comments is present, otherwise ignored * **comments** - include all comments in threads */
		include?: 'attachments' | 'comments';
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
	};
	'events.list': {
		/** The earliest time from which events are included in the response. Events before this time are excluded. This parameter is required if `streamPosition` is not used. The date-time value is resolved to the nearest hour. The value is interpreted as ISO-8601 format (for example,… */
		since?: string;
		/** The latest time up to which events are included in the response. Events after this time are excluded. This parameter requires using the `since` parameter. The date-time value is resolved to the nearest hour. The value is interpreted as ISO-8601 format (for example, `YYYY-MM-DDThh:mm:ssZ`),… */
		to?: string;
		/** Indicates next set of events to return. Use value of `nextStreamPosition` returned from the previous call. This parameter is required if `since` is not used. */
		streamPosition?: string;
		/** Maximum number of events to return as response to this call. Must be between 1 through 10,000 (inclusive). Defaults to 1,000 if not specified. */
		maxCount?: number;
		/** Set to `true` to use Unix timestamps--milliseconds since the Epoch (January 1, 1970, UTC)--for all date/time fields. Default is `false`, which means ISO-8601 format (for example, `YYYY-MM-DDThh:mm:ssZ`). */
		numericDates?: boolean;
		/** The target managed plan for which to list events. Authorized if the caller is a system administrator on either the target managed plan or the main plan in EPM hierarchy. */
		managedPlanId?: number;
	};
	'events.listFiltered': {
		/** Array of sheet Ids used to filter events. Only events related to the specified sheet Ids are returned. */
		sheetIds?: Array<string>;
		/** Array of workspace Ids used to filter events. Only events related to the specified workspace Ids are returned. */
		workspaceIds?: Array<string>;
		/** The earliest time from which events are included in the response. Events before this time are excluded. This field is intended for use when backfilling data at client startup or recovery--don't use it for fine-grained date-based queries. Therefore, resolution is limited to the nearest hour. The… */
		since?: string;
		/** The latest time up to which events are included in the response. Events after this time are excluded. The `to` field requires using the `since` body field (above). This field is intended for use when backfilling data at client startup or recovery--don't use it for fine-grained date-based… */
		to?: string;
		/** Indicates next set of events to return. Use value of `nextStreamPosition` returned from the previous call. You must pass in a value for either `since` or `streamPosition` and never both. */
		streamPosition?: string;
		/** Maximum number of events to return as response to this call. Must be between 1 through 10,000 (inclusive). Defaults to 1,000 if not specified. */
		maxCount?: number;
		/** If set to `true`, Unix timestamps--milliseconds since the Epoch (January 1, 1970, UTC)--are used for all date/time fields. Default is false, which means ISO-8601 format (for example, `YYYY-MM-DDThh:mm:ssZ`). */
		numericDates?: boolean;
		/** The target managed plan for which to list events. Authorized if the caller is a licensed user on either the target managed plan or the main plan in EPM hierarchy. */
		managedPlanId?: number;
	};
	'favorites.add': {
		/** ID of the user. */
		actorId?: string;
		body: SmartsheetFavoriteInput | Array<SmartsheetFavoriteInput>;
	};
	'favorites.delete': {
		/** The favorite type. */
		favoriteType:
			| 'folder'
			| 'report'
			| 'sheet'
			| 'sight'
			| 'template'
			| 'workspace';
		/** ID of the favorite being accessed. For example, the ID of a sheet or report. */
		favoriteId: number | string;
		/** ID of the user. */
		actorId?: string;
	};
	'favorites.deleteMany': {
		/** The favorite type. */
		favoriteType:
			| 'folder'
			| 'report'
			| 'sheet'
			| 'sight'
			| 'template'
			| 'workspace';
		/** ID of the user. */
		actorId?: string;
		/** A comma-separated list of Ids of the favorited item. */
		objectIds: string;
	};
	'favorites.get': {
		/** The favorite type. */
		favoriteType:
			| 'folder'
			| 'report'
			| 'sheet'
			| 'sight'
			| 'template'
			| 'workspace';
		/** ID of the favorite being accessed. For example, the ID of a sheet or report. */
		favoriteId: number | string;
		/** ID of the user. */
		actorId?: string;
		/** A comma-separated list of optional elements to include in the response. */
		include?: 'directId' | 'name';
	};
	'favorites.list': {
		/** ID of the user. */
		actorId?: string;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** A comma-separated list of optional elements to include in the response. */
		include?: 'directId' | 'name';
	};
	'folders.copy': {
		/** ID of the folder being accessed. */
		folderId: number | string;
		/** A comma-separated list of elements to copy. If you omit `"data"`, the copy contains only the sheet structure (columns). To copy rows and formatting, include `"data"`. - `"attachments"` - `"cellLinks"` - includes cross-sheet references - `"data"` - includes formatting - `"discussions"` - includes… */
		include?:
			| 'attachments'
			| 'cellLinks'
			| 'data'
			| 'discussions'
			| 'filters'
			| 'forms'
			| 'ruleRecipients'
			| 'rules'
			| 'shares';
		/** When specified with a value of **sheetHyperlinks**, excludes this category from the response */
		exclude?: 'sheetHyperlinks';
		/** A comma-separated list of references to NOT re-map for the newly created folder. */
		skipRemap?: 'cellLinks' | 'reports' | 'sheetHyperlinks' | 'sights';
		/** Name of the newly created folder. */
		newName?: string;
		/** Type of destination container. */
		destinationType: 'folder' | 'workspace' | 'home';
		/** The ID of the destination folder or workspace. */
		destinationId?: number;
	};
	'folders.createFolder': {
		/** ID of the folder being accessed. */
		folderId: number | string;
		/** Folder name. */
		name?: string;
	};
	'folders.delete': {
		/** ID of the folder being accessed. */
		folderId: number | string;
	};
	'folders.getMetadata': {
		/** The ID of the folder */
		folderId: number | string;
		/** A comma-separated list of optional elements to include in the response: * **source** - adds the Source object indicating which object this resource was created from, if any */
		include?: 'source';
		/** Set to `true` to use Unix timestamps--milliseconds since the Epoch (January 1, 1970, UTC)--for all date/time fields. **Important:** If you're also specifying date criteria (such as a modified since date) using another input parameter, use the same date format you're specifying here. */
		numericDates?: boolean;
	};
	'folders.getPath': {
		/** ID of the folder being accessed. */
		folderId: number | string;
	};
	'folders.listChildren': {
		/** The ID of the folder */
		folderId: number | string;
		/** A comma-separated list of the child types to include in the response. When `templates` is included, you must also include `sheets` in `childrenResourceTypes` since templates are sheet templates. */
		childrenResourceTypes?:
			| 'sheets'
			| 'reports'
			| 'sights'
			| 'folders'
			| 'templates';
		/** A comma-separated list of optional elements to include in the response: * **source** - adds the Source object indicating which object this resource was created from, if any * **ownerInfo** Returns the user with owner permissions, or the user with admin permissions if there is no owner assigned.… */
		include?: 'source' | 'ownerInfo';
		/** Set to `true` to use Unix timestamps--milliseconds since the Epoch (January 1, 1970, UTC)--for all date/time fields. **Important:** If you're also specifying date criteria (such as a modified since date) using another input parameter, use the same date format you're specifying here. */
		numericDates?: boolean;
		/** Allows COMMENTER access for inputs and return values. For backwards-compatibility, VIEWER is the default. For example, to see whether a user has COMMENTER access for a sheet, use accessApiLevel=1. */
		accessApiLevel?: number;
		/** The lastKey token returned from the previous page of results. If not specified, the first page of results is returned. */
		lastKey?: string;
		/** The maximum number of items to return in the response. */
		maxItems?: number;
	};
	'folders.move': {
		/** ID of the folder being accessed. */
		folderId: number | string;
		/** The ID of the destination container. */
		destinationId: number;
		/** Type of destination container. The `"home"` enum is **Deprecated** since March 25, 2025, and will be removed. */
		destinationType: 'folder' | 'home' | 'workspace' | null;
	};
	'folders.update': {
		/** ID of the folder being accessed. */
		folderId: number | string;
		/** Folder name. */
		name?: string;
	};
	'groups.addMembers': {
		/** ID of the group being accessed */
		groupId: number | string;
		body: SmartsheetGroupMemberInput | Array<SmartsheetGroupMemberInput>;
	};
	'groups.create': {
		/** **name** (required) Must be unique within the organization account. */
		name?: string;
		/** **description** (optional) */
		description?: string;
		members?: Array<{
			/** Group member's email address. */
			email?: string;
		}>;
	};
	'groups.delete': {
		/** ID of the group being accessed */
		groupId: number | string;
	};
	'groups.get': {
		/** ID of the group being accessed */
		groupId: number | string;
	};
	'groups.list': {
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
		/** When specified with a date and time value, response only includes the objects that are modified on or after the date and time specified. If you need to keep track of frequent changes, it may be more useful to use Get Sheet Version. */
		modifiedSince?: SmartsheetTimestampInput;
		/** Set to `true` to use Unix timestamps--milliseconds since the Epoch (January 1, 1970, UTC)--for all date/time fields. **Important:** If you're also specifying date criteria (such as a modified since date) using another input parameter, use the same date format you're specifying here. */
		numericDates?: boolean;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
	};
	'groups.removeMember': {
		/** ID of the group being accessed */
		groupId: number | string;
		/** ID of the user being accessed. */
		userId: number | string;
	};
	'groups.update': {
		/** ID of the group being accessed */
		groupId: number | string;
		/** name (Optional) Must be unique within the organization account. */
		name?: string;
		/** Description (optional). */
		description?: string;
		/** ownerId (optional) Id of an admin user to whom the group ownership is transferred. */
		ownerId?: number;
	};
	'images.listUrls': {
		body: Array<SmartsheetImageUrlInput>;
	};
	'proofRequests.deleteAll': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the original proof. */
		proofId: number | string;
	};
	'proofs.attachFile': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the original proof. */
		proofId: number | string;
		/** The file to upload. */
		file: FileInput;
	};
	'proofs.create': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the sheet row being accessed. */
		rowId: number | string;
		/** The file to upload. */
		file: FileInput;
	};
	'proofs.createDiscussion': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the original proof. */
		proofId: number | string;
		comment?: SmartsheetCommentTextInput;
	};
	'proofs.createVersion': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the original proof. */
		proofId: number | string;
		/** The file to upload. */
		file: FileInput;
	};
	'proofs.delete': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the original proof. */
		proofId: number | string;
	};
	'proofs.deleteVersion': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the original proof. */
		proofId: number | string;
	};
	'proofs.get': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the original proof. */
		proofId: number | string;
		/** A comma-separated list of optional elements to include in the response. */
		include?: 'attachments' | 'discussions';
	};
	'proofs.list': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
	};
	'proofs.listAttachments': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the original proof. */
		proofId: number | string;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
	};
	'proofs.listDiscussions': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the original proof. */
		proofId: number | string;
		/** A comma-separated list of optional elements to include in the response: * **attachments** - effective only if comments is present, otherwise ignored * **comments** - include all comments in threads */
		include?: 'attachments' | 'comments';
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
	};
	'proofs.listRequestActions': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the original proof. */
		proofId: number | string;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
	};
	'proofs.listVersions': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the original proof. */
		proofId: number | string;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
	};
	'proofs.sendRequests': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the original proof. */
		proofId: number | string;
		/** Indicates whether to send a copy of the email to the sender. */
		ccMe?: boolean;
		/** The message of the email. */
		message?: string;
		/** Array of recipients. */
		sendTo?: Array<SmartsheetRecipientInput>;
		/** The subject of the email. */
		subject?: string;
		/** Whether the description is downloadable. */
		isDownloadable?: boolean;
	};
	'proofs.update': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the original proof. */
		proofId: number | string;
		isCompleted?: boolean;
	};
	'reports.addColumns': {
		/** ID of the report being accessed. */
		reportId: number | string;
		body?: Array<SmartsheetAddReportColumnInput>;
	};
	'reports.addScope': {
		/** ID of the report being accessed. */
		reportId: number | string;
		body: Array<SmartsheetReportScopeInput>;
	};
	'reports.create': {
		/** Report name. */
		name: string;
		/** List of columns to be included in the report. **Matching Columns:** The source sheet columns are matched in these ways: - [`type`, `title`] for **regular columns** - [`type`, `systemColumnType`] for **system columns** - [`type=TEXT_NUMBER`, `primary=true`] for the **primary** column -… */
		columns: Array<SmartsheetReportColumnInput>;
		/** An array of objects representing sheets and/or workspaces for adding source sheets to the report. */
		scope: Array<SmartsheetReportScopeInput>;
		reportDefinition?: SmartsheetReportDefinitionInput;
		/** It is `true` if the report is a sheet summary; otherwise it is a row report. */
		isSummaryReport?: boolean;
		destination: SmartsheetContainerDestinationForCreateInput;
	};
	'reports.delete': {
		/** Allows COMMENTER access for inputs and return values. For backwards-compatibility, VIEWER is the default. For example, to see whether a user has COMMENTER access for a sheet, use accessApiLevel=1. */
		accessApiLevel?: number;
		/** ID of the report being accessed. */
		reportId: number | string;
	};
	'reports.deleteColumn': {
		/** ID of the report being accessed. */
		reportId: number | string;
		/** Virtual ID of the report column being accessed. */
		columnVirtualId: number | string;
	};
	'reports.get': {
		/** Allows COMMENTER access for inputs and return values. For backwards-compatibility, VIEWER is the default. For example, to see whether a user has COMMENTER access for a sheet, use accessApiLevel=1. */
		accessApiLevel?: number;
		/** ID of the report being accessed. */
		reportId: number | string;
		/** A comma-separated list of optional elements to include in the response: * **attachments** * **discussions** * **proofs** * **format** * **objectValue** - when used in combination with a level query parameter, includes the email addresses for multi-contact data * **scope** - adds the report's… */
		include?:
			| 'attachments'
			| 'discussions'
			| 'proofs'
			| 'format'
			| 'objectValue'
			| 'scope'
			| 'source'
			| 'sourceSheets';
		/** A comma-separated list of optional elements to not include in the response */
		exclude?: 'linkInFromCellDetails' | 'linksOutToCellsDetails';
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** specifies whether new functionality, such as multi-contact data is returned in a backwards-compatible, text format (level=0, default), multi-contact data (level=1), or multi-picklist data (level=3). */
		level?: number;
	};
	'reports.getColumn': {
		/** ID of the report being accessed. */
		reportId: number | string;
		/** Virtual ID of the report column being accessed. */
		columnVirtualId: number | string;
		/** specifies whether new functionality, such as multi-contact data is returned in a backwards-compatible, text format (level=0, default), multi-contact data (level=1), or multi-picklist data (level=3). */
		level?: number;
	};
	'reports.getDefinition': {
		/** ID of the report being accessed. */
		reportId: number | string;
	};
	'reports.getPath': {
		/** ID of the report being accessed. */
		reportId: number | string;
	};
	'reports.getPublishStatus': {
		/** ID of the report being accessed. */
		reportId: number | string;
	};
	'reports.getScope': {
		/** ID of the report being accessed. */
		reportId: number | string;
		/** The lastKey token returned from the previous page of results. If not specified, the first page of results is returned. */
		lastKey?: string;
		/** Request query parameter used in endpoints that support token based pagination. The maximum amount of items to return in the response. The default and minimum are 100. */
		maxItems?: number;
	};
	'reports.list': {
		/** When specified with a date and time value, response only includes the objects that are modified on or after the date and time specified. If you need to keep track of frequent changes, it may be more useful to use Get Sheet Version. */
		modifiedSince?: SmartsheetTimestampInput;
	};
	'reports.listColumns': {
		/** ID of the report being accessed. */
		reportId: number | string;
		/** The lastKey token returned from the previous page of results. If not specified, the first page of results is returned. */
		lastKey?: string;
		/** Request query parameter used in endpoints that support token based pagination. The maximum amount of items to return in the response. The default and minimum are 100. */
		maxItems?: number;
		/** specifies whether new functionality, such as multi-contact data is returned in a backwards-compatible, text format (level=0, default), multi-contact data (level=1), or multi-picklist data (level=3). */
		level?: number;
	};
	'reports.removeScope': {
		/** ID of the report being accessed. */
		reportId: number | string;
		body: Array<SmartsheetReportScopeInput>;
	};
	'reports.sendEmail': {
		/** ID of the report being accessed. */
		reportId: number | string;
		/** Indicates whether to send a copy of the email to the sender. */
		ccMe?: boolean;
		/** The message of the email. */
		message?: string;
		/** Array of recipients. */
		sendTo?: Array<SmartsheetRecipientInput>;
		/** The subject of the email. */
		subject?: string;
		/** One of the following values: **EXCEL**, **PDF**, or **PDF_GANTT**. */
		format?: string;
		formatDetails?: SmartsheetFormatDetailsInput;
	};
	'reports.setPublishStatus': {
		/** ID of the report being accessed. */
		reportId: number | string;
		/** Indicates who can access the 'Read-Only Full' view of the published report: * If **ALL**, it is available to anyone who has the link. * If **ORG**, it is available only to members of the report owner's Smartsheet organization account. * If **SHARED**, it is available only to users shared to the… */
		readOnlyFullAccessibleBy?: string;
		/** Indicates which view the user has set for a read-only, default view of the published report. Must be one of the following values: **CALENDAR**, **CARD**, or **GRID**. */
		readOnlyFullDefaultView?: string;
		/** (Required) If **true**, a rich version of the report is published with the ability to download row attachments and discussions. */
		readOnlyFullEnabled?: boolean;
		/** **Deprecated** Indicates whether the left nav toolbar is displayed. The default, or **true**, is to display the toolbar. If **false**, hides the toolbar. */
		readOnlyFullShowToolbar?: boolean;
		/** URL for 'Read-Only Full' view of the published report. Only returned in a response if **readOnlyFullEnabled** = **true**. */
		readOnlyFullUrl?: string;
	};
	'reports.updateColumn': {
		/** ID of the report being accessed. */
		reportId: number | string;
		/** Virtual ID of the report column being accessed. */
		columnVirtualId: number | string;
		/** Title of a column. */
		title?: string;
		/** Column index or position. This number is zero-based. Indicates the position of the column in the generated report. */
		index?: number;
		/** Indicates whether the column is hidden. */
		hidden?: boolean;
		/** Display width of the column in pixels. */
		width?: number;
	};
	'reports.updateDefinition': {
		/** ID of the report being accessed. */
		reportId: number | string;
		filters?: SmartsheetReportFilterExpressionInput;
		/** List of report grouping criteria. */
		groupingCriteria?: Array<SmartsheetReportGroupingCriterionInput>;
		/** List of report summarizing criteria. */
		summarizingCriteria?: Array<SmartsheetReportSummarizingCriterionInput>;
		/** List of report sorting criteria. */
		sortingCriteria?: Array<SmartsheetReportSortingCriterionInput>;
	};
	'rows.add': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** Allows COMMENTER access for inputs and return values. For backwards-compatibility, VIEWER is the default. For example, to see whether a user has COMMENTER access for a sheet, use accessApiLevel=1. */
		accessApiLevel?: number;
		/** When specified with a value of true, enables partial success for this bulk operation. See [Bulk operations > Partial success](/api/smartsheet/guides/advanced-topics/scalability-options) for more information. */
		allowPartialSuccess?: boolean;
		/** You may use the query string parameter **overrideValidation** with a value of **true** to allow a cell value outside of the validation limits. You must specify **strict** with a value of **false** to bypass value type checking. */
		overrideValidation?: boolean;
		body: SmartsheetRowInput | Array<SmartsheetRowInput>;
	};
	'rows.copy': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** A comma-separated list of row elements to copy in addition to the cell data: * **all** - specify a value of **all** to include everything (attachments, children, and discussions). * **attachments** * **children** - if specified, any child rows of the rows specified in the request are also copied… */
		include?: 'all' | 'attachments' | 'children' | 'discussions';
		/** **true** or **false**: default is **false**. If set to **true**, specifying row Ids that do not exist within the source sheet does not cause an error response. If omitted or set to **false**, specifying row Ids that do not exist within the source sheet causes an error response (and no rows are… */
		ignoreRowsNotFound?: boolean;
		/** The Ids of the rows to move or copy from the source sheet. */
		rowIds?: Array<number>;
		to?: SmartsheetCopyOrMoveRowDestinationInput;
	};
	'rows.deleteMany': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** A comma-separated list of row Ids. */
		ids: string;
		/** **true** or **false**. If set to **false** and any of the specified row Ids are not found, no rows are deleted, and the "not found" [error](/api/smartsheet/openapi/schemas/error) is returned. */
		ignoreRowsNotFound?: boolean;
	};
	'rows.get': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the sheet row being accessed. */
		rowId: number | string;
		/** Allows COMMENTER access for inputs and return values. For backwards-compatibility, VIEWER is the default. For example, to see whether a user has COMMENTER access for a sheet, use accessApiLevel=1. */
		accessApiLevel?: number;
		/** A comma-separated list of elements to include in the response as part of the row. Include Flag | Description | -------------|-------| **attachments** | Includes row `attachments` array.<br/>To include discussion attachments, both `attachments` and `discussions` must be present in the include… */
		include?:
			| 'attachments'
			| 'columns'
			| 'columnType'
			| 'discussions'
			| 'filters'
			| 'format'
			| 'objectValue'
			| 'proofs'
			| 'rowPermalink'
			| 'writerInfo';
		/** A comma-separated list of element types to exclude from the response: * **filteredOutRows** - excludes filtered-out rows from response payload if a sheet filter is applied; includes total number of filtered rows * **linkInFromCellDetails** - excludes the following attributes from the… */
		exclude?:
			| 'filteredOutRows'
			| 'linkInFromCellDetails'
			| 'linksOutToCellsDetails'
			| 'nonexistentCells';
		/** Specifies whether object data types, such as multi-contact data are returned in a backwards-compatible, text format in text/number columns. - Set `level=0` (default) to use text/number columns for multi-contact data and multi-picklist data. - Set `level=1` to use multiple-entry contact list… */
		level?: number;
	};
	'rows.move': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** A comma-separate list of row elements to move in addition to the cell data. */
		include?: 'attachments' | 'discussions';
		/** **true** or **false**: default is **false**. If set to **true**, specifying row Ids that do not exist within the source sheet does not cause an error response. If omitted or set to **false**, specifying row Ids that do not exist within the source sheet causes an error response (and no rows are… */
		ignoreRowsNotFound?: boolean;
		/** The Ids of the rows to move or copy from the source sheet. */
		rowIds?: Array<number>;
		to?: SmartsheetCopyOrMoveRowDestinationInput;
	};
	'rows.sendEmail': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** Indicates whether to send a copy of the email to the sender. */
		ccMe?: boolean;
		/** The message of the email. */
		message?: string;
		/** Array of recipients. */
		sendTo?: Array<SmartsheetRecipientInput>;
		/** The subject of the email. */
		subject?: string;
		/** The ID of the columns to be included. */
		columnIds?: Array<number>;
		/** Indicates whether to include attachments in the email. */
		includeAttachments?: boolean;
		/** Indicates whether to include discussions in the email. */
		includeDiscussions?: boolean;
		/** One of the following values: **HORIZONTAL** or **VERTICAL**. Optional, defaults to **HORIZONTAL** when multiple rows are being sent and to **VERTICAL** when a single row is being sent. **HORIZONTAL** formats the rows being sent as a grid, whereas **VERTICAL** formats the rows being sent as… */
		layout?: boolean;
		/** The Ids of rows to be included. */
		rowIds?: Array<number>;
	};
	'rows.sort': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** (Optional) Any of the relevant parameters or query parameters listed for [Get Sheet](/api/smartsheet/openapi/sheets/getsheet). */
		'include&exclude'?: string;
		/** Specifies sort order. Array is in priority order. */
		sortCriteria?: Array<SmartsheetSortCriterionInput>;
	};
	'rows.update': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** Allows COMMENTER access for inputs and return values. For backwards-compatibility, VIEWER is the default. For example, to see whether a user has COMMENTER access for a sheet, use accessApiLevel=1. */
		accessApiLevel?: number;
		/** When specified with a value of true, enables partial success for this bulk operation. See [Bulk operations > Partial success](/api/smartsheet/guides/advanced-topics/scalability-options) for more information. */
		allowPartialSuccess?: boolean;
		/** Clears all existing formatting from the specified rows and their cells. */
		overrideFormat?: boolean;
		/** You may use the query string parameter **overrideValidation** with a value of **true** to allow a cell value outside of the validation limits. You must specify **strict** with a value of **false** to bypass value type checking. */
		overrideValidation?: boolean;
		body:
			| SmartsheetRowUpdateRequestObjectInput
			| Array<SmartsheetRowUpdateRequestObjectInput>;
	};
	'search.run': {
		/** Text with which to perform the search. **Tip:** To match the exact text, wrap the query in double-quotes. */
		query: string;
		/** **Deprecated** When specified with a value of **personalWorkspace**, limits the response to only those items in the user's workspaces. */
		location?: string;
		/** When specified with a date and time value, response only includes the objects that are modified on or after the date and time specified. If you need to keep track of frequent changes, it may be more useful to use Get Sheet Version. */
		modifiedSince?: SmartsheetTimestampInput;
		/** When specified with a value of `"favoriteFlag"`, the response indicates which returned items and item parents belong to the user's favorites. **Scenarios:** - If a matching item is a favorite, the search result for that item includes this property setting: `"favorite": true` - If the parent of a… */
		include?: 'favoriteFlag';
		/** If search fails, try using an array for each type of this comma-separated list of search filters. */
		scopes?: Array<
			| 'attachments'
			| 'cellData'
			| 'comments'
			| 'folderNames'
			| 'reportNames'
			| 'sheetNames'
			| 'sightNames'
			| 'summaryFields'
			| 'templateNames'
			| 'workspaceNames'
		>;
	};
	'sentUpdateRequests.delete': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the sent update request */
		sentUpdateRequestId: number | string;
	};
	'sentUpdateRequests.get': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the sent update request */
		sentUpdateRequestId: number | string;
	};
	'sentUpdateRequests.list': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
	};
	'serverInfo.get': Record<string, never>;
	'shares.create': {
		/** The type of the asset. Used in combination with assetId to determine the asset. */
		assetType:
			| 'sheet'
			| 'report'
			| 'sight'
			| 'workspace'
			| 'collection'
			| 'file';
		/** The ID of the asset being accessed. It's used in combination with `assetType` to determine the asset. Depending on the asset, this may be a numeric or string value. */
		assetId: string;
		/** Either true or false to indicate whether to notify the user by email. Default is false. If true, limit is 1000 emails. */
		sendEmail?: boolean;
		body: Array<SmartsheetCreateShareRequestInput>;
	};
	'shares.delete': {
		/** The unique identifier for the share. */
		shareId: string;
		/** The type of the asset. Used in combination with assetId to determine the asset. */
		assetType:
			| 'sheet'
			| 'report'
			| 'sight'
			| 'workspace'
			| 'collection'
			| 'file';
		/** The ID of the asset being accessed. It's used in combination with `assetType` to determine the asset. Depending on the asset, this may be a numeric or string value. */
		assetId: string;
	};
	'shares.get': {
		/** The unique identifier for the share. */
		shareId: string;
		/** The type of the asset. Used in combination with assetId to determine the asset. */
		assetType:
			| 'sheet'
			| 'report'
			| 'sight'
			| 'workspace'
			| 'collection'
			| 'file';
		/** The ID of the asset being accessed. It's used in combination with `assetType` to determine the asset. Depending on the asset, this may be a numeric or string value. */
		assetId: string;
	};
	'shares.list': {
		/** The type of the asset. Used in combination with assetId to determine the asset. */
		assetType:
			| 'sheet'
			| 'report'
			| 'sight'
			| 'workspace'
			| 'collection'
			| 'file';
		/** The ID of the asset being accessed. It's used in combination with `assetType` to determine the asset. Depending on the asset, this may be a numeric or string value. */
		assetId: string;
		/** Request query parameter used in endpoints that support token based pagination. The maximum amount of items to return in the response. The default and minimum are 100. */
		maxItems?: number;
		/** The lastKey token returned from the previous page of results. If not specified, the first page of results is returned. */
		lastKey?: string;
		/** When applicable for the specific object this parameter defines the scope of the share. Possible values are ITEM or WORKSPACE. ITEM is an item-level share (that is, the specific object to which the share applies is shared with the user or group). WORKSPACE is a workspace-level share (that is, the… */
		sharingInclude?: 'ITEM' | 'WORKSPACE';
	};
	'shares.update': {
		/** The unique identifier for the share. */
		shareId: string;
		/** The type of the asset. Used in combination with assetId to determine the asset. */
		assetType:
			| 'sheet'
			| 'report'
			| 'sight'
			| 'workspace'
			| 'collection'
			| 'file';
		/** The ID of the asset being accessed. It's used in combination with `assetType` to determine the asset. Depending on the asset, this may be a numeric or string value. */
		assetId: string;
		accessLevel: 'ADMIN' | 'COMMENTER' | 'EDITOR' | 'EDITOR_SHARE' | 'VIEWER';
	};
	'sheets.copy': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** A comma-separated list of elements to copy. If you omit `"data"`, the copy contains only the sheet structure (columns). To copy rows and formatting, include `"data"`. - `"attachments"` - `"cellLinks"` - includes cross-sheet references - `"data"` - includes formatting - `"discussions"` - includes… */
		include?:
			| 'attachments'
			| 'cellLinks'
			| 'data'
			| 'discussions'
			| 'filters'
			| 'forms'
			| 'ruleRecipients'
			| 'rules'
			| 'shares';
		/** When specified with a value of **sheetHyperlinks**, excludes this category from the response */
		exclude?: 'sheetHyperlinks';
		/** The ID of the destination container. */
		destinationId: number;
		/** Type of destination container. */
		destinationType?: 'folder' | 'workspace' | null;
		/** Name of the newly created object (when copying a dashboard, folder, or sheet). */
		newName?: string;
	};
	'sheets.createInFolder': {
		/** ID of the folder being accessed. */
		folderId: number | string;
		/** Additional parameter to create a sheet from template. A comma-separated list of elements to copy from the template. */
		include?:
			| 'attachments'
			| 'cellLinks'
			| 'data'
			| 'discussions'
			| 'filters'
			| 'forms'
			| 'ruleRecipients'
			| 'rules';
		columns?: Array<SmartsheetColumnToCreateASheetInput>;
		/** Sheet name. */
		name?: string;
		/** Template ID from which to create the sheet. */
		fromId?: number;
	};
	'sheets.createInWorkspace': {
		/** ID of the workspace being accessed. */
		workspaceId: number | string;
		/** Allows COMMENTER access for inputs and return values. For backwards-compatibility, VIEWER is the default. For example, to see whether a user has COMMENTER access for a sheet, use accessApiLevel=1. */
		accessApiLevel?: number;
		/** Additional parameter to create a sheet from template. A comma-separated list of elements to copy from the template. */
		include?:
			| 'attachments'
			| 'cellLinks'
			| 'data'
			| 'discussions'
			| 'filters'
			| 'forms'
			| 'ruleRecipients'
			| 'rules';
		columns?: Array<SmartsheetColumnToCreateASheetInput>;
		/** Sheet name. */
		name?: string;
		/** Template ID from which to create the sheet. */
		fromId?: number;
	};
	'sheets.delete': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
	};
	'sheets.get': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** Allows COMMENTER access for inputs and return values. For backwards-compatibility, VIEWER is the default. For example, to see whether a user has COMMENTER access for a sheet, use accessApiLevel=1. */
		accessApiLevel?: number;
		/** A comma-separated list of optional elements to include in the response: * **attachments** - includes the metadata for sheet-level and row-level attachments. To include discussion attachments, both attachments and discussions must be present in the include list. * **columnType** -includes… */
		include?:
			| 'attachments'
			| 'columnType'
			| 'crossSheetReferences'
			| 'discussions'
			| 'filters'
			| 'filterDefinitions'
			| 'format'
			| 'ganttConfig'
			| 'objectValue'
			| 'ownerInfo'
			| 'proofs'
			| 'rowPermalink'
			| 'source'
			| 'writerInfo';
		/** A comma-separated list of element types to exclude from the response: * **filteredOutRows** - excludes filtered-out rows from response payload if a sheet filter is applied; includes total number of filtered rows * **linkInFromCellDetails** - excludes the following attributes from the… */
		exclude?:
			| 'filteredOutRows'
			| 'linkInFromCellDetails'
			| 'linksOutToCellsDetails'
			| 'nonexistentCells';
		/** A comma-separated list of column ids. The response contains only the specified columns in the "columns" array, and individual rows' "cells" array only contains cells in the specified columns. */
		columnIds?: string;
		/** Overrides the existing include={filters} parameter if both are supplied. Applies the given filter (if accessible by the calling user) and marks the affected rows as "filteredOut": true. */
		filterId?: string;
		/** If version specified is still the current sheet version, then returns an abbreviated Sheet object with only the sheet version property. Otherwise, if the sheet has been modified, returns the complete Sheet object. Intended to allow clients with a cached copy to make sure they have the latest… */
		ifVersionAfter?: number;
		/** Specifies whether object data types, such as multi-contact data are returned in a backwards-compatible, text format in text/number columns. - Set `level=0` (default) to use text/number columns for multi-contact data and multi-picklist data. - Set `level=1` to use multiple-entry contact list… */
		level?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** applies to PDF format only */
		paperSize?:
			| 'LETTER'
			| 'LEGAL'
			| 'WIDE'
			| 'ARCHD'
			| 'A4'
			| 'A3'
			| 'A2'
			| 'A1'
			| 'A0';
		/** A comma-separated list of row Ids on which to filter the rows included in the result. */
		rowIds?: string;
		/** A comma-separated list of row numbers on which to filter the rows included in the result. Non-existent row numbers are ignored. */
		rowNumbers?: string;
		/** Filter to return only rows that have been modified since the date/time provided. Date should be in ISO-8601 format. */
		rowsModifiedSince?: SmartsheetTimestampInput;
	};
	'sheets.getPath': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
	};
	'sheets.getPublishStatus': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
	};
	'sheets.getVersion': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
	};
	'sheets.importIntoFolder': {
		/** ID of the folder being accessed. */
		folderId: number | string;
		/** Desired name of the sheet. */
		sheetName: string;
		/** A zero-based integer indicating the row number to use for column names. Rows before this are omitted. If not specified, the default values are Column1, Column2, etc. */
		headerRowIndex?: number;
		/** A zero-based integer indicating the column to designate as primary. */
		primaryColumnIndex?: number;
		/** Binary content for the CSV / XLSX file. */
		file: FileInput;
	};
	'sheets.importIntoWorkspace': {
		/** ID of the workspace being accessed. */
		workspaceId: number | string;
		/** Desired name of the sheet. */
		sheetName: string;
		/** A zero-based integer indicating the row number to use for column names. Rows before this are omitted. If not specified, the default values are Column1, Column2, etc. */
		headerRowIndex?: number;
		/** A zero-based integer indicating the column to designate as primary. */
		primaryColumnIndex?: number;
		/** Binary content for the CSV / XLSX file. */
		file: FileInput;
	};
	'sheets.list': {
		/** Allows COMMENTER access for inputs and return values. For backwards-compatibility, VIEWER is the default. For example, to see whether a user has COMMENTER access for a sheet, use accessApiLevel=1. */
		accessApiLevel?: number;
		/** A comma-separated list of optional elements to include in the response: * **sheetVersion** - current version number of each sheet, should not be combined with pagination * **source** - the Source object for any sheet that was created from another sheet, if any */
		include?: 'sheetVersion' | 'source';
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
		/** When specified with a date and time value, response only includes the objects that are modified on or after the date and time specified. **Important:** If you're also passing in `numericDates=true`, then specify your modified date as a Unix timestamp--milliseconds since the Epoch (January 1,… */
		modifiedSince?: SmartsheetTimestampInput;
		/** Set to `true` to use Unix timestamps--milliseconds since the Epoch (January 1, 1970, UTC)--for all date/time fields. **Important:** If you're also specifying date criteria (such as a modified since date) using another input parameter, use the same date format you're specifying here. */
		numericDates?: boolean;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
	};
	'sheets.listOrg': {
		/** When specified with a date and time value, response only includes the objects that are modified on or after the date and time specified. If you need to keep track of frequent changes, it may be more useful to use Get Sheet Version. */
		modifiedSince?: SmartsheetTimestampInput;
	};
	'sheets.move': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** The ID of the destination container. */
		destinationId: number;
		/** Type of destination container. */
		destinationType: 'folder' | 'workspace' | null;
	};
	'sheets.search': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** Text with which to perform the search. **Tip:** To match the exact text, wrap the query in double-quotes. */
		query: string;
	};
	'sheets.sendEmail': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** Indicates whether to send a copy of the email to the sender. */
		ccMe?: boolean;
		/** The message of the email. */
		message?: string;
		/** Array of recipients. */
		sendTo?: Array<SmartsheetRecipientInput>;
		/** The subject of the email. */
		subject?: string;
		/** One of the following values: **EXCEL**, **PDF**, or **PDF_GANTT**. */
		format?: string;
		formatDetails?: SmartsheetFormatDetailsInput;
	};
	'sheets.setDataClassification': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** The name of a data classification label published in Admin Center for the sheet's plan. Matching against published labels is case-insensitive; the label's canonical name and color (as configured in Admin Center) are what get applied to the sheet. */
		dataClassification: string;
		/** The justification for applying this data classification label to the sheet. */
		justification: string;
	};
	'sheets.setPublishStatus': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** Indicates who can access the 'Read-Only Full' view of the published sheet: * ALL - available to anyone who has the link. * ORG - available only to members of the sheet owner's Smartsheet organization account. * SHARED - available only to users shared to the item. Only returned in the response if… */
		readOnlyFullAccessibleBy?: 'ALL' | 'ORG' | 'SHARED';
		/** Indicates which view the user has set for a read-only, default view of the published sheet. Must be one of the listed enum values. */
		readOnlyFullDefaultView?: 'CALENDAR' | 'CARD' | 'GRID';
		/** If `true`, a rich version of the sheet is published with the ability to download row attachments and discussions. */
		readOnlyFullEnabled?: boolean;
		/** Indicates whether the left nav toolbar is displayed. The default, or **true**, is to display the toolbar. If `false`, hides the toolbar. */
		readOnlyFullShowToolbar?: boolean;
		/** If `true`, a lightweight version of the sheet is published without row attachments and discussions. */
		readOnlyLiteEnabled?: boolean;
		/** Indicates who can access the 'Edit by Anyone' view of the published sheet: * ALL - available to anyone who has the link. * ORG - available only to members of the sheet owner's Smartsheet organization account. * SHARED - available only to users shared to the item. Only returned in the response if… */
		readWriteAccessibleBy?: 'ALL' | 'ORG' | 'SHARED';
		/** Indicates which view the user has set for a read-write, default view of the published sheet. Must be one of the listed enum values. */
		readWriteDefaultView?: 'CALENDAR' | 'CARD' | 'GRID';
		/** If `true`,a rich version of the sheet is published with the ability to edit cells and manage attachments and discussions. */
		readWriteEnabled?: boolean;
		/** Indicates whether the left nav toolbar is displayed. The default, or **true**, is to display the toolbar. If **false**, hides the toolbar. */
		readWriteShowToolbar?: boolean;
	};
	'sheets.update': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** Allows COMMENTER access for inputs and return values. For backwards-compatibility, VIEWER is the default. For example, to see whether a user has COMMENTER access for a sheet, use accessApiLevel=1. */
		accessApiLevel?: number;
		/** When set to `true`, enables Gantt/project dependencies on the sheet. Once enabled, the sheet supports Gantt view and its Start Date, End Date, Duration, % Complete, and Predecessor columns are linked by date arithmetic. Setting to `false` disables dependencies. */
		dependenciesEnabled?: boolean;
		/** Sheet name. */
		name?: string;
		projectSettings?: SmartsheetProjectSettingsInput;
		userSettings?: SmartsheetSheetUserSettingsInput;
	};
	'summaryFields.add': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** Set to true if you want to override the requirement for unique summary field names. Repeated names will be adjusted by appending "(1)" or similar after the field name. */
		renameIfConflict?: boolean;
		body: Array<SmartsheetSummaryFieldCreateRequestInput>;
	};
	'summaryFields.addImage': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the sheet summary field being accessed. */
		fieldId: number | string;
		/** Url-encoded alternate text for the image */
		altText?: string;
		/** You may use the query string parameter **overrideValidation** with a value of **true** to allow a cell value outside of the validation limits. You must specify **strict** with a value of **false** to bypass value type checking. */
		overrideValidation?: boolean;
		/** The file to upload. */
		file: FileInput;
	};
	'summaryFields.deleteMany': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** A comma-separated list of Sheet Summary Field Ids. */
		ids: string;
		/** If **true**, the operation will succeed even if some fieldIds are not found. */
		ignoreSummaryFieldsNotFound?: boolean;
	};
	'summaryFields.getSummary': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** A comma-separated list of elements to include in the response. * **format**: includes format info for cells, rows, and summary fields * **writerInfo**: includes createdBy and modifiedBy attributes for rows and summary fields */
		include?: 'format' | 'writerInfo';
		/** A comma-separated list of elements to not include in the response. * **displayValue**: excludes displayValue info for cells, rows, and summary fields * **image**: excludes image attributes for cells and summary fields * **imageAltText**: excludes alt text for cells and summary fields */
		exclude?: 'displayValue' | 'image' | 'imageAltText';
	};
	'summaryFields.list': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
		/** A comma-separated list of elements to include in the response. * **format**: includes format info for cells, rows, and summary fields * **writerInfo**: includes createdBy and modifiedBy attributes for rows and summary fields */
		include?: 'format' | 'writerInfo';
		/** A comma-separated list of elements to not include in the response. * **displayValue**: excludes displayValue info for cells, rows, and summary fields * **image**: excludes image attributes for cells and summary fields * **imageAltText**: excludes alt text for cells and summary fields */
		exclude?: 'displayValue' | 'image' | 'imageAltText';
	};
	'summaryFields.update': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** Set to true if you want to override the requirement for unique summary field names. Repeated names will be adjusted by appending "(1)" or similar after the field name. */
		renameIfConflict?: boolean;
		body: Array<SmartsheetSummaryFieldCreateRequestInput>;
	};
	'updateRequests.delete': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the Update Request */
		updateRequestId: number | string;
	};
	'updateRequests.get': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the Update Request */
		updateRequestId: number | string;
	};
	'updateRequests.list': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
	};
	'updateRequests.send': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** Indicates whether to send a copy of the email to the sender. */
		ccMe?: boolean;
		/** The message of the email. */
		message?: string;
		/** Array of recipients. */
		sendTo?: Array<SmartsheetRecipientInput>;
		/** The subject of the email. */
		subject?: string;
		/** The ID of the columns to be included. */
		columnIds?: Array<number>;
		/** Indicates whether to include attachments in the email. */
		includeAttachments?: boolean;
		/** Indicates whether to include discussions in the email. */
		includeDiscussions?: boolean;
		/** One of the following values: **HORIZONTAL** or **VERTICAL**. Optional, defaults to **HORIZONTAL** when multiple rows are being sent and to **VERTICAL** when a single row is being sent. **HORIZONTAL** formats the rows being sent as a grid, whereas **VERTICAL** formats the rows being sent as… */
		layout?: boolean;
		/** The Ids of rows to be included. */
		rowIds?: Array<number>;
		/** ID of the update request. */
		id?: number;
		/** The date and time for when this request was originally created. Read-only. */
		createdAt?: SmartsheetTimestampInput;
		/** The date and time for when the last change was made to this request. Read-only. */
		modifiedAt?: SmartsheetTimestampInput;
		/** The schedule for which update requests are sent out. */
		schedule?: SmartsheetScheduleInput;
		/** `User` object containing `name` and `email` of the sender. */
		sentBy?: SmartsheetMiniUserInput;
	};
	'updateRequests.update': {
		/** ID of the sheet being accessed. */
		sheetId: number | string;
		/** ID of the Update Request */
		updateRequestId: number | string;
		/** Send a copy of the email to the sender. */
		ccMe?: boolean;
		/** The columns to include. */
		columnIds?: Array<number>;
		/** Include attachments. */
		includeAttachments?: boolean;
		/** Include discussions. */
		includeDiscussions?: boolean;
		/** The message of the email. */
		message?: string;
		schedule?: SmartsheetScheduleInput;
		/** The recipients. */
		sendTo?: Array<SmartsheetRecipientInput>;
		/** The subject of the email. */
		subject?: string;
	};
	'users.add': {
		/** Either true or false to indicate whether to notify the user by email. Default is false. If true, limit is 1000 emails. */
		sendEmail?: boolean;
		/** Indicates whether the user is a system admin (can manage user accounts and organization account). */
		admin?: boolean;
		/** User's primary email address. */
		email?: string;
		/** User's first name. */
		firstName?: string;
		/** Indicates whether the user is a group admin (can create and edit groups). */
		groupAdmin?: boolean;
		/** User's last name. */
		lastName?: string;
		/** Indicates whether the user is a licensed user (can create and own sheets). **Note:** On user model plans, the [`POST /users`](/api/smartsheet/openapi/users/add-user) operation sets `licensedSheetCreator` to `true`, regardless of the value provided in the request body. */
		licensedSheetCreator?: boolean;
		profileImage?: SmartsheetProfileImageInput;
		/** Indicates whether the user is a resource viewer (can access resource views). */
		resourceViewer?: boolean;
		/** User status, set to one of the listed enum values. */
		status?: 'ACTIVE' | 'DECLINED' | 'PENDING' | 'DEACTIVATED';
	};
	'users.deactivate': {
		/** ID of the user being accessed. */
		userId: number | string;
	};
	'users.downgrade': {
		/** ID of the user being accessed. */
		userId: number | string;
		/** Plan ID. You can access your plan ID in the Admin Center UI by clicking on your profile icon in the top-right corner. See the <a href="https://help.smartsheet.com/articles/2481889-admin-center-overview" target="_blank" rel="noopener noreferrer">Admin Center Overview</a> for details. */
		planId: number | string;
		/** User's seat type. */
		seatType: 'GUEST' | 'CONTRIBUTOR';
	};
	'users.get': {
		/** ID of the user being accessed. */
		userId: number | string;
	};
	'users.getMe': {
		/** When specified with a value of 'groups', response includes an array of groups (groupId, name, and description only) that the user is a member of. */
		include?: 'groups';
	};
	'users.list': {
		/** Comma-separated list of email addresses on which to filter the results. */
		email?: string;
		/** Set `include=lastLogin` to include the `lastLogin` property in the response, which contains the timestamp of each user's most recent login to Smartsheet. The `lastLogin` property appears in the response only when **all** of the following conditions are met: - The user has logged in to Smartsheet… */
		include?: 'lastLogin';
		/** If true, include all results, that is, do not paginate. Mutually exclusive with page and pageSize (they are ignored if includeAll=true is specified). */
		includeAll?: boolean;
		/** Set to `true` to use Unix timestamps--milliseconds since the Epoch (January 1, 1970, UTC)--for all date/time fields. **Important:** If you're also specifying date criteria (such as a modified since date) using another input parameter, use the same date format you're specifying here. */
		numericDates?: boolean;
		/** Plan ID for which seat types are returned. Adding this query parameter returns users with their seat types associated to the selected planId. As a result the query can include users external to the organization. **_This query parameter is only available to system administrators_** */
		planId?: number;
		/** Seat type based on which to filter the results. **_This query parameter is only available to system administrators_** */
		seatType?: 'MEMBER' | 'PROVISIONAL_MEMBER' | 'GUEST' | 'CONTRIBUTOR';
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
	};
	'users.listPlans': {
		/** ID of the user being accessed. */
		userId: number | string;
		/** The lastKey token returned from the previous page of results. If not specified, the first page of results is returned. */
		lastKey?: string;
		/** Request query parameter used in endpoints that support token based pagination. The maximum amount of items to return in the response. The default and minimum are 100. */
		maxItems?: number;
		/** A comma-separated list of optional enrichments to include in the response: * **planName** — populates each plan's `planName` with the name of the organization that owns the plan. **Note:** An unrecognized value, or the same value more than once, returns a `400` error. */
		include?: 'planName';
	};
	'users.reactivate': {
		/** ID of the user being accessed. */
		userId: number | string;
	};
	'users.remove': {
		/** ID of the user being accessed. */
		userId: number | string;
		/** Set this to `true` to remove the user's access to all assets in your organization and plan. */
		removeFromSharing?: boolean;
		/** If you want to transfer ownership of all the removed user's assets and groups to a qualified user\*, set this parameter to `true` and set the `transferTo` parameter to the ID of the qualified user. The transfer depends on setting the `transferTo` parameter. > **Warning:** If your asset transfer… */
		transferSheets?: boolean;
		/** Set this to the ID of a qualified user\* to receive ownership of all groups the removed user owns. Also if you set the `transferSheets` parameter to `true`, the operation additionally transfers ownership of all the removed user's assets to the assigned user. \* The receiving user must be a <a… */
		transferTo?: number;
	};
	'users.removeFromPlan': {
		/** ID of the user being accessed. */
		userId: number | string;
		/** Plan ID. You can access your plan ID in the Admin Center UI by clicking on your profile icon in the top-right corner. See the <a href="https://help.smartsheet.com/articles/2481889-admin-center-overview" target="_blank" rel="noopener noreferrer">Admin Center Overview</a> for details. */
		planId: number | string;
	};
	'users.update': {
		/** ID of the user being accessed. */
		userId: number | string;
		/** Indicates whether the user is a system admin (can manage user accounts and organization account). */
		admin?: boolean;
		/** Indicates whether the user is a licensed user (can create and own sheets). */
		licensedSheetCreator?: boolean;
		/** User's first name. */
		firstName?: string;
		/** User's last name. */
		lastName?: string;
		/** Indicates whether the user is a group admin (can create and edit groups). */
		groupAdmin?: boolean;
		/** Indicates whether the user is a resource viewer (can access resource views). */
		resourceViewer?: boolean;
	};
	'users.updateProfileImage': {
		/** ID of the user being accessed. */
		userId: number | string;
		/** The file to upload. */
		file: FileInput;
	};
	'users.upgrade': {
		/** ID of the user being accessed. */
		userId: number | string;
		/** Plan ID. You can access your plan ID in the Admin Center UI by clicking on your profile icon in the top-right corner. See the <a href="https://help.smartsheet.com/articles/2481889-admin-center-overview" target="_blank" rel="noopener noreferrer">Admin Center Overview</a> for details. */
		planId: number | string;
		/** User's seat type. */
		seatType?: 'GUEST' | 'MEMBER';
	};
	'webhooks.create': {
		/** HTTPS URL where callbacks are sent. */
		callbackUrl: string;
		/** Webhook name. */
		name: string;
		events:
			| Array<'*.*' | 'user.seatType.updated' | 'user.seatType.*' | 'user.*'>
			| Array<string>;
		/** The type of object (that is, `plan`) whose events this webhook is subscribed to. */
		scope: 'plan' | 'sheet';
		scopeObjectId: number;
		version: number;
		/** A set of custom headers that your webhook sends in all requests to your callback URL, where each key-value pair represents a header name and its corresponding value. This can be useful for passing authentication tokens or other information that your application needs to process the webhook… */
		customHeaders?: Record<string, string>;
		/** Limits the webhook to monitor specific columns designated by an array of sheet column IDs. **Note:** If a cell in one of the columns is deleted as part of a row deletion, the webhook still sends a `"row.deleted"` callback event. */
		subscope?: {
			/** Array of IDs of the sheet columns to monitor. */
			columnIds?: Array<number>;
		};
	};
	'webhooks.delete': {
		/** ID of the webhook being accessed. */
		webhookId: number | string;
	};
	'webhooks.get': {
		/** ID of the webhook being accessed. */
		webhookId: number | string;
	};
	'webhooks.list': {
		/** Which page to return. Defaults to 1 if not specified. If you specify a value greater than the total number of pages, the last page of results is returned. */
		page?: number;
		/** The maximum number of items to return per page. Unless otherwise stated for a specific endpoint, defaults to 100. If only page is specified, defaults to a page size of 100. For reports, the default is 100 rows. If you need larger sets of data from your report, returns a maximum of 10,000 rows… */
		pageSize?: number;
	};
	'webhooks.resetSharedSecret': {
		/** ID of the webhook being accessed. */
		webhookId: number | string;
	};
	'webhooks.update': {
		/** ID of the webhook being accessed. */
		webhookId: number | string;
		/** HTTPS URL where callbacks are sent. */
		callbackUrl?: string;
		/** Webhook name. */
		name?: string;
		events?:
			| Array<'*.*' | 'user.seatType.updated' | 'user.seatType.*' | 'user.*'>
			| Array<string>;
		version?: number;
		/** A set of custom headers that your webhook sends in all requests to your callback URL, where each key-value pair represents a header name and its corresponding value. This can be useful for passing authentication tokens or other information that your application needs to process the webhook… */
		customHeaders?: Record<string, string>;
		/** Limits the webhook to monitor specific columns designated by an array of sheet column IDs. **Note:** If a cell in one of the columns is deleted as part of a row deletion, the webhook still sends a `"row.deleted"` callback event. */
		subscope?: {
			/** Array of IDs of the sheet columns to monitor. */
			columnIds?: Array<number>;
		};
		/** If `true`, the webhook is activated; Otherwise, it's inactive or deactivated. */
		enabled?: boolean;
	};
	'workspaces.copy': {
		/** ID of the workspace being accessed. */
		workspaceId: number | string;
		/** A comma-separated list of elements to include: - `"all"` - doesn't include `"rules"` and `"attachments"` - `"attachments"` - `"brand"` - `"cellLinks"` - includes cross-sheet references - `"data"` - includes formatting - `"discussions"` - includes comments - `"filters"` - `"forms"` -… */
		include?:
			| 'all'
			| 'attachments'
			| 'brand'
			| 'cellLinks'
			| 'data'
			| 'discussions'
			| 'filters'
			| 'forms'
			| 'ruleRecipients'
			| 'rules'
			| 'shares';
		/** A comma-separated list of references to NOT re-map for the newly created folder. */
		skipRemap?: 'cellLinks' | 'reports' | 'sheetHyperlinks' | 'sights';
		/** Name of the newly created workspace. */
		newName?: string;
	};
	'workspaces.create': {
		/** Workspace name. */
		name?: string;
	};
	'workspaces.createFolder': {
		/** ID of the workspace being accessed. */
		workspaceId: number | string;
		/** Folder name. */
		name?: string;
	};
	'workspaces.delete': {
		/** ID of the workspace being accessed. */
		workspaceId: number | string;
	};
	'workspaces.getMetadata': {
		/** The ID of the workspace */
		workspaceId: number | string;
		/** A comma-separated list of optional elements to include in the response: * **source** - adds the Source object indicating which object this resource was created from, if any */
		include?: 'source';
		/** Set to `true` to use Unix timestamps--milliseconds since the Epoch (January 1, 1970, UTC)--for all date/time fields. **Important:** If you're also specifying date criteria (such as a modified since date) using another input parameter, use the same date format you're specifying here. */
		numericDates?: boolean;
		/** Allows COMMENTER access for inputs and return values. For backwards-compatibility, VIEWER is the default. For example, to see whether a user has COMMENTER access for a sheet, use accessApiLevel=1. */
		accessApiLevel?: number;
	};
	'workspaces.list': {
		/** Allows COMMENTER access for inputs and return values. For backwards-compatibility, VIEWER is the default. For example, to see whether a user has COMMENTER access for a sheet, use accessApiLevel=1. */
		accessApiLevel?: number;
		/** Request query parameter used in ListWorkspaces endpoints that support token based pagination. The maximum amount of items to return in the response. The default and minimum are 100. */
		maxItems?: number;
		/** The lastKey token returned from the previous page of results. If not specified, the first page of results is returned. */
		lastKey?: string;
	};
	'workspaces.listChildren': {
		/** The ID of the workspace */
		workspaceId: number | string;
		/** A comma-separated list of the child types to include in the response. When `templates` is included, you must also include `sheets` in `childrenResourceTypes` since templates are sheet templates. */
		childrenResourceTypes?:
			| 'sheets'
			| 'reports'
			| 'sights'
			| 'folders'
			| 'templates';
		/** A comma-separated list of optional elements to include in the response: * **source** - adds the Source object indicating which object this resource was created from, if any * **ownerInfo** Returns the user with owner permissions, or the user with admin permissions if there is no owner assigned.… */
		include?: 'source' | 'ownerInfo';
		/** Set to `true` to use Unix timestamps--milliseconds since the Epoch (January 1, 1970, UTC)--for all date/time fields. **Important:** If you're also specifying date criteria (such as a modified since date) using another input parameter, use the same date format you're specifying here. */
		numericDates?: boolean;
		/** Allows COMMENTER access for inputs and return values. For backwards-compatibility, VIEWER is the default. For example, to see whether a user has COMMENTER access for a sheet, use accessApiLevel=1. */
		accessApiLevel?: number;
		/** The lastKey token returned from the previous page of results. If not specified, the first page of results is returned. */
		lastKey?: string;
		/** The maximum number of items to return in the response. */
		maxItems?: number;
	};
	'workspaces.update': {
		/** ID of the workspace being accessed. */
		workspaceId: number | string;
		/** The new Workspace name. */
		name?: string;
	};
};

export type SmartsheetOperationOutputs = {
	'alternateEmails.add': SmartsheetGenericResult & {
		/** Updated User Properties */
		data?: Array<SmartsheetAlternateEmail> | null;
	};
	'alternateEmails.delete': SmartsheetGenericResult;
	'alternateEmails.get': SmartsheetAlternateEmail;
	'alternateEmails.list': SmartsheetIndexResult & {
		/** list of attachments */
		data?: Array<SmartsheetAlternateEmail> | null;
	};
	'alternateEmails.makePrimary': SmartsheetGenericResult & {
		/** list of alternate email results */
		data?: Array<SmartsheetAlternateEmail> | null;
	};
	'attachmentVersions.deleteAll': SmartsheetGenericResult;
	'attachments.attachToComment': SmartsheetGenericResult & {
		result?: SmartsheetAttachment | null;
	} & {
		/** New version of the sheet. Applicable only for operations which update sheet data. */
		version?: number | null;
	};
	'attachments.attachToRow': SmartsheetGenericResult & {
		result?: SmartsheetAttachment | null;
	} & {
		/** New version of the sheet. Applicable only for operations which update sheet data. */
		version?: number | null;
	};
	'attachments.attachToSheet': SmartsheetGenericResult & {
		result?: SmartsheetAttachment | null;
	} & {
		/** New version of the sheet. Applicable only for operations which update sheet data. */
		version?: number | null;
	};
	'attachments.delete': SmartsheetGenericResult;
	'attachments.get': SmartsheetAttachment;
	'attachments.listOnDiscussion': SmartsheetIndexResult & {
		/** list of attachments */
		data?: Array<SmartsheetAttachment> | null;
	};
	'attachments.listOnRow': SmartsheetIndexResult & {
		/** list of attachments */
		data?: Array<SmartsheetAttachment> | null;
	};
	'attachments.listOnSheet': SmartsheetIndexResult & {
		/** list of attachments */
		data?: Array<SmartsheetAttachment> | null;
	};
	'attachments.listVersions': SmartsheetIndexResult & {
		/** list of attachments */
		data?: Array<SmartsheetAttachment> | null;
	};
	'attachments.uploadVersion': SmartsheetGenericResult & {
		result?: SmartsheetAttachment | null;
	} & {
		/** New version of the sheet. Applicable only for operations which update sheet data. */
		version?: number | null;
	};
	'automationRules.delete': SmartsheetResult;
	'automationRules.get': SmartsheetAutomationRule;
	'automationRules.list': SmartsheetIndexResult & {
		/** list of Automation Rules */
		data?: Array<SmartsheetAutomationRule> | null;
	};
	'automationRules.update': SmartsheetResult & {
		result?: SmartsheetAutomationRule | null;
	};
	'cells.addImage': SmartsheetResult & {
		result?: SmartsheetRow | null;
	};
	'cells.getHistory': SmartsheetIndexResult & {
		/** List of cell history objects */
		data?: Array<SmartsheetCellHistory> | null;
	};
	'columns.add': SmartsheetGenericResult & {
		result?: Array<SmartsheetColumn> | null;
	};
	'columns.delete': SmartsheetGenericResult;
	'columns.get': SmartsheetColumn;
	'columns.list': SmartsheetIndexResult & {
		/** An array of columns that can be any of the supported types. */
		data?: Array<SmartsheetColumn> | null;
	};
	'columns.update': SmartsheetGenericResult & {
		result?: SmartsheetColumn | null;
	};
	'comments.create': SmartsheetGenericResult & {
		result?: SmartsheetComment | null;
	};
	'comments.delete': SmartsheetGenericResult & {
		/** New version of the Sheet. Applicable only for operations which update sheet data. */
		version?: number | null;
	};
	'comments.get': SmartsheetComment;
	'comments.update': SmartsheetGenericResult & {
		result?: SmartsheetComment | null;
	} & {
		/** New version of the Sheet. Applicable only for operations which update sheet data. */
		version?: number | null;
	};
	'contacts.get': SmartsheetContact;
	'contacts.list': SmartsheetIndexResult & {
		/** List of Contacts */
		data?: Array<SmartsheetContact> | null;
	};
	'crossSheetReferences.create': SmartsheetResult & {
		result?: SmartsheetCrossSheetReference | null;
	};
	'crossSheetReferences.get': SmartsheetCrossSheetReference;
	'crossSheetReferences.list': SmartsheetIndexResult & {
		data?: Array<SmartsheetCrossSheetReference> | null;
	};
	'dashboards.copy': SmartsheetItemResult & {
		result?: SmartsheetSightResult | null;
	};
	'dashboards.delete': SmartsheetGenericResult;
	'dashboards.get': SmartsheetSight;
	'dashboards.getPath': SmartsheetPathSightResponse;
	'dashboards.getPublishStatus': SmartsheetSightPublish;
	'dashboards.list': {
		lastKey?: SmartsheetLastKey | null;
		/** List of Dashboards */
		data?: Array<SmartsheetSightListItem> | null;
	};
	'dashboards.move': SmartsheetItemResult & {
		result?: SmartsheetSightResult | null;
	};
	'dashboards.setPublishStatus': SmartsheetItemResult & {
		result?: SmartsheetSightPublish | null;
	};
	'dashboards.update': SmartsheetItemResult & {
		result?: SmartsheetSight | null;
	};
	'dataClassification.getSettings': SmartsheetDataClassificationSettings;
	'discussions.create': SmartsheetGenericResult & {
		result?: SmartsheetDiscussion | null;
	} & {
		/** New version of the sheet. Applicable only for operations which update sheet data. */
		version?: number | null;
	};
	'discussions.createOnRow': SmartsheetGenericResult & {
		result?: SmartsheetDiscussion | null;
	} & {
		/** New version of the sheet. Applicable only for operations which update sheet data. */
		version?: number | null;
	};
	'discussions.delete': SmartsheetGenericResult;
	'discussions.get': SmartsheetDiscussion;
	'discussions.list': SmartsheetIndexResult & {
		/** list of discussions */
		data?: Array<SmartsheetDiscussion> | null;
	};
	'discussions.listOnRow': SmartsheetIndexResult & {
		/** list of discussions */
		data?: Array<SmartsheetDiscussion> | null;
	};
	'events.list': SmartsheetStreamResult & {
		/** List of Events */
		data?: Array<
			| SmartsheetAccesstokenAuthorize
			| SmartsheetAccesstokenRefresh
			| SmartsheetAccesstokenRevoke
			| SmartsheetAccountBulkUpdate
			| SmartsheetAccountDownloadLoginHistory
			| SmartsheetAccountDownloadPublishedItemsReport
			| SmartsheetAccountDownloadSheetAccessReport
			| SmartsheetAccountDownloadUserList
			| SmartsheetAccountImportUsers
			| SmartsheetAccountListSheets
			| SmartsheetAccountRename
			| SmartsheetAccountUpdateMainContact
			| SmartsheetAiGovernanceActivationControlDisabled
			| SmartsheetAiGovernanceActivationControlEnabled
			| SmartsheetAttachmentCreate
			| SmartsheetAttachmentDelete
			| SmartsheetAttachmentLoad
			| SmartsheetAttachmentSend
			| SmartsheetAttachmentUpdate
			| SmartsheetAuthenticationActivateDomainStrict
			| SmartsheetAuthenticationActivateEmailBasedTotp
			| SmartsheetAuthenticationActivateMfaEmailBasedTotp
			| SmartsheetAuthenticationActivateMfaSysadminTotpFallback
			| SmartsheetAuthenticationActivateSamlIdpConfig
			| SmartsheetAuthenticationActivateSysadminTotpFallback
			| SmartsheetAuthenticationAddSamlIdp
			| SmartsheetAuthenticationDeactivateDomainStrict
			| SmartsheetAuthenticationDeactivateEmailBasedTotp
			| SmartsheetAuthenticationDeactivateMfaEmailBasedTotp
			| SmartsheetAuthenticationDeactivateMfaSysadminTotpFallback
			| SmartsheetAuthenticationDeactivateSamlIdpConfig
			| SmartsheetAuthenticationDeactivateSysadminTotpFallback
			| SmartsheetAuthenticationDeleteSamlIdp
			| SmartsheetAuthenticationLogin
			| SmartsheetAuthenticationLogout
			| SmartsheetAuthenticationUpdateSamlIdp
			| SmartsheetDashboardAddPublish
			| SmartsheetDashboardAddShare
			| SmartsheetDashboardAddShareMember
			| SmartsheetDashboardAddWorkspaceShare
			| SmartsheetDashboardCreate
			| SmartsheetDashboardDelete
			| SmartsheetDashboardLoad
			| SmartsheetDashboardMove
			| SmartsheetDashboardPurge
			| SmartsheetDashboardRemovePublish
			| SmartsheetDashboardRemoveShare
			| SmartsheetDashboardRemoveShareMember
			| SmartsheetDashboardRemoveWorkspaceShare
			| SmartsheetDashboardRename
			| SmartsheetDashboardRestore
			| SmartsheetDashboardSaveAsNew
			| SmartsheetDashboardTransferOwnership
			| SmartsheetDashboardUpdate
			| SmartsheetDiscussionCreate
			| SmartsheetDiscussionDelete
			| SmartsheetDiscussionSend
			| SmartsheetDiscussionSendcomment
			| SmartsheetDiscussionUpdate
			| SmartsheetFolderCreate
			| SmartsheetFolderDelete
			| SmartsheetFolderExport
			| SmartsheetFolderRename
			| SmartsheetFolderRequestBackup
			| SmartsheetFolderSaveAsNew
			| SmartsheetFormActivate
			| SmartsheetFormCreate
			| SmartsheetFormDeactivate
			| SmartsheetFormDelete
			| SmartsheetFormUpdate
			| SmartsheetGroupAddMember
			| SmartsheetGroupCreate
			| SmartsheetGroupDelete
			| SmartsheetGroupDownloadSheetAccessReport
			| SmartsheetGroupRemoveMember
			| SmartsheetGroupRename
			| SmartsheetGroupTransferOwnership
			| SmartsheetGroupUpdate
			| SmartsheetLicenseRequestsDeclineLicense
			| SmartsheetLicenseRequestsGrantLicense
			| SmartsheetPolicyDataEgressActivate
			| SmartsheetPolicyDataEgressCreate
			| SmartsheetPolicyDataEgressDeactivate
			| SmartsheetPolicyDataEgressDelete
			| SmartsheetPolicyDataEgressUpdate
			| SmartsheetPolicyDataRetentionActivate
			| SmartsheetPolicyDataRetentionCreate
			| SmartsheetPolicyDataRetentionDeactivate
			| SmartsheetPolicyDataRetentionUpdate
			| SmartsheetPolicySafeSharingActivate
			| SmartsheetPolicySafeSharingAddRequestForm
			| SmartsheetPolicySafeSharingDeactivate
			| SmartsheetReportAddShare
			| SmartsheetReportAddShareMember
			| SmartsheetReportAddWorkspaceShare
			| SmartsheetReportCreate
			| SmartsheetReportDelete
			| SmartsheetReportExport
			| SmartsheetReportLoad
			| SmartsheetReportMove
			| SmartsheetReportPurge
			| SmartsheetReportRemoveShare
			| SmartsheetReportRemoveShareMember
			| SmartsheetReportRemoveWorkspaceShare
			| SmartsheetReportRename
			| SmartsheetReportRestore
			| SmartsheetReportSaveAsNew
			| SmartsheetReportSendAsAttachment
			| SmartsheetReportTransferOwnership
			| SmartsheetReportUpdate
			| SmartsheetSecureExternalAccessActivateMfa
			| SmartsheetSecureExternalAccessActivateSsoForExternalCollaborators
			| SmartsheetSecureExternalAccessDeactivateMfa
			| SmartsheetSecureExternalAccessDeactivateSsoForExternalCollaborators
			| SmartsheetSecureExternalAccessMfaOptionEnforceAllPlan
			| SmartsheetSecureExternalAccessMfaOptionWorkspaceOptIn
			| SmartsheetSecurityControlsActivateAccountDiscovery
			| SmartsheetSecurityControlsActivateApiTokenExpirationPeriod
			| SmartsheetSecurityControlsActivateAttachment
			| SmartsheetSecurityControlsActivateCalendarPublishing
			| SmartsheetSecurityControlsActivateDashboardPublishing
			| SmartsheetSecurityControlsActivateDirectoryIntegration
			| SmartsheetSecurityControlsActivateImagesInSheetCells
			| SmartsheetSecurityControlsActivateOfflineFormSubmission
			| SmartsheetSecurityControlsActivateReportPublishing
			| SmartsheetSecurityControlsActivateSheetPublishing
			| SmartsheetSecurityControlsActivateSmartsheetTenantId
			| SmartsheetSecurityControlsActivateWebContentWidget
			| SmartsheetSecurityControlsDeactivateAccountDiscovery
			| SmartsheetSecurityControlsDeactivateApiTokenExpirationPeriod
			| SmartsheetSecurityControlsDeactivateAttachment
			| SmartsheetSecurityControlsDeactivateCalendarPublishing
			| SmartsheetSecurityControlsDeactivateDashboardPublishing
			| SmartsheetSecurityControlsDeactivateDirectoryIntegration
			| SmartsheetSecurityControlsDeactivateImagesInSheetCells
			| SmartsheetSecurityControlsDeactivateOfflineFormSubmission
			| SmartsheetSecurityControlsDeactivateReportPublishing
			| SmartsheetSecurityControlsDeactivateSheetPublishing
			| SmartsheetSecurityControlsDeactivateSmartsheetTenantId
			| SmartsheetSecurityControlsDeactivateWebContentWidget
			| SmartsheetSecurityControlsUpdateApiTokenExpirationPeriod
			| SmartsheetSecurityControlsUpdateDashboardPublishingOptions
			| SmartsheetSecurityControlsUpdateDirectoryIntegration
			| SmartsheetSecurityControlsUpdateFormAccessPermissions
			| SmartsheetSecurityControlsUpdateGroupMembershipScope
			| SmartsheetSecurityControlsUpdateNotificationsAndRequests
			| SmartsheetSecurityControlsUpdateReportPublishingOptions
			| SmartsheetSecurityControlsUpdateSheetPublishingOptions
			| SmartsheetSecurityControlsUpdateWebContentWidget
			| SmartsheetSheetAddShare
			| SmartsheetSheetAddShareMember
			| SmartsheetSheetAddWorkspaceShare
			| SmartsheetSheetCopyRow
			| SmartsheetSheetCreate
			| SmartsheetSheetCreateCellLink
			| SmartsheetSheetDelete
			| SmartsheetSheetExport
			| SmartsheetSheetLoad
			| SmartsheetSheetMove
			| SmartsheetSheetMoveRow
			| SmartsheetSheetPurge
			| SmartsheetSheetRemoveShare
			| SmartsheetSheetRemoveShareMember
			| SmartsheetSheetRemoveWorkspaceShare
			| SmartsheetSheetRename
			| SmartsheetSheetRequestBackup
			| SmartsheetSheetRestore
			| SmartsheetSheetSaveAsNew
			| SmartsheetSheetSaveAsTemplate
			| SmartsheetSheetSendAsAttachment
			| SmartsheetSheetSendRow
			| SmartsheetSheetTransferOwnership
			| SmartsheetSheetUpdate
			| SmartsheetUpdateRequestCreate
			| SmartsheetUserAcceptInvite
			| SmartsheetUserAddToAccount
			| SmartsheetUserDeactivate
			| SmartsheetUserDeclineInvite
			| SmartsheetUserDownloadSheetAccessReport
			| SmartsheetUserMergeUsers
			| SmartsheetUserRemoveFromAccount
			| SmartsheetUserRemoveFromGroups
			| SmartsheetUserRemoveShares
			| SmartsheetUserSendInvite
			| SmartsheetUserSendPasswordReset
			| SmartsheetUserTransferOwnedGroups
			| SmartsheetUserTransferOwnedItems
			| SmartsheetUserUpdateUser
			| SmartsheetUserViewUserRolesAndReports
			| SmartsheetWorkspaceAddShare
			| SmartsheetWorkspaceAddShareMember
			| SmartsheetWorkspaceCreate
			| SmartsheetWorkspaceCreateRecurringBackup
			| SmartsheetWorkspaceDelete
			| SmartsheetWorkspaceDeleteRecurringBackup
			| SmartsheetWorkspaceExport
			| SmartsheetWorkspaceRemoveShare
			| SmartsheetWorkspaceRemoveShareMember
			| SmartsheetWorkspaceRename
			| SmartsheetWorkspaceRequestBackup
			| SmartsheetWorkspaceSaveAsNew
			| SmartsheetWorkspaceTransferOwnership
			| SmartsheetWorkspaceUpdateRecurringBackup
		> | null;
	};
	'events.listFiltered': SmartsheetStreamResult & {
		/** List of Events */
		data?: Array<SmartsheetEvent> | null;
		/** List of sheet Ids specified in the request that the user does not have access to. */
		unavailableSheetIds?: Array<string> | null;
		/** List of workspace Ids specified in the request that the user does not have access to. */
		unavailableWorkspaceIds?: Array<string> | null;
	};
	'favorites.add': SmartsheetGenericResult & {
		result?: (SmartsheetFavorite | Array<SmartsheetFavorite>) | null;
	};
	'favorites.delete': SmartsheetGenericResult;
	'favorites.deleteMany': SmartsheetGenericResult;
	'favorites.get': SmartsheetFavorite;
	'favorites.list': SmartsheetIndexResult & {
		data?: Array<SmartsheetFavorite> | null;
	};
	'folders.copy': SmartsheetSuccessResult & {
		result?: SmartsheetFolderListing | null;
	};
	'folders.createFolder': SmartsheetSuccessResult & {
		result?: SmartsheetFolderListing | null;
	};
	'folders.delete': SmartsheetGenericResult;
	'folders.getMetadata': SmartsheetFolderMetadata;
	'folders.getPath': SmartsheetPathFolderResponse;
	'folders.listChildren': SmartsheetPaginatedChildrenResponse;
	'folders.move': SmartsheetSuccessResult & {
		result?: {
			/** Container ID. */
			id?: number | null;
			/** Container name. */
			name?: string | null;
			/** URL that represents a direct link to the container in Smartsheet. */
			permalink?: string | null;
		} | null;
	};
	'folders.update': SmartsheetSuccessResult & {
		result?: SmartsheetFolderListing | null;
	};
	'groups.addMembers': SmartsheetGenericResult & {
		result?: (SmartsheetGroupMember | Array<SmartsheetGroupMember>) | null;
	};
	'groups.create': SmartsheetGenericResult & {
		result?: SmartsheetGroup | null;
	};
	'groups.delete': SmartsheetGenericResult;
	'groups.get': SmartsheetGroup & {
		/** List of Group Members */
		members?: Array<SmartsheetGroupMember> | null;
	};
	'groups.list': SmartsheetIndexResult & {
		/** List of Groups */
		data?: Array<SmartsheetGroup> | null;
	};
	'groups.removeMember': SmartsheetGenericResult;
	'groups.update': SmartsheetGenericResult & {
		result?: SmartsheetGroup | null;
	};
	'images.listUrls': SmartsheetImageUrlMap;
	'proofRequests.deleteAll': SmartsheetGenericResult;
	'proofs.attachFile': SmartsheetGenericResult & {
		result?: SmartsheetAttachment | null;
	} & {
		/** New version of the sheet. Applicable only for operations which update sheet data. */
		version?: number | null;
	};
	'proofs.create': SmartsheetGenericResult & {
		result?: SmartsheetProof | null;
	} & {
		/** New version of the sheet. Applicable only for operations which update sheet data. */
		version?: number | null;
	};
	'proofs.createDiscussion': SmartsheetGenericResult & {
		result?: SmartsheetDiscussion | null;
	} & {
		/** New version of the sheet. Applicable only for operations which update sheet data. */
		version?: number | null;
	};
	'proofs.createVersion': SmartsheetGenericResult & {
		result?: SmartsheetProof | null;
	} & {
		/** New version of the sheet. Applicable only for operations which update sheet data. */
		version?: number | null;
	};
	'proofs.delete': SmartsheetGenericResult;
	'proofs.deleteVersion': SmartsheetGenericResult;
	'proofs.get': SmartsheetProof;
	'proofs.list': SmartsheetIndexResult & {
		/** list of all proofs */
		data?: Array<SmartsheetProof> | null;
	};
	'proofs.listAttachments': SmartsheetIndexResult & {
		/** list of proof attachments */
		data?: Array<SmartsheetAttachment> | null;
	};
	'proofs.listDiscussions': SmartsheetIndexResult & {
		/** list of proof discussions */
		data?: Array<SmartsheetDiscussion> | null;
	};
	'proofs.listRequestActions': SmartsheetIndexResult & {
		/** list of proof request actions */
		data?: Array<SmartsheetProofRequestAction> | null;
	};
	'proofs.listVersions': SmartsheetIndexResult & {
		/** list of proof versions */
		data?: Array<SmartsheetProof> | null;
	};
	'proofs.sendRequests': SmartsheetGenericResult & {
		result?: SmartsheetProofRequest | null;
	};
	'proofs.update': SmartsheetProof;
	'reports.addColumns': SmartsheetGenericResult & {
		result?: Array<SmartsheetReportColumn> | null;
	};
	'reports.addScope': SmartsheetGenericResult;
	'reports.create': SmartsheetGenericResult & {
		result?: SmartsheetCreateReportResult | null;
	};
	'reports.delete': SmartsheetGenericResult;
	'reports.deleteColumn': SmartsheetGenericResult;
	'reports.get': SmartsheetReport;
	'reports.getColumn': SmartsheetReportColumn;
	'reports.getDefinition': SmartsheetReportDefinition;
	'reports.getPath': SmartsheetPathReportResponse;
	'reports.getPublishStatus': SmartsheetReportPublish;
	'reports.getScope': SmartsheetTokenBasedIndexResult & {
		/** List of report scope objects. */
		data?: Array<SmartsheetReportScope> | null;
	};
	'reports.list': SmartsheetIndexResult & {
		/** List of all accessible reports, referenced by their ID, name, access level, and summary report flag values. */
		data?: Array<{
			/** The report's unique identifier. */
			id?: number | null;
			/** The report's name. */
			name?: string | null;
			accessLevel?: SmartsheetAccessLevel | null;
			/** URL to the report in Smartsheet. */
			permalink?: string | null;
			/** It is `true` if the report is a sheet summary; otherwise it is a row report. */
			isSummaryReport?: boolean | null;
		}> | null;
	};
	'reports.listColumns': SmartsheetTokenBasedIndexResult & {
		/** List of report column objects. */
		data?: Array<SmartsheetReportColumn> | null;
	};
	'reports.removeScope': SmartsheetGenericResult;
	'reports.sendEmail': SmartsheetResult;
	'reports.setPublishStatus': SmartsheetItemResult & {
		result?: SmartsheetReportPublish | null;
	};
	'reports.updateColumn': SmartsheetGenericResult & {
		result?: SmartsheetReportColumn | null;
	};
	'reports.updateDefinition': SmartsheetGenericResult;
	'rows.add': SmartsheetGenericResult & {
		result?: Array<SmartsheetAddedRowResponseListItem> | null;
	};
	'rows.copy': SmartsheetCopyOrMoveRowResult;
	'rows.deleteMany': SmartsheetGenericResult & {
		result?: Array<number> | null;
	};
	'rows.get': {
		/** Sheet identifier. */
		sheetId?: number | null;
		/** Sheet access level. */
		accessLevel?: string | null;
		/** Sheet version number; it increments every time a sheet is modified. */
		version?: number | null;
	} & SmartsheetRow;
	'rows.move': SmartsheetCopyOrMoveRowResult;
	'rows.sendEmail': SmartsheetGenericResult;
	'rows.sort': SmartsheetSheet;
	'rows.update': SmartsheetGenericResult & {
		result?: Array<SmartsheetUpdateRowsObject> | null;
	};
	'search.run': SmartsheetSearchResult;
	'sentUpdateRequests.delete': SmartsheetResult;
	'sentUpdateRequests.get': SmartsheetSentUpdateRequest;
	'sentUpdateRequests.list': SmartsheetIndexResult & {
		/** List of sent update request indexes. */
		data?: Array<SmartsheetSentUpdateRequestListItem> | null;
	};
	'serverInfo.get': SmartsheetServerInfo;
	'shares.create': SmartsheetSuccessResult & {
		result?: Array<SmartsheetShareResponse> | null;
	};
	'shares.delete': SmartsheetSuccessResult;
	'shares.get': SmartsheetShareResponse;
	'shares.list': {
		lastKey?: SmartsheetLastKey | null;
	} & {
		items?: Array<SmartsheetShareResponse> | null;
	};
	'shares.update': SmartsheetShareResponse;
	'sheets.copy': SmartsheetResult & {
		result?: SmartsheetSheetCopyMoveResponse | null;
	};
	'sheets.createInFolder': SmartsheetGenericResult & {
		result?:
			| (SmartsheetSheetCreated | SmartsheetSheetCreatedFromTemplate)
			| null;
	};
	'sheets.createInWorkspace': SmartsheetGenericResult & {
		result?:
			| (SmartsheetSheetCreated | SmartsheetSheetCreatedFromTemplate)
			| null;
	};
	'sheets.delete': SmartsheetSuccessResult;
	'sheets.get': SmartsheetSheet | SmartsheetSheetVersion;
	'sheets.getPath': SmartsheetPathSheetResponse;
	'sheets.getPublishStatus': SmartsheetSheetPublish;
	'sheets.getVersion': SmartsheetSheetVersion;
	'sheets.importIntoFolder': SmartsheetGenericResult & {
		result?: SmartsheetSheetImported | null;
	};
	'sheets.importIntoWorkspace': SmartsheetGenericResult & {
		result?: SmartsheetSheetImported | null;
	};
	'sheets.list': SmartsheetIndexResult & {
		data?: Array<SmartsheetSchemasSheet> | null;
	};
	'sheets.listOrg': SmartsheetIndexResultUnknownPages & {
		/** List of Sheets */
		data?: Array<SmartsheetSheetList> | null;
	};
	'sheets.move': SmartsheetResult & {
		result?: SmartsheetSheetCopyMoveResponse | null;
	};
	'sheets.search': SmartsheetSearchResult;
	'sheets.sendEmail': SmartsheetGenericResult;
	'sheets.setDataClassification': SmartsheetGenericResult;
	'sheets.setPublishStatus': SmartsheetGenericResult & {
		result?: SmartsheetSheetPublish | null;
	};
	'sheets.update': SmartsheetGenericResult & {
		result?: SmartsheetSheet | null;
	};
	'summaryFields.add': SmartsheetResult & {
		result?: Array<SmartsheetSummaryField> | null;
	};
	'summaryFields.addImage': SmartsheetGenericResult & {
		result?: SmartsheetSummaryFieldAddImage | null;
	};
	'summaryFields.deleteMany': SmartsheetResult & {
		result?: Array<number> | null;
	};
	'summaryFields.getSummary': SmartsheetSheetSummary;
	'summaryFields.list': SmartsheetIndexResult & {
		/** List of Summary Fields */
		data?: Array<SmartsheetSummaryField> | null;
	};
	'summaryFields.update': SmartsheetResult & {
		result?: Array<SmartsheetSummaryField> | null;
	};
	'updateRequests.delete': SmartsheetResult;
	'updateRequests.get': SmartsheetUpdateRequest;
	'updateRequests.list': SmartsheetIndexResult & {
		/** list of UpdateRequest objects */
		data?: Array<SmartsheetUpdateRequest> | null;
	};
	'updateRequests.send': SmartsheetResult & {
		result?: SmartsheetUpdateRequest | null;
	};
	'updateRequests.update': SmartsheetResult & {
		result?: SmartsheetUpdateRequest | null;
	};
	'users.add': SmartsheetGenericResult & {
		result?: SmartsheetUser | null;
	};
	'users.deactivate': SmartsheetGenericResult;
	'users.downgrade': SmartsheetGenericResult;
	'users.get': SmartsheetUserProfile;
	'users.getMe': SmartsheetUserProfile & {
		/** List of Groups */
		data?: Array<SmartsheetGroup> | null;
	};
	'users.list': SmartsheetIndexResult & {
		/** List of User Objects */
		data?: Array<SmartsheetUser> | null;
	};
	'users.listPlans': SmartsheetTokenBasedIndexResult & {
		/** List of user' plan objects. */
		data?: Array<SmartsheetUserPlan> | null;
	};
	'users.reactivate': SmartsheetGenericResult;
	'users.remove': SmartsheetGenericResult;
	'users.removeFromPlan': SmartsheetGenericResult;
	'users.update': SmartsheetGenericResult & {
		/** Updated User Properties */
		data?: Array<SmartsheetUserProfileImageResponse> | null;
	};
	'users.updateProfileImage': SmartsheetGenericResult & {
		/** Updated User Properties */
		data?: Array<SmartsheetUserProfileImageResponse> | null;
	};
	'users.upgrade': SmartsheetGenericResult;
	'webhooks.create': SmartsheetGenericResult & {
		result?: SmartsheetWebhook | null;
	};
	'webhooks.delete': SmartsheetResult;
	'webhooks.get': SmartsheetWebhook;
	'webhooks.list': {
		/** The current page. **Note:** when a page number greater than total number of pages is requested, the last page is instead returned. */
		pageNumber?: number | null;
		/** The number of items in the current page. */
		pageSize?: number | null;
		totalPages?: number | null;
		totalCount?: number | null;
	} & {
		/** list of Webhooks */
		data?: Array<SmartsheetWebhook> | null;
	};
	'webhooks.resetSharedSecret': SmartsheetResult & {
		result?: SmartsheetSharedSecret | null;
	};
	'webhooks.update': SmartsheetGenericResult & {
		result?: SmartsheetWebhook | null;
	};
	'workspaces.copy': SmartsheetSuccessResult & {
		result?: SmartsheetWorkspaceListing | null;
	};
	'workspaces.create': SmartsheetSuccessResult & {
		result?: SmartsheetWorkspaceListing | null;
	};
	'workspaces.createFolder': SmartsheetSuccessResult & {
		result?: SmartsheetFolderListing | null;
	};
	'workspaces.delete': SmartsheetGenericResult;
	'workspaces.getMetadata': SmartsheetWorkspaceMetadata;
	'workspaces.list': {
		lastKey?: SmartsheetLastKey | null;
		data?: Array<SmartsheetWorkspaceListing> | null;
	};
	'workspaces.listChildren': SmartsheetPaginatedChildrenResponse;
	'workspaces.update': SmartsheetSuccessResult & {
		result?: SmartsheetWorkspaceListing | null;
	};
};
